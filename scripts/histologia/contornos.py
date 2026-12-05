"""[Anterior à migração de dez/2026: grava o formato antigo (regioes.json), que o
app não lê mais. Será trocado pelo pipeline de segmentação.]

Traça os contornos das estruturas marcadas nas lâminas.

Cada estrutura em estruturas_spec.json diz como achar a sua região nos blocos
locais (storage/histologia):

  "area":  a mancha de cor parecida com a do ponto-semente, dentro de uma
           janela, num nível reduzido (d = fator de redução, potência de 2).
           params: janela [x0,y0,x1,y1], d, tol (distância de cor em Lab,
           depois de desfocar), blur, fechar/abrir (raio da morfologia, px do
           nível), seed opcional (senão, o ponto da estrutura).
  "faixa": uma faixa em volta de uma área: a área de "base" (mesmos
           params de "area"), dilatada por `fora` e erodida por `dentro`
           (em px da resolução cheia). Sai com furo (anel).
  "escura": os pixels escuros (hematoxilina, núcleos) perto do ponto.
  "poligono": os pontos dados à mão, em px da resolução cheia.
  "circulo": centro e raio, em px da resolução cheia.

Saída: src/lib/data/histologia/regioes.json —
  { slug: { id: [[[x,y], ...], [[x,y], ...]] } }  (anéis; o 2º em diante são furos)

uso: python contornos.py [slug ...]    (sem slug: todas)
     python contornos.py --ver slug id [saida.png]  (sobrepõe para conferir)
"""
import json
import math
import os
import sys

import cv2
import numpy as np
from PIL import Image

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
STORAGE = os.path.join(REPO, "storage", "histologia")
SPEC = os.path.join(os.path.dirname(__file__), "estruturas_spec.json")
OUT = os.path.join(REPO, "src", "lib", "data", "histologia", "regioes.json")
TILE = 512


def max_level(slug):
    files = os.path.join(STORAGE, slug, f"{slug}_files")
    return max(int(d) for d in os.listdir(files))


def read(slug, x0, y0, x1, y1, d):
    """A janela [x0,y0,x1,y1] (px cheios) no nível reduzido d, como RGB uint8."""
    top = max_level(slug)
    k = top - int(round(math.log2(d)))
    files = os.path.join(STORAGE, slug, f"{slug}_files", str(k))
    lx0, ly0, lx1, ly1 = x0 // d, y0 // d, -(-x1 // d), -(-y1 // d)
    img = Image.new("RGB", (lx1 - lx0, ly1 - ly0), "white")
    for ty in range(ly0 // TILE, (ly1 - 1) // TILE + 1):
        for tx in range(lx0 // TILE, (lx1 - 1) // TILE + 1):
            p = os.path.join(files, f"{tx}_{ty}.jpg")
            if os.path.exists(p):
                img.paste(Image.open(p).convert("RGB"), (tx * TILE - lx0, ty * TILE - ly0))
    return np.array(img), (lx0 * d, ly0 * d)


def disk(r):
    r = max(1, int(round(r)))
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))


def area_mask(slug, p, point):
    x0, y0, x1, y1 = p["janela"]
    d = p.get("d", 4)
    rgb, (ox, oy) = read(slug, x0, y0, x1, y1, d)
    blur = p.get("blur", 3)
    if blur:
        rgb = cv2.GaussianBlur(rgb, (0, 0), blur)
    lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(np.float32)
    sx, sy = p.get("seed", point)
    cx, cy = int((sx - ox) / d), int((sy - oy) / d)
    r = 2
    ref = lab[max(0, cy - r): cy + r + 1, max(0, cx - r): cx + r + 1].reshape(-1, 3).mean(0)
    dist = np.linalg.norm(lab - ref, axis=2)
    mask = (dist < p.get("tol", 18)).astype(np.uint8)
    if p.get("abrir"):
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, disk(p["abrir"]))
    if p.get("fechar"):
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, disk(p["fechar"]))
    n, labels = cv2.connectedComponents(mask)
    lab_id = labels[min(cy, labels.shape[0] - 1), min(cx, labels.shape[1] - 1)]
    if lab_id == 0:
        raise SystemExit(f"semente fora da área: {p}")
    mask = (labels == lab_id).astype(np.uint8)
    if p.get("encher", True):
        # Preenche os furos pequenos (núcleos, luzes de capilar dentro da área).
        inv = 1 - mask
        n2, lab2, stats, _ = cv2.connectedComponentsWithStats(inv)
        limit = p.get("furo_max", 0.02) * mask.size
        for i in range(1, n2):
            x, y, w, h, a = stats[i]
            touches = x == 0 or y == 0 or x + w == mask.shape[1] or y + h == mask.shape[0]
            if not touches and a < limit:
                mask[lab2 == i] = 1
    return mask, (ox, oy), d


