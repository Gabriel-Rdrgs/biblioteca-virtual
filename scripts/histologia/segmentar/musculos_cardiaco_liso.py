"""Músculo cardíaco (GTEx, ventrículo esquerdo) e músculo liso (GTEx, camada
muscular do esôfago).

Nas duas, o contraste é o mesmo: o músculo é vermelho-escuro (eosina alta),
o conjuntivo é rosa-claro. Sem depender de amostras, um k-means de dois
grupos (L, a*, b*, textura) dentro do tecido separa os dois; o grupo de a*
maior é o músculo. Depois:

- músculo (todo) e conjuntivo (todo), limpos com morfologia;
- tecido adiposo (todo), onde houver;
- núcleos (3 campos de 40×), pela hematoxilina, dentro do músculo.

Segundo método, para a concordância: Otsu no a* dentro do tecido.

uso: python scripts/histologia/segmentar/musculos_cardiaco_liso.py [cardiaco|liso ...] [--auditoria pasta]
"""
import os
import sys
import warnings

import numpy as np
from skimage.filters import threshold_otsu
from skimage.morphology import dilation, disk

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402
import generico as G  # noqa: E402

warnings.filterwarnings("ignore")
D = 4
UM = C.MPP * D

SLIDES = {
    "cardiaco": {
        "slug": "musculo-cardiaco",
        "muscle": "cardiomiocito",
        "ct": "endomisio",
        "nuclei": "nucleo-central",
        "ct_min_um2": 3000,
    },
    "liso": {
        "slug": "musculo-liso",
        "muscle": "feixe-liso",
        "ct": "conjuntivo-septo",
        "nuclei": "nucleo-charuto",
        "ct_min_um2": 5000,
    },
}


def adh(mask, edges, tol, control):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def run(key, audit_dir=None):
    cfg = SLIDES[key]
    slug = cfg["slug"]
    rgb = C.whole(slug, D)
    f = C.features(rgb)
    tissue, white = G.tissue(f)
    adip = G.adipose(f, UM)
    inside = tissue & ~adip
    x = np.stack([f["L"][inside], f["A"][inside], f["B"][inside], f["T"][inside]], -1)
    x = (x - x.mean(0)) / x.std(0)
    groups = np.full(inside.shape, -1)
    groups[inside] = C.kmeans(x, 2)
    a_mean = [f["A"][groups == g].mean() for g in (0, 1)]
    muscle_g = int(np.argmax(a_mean))
    muscle = G.clean(groups == muscle_g, UM, 2, 20000, 3000)
    ct = G.clean((groups == 1 - muscle_g) & ~muscle, UM, 1, cfg["ct_min_um2"])

    contours = {
        cfg["muscle"]: C.fit(muscle, D, 3000, min_area_um2=20000),
        cfg["ct"]: C.fit(ct, D, 3000, min_area_um2=cfg["ct_min_um2"]),
    }
    labels = {cfg["muscle"]: C.inner_point(muscle, D), cfg["ct"]: C.inner_point(ct, D)}
    if adip.sum() * UM * UM > 40000:
        contours["adiposo"] = C.fit(adip, D, 2000, min_area_um2=20000)
        labels["adiposo"] = C.inner_point(adip, D)

    edges = C.edges_of(rgb)
    other = G.clean(tissue & (f["A"] > threshold_otsu(f["A"][tissue])), UM, 2, 20000, 3000)
    report = {
        "slug": slug,
        "nivel_um_por_px": round(UM, 2),
        "estruturas": {
            cfg["muscle"]: {
                "pecas": len(contours[cfg["muscle"]]),
                "dice_entre_metodos": round(C.dice(muscle, other), 3),
                "aderencia_borda_4um": adh(muscle, edges, 2, 5),
            },
            cfg["ct"]: {"pecas": len(contours[cfg["ct"]]), "aderencia_borda_4um": adh(ct, edges, 2, 5)},
        },
    }
    if "adiposo" in contours:
        report["estruturas"]["adiposo"] = {"pecas": len(contours["adiposo"]), "aderencia_borda_4um": adh(adip, edges, 2, 5)}

    nuc, dices = [], []
    deep = muscle & ~dilation(~muscle, disk(25))
    for win in G.fields(deep, D, n=3, half=200, min_gap=2500):
        _, m, m_b = G.nuclei(slug, win, area_um2=(10, 120))
        nuc += C.to_pieces(m, 1, offset=win[:2], min_area_um2=10, eps_px=0.8)
        dices.append(C.dice(m, m_b))
    contours[cfg["nuclei"]] = nuc
    if nuc:
        biggest = max(nuc, key=lambda p: len(p[0]))
        xs, ys = zip(*biggest[0])
        labels[cfg["nuclei"]] = (int(np.mean(xs)), int(np.mean(ys)))
    report["estruturas"][cfg["nuclei"]] = {
        "pecas": len(nuc),
        "campos": 3,
        "dice_entre_metodos": round(float(np.mean(dices)) if dices else 0.0, 3),
    }

    out = {k: {"method": "segmentado", "pieces": v} for k, v in contours.items()}
    C.write_contours(slug, out)
    C.update_labels(slug, labels)
    C.write_report(slug, report)
    print(report)
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        tissue_level = {k: v for k, v in contours.items() if k != cfg["nuclei"]}
        C.draw(rgb, tissue_level, D).resize((rgb.shape[1] // 3, rgb.shape[0] // 3)).save(
            os.path.join(audit_dir, f"{slug}-geral.png")
        )
        C.audit_sheet(slug, contours, os.path.join(audit_dir, f"{slug}-auditoria.png"))


if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or list(SLIDES):
        run(k, audit)
