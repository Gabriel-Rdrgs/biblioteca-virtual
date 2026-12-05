"""Nervo periférico (GTEx, nervo tibial): fascículos, perineuro, epineuro,
tecido adiposo do epineuro e fibras mielínicas.

Método, estrutura por estrutura:

- Fascículos (todos): classificador linear (Fisher) por pixel a 2 µm/px —
  L, a*, b*, hematoxilina e textura —, treinado no interior do fascículo e
  do epineuro dos contornos antigos (amostras encolhidas, longe das bordas).
  O epineuro é mais vermelho (a*) e liso; o fascículo, mais roxo e granuloso
  (os halos de mielina). Depois: watershed com marcadores, crescendo do
  miolo de cada fascículo até a borda forte (o perineuro e a fenda de
  retração), contido no fecho convexo do classificador (não vaza).
- Perineuro (todos): a faixa de ~14 µm logo por fora da borda do fascículo.
  É a bainha que delimita o fascículo; a largura é a que se mede nesta
  lâmina a 20× (lamelas de perineuro + fenda).
- Tecido adiposo (todo): os adipócitos — espaços brancos de 300 a 80 000 µm²
  dentro do contorno do nervo, longe da borda do corte — unidos pelos septos.
- Epineuro (todo): o resto do nervo — o tecido entre e em volta dos
  fascículos —, sem os fascículos, o perineuro, o adiposo e os espaços vazios.
- Fibras mielínicas (todas, em 3 campos a 40×): no miolo dos 3 maiores
  fascículos, cada perfil claro e redondo de 5 a 10 µm (a mielina, com o
  axônio no centro), achado e medido pelo Laplaciano da Gaussiana.

uso: python scripts/histologia/segmentar/nervo_periferico.py [pasta-da-auditoria]
"""
import json
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.filters import gaussian, sobel
from skimage.morphology import (
    closing,
    convex_hull_image,
    dilation,
    disk,
    erosion,
    opening,
    remove_small_holes,
    remove_small_objects,
)
from skimage.segmentation import watershed

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402

warnings.filterwarnings("ignore")
SLUG = "nervo-periferico"
D = 4  # 1,98 µm por pixel
UM = C.MPP * D  # µm por pixel do nível


def legacy(sid):
    """As peças antigas de uma estrutura (a foto de antes da migração)."""
    fixture = json.load(open(os.path.join(C.REPO, "tests", "fixtures", "histologia-legado.json"), encoding="utf8"))
    slide = next(s for s in fixture if s["slug"] == SLUG)
    st = next(s for s in slide["structures"] if s["id"] == sid)
    return [st["region"]]


def fascicles(rgb, f):
    x = C.stack(f)
    pos = erosion(C.polygon_mask(legacy("fasciculo"), rgb.shape[:2], D), disk(25))
    neg = erosion(C.polygon_mask(legacy("epineuro"), rgb.shape[:2], D), disk(6))
    score = C.lda(x, pos, neg)
    white = gaussian(f["Lraw"], 2) > 78
    m = ~white & (gaussian((score > 0).astype(float), 3) > 0.5)
    m = opening(m, disk(5))
    m = remove_small_objects(m, max_size=2500)
    m = remove_small_holes(m, max_size=8000)
    m = closing(m, disk(2))
    lbl, n = ndi.label(m)
    # Watershed: do miolo até a borda forte.
    elev = sobel(gaussian(f["Lraw"], 1.5)) / 10 + sobel(f["A"]) / 8
    markers = np.zeros(m.shape, np.int32)
    for i in range(1, n + 1):
        core = erosion(lbl == i, disk(8))
        markers[core if core.sum() >= 50 else lbl == i] = i
    epi = (gaussian(score, 3) < np.percentile(score[~white], 12)) & ~dilation(m, disk(14))
    markers[white | epi] = n + 1
    ws = watershed(elev, markers)
    out = np.zeros(m.shape, np.int32)
    for i in range(1, n + 1):
        hull = dilation(convex_hull_image(lbl == i), disk(4))
        r = remove_small_holes(opening((ws == i) & hull, disk(3)), max_size=20000)
        out[r & (out == 0)] = i
    # Um fascículo tem pelo menos ~150 µm de diâmetro (≈ 20 000 µm²).
    keep = np.zeros_like(out)
    for i in range(1, n + 1):
        if (out == i).sum() * UM * UM >= 20000:
            keep[out == i] = i
    return keep, score, white


