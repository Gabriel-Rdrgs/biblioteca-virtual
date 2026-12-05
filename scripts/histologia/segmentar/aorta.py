"""Aorta (GTEx, aorta torácica): as três túnicas, os vasa vasorum e a gordura
da adventícia. A 2 µm/px.

Nesta lâmina a parede corre de cima a baixo: a adventícia (conjuntivo
frouxo, com gordura e vasos) à esquerda, a média (lamelar, larga) no meio e
a íntima (faixa mais pálida e azulada) na borda direita, junto à luz.

- Túnicas (todas): k-means de três grupos (L, a*, b*, hematoxilina,
  textura, suavizados a ~8 µm) dentro do tecido; os grupos são ordenados
  pela posição média — o mais à esquerda é a adventícia, o mais à direita a
  íntima. A decisão é suavizada (a vizinhança vota, ~30 µm) para cada
  túnica sair contínua.
- Vasa vasorum (todos): luzes redondas na adventícia, com a parede.
- Tecido adiposo (todo): adipócitos da adventícia.

Segundo método, para a concordância da média: a faixa entre as duas bordas
do tecido, menos a adventícia frouxa (abertura de ~40 µm do tecido denso).

uso: python scripts/histologia/segmentar/aorta.py [pasta-da-auditoria]
"""
import json
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.filters import gaussian
from skimage.morphology import dilation, disk, opening, remove_small_holes, remove_small_objects

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402
import generico as G  # noqa: E402
from espacos import round_spaces  # noqa: E402

warnings.filterwarnings("ignore")
SLUG = "aorta"
D = 4
UM = C.MPP * D


def px(um):
    return max(1, int(round(um / UM)))


def adh(mask, edges, tol, control):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def run(audit_dir=None):
    rgb = C.whole(SLUG, D)
    f = C.features(rgb, sigma=4)
    tissue = remove_small_objects(f["Lraw"] < 82, max_size=20)
    solid = remove_small_holes(opening(tissue, disk(2)), max_size=px(40) ** 2)
    x = np.stack([f[k][solid] for k in ("L", "A", "B", "H", "T")], -1)
    x = (x - x.mean(0)) / x.std(0)
    grp = np.full(solid.shape, -1)
    grp[solid] = C.kmeans(x, 3, seed=3)
    cols = np.indices(solid.shape)[1]
    order = np.argsort([cols[grp == g].mean() for g in range(3)])  # esquerda → direita
    votes = np.stack([gaussian((grp == g).astype(float), px(30)) for g in order], -1)
    layer = np.argmax(votes, -1)
    layer[~solid] = -1
    adv = G.clean(layer == 0, UM, 2, 50000, 5000)
    # A íntima é a faixa junto à luz (a borda direita do tecido): no máximo
    # ~150 µm dela. O resto do tecido denso é a média.
    rows_right = np.where(solid.any(1), solid.shape[1] - 1 - np.argmax(solid[:, ::-1], 1), -1)
    dist_lumen = rows_right[:, None] - np.indices(solid.shape)[1]
    inti = G.clean((layer == 2) & (dist_lumen >= 0) & (dist_lumen <= px(150)), UM, 2, 20000, 5000)
    med = G.clean(solid & ~adv & ~inti, UM, 2, 50000, 20000)

    white = (f["Lraw"] > 82) & dilation(adv, disk(px(20)))
    fat = round_spaces(white, (400, 40000), 0.85) & ~dilation(med, disk(2))
    fat_region = remove_small_objects(dilation(fat, disk(2)), max_size=px(80) ** 2)
    # Vaso: luz redonda cercada de parede (tecido em ≥70% de um anel de ~10 µm).
    cand = round_spaces(white & ~fat, (200, 20000), 0.85)
    lab_c, n_c = ndi.label(cand)
    keep = []
    for i in range(1, n_c + 1):
        one = lab_c == i
        ring = dilation(one, disk(px(10))) & ~dilation(one, disk(1))
        if solid[ring].mean() >= 0.7:
            keep.append(i)
    lumens = np.isin(lab_c, keep)
    vasa = remove_small_objects(dilation(lumens, disk(px(10))) & (adv | lumens), max_size=px(15) ** 2)
    adv_only = adv & ~vasa & ~fat_region

    edges = C.edges_of(rgb)
    contours = {
        "adventicia": C.fit(adv_only, D, 3000, min_area_um2=20000),
        "media": C.fit(med, D, 3000, min_area_um2=50000),
        "intima": C.fit(inti, D, 3000, min_area_um2=20000),
        "vasa-vasorum": C.fit(vasa, D, 1500, min_area_um2=300),
        "adiposo": C.fit(fat_region, D, 1500, min_area_um2=5000),
    }
    labels = {
        "adventicia": C.inner_point(adv_only, D),
        "media": C.inner_point(med, D),
        "intima": C.inner_point(inti, D),
        "vasa-vasorum": C.inner_point(vasa, D),
        "adiposo": C.inner_point(fat_region, D),
    }
    dense = remove_small_objects(opening(solid, disk(px(40))), max_size=px(200) ** 2)
    report = {
        "slug": SLUG,
        "nivel_um_por_px": round(UM, 2),
        "estruturas": {
            "media": {
                "pecas": len(contours["media"]),
                "dice_entre_metodos": round(C.dice(med | inti, dense), 3),
                "aderencia_borda_4um": adh(med, edges, 2, 5),
            },
            "intima": {"pecas": len(contours["intima"]), "aderencia_borda_4um": adh(inti, edges, 2, 5)},
            "adventicia": {"pecas": len(contours["adventicia"]), "aderencia_borda_4um": adh(adv_only, edges, 2, 5)},
            "vasa-vasorum": {"pecas": len(contours["vasa-vasorum"])},
            "adiposo": {"pecas": len(contours["adiposo"])},
        },
    }
    contours = {k: v for k, v in contours.items() if v}
    current = json.load(open(os.path.join(C.DATA, "contornos", f"{SLUG}.json"), encoding="utf8"))
    current.update({k: {"method": "segmentado", "pieces": v} for k, v in contours.items()})
    C.write_contours(SLUG, current)
    C.update_labels(SLUG, {k: v for k, v in labels.items() if v})
    C.write_report(SLUG, report)
    print(report)
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        C.draw(rgb, contours, D).resize((rgb.shape[1] // 3, rgb.shape[0] // 3)).save(
            os.path.join(audit_dir, f"{SLUG}-geral.png")
        )


if __name__ == "__main__":
    run(sys.argv[1] if len(sys.argv) > 1 else None)