def dark_mask(slug, p, point):
    x0, y0, x1, y1 = p["janela"]
    d = p.get("d", 1)
    rgb, (ox, oy) = read(slug, x0, y0, x1, y1, d)
    sm = cv2.GaussianBlur(rgb, (0, 0), p.get("blur", 1)).astype(np.int16)
    gray = sm.mean(axis=2)
    # Hematoxilina: azul-arroxeado (B acima de R) e escuro. A eosina das
    # fibras é escura também, mas puxa para o vermelho — fica de fora.
    mask = ((sm[..., 2] - sm[..., 0] > p.get("azul", 0)) & (gray < p.get("limiar", 130))).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, disk(p.get("fechar", 2)))
    n, labels, stats, cents = cv2.connectedComponentsWithStats(mask)
    sx, sy = p.get("seed", point)
    cx, cy = (sx - ox) / d, (sy - oy) / d
    best = min(range(1, n), key=lambda i: math.hypot(cents[i][0] - cx, cents[i][1] - cy))
    return (labels == best).astype(np.uint8), (ox, oy), d


def ellipse(cx, cy, rx, ry, ang_deg, n):
    a = math.radians(ang_deg)
    out = []
    for t in np.linspace(0, 2 * math.pi, n, endpoint=False):
        x, y = rx * math.cos(t), ry * math.sin(t)
        out.append([int(round(cx + x * math.cos(a) - y * math.sin(a))), int(round(cy + x * math.sin(a) + y * math.cos(a)))])
    return out


def rings_from(mask, origin, d, eps):
    contours, hier = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    if not contours:
        raise SystemExit("nenhum contorno")
    hier = hier[0]
    outer = max((i for i in range(len(contours)) if hier[i][3] == -1), key=lambda i: cv2.contourArea(contours[i]))
    keep = [outer] + [
        i for i in range(len(contours))
        if hier[i][3] == outer and cv2.contourArea(contours[i]) > 0.01 * cv2.contourArea(contours[outer])
    ]
    ox, oy = origin
    rings = []
    for i in keep:
        c = cv2.approxPolyDP(contours[i], eps, True).reshape(-1, 2)
        rings.append([[int(round(ox + (x + 0.5) * d)), int(round(oy + (y + 0.5) * d))] for x, y in c])
    return rings


