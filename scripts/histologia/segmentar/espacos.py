"""Tecidos feitos de espaços: o adiposo (bolhas de gordura extraída) e o
pulmão (ar). A 2 µm/px.

Adiposo:
- Adipócitos (3 campos de 10×): cada espaço branco, redondo e fechado.
- Núcleo em anel de sinete (3 campos de 40×): os núcleos colados à borda
  de um adipócito.
- Septos (todos): o conjuntivo grosso entre os lóbulos — o que sobra do
  tecido quando se apagam as paredes finas dos adipócitos (abertura de
  ~10 µm).
- Vasos (todos): luzes redondas dentro dos septos.

Pulmão:
- Alvéolos (todos): o ar dentro do contorno do órgão.
- Septos interalveolares (todos): o tecido fino entre os alvéolos.
- Vasos (todos): luzes redondas com parede grossa (o tecido que resiste a
  uma abertura de ~12 µm).

uso: python scripts/histologia/segmentar/espacos.py [adiposo|pulmao ...] [--auditoria pasta]
"""
import json
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.measure import regionprops
from skimage.morphology import closing, dilation, disk, opening, remove_small_holes, remove_small_objects

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402
import generico as G  # noqa: E402

warnings.filterwarnings("ignore")
D = 4
UM = C.MPP * D


def px(um):
    return max(1, int(round(um / UM)))


def adh(mask, edges, tol, control):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def round_spaces(white, area_um2, solidity=0.8, um=UM):
    lab, _ = ndi.label(white)
    keep = [r.label for r in regionprops(lab) if area_um2[0] <= r.area * um * um <= area_um2[1] and r.solidity >= solidity]
    return np.isin(lab, keep)