def fascicles_b(f, white, envelope):
    """Segundo método, independente, só para medir a concordância: k-means
    (3 grupos) em a*, b* e textura dentro do nervo, sem treino; o grupo do
    fascículo é o que cobre o miolo do fascículo antigo. Mais limpeza — sem
    classificador treinado, sem watershed e sem fecho convexo."""
    inside = envelope & ~white
    x = np.stack([f["A"][inside], f["B"][inside], f["T"][inside]], -1)
    x = (x - x.mean(0)) / x.std(0)
    groups = np.full(inside.shape, -1)
    groups[inside] = C.kmeans(x, 3)
    seed = erosion(C.polygon_mask(legacy("fasciculo"), inside.shape, D), disk(25))
    target = np.bincount(groups[seed & inside][groups[seed & inside] >= 0]).argmax()
    m = groups == target
    m = opening(m, disk(6))
    m = remove_small_objects(m, max_size=5000)
    return remove_small_holes(m, max_size=20000)


def nerve_envelope(white):
    tissue = ~white
    env = closing(tissue, disk(12))
    env = ndi.binary_fill_holes(env)
    return remove_small_objects(env, max_size=50000)


def adipose(f, white_s, fasc_any):
    """Os adipócitos: espaços brancos fechados por septos finos. O contorno
    largo (fechamento de ~60 µm) abraça a gordura da periferia, que o
    contorno do nervo deixa de fora; o fundo da lâmina fica fora dele."""
    white = f["Lraw"] > 82
    # Os septos são finos: usa a imagem sem suavizar, senão eles somem.
    env = ndi.binary_fill_holes(closing(remove_small_objects(~white, max_size=30), disk(30)))
    cells, n = ndi.label(white & env)
    sizes = ndi.sum(np.ones_like(cells), cells, range(1, n + 1)) * UM * UM
    ok = np.isin(cells, 1 + np.flatnonzero((sizes >= 300) & (sizes <= 80000)))
    # Os adipócitos ficam juntos: une com os septos e tira o que for isolado.
    region = closing(ok, disk(4))
    region = remove_small_objects(region, max_size=int(40000 / UM / UM))
    region &= ~dilation(fasc_any, disk(3))
    return remove_small_holes(region, max_size=int(20000 / UM / UM))


def myelinated_fields(fasc_lbl, n_fields=3, half=200):
    """Os campos de 40×: no ponto mais fundo dos maiores fascículos (px cheios)."""
    ids, counts = np.unique(fasc_lbl[fasc_lbl > 0], return_counts=True)
    centers = []
    for i in ids[np.argsort(-counts)][:n_fields]:
        dist = ndi.distance_transform_edt(fasc_lbl == i)
        y, x = np.unravel_index(int(np.argmax(dist)), dist.shape)
        centers.append((int(x * D), int(y * D)))
    return [(cx - half, cy - half, cx + half, cy + half) for cx, cy in centers]


def fibers(window):
    """As fibras mielínicas de um campo de 40×. Nesta coloração a mielina sai
    como um perfil redondo, claro e espumoso, com o axônio no centro: cada
    fibra é uma mancha clara e redonda de 5 a 10 µm. O Laplaciano da
    Gaussiana (blob_log) acha cada uma e mede o raio; a fibra vira o círculo
    daquele raio (o corte transversal da fibra é redondo)."""
    import math

    from skimage.feature import blob_log

    x0, y0, x1, y1 = window
    rgb = C.read(SLUG, x0, y0, x1, y1, 1)
    f = C.features(rgb, sigma=1, tex_win=3)
    lum = gaussian(f["Lraw"], 1) / 100
    blobs = blob_log(lum, min_sigma=3.6, max_sigma=7, num_sigma=5, threshold=0.07, overlap=0.3)
    pieces, mask = [], np.zeros(lum.shape, bool)
    yy, xx = np.mgrid[0 : lum.shape[0], 0 : lum.shape[1]]
    for by, bx, s in blobs:
        r = s * math.sqrt(2)
        ring = [
            [int(round(x0 + bx + r * math.cos(t))), int(round(y0 + by + r * math.sin(t)))]
            for t in np.linspace(0, 2 * math.pi, 8, endpoint=False)
        ]
        pieces.append([ring])
        mask |= (xx - bx) ** 2 + (yy - by) ** 2 <= r * r
    # Segundo método: as manchas claras (mais claras que o entorno), preenchidas.
    halo = gaussian(f["Lraw"], 1) > gaussian(f["Lraw"], 10) + 4
    other = ndi.binary_fill_holes(opening(halo, disk(1)))
    return rgb, mask, other, pieces


