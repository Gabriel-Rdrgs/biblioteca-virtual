"""Segmentação de condrócitos (e lacunas) da lâmina de cartilagem (TCGA, CC BY 3.0)
usando Cellpose em GPU no Google Colab.

Por que existe este script:
  Na lâmina `cartilagem`, a segmentação por cor não separou as lacunas com
  segurança porque a matriz cartilaginosa varia muito de tom (lilás claro a
  roxo escuro). O Cellpose resolve isso com rede neural, mas não instala na
  máquina Windows local por falta de compilador/GPU. No Google Colab (GPU T4),
  roda em segundos.

Como usar:
  1. No computador local, gere o recorte de alta resolução (d = 2, 0,4914 µm/px):
       python scripts/histologia/segmentar/condrocitos_colab.py --extrair
     Isso cria `cartilagem_d2_centro.jpg` na pasta atual.
  2. No Google Colab (com GPU ativada), faça upload de `cartilagem_d2_centro.jpg`
     e rode:
       !pip install -q cellpose opencv-python-headless scikit-image
       !python condrocitos_colab.py --segmentar cartilagem_d2_centro.jpg
  3. Confira visualmente `condrocitos_audit.png` (contornos verdes sobre os
     condrócitos e círculo vermelho no ponto da seta) e baixe
     `condrocitos_pieces.json` para integrar em
     `src/lib/data/histologia/contornos/cartilagem.json`.
"""
import argparse
import json
import math
import os


X0, Y0, X1, Y1, D = 3600, 4000, 5600, 6000, 2
MPP_FULL = 0.2457
MPP_D2 = MPP_FULL * D


def extrair(saida="cartilagem_d2_centro.jpg"):
    """Recorta o campo central da placa de cartilagem a partir dos tiles Deep Zoom."""
    from PIL import Image

    repo = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
    tiles_root = os.path.join(repo, "storage", "histologia", "cartilagem", "cartilagem_files")
    max_level = max(int(d) for d in os.listdir(tiles_root))
    level = max_level - int(round(math.log2(D)))
    files = os.path.join(tiles_root, str(level))
    tile = 512

    lx0, ly0, lx1, ly1 = X0 // D, Y0 // D, -(-X1 // D), -(-Y1 // D)
    img = Image.new("RGB", (lx1 - lx0, ly1 - ly0), "white")
    for ty in range(ly0 // tile, (ly1 - 1) // tile + 1):
        for tx in range(lx0 // tile, (lx1 - 1) // tile + 1):
            p = os.path.join(files, f"{tx}_{ty}.jpg")
            if os.path.exists(p):
                img.paste(Image.open(p).convert("RGB"), (tx * tile - lx0, ty * tile - ly0))
    img.save(saida, quality=92)
    print(f"Recorte salvo em {saida} ({img.size[0]}x{img.size[1]} px)")


def segmentar(imagem="cartilagem_d2_centro.jpg", diametro=75):
    """Roda Cellpose em GPU, filtra lacunas/condrócitos e salva auditoria + JSON."""
    import cv2
    import numpy as np
    from cellpose import models
    from PIL import Image, ImageDraw
    from skimage.measure import regionprops

    img = np.array(Image.open(imagem).convert("RGB"))
    model = models.CellposeModel(gpu=True)
    res = model.eval(img, diameter=diametro)
    masks = res[0]
    h, w = masks.shape
    print("Instâncias brutas do Cellpose:", int(masks.max()))

    pieces = []
    kept = []
    for prop in regionprops(masks):
        minr, minc, maxr, maxc = prop.bbox
        # Ignora bordas e a dobra de tecido à esquerda do recorte (x < 220).
        if minr <= 4 or minc <= 220 or maxr >= h - 4 or maxc >= w - 4:
            continue
        area_um2 = prop.area * (MPP_D2**2)
        if not (180 <= area_um2 <= 2200):
            continue
        if prop.solidity < 0.84:
            continue
        perim = max(prop.perimeter, 1e-6)
        circ = 4 * math.pi * prop.area / (perim**2)
        if circ < 0.58:
            continue

        m = (masks == prop.label).astype(np.uint8)
        cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        if not cnts:
            continue
        c = max(cnts, key=cv2.contourArea)
        c = cv2.approxPolyDP(c, 2.0, True)[:, 0, :]
        if len(c) < 5:
            continue
        ring = [[int(round(x * D + D / 2 + X0)), int(round(y * D + D / 2 + Y0))] for x, y in c]
        pieces.append([ring])
        kept.append((prop.label, area_um2, circ, prop.solidity, prop.centroid))

    if not kept:
        raise RuntimeError("Nenhum condrócito passou nos filtros; revise o diâmetro ou os limiares.")

    # Escolhe o condrócito mais bem formado perto do centro limpo para o ponto da seta.
    best = max(kept, key=lambda k: k[2] * k[3] - 0.0003 * math.hypot(k[4][1] - 600, k[4][0] - 500))
    best_m = (masks == best[0]).astype(np.uint8)
    dist = cv2.distanceTransform(best_m, cv2.DIST_L2, 5)
    by, bx = np.unravel_index(int(np.argmax(dist)), dist.shape)
    label_point = [int(round(bx * D + D / 2 + X0)), int(round(by * D + D / 2 + Y0))]

    audit = Image.fromarray(img).copy()
    dr = ImageDraw.Draw(audit)
    for piece in pieces:
        pts = [((x - X0) / D, (y - Y0) / D) for x, y in piece[0]]
        dr.line(pts + [pts[0]], fill=(0, 230, 80), width=3)
    lx, ly = (label_point[0] - X0) / D, (label_point[1] - Y0) / D
    dr.ellipse((lx - 10, ly - 10, lx + 10, ly + 10), outline=(255, 40, 40), width=3)
    audit.save("condrocitos_audit.png")

    out = {
        "count": len(pieces),
        "total_points": sum(len(p[0]) for p in pieces),
        "label_point": label_point,
        "pieces": pieces,
    }
    with open("condrocitos_pieces.json", "w", encoding="utf8", newline="\n") as fh:
        json.dump(out, fh, separators=(",", ":"))
    print(f"Mantidos {len(pieces)} condrócitos ({out['total_points']} pontos), seta em {label_point}")


def main():
    parser = argparse.ArgumentParser(description="Segmentação de condrócitos da cartilagem via Colab GPU.")
    parser.add_argument("--extrair", action="store_true", help="Extrai o recorte local d=2 da cartilagem.")
    parser.add_argument("--segmentar", metavar="IMAGEM", help="Segmenta a imagem usando Cellpose em GPU.")
    parser.add_argument("--diametro", type=int, default=75, help="Diâmetro médio estimado em px (padrão: 75).")
    args = parser.parse_args()
    if args.extrair:
        extrair()
    elif args.segmentar:
        segmentar(args.segmentar, diametro=args.diametro)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