def save(slug, contours, labels, report, rgb, audit_dir):
    current = json.load(open(os.path.join(C.DATA, "contornos", f"{slug}.json"), encoding="utf8"))
    current.update({k: {"method": "segmentado", "pieces": v} for k, v in contours.items()})
    C.write_contours(slug, current)
    C.update_labels(slug, {k: v for k, v in labels.items() if v})
    C.write_report(slug, report)
    print(report)
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        tissue_level = {k: v for k, v in contours.items() if len(v) < 2000}
        C.draw(rgb, tissue_level, D).resize((rgb.shape[1] // 3, rgb.shape[0] // 3)).save(
            os.path.join(audit_dir, f"{slug}-geral.png")
        )


def adiposo(audit_dir=None):
    slug = "tecido-adiposo"
    rgb = C.whole(slug, D)
    f = C.features(rgb)
    tissue = remove_small_objects(f["Lraw"] < 82, max_size=20)
    env = ndi.binary_fill_holes(closing(tissue, disk(px(60))))
    septa = remove_small_objects(opening(tissue, disk(px(10))), max_size=px(60) ** 2) & env
    white = env & ~tissue
    # Vaso: luz redonda cercada de parede (tecido em ≥70% de um anel de ~8 µm).
    cand = round_spaces(white & dilation(septa, disk(px(8))), (60, 8000), 0.85)
    lab_c, n_c = ndi.label(cand)
    keep = []
    for i in range(1, n_c + 1):
        one = lab_c == i
        ring = dilation(one, disk(px(8))) & ~dilation(one, disk(1))
        if septa[ring].mean() >= 0.7:
            keep.append(i)
    vessels = dilation(np.isin(lab_c, keep), disk(px(6))) & env
    edges = C.edges_of(rgb)
    contours = {
        "septo": C.fit(septa & ~vessels, D, 3000, min_area_um2=4000),
        "vaso": C.fit(vessels, D, 1500, min_area_um2=100),
    }
    labels = {"septo": C.inner_point(septa & ~vessels, D), "vaso": C.inner_point(vessels, D)}
    report = {
        "slug": slug,
        "nivel_um_por_px": round(UM, 2),
        "estruturas": {
            "septo": {"pecas": len(contours["septo"]), "aderencia_borda_4um": adh(septa, edges, 2, 5)},
            "vaso": {"pecas": len(contours["vaso"])},
        },
    }
    # Adipócitos (10×) e núcleos em anel de sinete (40×), em campos dentro dos lóbulos.
    cells_all = round_spaces(white & ~dilation(septa, disk(2)), (500, 60000), 0.85)
    adip, ring, dices = [], [], []
    for win in G.fields(cells_all, D, n=3, half=600, min_gap=2500):
        x0, y0, x1, y1 = win
        crgb = C.read(slug, x0, y0, x1, y1, 1)
        cf = C.features(crgb, sigma=0.8)
        # A membrana tem 1–2 µm: engrossa 1 px para separar as células vizinhas.
        membrane = dilation(cf["Lraw"] < 80, disk(1))
        cells = round_spaces(~membrane, (500, 60000), 0.8, um=C.MPP)
        adip += C.fit(cells, 1, 4000, offset=(x0, y0), min_area_um2=500, max_dev_um=2.0)
        from skimage.filters import threshold_otsu as _otsu

        other = remove_small_objects(cf["Lraw"] > _otsu(cf["Lraw"]), max_size=int(500 / C.MPP**2))
        dices.append(C.dice(cells, other))
    for win in G.fields(cells_all, D, n=3, half=200, min_gap=2500):
        nrgb, m, _ = G.nuclei(slug, win, area_um2=(8, 120))
        cf = C.features(nrgb, sigma=1)
        near_fat = dilation(round_spaces(cf["Lraw"] > 82, (500, 60000), 0.85, um=C.MPP), disk(4))
        ring += C.to_pieces(m & near_fat, 1, offset=win[:2], min_area_um2=8, eps_px=0.8)
    contours["adipocito"] = adip
    contours["sinete"] = ring
    report["estruturas"]["adipocito"] = {"pecas": len(adip), "campos": 3, "dice_entre_metodos": round(float(np.mean(dices)), 3)}
    report["estruturas"]["sinete"] = {"pecas": len(ring), "campos": 3}
    save(slug, contours, labels, report, rgb, audit_dir)


def pulmao(audit_dir=None):
    slug = "pulmao"
    rgb = C.whole(slug, D)
    f = C.features(rgb)
    tissue = remove_small_objects(f["Lraw"] < 82, max_size=20)
    env = ndi.binary_fill_holes(closing(tissue, disk(px(80))))
    env = remove_small_objects(env, max_size=px(500) ** 2)
    air = env & ~tissue
    air = remove_small_objects(air, max_size=px(12) ** 2)
    thick = remove_small_objects(opening(tissue & env, disk(px(12))), max_size=px(50) ** 2)
    lumens = round_spaces(air & dilation(thick, disk(px(6))), (300, 200000), 0.75)
    vessels = closing(thick | lumens, disk(px(4))) & dilation(lumens, disk(px(40)))
    vessels = remove_small_objects(vessels, max_size=px(60) ** 2)
    alveoli = air & ~vessels
    septa = tissue & env & ~vessels
    edges = C.edges_of(rgb)
    contours = {
        "alveolo": C.fit(alveoli, D, 6000, min_area_um2=150),
        "septo": C.fit(septa, D, 6000, min_area_um2=2000),
        "vaso": C.fit(vessels, D, 2000, min_area_um2=3000),
    }
    labels = {"alveolo": C.inner_point(alveoli, D), "septo": C.inner_point(septa, D), "vaso": C.inner_point(vessels, D)}
    other = env & (f["Lraw"] > 75)
    report = {
        "slug": slug,
        "nivel_um_por_px": round(UM, 2),
        "estruturas": {
            "alveolo": {
                "pecas": len(contours["alveolo"]),
                "dice_entre_metodos": round(C.dice(air, other), 3),
                "aderencia_borda_4um": adh(alveoli, edges, 2, 5),
            },
            "septo": {"pecas": len(contours["septo"])},
            "vaso": {"pecas": len(contours["vaso"])},
        },
    }
    save(slug, contours, labels, report, rgb, audit_dir)


if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or ["adiposo", "pulmao"]:
        {"adiposo": adiposo, "pulmao": pulmao}[k](audit)
