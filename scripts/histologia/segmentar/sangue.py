"""O esfregaço de sangue (Giemsa/Wright, 0,252 µm/px).

No Giemsa, cada elemento tem uma cor própria em Lab:
- fundo: claro (L* > 88);
- hemácia: rosa-salmão, b* perto de zero (≥ −13);
- leucócito: núcleo roxo-escuro e citoplasma lilás/azulado, b* negativo;
- plaqueta: um ponto roxo de 2–4 µm.

Leucócitos (todas as instâncias da janela): os núcleos foram achados na
lâmina inteira (roxo-escuro, ≥ 20 µm²) e cada célula foi classificada de
olho, nas pranchas de auditoria — só as sem dúvida (as borradas, os
bastonetes e as atípicas ficaram de fora). Aqui, o contorno de cada uma é o
componente de b* negativo que contém o núcleo, até 10 µm do centro.

Hemácias e plaquetas (células, todas as instâncias em 4 campos de 100 µm):
hemácia = não fundo e b* ≥ −13, separadas por watershed na distância à
borda; plaqueta = mancha roxa de 1,5 a 15 µm² fora dos leucócitos.

uso: python scripts/histologia/segmentar/sangue.py [--auditoria pasta]
"""
import os
import sys

import numpy as np
from scipy import ndimage as ndi
from skimage.color import rgb2lab
from skimage.feature import peak_local_max
from skimage.filters import gaussian
from skimage.measure import regionprops
from skimage.morphology import disk, opening, remove_small_objects
from skimage.segmentation import watershed

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402

SLUG = "esfregaco-sangue"
C.MPP = MPP = 0.252


def px(um):
    return max(1, int(round(um / MPP)))


# (x, y) do núcleo em px cheios, de scripts/histologia/segmentar: a detecção
# roxa na lâmina inteira; a classe, decidida nas pranchas de auditoria.
CELLS = {
    "neutrofilo": [(3884, 102), (5070, 625), (2108, 628), (1019, 2310), (1904, 2657), (3769, 3912), (13223, 4523), (6003, 4715), (13082, 5869), (12494, 6216), (8555, 6389), (10057, 6471), (5327, 6631), (12677, 11478), (10086, 11549)],
    "linfocito": [(11870, 184), (1315, 300), (9368, 313), (4366, 768), (14035, 907), (5094, 1368), (10044, 2173), (4200, 2622), (5109, 3331), (1456, 3342), (14250, 4196), (10, 4713), (3037, 5960), (4386, 5984), (5076, 5986), (15520, 6194), (8862, 6687), (14213, 6948), (10829, 7006), (11242, 7025), (15710, 7818), (8515, 8042), (11673, 8125), (15442, 8187), (11449, 8277), (1836, 8800), (9988, 8897), (7235, 9029), (12911, 9379), (4949, 9468), (1836, 9553), (15238, 9674), (13136, 9733), (2470, 9834), (9325, 9951), (4885, 10749), (1715, 10767), (9695, 10872), (1389, 11587), (2810, 11605)],
    "monocito": [(13561, 851), (12622, 1892), (4423, 2083), (10204, 3247), (2742, 5356), (11991, 9430), (7436, 10466)],
    "eosinofilo": [(7359, 4640), (11259, 6509)],
}


def lab_of(rgb):
    lab = rgb2lab(rgb / 255.0)
    return lab[..., 0], lab[..., 1], lab[..., 2]


def detect(d=4):
    """Os núcleos roxos da lâmina inteira, na ordem das pranchas."""
    um = MPP * d
    rgb = C.whole(SLUG, d)
    L, _, B = lab_of(rgb)
    nuc = (L < 55) & (B < -18)
    grp = ndi.binary_closing(nuc, structure=disk(max(1, int(round(4 / um)))))
    lb, _ = ndi.label(grp)
    return [(int(r.centroid[1] * d), int(r.centroid[0] * d)) for r in regionprops(lb) if r.area * um * um >= 20]


def leukocyte(x, y):
    """O contorno de um leucócito: o componente de b* negativo que contém o núcleo."""
    h = px(10)
    rgb = C.read(SLUG, x - h, y - h, x + h, y + h, 1)
    L, _, B = lab_of(rgb)
    bs = gaussian(B, 2)
    cand = (bs < -9) & (gaussian(L, 1) < 90)
    yy, xx = np.mgrid[: cand.shape[0], : cand.shape[1]]
    cand &= np.hypot(yy - h, xx - h) <= h
    cand = opening(cand, disk(2))
    lb, _ = ndi.label(cand)
    core = lb[h - 4 : h + 5, h - 4 : h + 5]
    ids = np.unique(core[core > 0])
    if not len(ids):
        return None, None
    cell = ndi.binary_fill_holes(np.isin(lb, ids))
    return cell, (x - h, y - h)