def build(slug, s):
    kind = s["tipo"]
    point = (s["x"], s["y"])
    eps = s.get("eps", 1.2)
    if kind == "poligono":
        return [s["pontos"]]
    if kind == "circulo":
        cx, cy, r = s["centro"][0], s["centro"][1], s["raio"]
        return [ellipse(cx, cy, r, r, 0, 24)]
    if kind == "elipse":
        (cx, cy), (rx, ry) = s["centro"], s["raios"]
        return [ellipse(cx, cy, rx, ry, s.get("ang", 0), 40)]
    if kind == "anel":
        # A bainha em volta de uma elipse: de `dentro` px para dentro da borda
        # até `fora` px para fora.
        (cx, cy), (rx, ry) = s["centro"], s["raios"]
        a, out_, in_ = s.get("ang", 0), s["fora"], s.get("dentro", 0)
        return [
            ellipse(cx, cy, rx + out_, ry + out_, a, 48),
            ellipse(cx, cy, rx - in_, ry - in_, a, 48),
        ]
    if kind == "linha":
        # Uma camada: a linha do meio dela e a espessura, em px cheios.
        pts = np.array(s["linha"], np.float64)
        w = s["largura"]
        d = max(1, 2 ** int(math.floor(math.log2(max(1, w / 6)))))
        x0, y0 = pts.min(0) - w
        x1, y1 = pts.max(0) + w
        mask = np.zeros((int((y1 - y0) / d) + 2, int((x1 - x0) / d) + 2), np.uint8)
        poly = ((pts - [x0, y0]) / d).round().astype(np.int32)
        cv2.polylines(mask, [poly], False, 1, max(1, int(round(w / d))), cv2.LINE_AA)
        return rings_from(mask, (x0, y0), d, eps)
    if kind == "area":
        mask, origin, d = area_mask(slug, s, point)
        return rings_from(mask, origin, d, eps)
    if kind == "escura":
        mask, origin, d = dark_mask(slug, s, point)
        return rings_from(mask, origin, d, eps)
    if kind == "faixa":
        base = dict(s["base"])
        mask, origin, d = area_mask(slug, base, point)
        pad = int(math.ceil(s["fora"] / d)) + 2
        mask = cv2.copyMakeBorder(mask, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=0)
        outer = cv2.dilate(mask, disk(s["fora"] / d))
        inner = cv2.erode(mask, disk(s["dentro"] / d)) if s.get("dentro") else mask
        band = outer & (1 - inner)
        ox, oy = origin
        return rings_from(band, (ox - pad * d, oy - pad * d), d, eps)
    raise SystemExit(f"tipo desconhecido: {kind}")


def contains(rings, x, y):
    """O ponto está dentro (par-ímpar: dentro do anel externo, fora dos furos)."""
    inside = False
    for ring in rings:
        n = len(ring)
        for i in range(n):
            x1, y1 = ring[i]
            x2, y2 = ring[(i + 1) % n]
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
                inside = not inside
    return inside


def overlay(slug, sid, out):
    spec = json.load(open(SPEC, encoding="utf8"))[slug][sid]
    rings = json.load(open(OUT, encoding="utf8"))[slug][sid]
    xs = [p[0] for r in rings for p in r]
    ys = [p[1] for r in rings for p in r]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    m = max(w, h) * 0.35 + 60
    x0, y0, x1, y1 = int(min(xs) - m), int(min(ys) - m), int(max(xs) + m), int(max(ys) + m)
    span = max(x1 - x0, y1 - y0)
    d = 2 ** max(0, int(math.floor(math.log2(span / 700))))
    rgb, (ox, oy) = read(slug, max(0, x0), max(0, y0), x1, y1, d)
    img = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    fill = img.copy()
    pts = [np.array([[(x - ox) / d, (y - oy) / d] for x, y in r], np.int32) for r in rings]
    cv2.fillPoly(fill, pts, (82, 181, 226))
    img = cv2.addWeighted(fill, 0.35, img, 0.65, 0)
    cv2.polylines(img, pts, True, (30, 120, 200), 2)
    cv2.circle(img, (int((spec["x"] - ox) / d), int((spec["y"] - oy) / d)), 4, (0, 0, 255), -1)
    cv2.putText(img, f"{slug}/{sid}", (6, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 0, 0), 1)
    cv2.imwrite(out, img)


def main():
    args = sys.argv[1:]
    if args and args[0] == "--ver":
        overlay(args[1], args[2], args[3] if len(args) > 3 else "ver.png")
        return
    spec = json.load(open(SPEC, encoding="utf8"))
    out = json.load(open(OUT, encoding="utf8")) if os.path.exists(OUT) else {}
    for slug, items in spec.items():
        if args and slug not in args:
            continue
        out.setdefault(slug, {})
        for sid, s in items.items():
            rings = build(slug, s)
            ok = contains(rings, s["x"], s["y"])
            out[slug][sid] = rings
            print(f"{slug}/{sid}: {sum(len(r) for r in rings)} pontos, {len(rings)} anel(is){'' if ok else '  !! o ponto da seta ficou FORA'}")
    with open(OUT, "w", encoding="utf8") as f:
        json.dump(out, f, separators=(",", ":"))
        f.write("\n")


if __name__ == "__main__":
    main()
