"""O que toda receita de segmentação usa (scripts/histologia/segmentar).

A ideia, para quem chega agora:

1. Ler a lâmina num nível reduzido (d = 2, 4, 8…: cada pixel vale d pixels da
   resolução cheia, que é 0,4942 µm). As estruturas de tecido (fascículos,
   camadas, glândulas) se resolvem bem a 2–4 µm por pixel; células, na
   resolução cheia, em campos pequenos.
2. Medir cada pixel: a cor em Lab (L = claridade, a* = vermelho, b* = azul),
   a deconvolução do HE (quanto de hematoxilina — núcleos, roxo — e de eosina
   — citoplasma e fibras, rosa), e a textura (o quanto a claridade varia em
   volta: o granulado dos halos de mielina, por exemplo).
3. Separar as classes com um classificador treinado em amostras (máscaras
   de "isto é fascículo", "isto é epineuro"), limpar com morfologia
   matemática (abrir, fechar, tapar furos) e separar regiões que se tocam
   com watershed.
4. Transformar cada região em polígono (borda + furos), em px da resolução
   cheia — o formato de src/lib/data/histologia/contornos.
5. Medir a qualidade (concordância entre dois métodos, aderência à borda
   real) e gerar folhas de auditoria: o contorno sobre a lâmina, em vários
   aumentos, para conferir de olho.

Requer numpy, scipy, scikit-image, opencv e Pillow.
"""
import json
import math
import os
import random

import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from skimage.color import rgb2hed, rgb2lab
from skimage.filters import gaussian

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
STORAGE = os.path.join(REPO, "storage", "histologia")
DATA = os.path.join(REPO, "src", "lib", "data", "histologia")
# Para experimentar sem mexer no app (ex.: durante um build): HISTO_OUT=<pasta>.
OUT_DATA = os.environ.get("HISTO_OUT", DATA)
TILE = 512
MPP = 0.4942


# --------------------------------------------------------------- leitura


def max_level(slug):
    return max(int(d) for d in os.listdir(os.path.join(STORAGE, slug, f"{slug}_files")))


def size(slug):
    for g in json.load(open(os.path.join(DATA, "medidas.json"), encoding="utf8")):
        if g["slug"] == slug:
            return g["width"], g["height"]
    raise KeyError(slug)


