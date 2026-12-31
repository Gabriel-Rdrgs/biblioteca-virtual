"""Gerador das sequências de sprites 2D da Embriologia (Dia 0 -> Dia 28), para tocar a 60 fps.

Como funciona (em 4 passos):
  1. Quadros-guia por código: cada quadro desenha as células na posição exata daquele instante
     (o espermatozoide avança, o blastômero se divide, a blastocele enche, a placa neural dobra).
  2. Pintura na GPU (Colab T4): ControlNet Canny + Stable Diffusion 1.5 pinta cada guia em estilo
     de ilustração médica, preso às bordas do guia (as células não mudam de lugar).
  3. Estabilização temporal: cada quadro pintado é misturado com o anterior alinhado por fluxo
     óptico, o que corta a "cintilação" de textura entre quadros vizinhos.
  4. Interpolação: entre dois quadros pintados vizinhos (que são quase iguais) criamos quadros
     intermediários por fluxo óptico. Aqui o fluxo funciona bem porque a diferença é pequena;
     o borrão antigo vinha de interpolar entre pranchas completamente diferentes.

Saídas (pasta --out-root/sprites):
  - <sequencia>.webp   folha de sprites (grade de COLS colunas, células CELL x CELL)
  - manifest.json      lista das sequências, dias que cobrem e geometria da folha
  - preview.png        contato com 6 quadros de cada sequência, para revisão visual

Uso no Colab (GPU T4):
    python gerar_sprites_sequencias.py
Uso local, sem GPU (só guias, para conferir a geometria):
    python gerar_sprites_sequencias.py --guides-only --out-root scratch/sprites --work scratch/work
"""

from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import time
from typing import Callable

import cv2
import numpy as np
from PIL import Image, ImageDraw

SIZE = 512
C = SIZE // 2
BG = (11, 16, 27)
TAU = math.tau
CELL = 320
COLS = 12
INTERP = 3  # 1 quadro pintado + 2 intermediários por intervalo

SEQUENCE_DAYS: dict[str, tuple[float, float]] = {
    "ovulacao-fecundacao": (0.0, 1.6),
    "clivagem": (1.6, 3.0),
    "morula-blastocisto": (3.0, 6.0),
    "implantacao": (6.0, 8.0),
    "disco-bilaminar": (8.0, 14.5),
    "gastrulacao": (14.5, 21.0),
    "neurulacao": (21.0, 28.0),
}

# Paleta igual à do app (legenda de folhetos e estruturas).
PINK = (244, 114, 182)
PINK_LINE = (255, 228, 230)
BLUE = (96, 165, 250)
BLUE_LINE = (219, 234, 254)
EPI = (59, 130, 246)
HYPO = (245, 158, 11)
ENDO = (250, 204, 21)
MESO = (239, 68, 68)
CREST = (168, 85, 247)
GOLD = (234, 179, 8)
CYAN = (125, 211, 252)
FLUID = (28, 118, 178)
PEACH = (253, 186, 116)
SURF_ECTO = (147, 197, 253)


