"""Negrito e itálico das palavras de um PDF com fontes Type3 (sem informação de estilo).

Renderiza a página em tons de cinza e mede, em cada palavra:
  - traço: a mediana do comprimento das faixas horizontais de tinta (a
    espessura das hastes), em relação à altura da letra — o negrito tem
    haste ~1,6x mais grossa;
  - inclinação: o cisalhamento que deixa o perfil de colunas mais nítido —
    no itálico, as hastes ficam verticais quando se desfaz a inclinação.
"""
import numpy as np

SCALE = 5.0
SHEARS = (0.0, 0.1, 0.2, 0.27)


def render(page, fitz):
    pix = page.get_pixmap(matrix=fitz.Matrix(SCALE, SCALE), colorspace=fitz.csGRAY)
    return np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width)


def crop(img, box, pad=1):
    x0, y0, x1, y1 = (int(round(v * SCALE)) for v in box)
    return img[max(0, y0 - pad):y1 + pad, max(0, x0 - pad):x1 + pad]


def stroke(dark):
    """Mediana das faixas horizontais de tinta (px)."""
    runs = []
    for row in dark:
        if not row.any():
            continue
        d = np.diff(np.concatenate(([0], row.view(np.int8), [0])))
        starts, ends = np.where(d == 1)[0], np.where(d == -1)[0]
        runs.extend((ends - starts).tolist())
    return float(np.median(runs)) if runs else 0.0


def best_shear(dark):
    h, w = dark.shape
    best, best_score = 0.0, -1.0
    for s in SHEARS:
        cols = np.zeros(w + h, dtype=np.float64)
        for r in range(h):
            shift = int(round(s * (h - r)))
            xs = np.nonzero(dark[r])[0] - shift + h
            np.add.at(cols, xs, 1)
        score = float((cols ** 2).sum())
        if score > best_score:
            best, best_score = s, score
    return best


def word_style(img, box, color_dark=True):
    c = crop(img, box)
    if c.size == 0:
        return 0.0, 0.0
    dark = c < 140
    rows = np.where(dark.any(axis=1))[0]
    if len(rows) < 4:
        return 0.0, 0.0
    return stroke(dark), best_shear(dark[rows[0]:rows[-1] + 1])
