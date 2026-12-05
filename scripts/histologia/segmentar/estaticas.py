"""As lâminas de imagem estática (Wikimedia Commons, prata), sem escala:
as medidas vão em pixels (C.MPP = 1) e o nível é o cheio ou o de d = 2.

- Cerebelo (prata): a camada molecular é amarela e lisa (b* alto, textura
  baixa); a granulosa, pontilhada (b* menor, textura alta). As faixas claras
  e sem amarelo são duas coisas: a mais alongada é a pia-máter entre as
  duas folhas; as outras, perto dos corpos das células de Purkinje (marcados
  de olho em PURKINJE), a camada de Purkinje.

uso: python scripts/histologia/segmentar/estaticas.py [lâmina ...] [--auditoria pasta]
"""
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.color import rgb2lab
from skimage.filters import gaussian, threshold_otsu
from skimage.measure import regionprops
from skimage.morphology import closing, disk, opening, remove_small_holes, remove_small_objects

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402

warnings.filterwarnings("ignore")
C.MPP = 1.0  # sem escala: áreas em px²


def finish(slug, rgb, d, masks, audit):
    contours, labels, report = {}, {}, {"slug": slug, "escala": "desconhecida (px)", "estruturas": {}}
    edges = C.edges_of(rgb, sigma=2)
    for sid, (mask, min_px2, budget) in masks.items():
        if mask.sum() * d * d < min_px2:
            print("  sem", sid)
            continue
        contours[sid] = {"method": "segmentado", "pieces": C.fit(mask, d, budget, min_area_um2=min_px2, max_dev_um=3)}
        labels[sid] = C.inner_point(mask, d)
        value, ctrl = C.boundary_adherence(mask, edges, 2, 5)
        report["estruturas"][sid] = {"pecas": len(contours[sid]["pieces"]), "aderencia_borda_2px": {"contorno": round(value, 3), "controle": round(ctrl, 3)}}
    C.write_contours(slug, contours)
    C.update_labels(slug, {k: v for k, v in labels.items() if v})
    C.write_report(slug, report)
    print(slug, {k: v["pecas"] for k, v in report["estruturas"].items()})
    if audit:
        os.makedirs(audit, exist_ok=True)
        C.draw(rgb, {k: v["pieces"] for k, v in contours.items()}, d).save(os.path.join(audit, f"{slug}-geral.png"))


PURKINJE = [
    (90, 800), (230, 816), (380, 710), (456, 660), (600, 580), (690, 550), (764, 496), (904, 450),
    (1230, 160), (1300, 110), (1444, 20),
    (1400, 1490), (1470, 1440), (1570, 1410), (1650, 1380), (1910, 1230), (2006, 1190),
]


def cerebelo(audit):
    slug, d = "cerebelo-prata", 1
    rgb = C.whole(slug, d)
    lab = rgb2lab(rgb / 255.0)
    L, A, B = (gaussian(lab[..., i], 3) for i in range(3))
    lr = lab[..., 0]
    tex = gaussian(np.sqrt(np.maximum(ndi.uniform_filter(lr * lr, 9) - ndi.uniform_filter(lr, 9) ** 2, 0)), 6)
    # As faixas claras, sem amarelo: a mais alongada é a pia-máter entre as
    # duas folhas; as outras, a camada de Purkinje (o halo claro em volta dos
    # corpos das células, na fronteira molecular–granulosa).
    pale = opening((A < 4) & (B < 58) & (L > 76), disk(4))
    pale = remove_small_objects(closing(pale, disk(6)), max_size=3000)
    lb, _ = ndi.label(pale)
    props = regionprops(lb)
    pia_id = max(props, key=lambda r: r.major_axis_length).label
    pia = lb == pia_id
    # Os corpos das células de Purkinje, marcados de olho na auditoria (px
    # cheios): nesta foto, a cor sozinha confunde as de baixo (centro claro,
    # borda escura) com os grumos escuros da granulosa.
    cells = np.zeros(lr.shape, bool)
    yy, xx = np.mgrid[: lr.shape[0], : lr.shape[1]]
    for x, y in PURKINJE:
        cells |= (xx - x) ** 2 + (yy - y) ** 2 <= 34**2
    near = ndi.distance_transform_edt(~cells) <= 160
    band = ((pale & ~pia) & near) | ndi.binary_dilation(cells, iterations=12)
    purk = remove_small_objects(closing(band, disk(10)), max_size=5000) & ~pia
    rest = ~pia & ~purk & (L < 95)
    smooth = rest & (B > threshold_otsu(B[rest])) & (tex < threshold_otsu(tex[rest]))
    mol = remove_small_holes(remove_small_objects(opening(smooth, disk(8)), max_size=20000), max_size=20000) & ~pia & ~purk
    gran = remove_small_holes(remove_small_objects(opening(rest & ~mol, disk(8)), max_size=20000), max_size=20000) & ~pia & ~purk
    finish(
        slug,
        rgb,
        d,
        {
            "camada-molecular": (mol, 20000, 1500),
            "camada-granulosa": (gran, 20000, 1500),
            "camada-purkinje": (purk, 5000, 1500),
            "pia-mater": (pia, 3000, 800),
        },
        audit,
    )


RECIPES = {"cerebelo-prata": cerebelo}

if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or list(RECIPES):
        RECIPES[k](audit)
