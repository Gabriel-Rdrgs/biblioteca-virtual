"""Acerta o ponto do rótulo de cada estrutura de uma lâmina.

O rótulo precisa cair dentro de uma peça da própria estrutura e, tocado,
escolher ela mesma — ou seja, não pode estar em cima de uma estrutura menor
(uma fibra marcada dentro do fascículo). Para cada estrutura cujo ponto
falha, procura, das maiores peças para as menores, o ponto mais fundo da
peça que não esteja coberto por nada menor. É o mesmo critério do toque no
app (structureAt: vale a menor peça que contém o ponto).

uso: python scripts/histologia/segmentar/rotulos.py <lâmina> [...]
"""
import json
import os
import sys

import cv2
import numpy as np
from scipy import ndimage as ndi

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402


def contains(piece, x, y):
    """Dentro de verdade: a pelo menos 1 px da borda (na borda, o app pode
    dizer fora — o teste par-ímpar não decide a linha)."""
    pt = (float(x), float(y))
    if cv2.pointPolygonTest(np.array(piece[0], np.float32), pt, True) < 1:
        return False
    return all(cv2.pointPolygonTest(np.array(h, np.float32), pt, True) < -1 for h in piece[1:])


def area(piece):
    a = abs(cv2.contourArea(np.array(piece[0], np.float32)))
    return a - sum(abs(cv2.contourArea(np.array(h, np.float32))) for h in piece[1:])


def chosen(contours, x, y):
    """O que o toque escolhe em (x, y): a menor peça que o contém."""
    best, best_a = None, float("inf")
    for sid, entry in contours.items():
        for p in entry["pieces"]:
            xs = [q[0] for q in p[0]]
            ys = [q[1] for q in p[0]]
            if not (min(xs) <= x <= max(xs) and min(ys) <= y <= max(ys)):
                continue
            if contains(p, x, y):
                a = area(p)
                if a < best_a:
                    best, best_a = sid, a
    return best


def deep_points(piece, k=60):
    """Pontos fundos da peça (longe da borda), do mais fundo para o menos — muitos,
    porque os mais fundos podem cair numa estrutura menor por cima (o corno
    sobre a substância cinzenta)."""
    xs = [q[0] for q in piece[0]]
    ys = [q[1] for q in piece[0]]
    x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys)
    s = max(1, int(max(x1 - x0, y1 - y0) / 400))
    w, h = (x1 - x0) // s + 3, (y1 - y0) // s + 3
    m = np.zeros((h, w), np.uint8)
    cv2.fillPoly(m, [((np.array(piece[0]) - [x0, y0]) // s + 1).astype(np.int32)], 1)
    for hole in piece[1:]:
        cv2.fillPoly(m, [((np.array(hole) - [x0, y0]) // s + 1).astype(np.int32)], 0)
    dist = ndi.distance_transform_edt(m)
    order = np.argsort(dist.ravel())[::-1][: k * 20 : 20]
    out = []
    for i in order:
        yy, xx = divmod(int(i), w)
        if dist[yy, xx] > 0:
            out.append((int(x0 + (xx - 1) * s), int(y0 + (yy - 1) * s)))
    return out


def fix(slug):
    contours = json.load(open(os.path.join(C.DATA, "contornos", f"{slug}.json"), encoding="utf8"))
    path = os.path.join(C.DATA, "laminas", f"{slug}.json")
    data = json.load(open(path, encoding="utf8"))
    changed = []
    for s in data["structures"]:
        entry = contours.get(s["id"])
        if not entry or not entry["pieces"]:
            continue
        if chosen(contours, s["x"], s["y"]) == s["id"]:
            continue
        for piece in sorted(entry["pieces"], key=area, reverse=True)[:30]:
            hit = next((pt for pt in deep_points(piece) if chosen(contours, *pt) == s["id"]), None)
            if hit:
                s["x"], s["y"] = hit
                changed.append(s["id"])
                break
    with open(path, "w", encoding="utf8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print(slug, "rótulos refeitos:", changed)


if __name__ == "__main__":
    for s in sys.argv[1:]:
        fix(s)
