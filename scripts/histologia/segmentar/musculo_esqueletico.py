"""Músculo estriado esquelético (GTEx, gastrocnêmio, corte longitudinal).

- Fascículos musculares e perimísio (todos, a 2 µm/px): três classes —
  fibra (vermelho escuro), conjuntivo (rosa claro) e branco — num
  discriminante linear treinado nos contornos antigos da fibra e do
  perimísio; o perimísio é o conjuntivo entre os fascículos.
- Tecido adiposo (todo): adipócitos entre os fascículos.
- Vasos (todos): luzes brancas, pequenas e redondas, dentro do perimísio,
  com a parede (~6 µm) em volta.
- Fibras e endomísio (3 campos de 10×): o filtro de cristas acha as linhas
  claras finas entre as fibras (o endomísio); o que fica entre elas são as
  fibras.
- Núcleos periféricos (3 campos de 40×): hematoxilina alta, dentro do tecido
  muscular.

uso: python scripts/histologia/segmentar/musculo_esqueletico.py [pasta-da-auditoria]
"""
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.filters import threshold_otsu
from skimage.measure import regionprops
from skimage.morphology import dilation, disk, opening

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402
import generico as G  # noqa: E402

warnings.filterwarnings("ignore")
SLUG = "musculo-esqueletico"
D = 4
UM = C.MPP * D


def adh(mask, edges, tol, control):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def vessels(white, ct, um):
    lab, n = ndi.label(white)
    out = np.zeros(white.shape, bool)
    near_ct = dilation(ct, disk(3))
    for r in regionprops(lab):
        a = r.area * um * um
        if 300 <= a <= 6000 and r.solidity >= 0.85 and near_ct[lab == r.label].mean() > 0.9:
            out |= lab == r.label
    return dilation(out, disk(max(1, round(6 / um))))


def run(audit_dir=None):
    rgb = C.whole(SLUG, D)
    f = C.features(rgb)
    tissue, white = G.tissue(f)
    shape = tissue.shape
    seeds = {
        "fibra": G.legacy_mask(SLUG, "fibra", shape, D, 1) & tissue,
        "conjuntivo": G.legacy_mask(SLUG, "perimisio", shape, D, 1) & tissue,
    }
    lab, keys = G.classify(f, seeds, tissue)
    muscle = G.clean(lab == keys.index("fibra"), UM, 2, 20000, 4000)
    adip = G.adipose(f, UM, exclude=muscle)
    # O perimísio fica entre os fascículos: lascas finas dentro deles são ruído.
    ct = G.clean((lab == keys.index("conjuntivo")) & ~adip & ~muscle, UM, 2, 8000)
    vas = vessels(white & ~adip, ct, UM) & ~muscle
    peri = ct & ~vas

    contours = {
        "fasciculo-muscular": C.fit(muscle, D, 3000, min_area_um2=20000),
        "perimisio": C.fit(peri, D, 3000, min_area_um2=8000),
        "adiposo": C.fit(adip, D, 2000, min_area_um2=20000),
        "vaso": C.to_pieces(vas, D, min_area_um2=150, eps_px=1.0),
    }
    labels = {
        "fasciculo-muscular": C.inner_point(muscle, D),
        "perimisio": C.inner_point(peri, D),
        "adiposo": C.inner_point(adip, D),
        "vaso": C.inner_point(vas, D),
    }
    edges = C.edges_of(rgb)
    other = tissue & (f["A"] > threshold_otsu(f["A"][tissue]))
    report = {
        "slug": SLUG,
        "nivel_um_por_px": round(UM, 2),
        "estruturas": {
            "fasciculo-muscular": {
                "pecas": len(contours["fasciculo-muscular"]),
                "dice_entre_metodos": round(C.dice(muscle, G.clean(other, UM, 2, 20000, 4000)), 3),
                "aderencia_borda_4um": adh(muscle, edges, 2, 5),
            },
            "perimisio": {"pecas": len(contours["perimisio"]), "aderencia_borda_4um": adh(peri, edges, 2, 5)},
            "nota": "Fendas estreitas entre fascículos: a linha de controle cai na borda do vizinho, então a aderência não discrimina aqui; valem o Dice e a auditoria visual.",
            "adiposo": {"pecas": len(contours["adiposo"]), "aderencia_borda_4um": adh(adip, edges, 2, 5)},
            "vaso": {"pecas": len(contours["vaso"])},
        },
    }

    # Fibras e endomísio, em 3 campos de 10× (800 × 800 px cheios ≈ 400 µm).
    fib_pieces, endo_pieces, nuc_pieces, d_f, d_n = [], [], [], [], []
    for win in G.fields(G.clean(muscle, UM, 0, 0) & ~dilation(~muscle, disk(60)), D, n=3, half=400):
        frgb, m, m_b = G.bands(SLUG, win)
        from skimage.morphology import closing as _close

        m = opening(_close(m, disk(2)), disk(2))
        fib_pieces += C.fit(m, 1, 1000, offset=win[:2], min_area_um2=400, max_dev_um=2.0)
        tissue_f = C.features(frgb, sigma=1)["Lraw"] < 82
        endo = tissue_f & ~m & dilation(m, disk(4))
        endo_pieces += C.fit(opening(endo, disk(1)), 1, 1000, offset=win[:2], min_area_um2=150, max_dev_um=2.0)
        d_f.append(C.dice(m, m_b))
    # Núcleos, em 3 campos de 40× (400 × 400 px).
    for win in G.fields(muscle, D, n=3, half=200, min_gap=2500):
        nrgb, m, m_b = G.nuclei(SLUG, win, area_um2=(10, 120))
        nuc_pieces += C.to_pieces(m, 1, offset=win[:2], min_area_um2=10, eps_px=0.8)
        d_n.append(C.dice(m, m_b))
    contours["fibra"] = fib_pieces
    contours["endomisio"] = endo_pieces
    contours["nucleos-perifericos"] = nuc_pieces
    for sid in ("fibra", "endomisio", "nucleos-perifericos"):
        ps = contours[sid]
        if ps:
            biggest = max(ps, key=lambda p: len(p[0]))
            xs, ys = zip(*biggest[0])
            labels[sid] = (int(np.mean(xs)), int(np.mean(ys)))
    report["estruturas"]["fibra"] = {"pecas": len(fib_pieces), "campos": 3, "dice_entre_metodos": round(float(np.mean(d_f)), 3)}
    report["estruturas"]["endomisio"] = {"pecas": len(endo_pieces), "campos": 3}
    report["estruturas"]["nucleos-perifericos"] = {
        "pecas": len(nuc_pieces),
        "campos": 3,
        "dice_entre_metodos": round(float(np.mean(d_n)), 3),
    }

    out = {k: {"method": "segmentado", "pieces": v} for k, v in contours.items()}
    C.write_contours(SLUG, out)
    C.update_labels(SLUG, labels)
    C.write_report(SLUG, report)
    print(report)
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        C.draw(rgb, {k: v for k, v in contours.items() if k in ("fasciculo-muscular", "perimisio", "adiposo", "vaso")}, D).resize(
            (rgb.shape[1] // 3, rgb.shape[0] // 3)
        ).save(os.path.join(audit_dir, f"{SLUG}-geral.png"))
        C.audit_sheet(SLUG, contours, os.path.join(audit_dir, f"{SLUG}-auditoria.png"))


if __name__ == "__main__":
    run(sys.argv[1] if len(sys.argv) > 1 else None)