def fields(n=4, side_um=100, d=4):
    """Campos com hemácias bem separadas (fundo entre 30 e 45%), longe uns dos outros."""
    um = MPP * d
    rgb = C.whole(SLUG, d)
    L, _, _ = lab_of(rgb)
    bg = ndi.uniform_filter((L > 88).astype(float), int(side_um / um))
    w, h = C.size(SLUG)
    s = px(side_um)
    rng = np.random.default_rng(3)
    out = []
    for _ in range(4000):
        cx, cy = int(rng.integers(s, w - s)), int(rng.integers(s, h - s))
        f = bg[cy // d, cx // d]
        if 0.30 <= f <= 0.45 and all(abs(cx - a) + abs(cy - b) > 3000 for a, b in out):
            out.append((cx, cy))
        if len(out) == n:
            break
    return [(cx - s // 2, cy - s // 2, cx + s // 2, cy + s // 2) for cx, cy in out]


def red_cells_and_platelets(win, leuk_mask_fn):
    x0, y0, x1, y1 = win
    rgb = C.read(SLUG, x0, y0, x1, y1, 1)
    L, _, B = lab_of(rgb)
    Ls, Bs = gaussian(L, 1), gaussian(B, 1)
    leuk = leuk_mask_fn(win, L.shape)
    rbc = (Ls < 86) & (Bs >= -13) & ~leuk
    rbc = ndi.binary_fill_holes(opening(rbc, disk(2)))
    dist = ndi.distance_transform_edt(rbc)
    peaks = peak_local_max(dist, min_distance=px(2.2), labels=ndi.label(rbc)[0], exclude_border=False)
    markers = np.zeros(rbc.shape, int)
    markers[tuple(peaks.T)] = np.arange(1, len(peaks) + 1)
    lab = watershed(-dist, markers, mask=rbc)
    cells = np.zeros(rbc.shape, bool)
    for r in regionprops(lab):
        a = r.area * MPP * MPP
        # Uma hemácia: 15–70 µm², arredondada; as cortadas pela borda do campo saem.
        y0r, x0r, y1r, x1r = r.bbox
        if 15 <= a <= 80 and r.solidity >= 0.75 and y0r > 0 and x0r > 0 and y1r < rbc.shape[0] and x1r < rbc.shape[1]:
            one = lab == r.label
            # um contorno por célula: afasta 1 px das vizinhas
            cells |= ndi.binary_erosion(one, iterations=1)
    plt = (Ls < 75) & (Bs < -15) & ~leuk
    plt = remove_small_objects(plt, max_size=int(1.5 / MPP / MPP))
    lb, _ = ndi.label(plt)
    keep = [r.label for r in regionprops(lb) if r.area * MPP * MPP <= 15]
    return cells, np.isin(lb, keep)


def main(audit):
    import json

    leuk_pieces, labels, report = {}, {}, {"slug": SLUG, "nivel_um_por_px": MPP, "estruturas": {}}
    leuk_boxes = []
    for kind, pts in CELLS.items():
        pieces = []
        for x, y in pts:
            cell, off = leukocyte(x, y)
            if cell is None:
                continue
            pieces += C.fit(cell, 1, 400, offset=off, min_area_um2=20, max_dev_um=0.6)
            leuk_boxes.append((off, cell))
        if pieces:
            leuk_pieces[kind] = pieces
            labels[kind] = (pts[0][0], pts[0][1])
        report["estruturas"][kind] = {"pecas": len(pieces), "celulas_classificadas": len(pts)}

    def leuk_mask(win, shape):
        m = np.zeros(shape, bool)
        for (ox, oy), cell in leuk_boxes:
            dx, dy = ox - win[0], oy - win[1]
            ys, xs = np.nonzero(cell)
            ys, xs = ys + dy, xs + dx
            ok = (ys >= 0) & (xs >= 0) & (ys < shape[0]) & (xs < shape[1])
            m[ys[ok], xs[ok]] = True
        return ndi.binary_dilation(m, iterations=px(1.5))

    rbc_pieces, plt_pieces = [], []
    wins = fields()
    for win in wins:
        cells, plts = red_cells_and_platelets(win, leuk_mask)
        rbc_pieces += C.fit(cells, 1, 4000, offset=win[:2], min_area_um2=12, max_dev_um=0.5)
        plt_pieces += C.fit(plts, 1, 400, offset=win[:2], min_area_um2=1, max_dev_um=0.3)
    report["campos_100um"] = [list(w) for w in wins]
    report["estruturas"]["hemacia"] = {"pecas": len(rbc_pieces)}
    report["estruturas"]["plaqueta"] = {"pecas": len(plt_pieces)}

    contours = {k: {"method": "segmentado", "pieces": v} for k, v in leuk_pieces.items()}
    contours["hemacia"] = {"method": "segmentado", "pieces": rbc_pieces}
    contours["plaqueta"] = {"method": "segmentado", "pieces": plt_pieces}
    C.write_contours(SLUG, contours)
    C.update_labels(SLUG, labels)
    C.write_report(SLUG, report)
    print(json.dumps(report["estruturas"], ensure_ascii=False))
    if audit:
        os.makedirs(audit, exist_ok=True)
        for i, win in enumerate(wins):
            rgb = C.read(SLUG, *win, 1)
            sub = {k: [[[[x - win[0], y - win[1]] for x, y in ring] for ring in p] for p in v["pieces"]] for k, v in contours.items()}
            C.draw(rgb, sub, 1).save(os.path.join(audit, f"{SLUG}-campo{i}.png"))


if __name__ == "__main__":
    args = sys.argv[1:]
    main(args[args.index("--auditoria") + 1] if "--auditoria" in args else None)
