"""Peças de segmentação que servem a várias lâminas (os músculos, os epitélios,
os conjuntivos). Cada lâmina tem uma receita curta que escolhe o que usar.

- `classify`: separa o tecido em classes (fibra, conjuntivo, ...) com um
  discriminante linear de várias classes, treinado em amostras de cada
  classe (máscaras dos contornos antigos, encolhidas para longe da borda).
  Depois suaviza a decisão (a vizinhança vota) e limpa com morfologia.
- `adipose`: os adipócitos (espaços brancos fechados por septos finos).
- `nuclei`: os núcleos de um campo de 40× (hematoxilina alta), separados por
  watershed.
- `bands`: as fibras de um campo, separadas pelas linhas claras finas entre
  elas (o endomísio) — o filtro de cristas (Sato) acha as linhas.
- `fields`: campos de 40× nos pontos mais fundos de uma máscara.
"""
import json
import os

import numpy as np
from scipy import ndimage as ndi
from skimage.feature import peak_local_max
from skimage.filters import gaussian, sato, threshold_otsu
from skimage.measure import regionprops
from skimage.morphology import closing, disk, erosion, opening, remove_small_holes, remove_small_objects
from skimage.segmentation import watershed

import comum as C


def legacy_mask(slug, sid, shape, d, shrink=0):
    """A máscara do contorno antigo de uma estrutura (tests/fixtures), no nível d."""
    fixture = json.load(open(os.path.join(C.REPO, "tests", "fixtures", "histologia-legado.json"), encoding="utf8"))
    slide = next(s for s in fixture if s["slug"] == slug)
    st = next(s for s in slide["structures"] if s["id"] == sid)
    m = C.polygon_mask([st["region"]], shape, d)
    return erosion(m, disk(shrink)) if shrink else m


def classify(feats, seeds, valid, smooth=3.0, names=("L", "A", "B", "H", "T")):
    """Discriminante linear de várias classes (covariância comum) → rótulo por pixel.

    seeds: {nome: máscara de amostra}. valid: onde classificar (o resto = -1).
    Devolve (rótulos, nomes na ordem dos rótulos)."""
    x = C.stack(feats, names)
    keys = list(seeds)
    means, cov = [], np.zeros((x.shape[-1],) * 2)
    for k in keys:
        s = x[seeds[k]]
        means.append(s.mean(0))
        cov += np.cov(s.T) * len(s)
    cov /= sum(seeds[k].sum() for k in keys)
    inv = np.linalg.inv(cov)
    scores = np.stack([x @ inv @ m - 0.5 * m @ inv @ m for m in means], -1)
    lab = np.argmax(scores, -1)
    # A vizinhança vota: suaviza o "um-quente" de cada classe e escolhe de novo.
    votes = np.stack([gaussian((lab == i).astype(float), smooth) for i in range(len(keys))], -1)
    out = np.argmax(votes, -1)
    out[~valid] = -1
    return out, keys


def clean(mask, um, open_r=2, min_um2=0, hole_um2=0):
    m = opening(mask, disk(open_r)) if open_r else mask
    if min_um2:
        m = remove_small_objects(m, max_size=int(min_um2 / um / um))
    if hole_um2:
        m = remove_small_holes(m, max_size=int(hole_um2 / um / um))
    return m


def tissue(f, white_l=82):
    white = gaussian(f["Lraw"], 2) > white_l
    return ~white, white


def adipose(f, um, exclude=None, cell_um2=(300, 80000), lobule_um2=40000, solidity=0.8, eccentricity=0.9):
    white = f["Lraw"] > 82
    env = ndi.binary_fill_holes(closing(remove_small_objects(~white, max_size=30), disk(int(60 / um))))
    cells, n = ndi.label(white & env)
    if not n:
        return np.zeros(white.shape, bool)
    # Adipócito: espaço branco redondo e cheio. Fendas alongadas (entre feixes,
    # retração do corte) não contam.
    good = [
        r.label
        for r in regionprops(cells)
        if cell_um2[0] <= r.area * um * um <= cell_um2[1] and r.solidity >= solidity and r.eccentricity <= eccentricity
    ]
    ok = np.isin(cells, good)
    region = closing(ok, disk(max(2, int(8 / um))))
    region = remove_small_objects(region, max_size=int(lobule_um2 / um / um))
    if exclude is not None:
        region &= ~exclude
    return remove_small_holes(region, max_size=int(20000 / um / um))


def fields(mask, d, n=3, half=200, min_gap=1500):
    """Campos (px cheios) nos pontos mais fundos da máscara, afastados entre si."""
    dist = ndi.distance_transform_edt(mask)
    out = []
    for y, x in peak_local_max(dist, min_distance=int(min_gap / d), num_peaks=n * 3, exclude_border=False):
        cx, cy = int(x * d), int(y * d)
        if all(abs(cx - a) + abs(cy - b) > min_gap for a, b in out):
            out.append((cx, cy))
        if len(out) == n:
            break
    return [(cx - half, cy - half, cx + half, cy + half) for cx, cy in out]


def nuclei(slug, window, inside=None, area_um2=(8, 150)):
    """Os núcleos de um campo (px cheios): hematoxilina alta, separados por watershed.
    `inside`: função (rgb, f) → máscara de onde valem (ex.: só dentro das fibras)."""
    x0, y0, x1, y1 = window
    rgb = C.read(slug, x0, y0, x1, y1, 1)
    f = C.features(rgb, sigma=0.8, tex_win=3)
    h = f["H"]
    m = h > max(threshold_otsu(h), np.percentile(h, 80))
    m = opening(m, disk(1))
    m = ndi.binary_fill_holes(m)
    if inside is not None:
        m &= inside(rgb, f)
    dist = ndi.distance_transform_edt(m)
    lbl0, _ = ndi.label(m)
    peaks = peak_local_max(dist, min_distance=3, labels=lbl0, exclude_border=False)
    markers = np.zeros(m.shape, np.int32)
    markers[tuple(peaks.T)] = np.arange(1, len(peaks) + 1)
    lab = watershed(-dist, markers, mask=m)
    um2 = C.MPP**2
    keep = np.zeros(m.shape, bool)
    for r in regionprops(lab):
        if area_um2[0] <= r.area * um2 <= area_um2[1] and r.solidity >= 0.8:
            keep[lab == r.label] = True
    # Segundo método: limiar de Otsu simples na hematoxilina, sem watershed nem filtro de forma.
    other = h > threshold_otsu(h)
    return rgb, keep, other


def bands(slug, window, d=1, ridge_sigma=(2, 3), min_um2=400):
    """As fibras de um campo: o tecido escuro, cortado pelas linhas claras finas
    (endomísio) que o filtro de cristas realça."""
    x0, y0, x1, y1 = window
    rgb = C.read(slug, x0, y0, x1, y1, d)
    f = C.features(rgb, sigma=1, tex_win=3)
    lum = gaussian(f["Lraw"], 1) / 100
    ridges = sato(lum, sigmas=ridge_sigma, black_ridges=False)
    lines = ridges > np.percentile(ridges, 80)
    body = (f["Lraw"] < np.percentile(f["Lraw"], 75)) & ~lines
    body = opening(body, disk(2))
    lab, n = ndi.label(body)
    um = C.MPP * d
    keep = remove_small_objects(lab > 0, max_size=int(min_um2 / um / um))
    # Segundo método: só o tecido escuro (Otsu), sem as cristas.
    other = f["Lraw"] < threshold_otsu(f["Lraw"])
    return rgb, keep, other
