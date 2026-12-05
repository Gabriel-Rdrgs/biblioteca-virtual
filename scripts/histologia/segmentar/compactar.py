"""Compacta os contornos de uma lâmina para caber no celular.

As estruturas de tecido (redes de conjuntivo, fascículos) saem da
segmentação com bordas serrilhadas no pixel e muitos pontos. Aqui cada
estrutura com mais pontos que o orçamento é redesenhada como máscara (a
4 px por pixel), suavizada (gaussiana de 1,5 px: tira o serrilhado, não a
forma) e refeita em polígono dentro do orçamento, com no máximo 6 µm de
desvio. Estruturas pequenas (núcleos, fibras de um campo) ficam como estão.

uso: python scripts/histologia/segmentar/compactar.py <lâmina> [...]
"""
import json
import os
import sys

import numpy as np
from skimage.filters import gaussian

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402

D = 4
BUDGET = 3000


def field_level(pieces, window=1000, max_fields=5):
    """Todas as peças cabem em poucas janelas pequenas: é estrutura de campo."""
    boxes = []
    for p in pieces:
        xs = [x for x, _ in p[0]]
        ys = [y for _, y in p[0]]
        if max(xs) - min(xs) > window or max(ys) - min(ys) > window:
            return False  # uma peça maior que um campo: é tecido
        cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
        for b in boxes:
            if abs(cx - b[0]) <= window and abs(cy - b[1]) <= window:
                break
        else:
            boxes.append((cx, cy))
            if len(boxes) > max_fields:
                return False
    return True


def compact(slug):
    path = os.path.join(C.DATA, "contornos", f"{slug}.json")
    data = json.load(open(path, encoding="utf8"))
    w, h = C.size(slug)
    shape = (-(-h // D), -(-w // D))
    before = os.path.getsize(path)
    for sid, entry in data.items():
        pts = sum(len(r) for p in entry["pieces"] for r in p)
        if pts <= BUDGET:
            continue
        # Estruturas de campo (fibras, núcleos marcados em 3–5 campos de 40×)
        # não cabem na grade de 2 µm: ficam como a segmentação fez.
        if field_level(entry["pieces"]):
            continue
        mask = C.polygon_mask(entry["pieces"], shape, D)
        smooth = gaussian(mask.astype(float), 1.5) > 0.5
        entry["pieces"] = C.fit(smooth, D, BUDGET, max_dev_um=6.0)
        if sum(len(r) for p in entry["pieces"] for r in p) > 3 * BUDGET:
            # Redes finas (o endomísio do coração): grade de 4 µm, até 10 µm de desvio.
            coarse = (-(-shape[0] // 2), -(-shape[1] // 2))
            m8 = gaussian(C.polygon_mask(entry["pieces"], coarse, 2 * D).astype(float), 1.5) > 0.5
            entry["pieces"] = C.fit(m8, 2 * D, 2 * BUDGET, max_dev_um=10.0)
        after = sum(len(r) for p in entry["pieces"] for r in p)
        print(f"  {sid}: {pts} -> {after} pontos")
    C.write_contours(slug, data)
    print(slug, before // 1024, "->", os.path.getsize(path) // 1024, "KB")


if __name__ == "__main__":
    for s in sys.argv[1:]:
        compact(s)