def read(slug, x0, y0, x1, y1, d):
    """A janela [x0,y0,x1,y1] (px cheios) no nível reduzido d, RGB uint8."""
    k = max_level(slug) - int(round(math.log2(d)))
    files = os.path.join(STORAGE, slug, f"{slug}_files", str(k))
    lx0, ly0, lx1, ly1 = x0 // d, y0 // d, -(-x1 // d), -(-y1 // d)
    img = Image.new("RGB", (lx1 - lx0, ly1 - ly0), "white")
    for ty in range(ly0 // TILE, (ly1 - 1) // TILE + 1):
        for tx in range(lx0 // TILE, (lx1 - 1) // TILE + 1):
            p = os.path.join(files, f"{tx}_{ty}.jpg")
            if os.path.exists(p):
                img.paste(Image.open(p).convert("RGB"), (tx * TILE - lx0, ty * TILE - ly0))
    return np.array(img)


def whole(slug, d):
    w, h = size(slug)
    return read(slug, 0, 0, w, h, d)


# --------------------------------------------------------------- medidas


def features(rgb, sigma=3.0, tex_win=5):
    """Por pixel: L, a*, b*, hematoxilina, eosina (suavizados) e textura."""
    f = rgb.astype(np.float64) / 255
    lab = rgb2lab(f)
    hed = rgb2hed(f)
    lr = lab[..., 0]
    mu = ndi.uniform_filter(lr, tex_win)
    sd = np.sqrt(np.maximum(ndi.uniform_filter(lr * lr, tex_win) - mu * mu, 0))
    return {
        "L": gaussian(lab[..., 0], sigma),
        "A": gaussian(lab[..., 1], sigma),
        "B": gaussian(lab[..., 2], sigma),
        "H": gaussian(hed[..., 0], sigma) * 100,
        "E": gaussian(hed[..., 1], sigma) * 100,
        "T": gaussian(sd, sigma + 1),
        "Lraw": lr,
    }


def stack(feats, names=("L", "A", "B", "H", "T")):
    return np.stack([feats[n] for n in names], -1)


def kmeans(x, k, iters=25, seed=0, sample=60000):
    """k-means simples (Lloyd) em x (n × atributos, já padronizados)."""
    rng = np.random.default_rng(seed)
    pick = x[rng.choice(len(x), min(sample, len(x)), replace=False)]
    centers = pick[rng.choice(len(pick), k, replace=False)]
    for _ in range(iters):
        lab = np.argmin(((pick[:, None, :] - centers[None]) ** 2).sum(-1), 1)
        centers = np.array([pick[lab == i].mean(0) if (lab == i).any() else centers[i] for i in range(k)])
    return np.argmin(((x[:, None, :] - centers[None]) ** 2).sum(-1), 1)


def lda(x, pos, neg):
    """Discriminante linear de Fisher entre duas amostras; devolve o escore (>0 = pos)."""
    x1, x0 = x[pos], x[neg]
    m1, m0 = x1.mean(0), x0.mean(0)
    sw = np.cov(x1.T) + np.cov(x0.T)
    w = np.linalg.solve(sw, m1 - m0)
    return x @ w - w @ (m1 + m0) / 2


# --------------------------------------------------------------- polígonos


def polygon_mask(pieces, shape, d):
    """As peças (px cheios) rasterizadas no nível d."""
    m = np.zeros(shape, np.uint8)
    for piece in pieces:
        cv2.fillPoly(m, [np.round(np.array(piece[0]) / d).astype(np.int32)], 1)
        for h in piece[1:]:
            cv2.fillPoly(m, [np.round(np.array(h) / d).astype(np.int32)], 0)
    return m.astype(bool)


def to_pieces(mask, d, offset=(0, 0), min_area_um2=0.0, eps_px=0.8):
    """Máscara (nível d) → peças em px cheios: [[borda, furo, ...], ...].

    `eps_px` é a tolerância da simplificação (Douglas-Peucker), em px do
    nível: tira pontos em linha reta sem afastar a borda mais que isso.
    """
    m = mask.astype(np.uint8)
    contours, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    if hier is None:
        return []
    hier = hier[0]
    scale = d
    ox, oy = offset

    def ring(c):
        c = cv2.approxPolyDP(c, eps_px, True)[:, 0, :]
        return [[int(round(x * scale + scale / 2 + ox)), int(round(y * scale + scale / 2 + oy))] for x, y in c]

    pieces = []
    for i, c in enumerate(contours):
        if hier[i][3] != -1 or len(c) < 3:
            continue  # furo (tem pai) ou degenerado
        area = cv2.contourArea(c) * (scale * MPP) ** 2
        if area < min_area_um2:
            continue
        outer = ring(c)
        if len(outer) < 3:
            continue
        holes = []
        j = hier[i][2]
        while j != -1:
            h = contours[j]
            if cv2.contourArea(h) * (scale * MPP) ** 2 >= max(min_area_um2 * 0.05, 20) and len(h) >= 3:
                hr = ring(h)
                if len(hr) >= 3:
                    holes.append(hr)
            j = hier[j][0]
        pieces.append([outer, *holes])
    return pieces


def fit(mask, d, budget=2500, offset=(0, 0), min_area_um2=0.0, max_dev_um=4.0):
    """Polígonos que cabem num orçamento de pontos (o arquivo vai ao celular):
    a tolerância da simplificação sobe aos poucos até caber, sem passar de
    `max_dev_um` de desvio da borda."""
    pieces = []
    for eps in (1.0, 1.5, 2.0, 3.0, 4.0, 6.0, 8.0):
        if eps * d * MPP > max_dev_um and pieces:
            break
        pieces = to_pieces(mask, d, offset=offset, min_area_um2=min_area_um2, eps_px=eps)
        if sum(len(r) for p in pieces for r in p) <= budget:
            break
    return pieces


def inner_point(mask, d, offset=(0, 0)):
    """O ponto mais fundo da maior região (longe das bordas): bom para o rótulo."""
    lbl, n = ndi.label(mask)
    if not n:
        return None
    sizes = ndi.sum(mask, lbl, range(1, n + 1))
    big = lbl == (int(np.argmax(sizes)) + 1)
    dist = ndi.distance_transform_edt(big)
    y, x = np.unravel_index(int(np.argmax(dist)), dist.shape)
    return int(x * d + d / 2 + offset[0]), int(y * d + d / 2 + offset[1])


# --------------------------------------------------------------- qualidade


def dice(a, b):
    s = a.sum() + b.sum()
    return float(2 * (a & b).sum() / s) if s else 1.0


def boundary_adherence(mask, edges, tol_px, control_px=None):
    """Fração da linha do contorno a até tol_px de uma borda detectada na imagem.

    Com `control_px`, devolve também a mesma medida para uma linha de
    controle, deslocada control_px para fora: num tecido cheio de bordas
    (textura), o número sozinho engana; o que diz algo é a diferença — o
    contorno certo cai sobre a borda bem mais que uma linha qualquer ao lado.
    """
    m = mask.astype(np.uint8)
    k = np.ones((3, 3), np.uint8)
    line = (m - cv2.erode(m, k)).astype(bool)
    if not line.any():
        return (1.0, 0.0) if control_px else 1.0
    dist = ndi.distance_transform_edt(~edges)
    value = float((dist[line] <= tol_px).mean())
    if not control_px:
        return value
    big = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * control_px + 1,) * 2))
    ctrl = (big - cv2.erode(big, k)).astype(bool)
    return value, float((dist[ctrl] <= tol_px).mean()) if ctrl.any() else 0.0