def adh(mask, edges, tol, control):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def run(audit_dir=None):
    rgb = C.whole(SLUG, D)
    f = C.features(rgb)
    fasc_lbl, score, white = fascicles(rgb, f)
    fasc = fasc_lbl > 0
    env = nerve_envelope(white)
    peri = dilation(fasc, disk(7)) & ~fasc & ~white
    adip = adipose(f, white, fasc)
    voids = remove_small_objects(white, max_size=int(200 / UM / UM))
    epi = env & ~fasc & ~peri & ~adip & ~voids
    epi = remove_small_objects(opening(epi, disk(2)), max_size=int(5000 / UM / UM))

    contours = {
        "fasciculo": C.to_pieces(fasc, D, min_area_um2=20000, eps_px=1.2),
        "perineuro": C.to_pieces(peri, D, min_area_um2=2000, eps_px=1.2),
        "epineuro": C.to_pieces(epi, D, min_area_um2=20000, eps_px=1.2),
        "adiposo-epineural": C.to_pieces(adip, D, min_area_um2=20000, eps_px=1.2),
    }
    # O rótulo do fascículo vai num fascículo sem campo de fibras (o 4º maior):
    # nos três maiores, o miolo é onde ficam as fibras marcadas.
    ids, counts = np.unique(fasc_lbl[fasc_lbl > 0], return_counts=True)
    fourth = ids[np.argsort(-counts)][min(3, len(ids) - 1)]
    labels = {
        "fasciculo": C.inner_point(fasc_lbl == fourth, D),
        "perineuro": C.inner_point(peri, D),
        "epineuro": C.inner_point(epi, D),
        "adiposo-epineural": C.inner_point(adip, D),
    }

    edges = C.edges_of(rgb)
    fasc_b = fascicles_b(f, white, env)
    report = {
        "slug": SLUG,
        "nivel_um_por_px": round(UM, 2),
        "estruturas": {
            "fasciculo": {
                "pecas": len(contours["fasciculo"]),
                "dice_entre_metodos": round(C.dice(fasc, fasc_b), 3),
                "aderencia_borda_4um": adh(fasc, edges, 2, 5),
            },
            "perineuro": {"pecas": len(contours["perineuro"]), "metodo": "faixa de 14 µm por fora do fascículo"},
            "epineuro": {
                "pecas": len(contours["epineuro"]),
                "aderencia_borda_4um": adh(epi, edges, 2, 5),
            },
            "adiposo-epineural": {
                "pecas": len(contours["adiposo-epineural"]),
                "aderencia_borda_4um": adh(adip, edges, 2, 5),
            },
        },
    }

    # Fibras mielínicas: todos os halos de 4 campos a 40×.
    fiber_pieces, dices, adhs = [], [], []
    for win in myelinated_fields(fasc_lbl):
        frgb, m, m_b, pieces = fibers(win)
        fiber_pieces += pieces
        dices.append(C.dice(m, m_b))
        adhs.append(C.boundary_adherence(m, C.edges_of(frgb, sigma=1.0), 2, 4))
    contours["fibras-mielinicas"] = fiber_pieces
    first = fiber_pieces[len(fiber_pieces) // 2][0] if fiber_pieces else None
    if first:
        xs, ys = zip(*first)
        labels["fibras-mielinicas"] = (int(np.mean(xs)), int(np.mean(ys)))
    report["estruturas"]["fibras-mielinicas"] = {
        "pecas": len(fiber_pieces),
        "campos": 3,
        "dice_entre_metodos": round(float(np.mean(dices)), 3),
        "aderencia_borda_1um": {
            "contorno": round(float(np.mean([a for a, _ in adhs])), 3),
            "controle": round(float(np.mean([c for _, c in adhs])), 3),
        },
    }

    out = {k: {"method": "segmentado", "pieces": v} for k, v in contours.items()}
    C.write_contours(SLUG, out)
    C.update_labels(SLUG, labels)
    C.write_report(SLUG, report)
    print(json.dumps(report, ensure_ascii=False, indent=1))
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        C.draw(rgb, contours, D).resize((rgb.shape[1] // 2, rgb.shape[0] // 2)).save(
            os.path.join(audit_dir, f"{SLUG}-geral.png")
        )
        C.audit_sheet(SLUG, contours, os.path.join(audit_dir, f"{SLUG}-auditoria.png"))


if __name__ == "__main__":
    run(sys.argv[1] if len(sys.argv) > 1 else None)