# --------------------------------------------------------------------------------------
# Utilitários
# --------------------------------------------------------------------------------------
def ease(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def seg(p: float, a: float, b: float) -> float:
    return ease((p - a) / (b - a))


def mix(c1: tuple[int, int, int], c2: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(int(round(lerp(a, b, t))) for a, b in zip(c1, c2))  # type: ignore[return-value]


def canvas() -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = Image.new("RGB", (SIZE, SIZE), BG)
    return img, ImageDraw.Draw(img)


def rot_ellipse(d, cx, cy, rx, ry, ang, fill, outline=None, width=2, n=30):
    """Elipse girada (o PIL não gira elipses). rx fica ao longo do ângulo `ang`."""
    ca, sa = math.cos(ang), math.sin(ang)
    pts = []
    for i in range(n):
        t = i / n * TAU
        x, y = rx * math.cos(t), ry * math.sin(t)
        pts.append((cx + x * ca - y * sa, cy + x * sa + y * ca))
    d.polygon(pts, fill=fill, outline=outline, width=width)


def cell(d, x, y, r, fill, outline, nucleus, ry=None, ang=0.0, nuc=True):
    ry = r if ry is None else ry
    rot_ellipse(d, x, y, r, ry, ang, fill, outline, 3)
    if nuc:
        nr = max(3.0, min(r, ry) * 0.34)
        d.ellipse([x - nr, y - nr, x + nr, y + nr], fill=nucleus)


def circle(d, x, y, r, fill=None, outline=None, width=1):
    d.ellipse([x - r, y - r, x + r, y + r], fill=fill, outline=outline, width=width)


ZP_R = 180
OOC_R = 152


def zona(d, color=GOLD, width=14):
    circle(d, C, C, ZP_R, outline=color, width=width)


def perivitelline(d):
    circle(d, C, C, 172, fill=(24, 22, 40))


# --------------------------------------------------------------------------------------
# 1) Ovulação -> Fecundação (Dia 0 -> 1,6)
# --------------------------------------------------------------------------------------
def sperm(d, hx, hy, ang, phase):
    dx, dy = math.cos(ang), math.sin(ang)
    px, py = -dy, dx
    pts = []
    for i in range(16):
        s = i / 15
        dist = 12 + s * 120
        lat = math.sin(phase - s * 7.0) * (2 + s * 13)
        pts.append((hx - dx * dist + px * lat, hy - dy * dist + py * lat))
    d.line(pts, fill=(226, 232, 240), width=3, joint="curve")
    d.line(pts[:3], fill=(217, 119, 6), width=6)
    rot_ellipse(d, hx, hy, 13, 8, ang, (203, 213, 225), (241, 245, 249), 2)
    rot_ellipse(d, hx + dx * 6, hy + dy * 6, 6, 6, ang, (253, 230, 138), None)


def guide_ovulacao_fecundacao(p: float) -> Image.Image:
    img, d = canvas()
    phase = p * 44.0
    # Corona radiata: abre passagem onde o espermatozoide entra e dispersa no fim.
    for i in range(22):
        a = i / 22 * TAU + 0.07
        wrap = math.atan2(math.sin(a), math.cos(a))
        push = 26 * seg(p, 0.2, 0.42) if abs(wrap) < 0.3 else 0.0
        r = 210 + push + 14 * seg(p, 0.7, 1.0)
        cell(d, C + math.cos(a) * r, C + math.sin(a) * r, 20, (216, 180, 254), (243, 232, 255), (88, 28, 135), ry=15, ang=a)
    perivitelline(d)
    hardened = seg(p, 0.5, 0.7)
    zona(d, color=mix(GOLD, (253, 224, 71), hardened))
    circle(d, C, C, OOC_R, fill=PEACH, outline=(234, 88, 12), width=3)
    # Grânulos corticais na borda do oócito (somem após a reação cortical).
    if p < 0.5:
        for k in range(28):
            a = k / 28 * TAU
            circle(d, C + math.cos(a) * 142, C + math.sin(a) * 142, 3, fill=(254, 240, 138))
    # Corpúsculos polares no espaço perivitelino.
    circle(d, C, C - 162, 8, fill=(252, 211, 77), outline=(255, 255, 255), width=2)
    if p > 0.55:
        circle(d, C + 20, C - 160, 7, fill=(252, 211, 77), outline=(255, 255, 255), width=2)
    # Espermatozoides: o vencedor (ângulo 0) entra; os outros param na corona e recuam.
    for i, a in enumerate([-0.62, -0.32, 0.0, 0.3, 0.58, 0.86]):
        if i == 2:
            if p < 0.3:
                r = lerp(330, 194, ease(p / 0.3))
            elif p < 0.46:
                r = lerp(194, 150, seg(p, 0.3, 0.46))
            else:
                continue
        else:
            r = lerp(345 + i * 6, 226 + (i % 2) * 10, seg(p, 0.0, 0.34)) + 14 * seg(p, 0.52, 0.72)
        sperm(d, C + math.cos(a) * r, C + math.sin(a) * r, a + math.pi, phase + i * 1.7)
    # Fuso da meiose II até o oócito concluir a divisão.
    if p < 0.5:
        for k in range(5):
            x = C - 16 + k * 8
            d.line([(x, C - 118), (x, C - 104)], fill=(126, 34, 206), width=4)
    fuse = seg(p, 0.62, 0.9)
    if 0.5 <= p < 0.93:
        cell(d, lerp(C - 42, C - 17, fuse), lerp(C + 8, C, fuse), 24, (251, 113, 133), (255, 228, 230), (136, 19, 55))
    if 0.55 <= p < 0.93:
        cell(d, lerp(C + 72, C + 17, fuse), C, 24, BLUE, BLUE_LINE, (30, 58, 138))
    if p >= 0.93:
        cell(d, C, C, 32, (192, 132, 252), (243, 232, 255), (88, 28, 135))
    cr = seg(p, 0.45, 0.68)
    if 0.02 < cr < 0.98:
        circle(d, C, C, lerp(150, 168, cr), outline=CYAN, width=6)
    return img


# --------------------------------------------------------------------------------------
# 2) Clivagem 1 -> 2 -> 4 -> 8 -> 16 (Dia 1,6 -> 3,0), volume total constante
# --------------------------------------------------------------------------------------
def _cleavage_levels():
    R = 128
    l0 = [(0.0, 0.0)]
    l1 = [(-0.5, 0.0), (0.5, 0.0)]
    l2 = [(-0.5, -0.45), (-0.5, 0.45), (0.5, -0.45), (0.5, 0.45)]
    p1, p2 = [0, 0], [0, 0, 1, 1]
    l3, p3 = [], []
    for j, (x, y) in enumerate(l2):
        th = math.atan2(y, x)
        for s in (-1, 1):
            a = th + s * math.radians(22.5)
            l3.append((0.58 * math.cos(a), 0.58 * math.sin(a)))
            p3.append(j)
    l4, p4 = [], []
    for j, (x, y) in enumerate(l3):
        th = math.atan2(y, x)
        if j % 2 == 0:
            for s in (-1, 1):
                a = th + s * math.radians(11.25)
                l4.append((0.76 * math.cos(a), 0.76 * math.sin(a)))
                p4.append(j)
        else:
            l4.append((0.76 * math.cos(th), 0.76 * math.sin(th)))
            p4.append(j)
            l4.append((0.30 * math.cos(th), 0.30 * math.sin(th)))
            p4.append(j)
    levels = [[(C + x * R, C + y * R) for x, y in lv] for lv in (l0, l1, l2, l3, l4)]
    return levels, [None, p1, p2, p3, p4]


CLEAV_LEVELS, CLEAV_PARENTS = _cleavage_levels()
CLEAV_RADII = [122.0 / (2 ** (lv / 3)) * (0.92 if lv >= 3 else 1.0) for lv in range(5)]
CLEAV_WINDOWS = [(0.05, 0.27), (0.29, 0.51), (0.53, 0.74), (0.76, 0.95)]


def guide_clivagem(p: float) -> Image.Image:
    img, d = canvas()
    perivitelline(d)
    zona(d)
    circle(d, C, C - 162, 8, fill=(252, 211, 77), outline=(255, 255, 255), width=2)
    if p < CLEAV_WINDOWS[0][0]:
        cells = [(CLEAV_LEVELS[0][0], CLEAV_RADII[0])]
        level = 0
    else:
        k, t = 0, 1.0
        for idx, (a, b) in enumerate(CLEAV_WINDOWS):
            if p >= a:
                k, t = idx, seg(p, a, b)
        level = k + 1
        cells = []
        for idx, pos in enumerate(CLEAV_LEVELS[level]):
            parent = CLEAV_LEVELS[level - 1][CLEAV_PARENTS[level][idx]]
            # Filhas nascem sobrepostas (sulco de clivagem) e se afastam.
            x = lerp(parent[0], pos[0], ease(t))
            y = lerp(parent[1], pos[1], ease(t))
            r = lerp(CLEAV_RADII[level - 1] * 0.8, CLEAV_RADII[level], ease(t))
            cells.append(((x, y), r))
    polar = seg(p, 0.86, 1.0) if level == 4 else 0.0
    cells.sort(key=lambda c: -math.hypot(c[0][0] - C, c[0][1] - C))
    for (x, y), r in cells:
        inner = math.hypot(x - C, y - C) < 0.5 * 128
        target = BLUE if inner else PINK
        fill = mix(PEACH, target, polar)
        line = mix((255, 237, 213), BLUE_LINE if inner else PINK_LINE, polar)
        cell(d, x, y, r, fill, line, (124, 45, 18))
    return img


# --------------------------------------------------------------------------------------
# 3) Mórula -> Blastocisto (Dia 3 -> 6)
# --------------------------------------------------------------------------------------
def guide_morula_blastocisto(p: float) -> Image.Image:
    img, d = canvas()
    compact = seg(p, 0.0, 0.28)
    cavit = seg(p, 0.24, 0.96)
    perivitelline(d)
    zona(d)
    pockets = seg(p, 0.2, 0.42) * (1 - seg(p, 0.42, 0.6))
    if pockets > 0.02:
        gather = seg(p, 0.35, 0.58)
        for k in range(6):
            a = k / 6 * TAU + 0.4
            rr = lerp(76, 30, gather)
            circle(d, C + math.cos(a) * rr, C + 18 + math.sin(a) * rr, 10 * pockets + 3, fill=FLUID, outline=CYAN, width=2)
    if cavit > 0.02:
        br = lerp(16, 114, cavit)
        by = C + lerp(9, 34, cavit)
        circle(d, C, by, br, fill=FLUID, outline=CYAN, width=4)
    for i in range(16):
        a = i / 16 * TAU
        rd = lerp(114, 148, cavit) * lerp(1.04, 0.95, compact * (1 - cavit))
        cell(d, C + math.cos(a) * rd, C + math.sin(a) * rd, lerp(24, 30, cavit), PINK, PINK_LINE, (131, 24, 67),
             ry=lerp(24, 13, cavit), ang=a + math.pi / 2)
    for i in range(9):
        if i == 8:
            mx, my = C, C
        else:
            a = i / 8 * TAU + 0.3
            rr = 62 * lerp(1.0, 0.85, compact)
            mx, my = C + math.cos(a) * rr, C + math.sin(a) * rr
        ix = C + ((i % 3) - 1) * 30
        iy = C - 100 + (i // 3) * 24
        cell(d, lerp(mx, ix, cavit), lerp(my, iy, cavit), lerp(24, 20, cavit), BLUE, BLUE_LINE, (30, 58, 138))
    return img


# --------------------------------------------------------------------------------------
# 4) Implantação (Dia 6 -> 8): endométrio em cima, polo embrionário encostando nele
# --------------------------------------------------------------------------------------
def _surface_y(x: float) -> float:
    return 150 + 9 * math.sin(x / 58.0)


def guide_implantacao(p: float) -> Image.Image:
    img, d = canvas()
    inv = seg(p, 0.14, 0.92)
    cy = lerp(330, 258, seg(p, 0.0, 0.62))
    R = 118
    # Endométrio (estroma) com glândulas e vasos.
    surf = [(x, _surface_y(x)) for x in range(SIZE, -1, -16)]
    d.polygon([(0, 0), (SIZE, 0)] + surf, fill=(150, 45, 75))
    for gx in (64, 150, 362, 448):
        rot_ellipse(d, gx, 70, 52, 13, math.pi / 2, (110, 20, 50), (251, 207, 232), 3)
    for vx, vy, vr in ((110, 40, 11), (205, 92, 9), (300, 34, 12), (410, 110, 10), (30, 118, 8), (480, 40, 9)):
        circle(d, vx, vy, vr, fill=(220, 38, 38), outline=(254, 202, 202), width=2)
    gap = 20 + inv * 112
    for x in range(8, SIZE, 18):
        if abs(x - C) < gap:
            continue
        y = _surface_y(x)
        d.rectangle([x - 8, y - 14, x + 8, y], fill=(251, 113, 133), outline=(255, 228, 230))
    # Sinciciotrofoblasto: massa multinucleada com projeções digitiformes invadindo o endométrio.
    top = cy - R
    if inv > 0.01:
        base = []
        for k in range(15):
            a = math.radians(lerp(198, 342, k / 14))
            base.append((C + math.cos(a) * (R + 10), cy + math.sin(a) * (R + 10)))
        fingers = []
        for k in range(9, -1, -1):
            x = C - 126 + k * 28
            tip = top - inv * (46 + 34 * abs(math.sin(k * 1.7)))
            valley = top - inv * 16
            fingers.append((x + 14, valley))
            fingers.append((x, tip))
        d.polygon(base + fingers, fill=(190, 24, 93), outline=(251, 207, 232), width=3)
        for k in range(10):
            x = C - 112 + k * 25
            circle(d, x, top - inv * 10, 3.5, fill=(80, 7, 36))
            circle(d, x + 6, top - inv * (28 + 12 * abs(math.sin(k))), 3.5, fill=(80, 7, 36))
        lac = seg(p, 0.5, 0.85)
        if lac > 0.02:
            for k in (1, 3, 5, 7):
                lx = C - 126 + k * 28 + 14
                ly = top - inv * 30
                rot_ellipse(d, lx, ly, 10 * lac + 1, 7 * lac + 1, 0, (127, 29, 29), (254, 202, 202), 2)
                if p > 0.72:
                    circle(d, lx - 3, ly, 2.5, fill=(239, 68, 68))
                    circle(d, lx + 3, ly + 1, 2.5, fill=(239, 68, 68))
    # Zona pelúcida rompendo (eclosão) no começo.
    hatch = seg(p, 0.0, 0.16)
    if hatch < 0.98:
        g = lerp(24, 360, hatch)
        d.arc([C - R - 18, cy - R - 18, C + R + 18, cy + R + 18], start=90 + g / 2, end=450 - g / 2, fill=GOLD, width=10)
    # Blastocele + citotrofoblasto.
    circle(d, C, cy + 6, R - 20, fill=(20, 90, 140), outline=CYAN, width=3)
    for i in range(18):
        a = i / 18 * TAU
        cell(d, C + math.cos(a) * R, cy + math.sin(a) * R, 22, PINK, PINK_LINE, (131, 24, 67), ry=12, ang=a + math.pi / 2)
    # Massa celular interna -> disco bilaminar (epiblasto + hipoblasto) e cavidade amniótica.
    if p < 0.52:
        for k, (ox, oy) in enumerate(((-36, 0), (-12, -6), (12, -6), (36, 0), (-24, 20), (0, 16), (24, 20))):
            cell(d, C + ox, top + 40 + oy, 15, BLUE, BLUE_LINE, (30, 58, 138))
    else:
        for k in range(7):
            x = C - 54 + k * 18
            cell(d, x, top + 44, 7, EPI, BLUE_LINE, (23, 37, 84), ry=15)
            d.rectangle([x - 8, top + 60, x + 8, top + 74], fill=HYPO, outline=(254, 243, 199))
        amn = seg(p, 0.66, 0.95)
        if amn > 0.02:
            rot_ellipse(d, C, top + 22, 46 * amn + 2, 9 * amn + 1, 0, (14, 45, 70), (56, 189, 248), 3)
    return img


# --------------------------------------------------------------------------------------
# 5) Disco bilaminar e anexos (Dia 8 -> 14,5)
# --------------------------------------------------------------------------------------
def guide_disco_bilaminar(p: float) -> Image.Image:
    img, d = canvas()
    a = seg(p, 0.0, 0.45)
    sec = seg(p, 0.55, 0.85)
    villi = seg(p, 0.1, 0.7)
    for k in range(26):
        ang = k / 26 * TAU
        circle(d, C + math.cos(ang) * 234, C + math.sin(ang) * 234, 4 + 6 * villi, fill=PINK, outline=PINK_LINE, width=2)
    circle(d, C, C, 225, outline=PINK, width=10)
    meso = seg(p, 0.3, 0.6)
    if meso > 0.02:
        circle(d, C, C, 210, outline=(248, 113, 113), width=int(2 + 3 * meso))
    if p > 0.4:
        stalk = seg(p, 0.4, 0.7)
        d.rectangle([C - 13, C - 218, C + 13, C - 218 + 130 * stalk], fill=(248, 113, 113))
    # Saco vitelino (primário -> secundário) e cisto exocelômico.
    yrx = lerp(140, 95, sec)
    yry = lerp(90, 62, sec)
    circle_box = [C - yrx, C + 24, C + yrx, C + 24 + 2 * yry]
    d.ellipse(circle_box, fill=(60, 45, 10), outline=(251, 191, 36), width=5)
    if p > 0.65:
        cyst = seg(p, 0.65, 0.95)
        circle(d, C, C + 196, 10 + 16 * cyst, fill=(60, 45, 10), outline=(251, 191, 36), width=4)
    # Cavidade amniótica acima do epiblasto.
    d.ellipse([C - 130, C - 30 - 2 * lerp(14, 70, a), C + 130, C - 28], fill=(14, 45, 70), outline=(56, 189, 248), width=5)
    # Disco: epiblasto (colunar) e hipoblasto (cúbico).
    for k in range(14):
        x = C - 120 + k * 18.5
        cell(d, x, C - 10, 8, EPI, BLUE_LINE, (23, 37, 84), ry=17)
        d.rectangle([x - 8, C + 8, x + 8, C + 24], fill=HYPO, outline=(254, 243, 199))
    return img


# --------------------------------------------------------------------------------------
# 6) Gastrulação (Dia 14,5 -> 21): corte transversal do disco
# --------------------------------------------------------------------------------------
EPI_Y, ENDO_Y, MESO_Y = 190, 262, 226


def _groove(x: float, depth: float) -> float:
    return depth * math.exp(-((x - C) / 30.0) ** 2)


def guide_gastrulacao(p: float) -> Image.Image:
    img, d = canvas()
    depth = 22 * seg(p, 0.0, 0.2)
    xs = [60 + k * (392 / 19) for k in range(20)]
    reach1 = 205 * seg(p, 0.22, 0.55)
    # Linha de endoderma/hipoblasto.
    for x in xs:
        replaced = abs(x - C) < reach1
        push = 0.0 if replaced else 18 * seg(p, 0.22, 0.55) * (1 if x > C else -1)
        color = ENDO if replaced else HYPO
        d.rectangle([x + push - 9, ENDO_Y - 9, x + push + 9, ENDO_Y + 9], fill=color, outline=(254, 243, 199))
    # 2ª onda: mesoderma espalhando entre as camadas.
    reach2 = int(9 * seg(p, 0.5, 0.95))
    for k in range(1, reach2 + 1):
        for s in (-1, 1):
            x = C + s * k * 22
            pts = []
            for j in range(10):
                ang = j / 10 * TAU
                rr = 11 if j % 2 == 0 else 6
                pts.append((x + math.cos(ang) * rr, MESO_Y + math.sin(ang) * rr * 0.8))
            d.polygon(pts, fill=MESO, outline=(254, 202, 202), width=2)
    # Células em trânsito pela linha primitiva (transição epitélio-mesênquima).
    for i in range(6):
        t0 = 0.22 + i * 0.06
        u = seg(p, t0, t0 + 0.2)
        if u <= 0.0 or u >= 1.0:
            continue
        s = -1 if i % 2 == 0 else 1
        target_y = ENDO_Y if i < 3 else MESO_Y
        if u < 0.4:
            k = u / 0.4
            x, y = lerp(C + s * 80, C + s * 6, k), EPI_Y + 6
        elif u < 0.7:
            k = (u - 0.4) / 0.3
            x, y = C + s * 6, lerp(EPI_Y + 18, target_y, k)
        else:
            k = (u - 0.7) / 0.3
            x, y = C + s * lerp(6, 70, k), target_y
        circle(d, x, y, 8, fill=ENDO if i < 3 else MESO, outline=(255, 255, 255), width=2)
    # Epiblasto colunar com o sulco primitivo no meio.
    for x in xs:
        y = EPI_Y + _groove(x, depth)
        cell(d, x, y, 8, EPI, BLUE_LINE, (23, 37, 84), ry=19)
    return img


# --------------------------------------------------------------------------------------
# 7) Neurulação (Dia 21 -> 28): corte transversal
# --------------------------------------------------------------------------------------
def guide_neurulacao(p: float) -> Image.Image:
    img, d = canvas()
    f = seg(p, 0.18, 0.8)
    g = seg(p, 0.45, 0.9)
    fold = seg(p, 0.6, 1.0)
    tube_cy = lerp(170, 200, f)
    # Endoderma -> intestino primitivo.
    for k in range(22):
        u = k / 21 - 0.5
        fx, fy = C + u * 430, 330
        if abs(u) < 0.28:
            ang = -math.pi / 2 + (u / 0.28) * math.pi
            tx, ty = C + math.cos(ang + math.pi) * 34, 364 + math.sin(ang + math.pi) * 34
        else:
            tx, ty = C + u * 430 * lerp(1, 0.86, fold), 330 + 6 * fold
        d.rectangle([lerp(fx, tx, fold) - 9, lerp(fy, ty, fold) - 9, lerp(fx, tx, fold) + 9, lerp(fy, ty, fold) + 9],
                    fill=ENDO, outline=(254, 243, 199))
    # Mesoderma lateral (somático/esplâncnico) e intermediário.
    split = seg(p, 0.4, 0.8)
    for s in (-1, 1):
        x0, x1 = C + s * 196, C + s * 252
        d.rectangle([min(x0, x1), 270 - 10 * split, max(x0, x1), 280 - 10 * split], fill=(251, 113, 133))
        d.rectangle([min(x0, x1), 288 + 10 * split, max(x0, x1), 298 + 10 * split], fill=(251, 113, 133))
        rot_ellipse(d, C + s * 172, 282, 16, 12, 0, (251, 113, 133), (255, 228, 230), 2)
        som = seg(p, 0.3, 0.6)
        sx = C + s * 112
        if som < 0.5:
            rot_ellipse(d, sx, 272, 50, 32, 0, None, (248, 113, 113), 3)
            for j in range(6):
                circle(d, sx + math.cos(j) * 26, 272 + math.sin(j * 1.7) * 14, 5, fill=MESO)
        else:
            rr = lerp(30, 40, som)
            circle(d, sx, 272, rr, fill=MESO, outline=(254, 202, 202), width=3)
            for j in range(8):
                a = j / 8 * TAU
                circle(d, sx + math.cos(a) * rr * 0.6, 272 + math.sin(a) * rr * 0.6, 4, fill=(127, 29, 29))
    # Notocorda (indutora).
    circle(d, C, 262, 22, fill=GOLD, outline=(254, 249, 195), width=3)
    for j in range(5):
        a = j / 5 * TAU
        circle(d, C + math.cos(a) * 11, 262 + math.sin(a) * 11, 3, fill=(113, 63, 18))
    # Ectoderma superficial: começa lateral e fecha por cima do tubo.
    for s in (-1, 1):
        for j in range(8):
            fx, fy = C + s * (100 + j * 20.7), 170
            tx = C + s * (10 + j * 30)
            ty = tube_cy - 74 + (j * 30 / 245) ** 2 * 70
            x, y = lerp(fx, tx, g), lerp(fy, ty, g)
            cell(d, x, y, 10, SURF_ECTO, (239, 246, 255), (30, 64, 175), ry=8)
    # Placa neural -> sulco -> tubo neural.
    for i in range(14):
        u = i / 13 - 0.5
        flat_x, flat_y = C + u * 190, 170 + math.cos(u * math.pi) * 14 * f
        ang = math.pi / 2 - u * math.pi * 1.92
        circ_x, circ_y = C + math.cos(ang) * 48, tube_cy + math.sin(ang) * 48
        x, y = lerp(flat_x, circ_x, f), lerp(flat_y, circ_y, f)
        orient = lerp(math.pi / 2, ang, f)
        cell(d, x, y, 18, EPI, BLUE_LINE, (23, 37, 84), ry=8, ang=orient)
    # Crista neural destacando e migrando.
    for s in (-1, 1):
        for j in range(4):
            mig = seg(p, 0.74 + j * 0.04, 0.98)
            if p < 0.72:
                continue
            x = lerp(C + s * 18, C + s * (54 + j * 18), mig)
            y = lerp(tube_cy - 50, tube_cy - 18 + j * 15, mig)
            cell(d, x, y, 8, CREST, (243, 232, 255), (59, 7, 100))
    return img


GUIDES: dict[str, Callable[[float], Image.Image]] = {
    "ovulacao-fecundacao": guide_ovulacao_fecundacao,
    "clivagem": guide_clivagem,
    "morula-blastocisto": guide_morula_blastocisto,
    "implantacao": guide_implantacao,
    "disco-bilaminar": guide_disco_bilaminar,
    "gastrulacao": guide_gastrulacao,
    "neurulacao": guide_neurulacao,
}

BASE_PROMPT = (
    "high precision medical textbook embryology illustration, soft watercolor and gouache shading, "
    "organic translucent cells with visible nuclei, clean anatomical art, dark navy background, "
    "no text, no labels, "
)
PROMPTS = {
    "ovulacao-fecundacao": "human oocyte inside golden zona pellucida with lavender corona radiata cells, sperm cells with long tails swimming toward it, peach ooplasm, pink and blue pronuclei",
    "clivagem": "human embryo cleavage stage, rounded peach blastomeres dividing inside golden zona pellucida, visible nuclei",
    "morula-blastocisto": "morula becoming blastocyst, pink trophoblast cells, blue inner cell mass, luminous cyan blastocoel fluid, golden zona pellucida",
    "implantacao": "blastocyst implanting into uterine endometrium, magenta syncytiotrophoblast with finger-like projections and blood lacunae, pink cytotrophoblast cells, endometrial glands and vessels, blue epiblast, yellow hypoblast",
    "disco-bilaminar": "bilaminar embryonic disc, blue columnar epiblast, yellow cuboidal hypoblast, cyan amniotic cavity above, yellow yolk sac below, pink chorion with villi",
    "gastrulacao": "gastrulation cross-section, blue epiblast with primitive streak groove, cells migrating inward, red mesoderm between blue ectoderm and yellow endoderm",
    "neurulacao": "neurulation cross-section, blue neural plate folding into neural tube, purple neural crest cells, yellow notochord, red somites, yellow endoderm forming gut",
}
NEG_PROMPT = "text, letters, numbers, watermark, blurry, distorted, photo, photorealistic, messy, extra limbs"
SEEDS = {k: 20260410 + i * 97 for i, k in enumerate(GUIDES)}


# --------------------------------------------------------------------------------------
# Pintura (GPU), estabilização e interpolação
# --------------------------------------------------------------------------------------
def make_painter():
    import torch
    from diffusers import ControlNetModel, StableDiffusionControlNetImg2ImgPipeline, UniPCMultistepScheduler

    assert torch.cuda.is_available(), "Ative a GPU T4 no Colab."
    print("GPU:", torch.cuda.get_device_name(0))
    controlnet = ControlNetModel.from_pretrained("lllyasviel/sd-controlnet-canny", torch_dtype=torch.float16)
    pipe = None
    for repo in ("runwayml/stable-diffusion-v1-5", "stable-diffusion-v1-5/stable-diffusion-v1-5"):
        try:
            pipe = StableDiffusionControlNetImg2ImgPipeline.from_pretrained(
                repo, controlnet=controlnet, torch_dtype=torch.float16, safety_checker=None
            ).to("cuda")
            print("Modelo base:", repo)
            break
        except Exception as exc:  # noqa: BLE001 - tenta o espelho oficial
            print("Falhou", repo, exc)
    assert pipe is not None, "Não consegui baixar o Stable Diffusion 1.5."
    pipe.scheduler = UniPCMultistepScheduler.from_config(pipe.scheduler.config)
    pipe.enable_attention_slicing()
    pipe.set_progress_bar_config(disable=True)

    def paint(seq_id: str, guide: Image.Image) -> Image.Image:
        edges = cv2.Canny(np.array(guide), 60, 160)
        ctrl = Image.fromarray(np.stack([edges] * 3, axis=-1))
        gen = torch.Generator(device="cuda").manual_seed(SEEDS[seq_id])
        return pipe(
            prompt=BASE_PROMPT + PROMPTS[seq_id],
            negative_prompt=NEG_PROMPT,
            image=guide,
            control_image=ctrl,
            strength=0.55,
            controlnet_conditioning_scale=0.95,
            num_inference_steps=18,
            guidance_scale=7.0,
            generator=gen,
        ).images[0]

    return paint


_DIS = None


def _flow(a: np.ndarray, b: np.ndarray) -> np.ndarray:
    global _DIS
    if _DIS is None:
        _DIS = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    ga = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY)
    gb = cv2.cvtColor(b, cv2.COLOR_RGB2GRAY)
    return _DIS.calc(ga, gb, None)


def _warp(img: np.ndarray, flow: np.ndarray, scale: float) -> np.ndarray:
    h, w = img.shape[:2]
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    return cv2.remap(img, gx + flow[..., 0] * scale, gy + flow[..., 1] * scale,
                     interpolation=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def stabilize(frames: list[np.ndarray], keep: float = 0.7) -> list[np.ndarray]:
    out = [frames[0]]
    for cur in frames[1:]:
        prev = out[-1]
        aligned_prev = _warp(prev, _flow(cur, prev), 1.0)
        out.append(cv2.addWeighted(cur, keep, aligned_prev, 1.0 - keep, 0))
    return out


def interpolate(frames: list[np.ndarray], factor: int) -> list[np.ndarray]:
    out: list[np.ndarray] = []
    for a, b in zip(frames[:-1], frames[1:]):
        out.append(a)
        f_ab = _flow(a, b)
        f_ba = _flow(b, a)
        for s in range(1, factor):
            t = s / factor
            wa = _warp(a, f_ba, t)
            wb = _warp(b, f_ab, 1.0 - t)
            out.append(cv2.addWeighted(wa, 1.0 - t, wb, t, 0))
    out.append(frames[-1])
    return out


def build_sequence(seq_id: str, keys: int, work: str, paint) -> list[np.ndarray]:
    gdir = os.path.join(work, seq_id, "guides")
    pdir = os.path.join(work, seq_id, "painted")
    os.makedirs(gdir, exist_ok=True)
    os.makedirs(pdir, exist_ok=True)
    painted: list[np.ndarray] = []
    for k in range(keys):
        p = k / (keys - 1)
        guide = GUIDES[seq_id](p)
        guide.save(os.path.join(gdir, f"g_{k:03d}.png"))
        if paint is None:
            painted.append(np.array(guide))
            continue
        out_path = os.path.join(pdir, f"p_{k:03d}.png")
        if os.path.exists(out_path):  # retoma de onde parou
            painted.append(np.array(Image.open(out_path).convert("RGB")))
            continue
        img = paint(seq_id, guide)
        img.save(out_path)
        painted.append(np.array(img))
    if paint is not None:
        painted = stabilize(painted)
    return interpolate(painted, INTERP)


def pack_sheet(frames: list[np.ndarray], path: str) -> dict:
    rows = math.ceil(len(frames) / COLS)
    sheet = Image.new("RGB", (COLS * CELL, rows * CELL), BG)
    for i, fr in enumerate(frames):
        im = Image.fromarray(fr).resize((CELL, CELL), Image.Resampling.LANCZOS)
        sheet.paste(im, ((i % COLS) * CELL, (i // COLS) * CELL))
    sheet.save(path, "WEBP", quality=80, method=4)
    return {"frames": len(frames), "cols": COLS, "rows": rows, "cellWidth": CELL, "cellHeight": CELL}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-root", default="/content/atlas_sprites60")
    ap.add_argument("--work", default="/content/atlas_sprites60_work")
    ap.add_argument("--keys", type=int, default=36)
    ap.add_argument("--guides-only", action="store_true")
    ap.add_argument("--only", nargs="*", default=None)
    args = ap.parse_args()

    t0 = time.time()
    out_dir = os.path.join(args.out_root, "sprites")
    os.makedirs(out_dir, exist_ok=True)
    paint = None if args.guides_only else make_painter()

    manifest = {"version": 2, "fps": 60, "sequences": []}
    preview_rows = []
    for seq_id, (d0, d1) in SEQUENCE_DAYS.items():
        if args.only and seq_id not in args.only:
            continue
        ts = time.time()
        frames = build_sequence(seq_id, args.keys, args.work, paint)
        sheet_path = os.path.join(out_dir, f"{seq_id}.webp")
        geo = pack_sheet(frames, sheet_path)
        manifest["sequences"].append({
            "id": seq_id,
            "dayStart": d0,
            "dayEnd": d1,
            "sheetUrl": f"/assets/embriologia/sprites/{seq_id}.webp",
            **geo,
        })
        picks = [int(round(i * (len(frames) - 1) / 5)) for i in range(6)]
        preview_rows.append([frames[i] for i in picks])
        print(f"[{seq_id}] {geo['frames']} quadros, {os.path.getsize(sheet_path) // 1024} KB, {time.time() - ts:.0f}s", flush=True)

    with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2, ensure_ascii=False)

    thumb = 160
    prev = Image.new("RGB", (6 * thumb, len(preview_rows) * thumb), BG)
    for r, row in enumerate(preview_rows):
        for c, fr in enumerate(row):
            prev.paste(Image.fromarray(fr).resize((thumb, thumb), Image.Resampling.LANCZOS), (c * thumb, r * thumb))
    prev.save(os.path.join(args.out_root, "preview.png"))

    zip_base = os.path.join(os.path.dirname(os.path.abspath(args.out_root)), "embriologia_sprites_60fps")
    zip_path = shutil.make_archive(zip_base, "zip", root_dir=args.out_root, base_dir="sprites")
    total_kb = sum(os.path.getsize(os.path.join(out_dir, f)) for f in os.listdir(out_dir)) // 1024
    print(f"DONE sprites={total_kb}KB zip={os.path.getsize(zip_path) // 1024}KB tempo={time.time() - t0:.0f}s -> {zip_path}")


if __name__ == "__main__":
    main()