def edges_of(rgb, sigma=3.0):
    """Bordas da imagem (Canny na claridade e no vermelho), para a aderência."""
    f = rgb2lab(rgb.astype(np.float64) / 255)
    from skimage.feature import canny

    return canny(f[..., 0], sigma=sigma) | canny(f[..., 1], sigma=sigma)


# --------------------------------------------------------------- auditoria

COLORS = [(0, 210, 80), (255, 200, 0), (0, 160, 255), (255, 80, 200), (255, 120, 0), (140, 90, 255)]


def draw(rgb, structures, d, offset=(0, 0), width=2):
    """Os contornos (dict id → peças em px cheios) sobre a imagem do nível d."""
    img = Image.fromarray(rgb).copy()
    dr = ImageDraw.Draw(img)
    for k, (sid, pieces) in enumerate(structures.items()):
        color = COLORS[k % len(COLORS)]
        for piece in pieces:
            for ring in piece:
                pts = [((x - offset[0]) / d, (y - offset[1]) / d) for x, y in ring]
                if len(pts) >= 2:
                    dr.line(pts + [pts[0]], fill=color, width=width)
    return img


def audit_sheet(slug, structures, out, n=12, seed=7):
    """Folha de conferência: recortes sorteados em 3 aumentos (4×, 10×, 40×),
    cada um centrado num ponto de borda de alguma estrutura."""
    rnd = random.Random(seed)
    w, h = size(slug)
    pts = []
    for sid, pieces in structures.items():
        for piece in pieces:
            for x, y in piece[0][:: max(1, len(piece[0]) // 6)]:
                pts.append((sid, x, y))
    rnd.shuffle(pts)
    chosen = pts[:n]
    tiles = []
    for d, half in ((8, 1600), (2, 400), (1, 160)):
        for sid, x, y in chosen[: n // 3 + (1 if d == 1 else 0)]:
            x0, y0 = max(0, x - half), max(0, y - half)
            x1, y1 = min(w, x + half), min(h, y + half)
            crop = read(slug, x0, y0, x1, y1, d)
            near = {
                k: [p for p in v if any(x0 - 50 <= px <= x1 + 50 and y0 - 50 <= py <= y1 + 50 for px, py in p[0][::3])]
                for k, v in structures.items()
            }
            img = draw(crop, near, d, (x0 // d * d, y0 // d * d), width=2).resize((300, 300))
            ImageDraw.Draw(img).text((6, 4), f"{sid} · d{d}", fill=(0, 0, 0))
            tiles.append(img)
    cols = 4
    rows = -(-len(tiles) // cols)
    sheet = Image.new("RGB", (cols * 300, rows * 300), "white")
    for i, t in enumerate(tiles):
        sheet.paste(t, ((i % cols) * 300, (i // cols) * 300))
    sheet.save(out)
    return out


# --------------------------------------------------------------- saída


def write_contours(slug, contours):
    """contornos/<lâmina>.json: uma estrutura por linha."""
    path = os.path.join(OUT_DATA, "contornos", f"{slug}.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    # Nenhum ponto fora da lâmina (o arredondamento da escala pode passar 1 px).
    w, h = size(slug)
    contours = {
        k: {
            **v,
            "pieces": [
                [[[min(max(x, 0), w), min(max(y, 0), h)] for x, y in ring] for ring in piece]
                for piece in v["pieces"]
            ],
        }
        for k, v in contours.items()
    }
    lines = [f" {json.dumps(k)}: {json.dumps(v, separators=(',', ':'))}" for k, v in contours.items()]
    with open(path, "w", encoding="utf8", newline="\n") as fh:
        fh.write("{\n" + ",\n".join(lines) + "\n}\n")


def update_labels(slug, points):
    """Leva o ponto do rótulo de cada estrutura para dentro das peças novas."""
    path = os.path.join(DATA, "laminas", f"{slug}.json")
    data = json.load(open(path, encoding="utf8"))
    path = os.path.join(OUT_DATA, "laminas", f"{slug}.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    for s in data["structures"]:
        if s["id"] in points and points[s["id"]]:
            s["x"], s["y"] = points[s["id"]]
    with open(path, "w", encoding="utf8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")


def write_report(slug, report):
    path = os.path.join(os.path.dirname(__file__), "relatorios", f"{slug}.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf8", newline="\n") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
