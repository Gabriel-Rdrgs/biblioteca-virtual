"""As lâminas novas do GTEx: cerebelo, córtex cerebral, glândula salivar,
tireoide, artéria muscular (tibial) e cólon. A 2 µm/px.

- Cerebelo: a granulosa é a faixa de núcleos densos (hematoxilina alta); o
  resto é camada molecular (neste corte não há substância branca: há
  células de Purkinje dos dois lados de cada faixa granulosa); a camada de
  Purkinje é a fronteira entre molecular e granulosa (~20 µm).
- Córtex cerebral: a substância cinzenta (o tecido), os vasos (luzes
  redondas com parede) e as meninges (o tecido fino colado à superfície).
- Glândula salivar: os lóbulos (parênquima rico em núcleos), os ductos
  (luzes dentro dos lóbulos e septos), os septos (o conjuntivo entre os
  lóbulos) e o tecido adiposo.
- Tireoide: o coloide (vermelho, liso e compacto, dentro dos folículos), o epitélio
  folicular (a faixa de ~12 µm em volta de cada coloide) e o conjuntivo
  entre os folículos.
- Artéria muscular: a luz (o maior espaço fechado pela parede), a média (o
  anel do grupo de cor mais escuro, músculo liso), a íntima (o que fica
  dentro do anel — nesta lâmina, muito espessada) e a adventícia (por fora).
- Cólon: a mucosa (a faixa rica em núcleos que toca a superfície), a
  muscular externa (o grupo vermelho longe da mucosa) e a submucosa (o
  conjuntivo entre as duas).

uso: python scripts/histologia/segmentar/orgaos.py [lâmina ...] [--auditoria pasta]
"""
import json
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.filters import gaussian, threshold_otsu
from skimage.measure import regionprops
from skimage.morphology import closing, dilation, disk, opening, remove_small_holes, remove_small_objects

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402
import generico as G  # noqa: E402
from espacos import round_spaces  # noqa: E402

warnings.filterwarnings("ignore")
D = 4
UM = C.MPP * D


def px(um):
    return max(1, int(round(um / UM)))


def adh(mask, edges, tol=2, control=5):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def base(slug):
    rgb = C.whole(slug, D)
    f = C.features(rgb)
    tissue = remove_small_objects(f["Lraw"] < 82, max_size=20)
    tissue = remove_small_holes(remove_small_objects(tissue, max_size=px(150) ** 2), max_size=px(40) ** 2)
    return rgb, f, tissue


def two_groups(f, mask, by="A"):
    """k-means de dois grupos dentro da máscara; devolve (grupo alto, grupo baixo) pelo atributo."""
    x = np.stack([f["L"][mask], f["A"][mask], f["B"][mask], f["H"][mask], f["T"][mask]], -1)
    x = (x - x.mean(0)) / x.std(0)
    g = np.full(mask.shape, -1)
    g[mask] = C.kmeans(x, 2)
    hi = int(np.argmax([f[by][g == k].mean() for k in (0, 1)]))
    return g == hi, g == 1 - hi


def walled_lumens(white, wall, area_um2, frac=0.7, ring_um=8):
    cand = round_spaces(white, area_um2, 0.8)
    lab, n = ndi.label(cand)
    keep = []
    for i in range(1, n + 1):
        one = lab == i
        ring = dilation(one, disk(px(ring_um))) & ~dilation(one, disk(1))
        if wall[ring].mean() >= frac:
            keep.append(i)
    return np.isin(lab, keep)


def finish(slug, rgb, masks, report, audit_dir, budgets=None):
    budgets = budgets or {}
    contours, labels = {}, {}
    edges = C.edges_of(rgb)
    for sid, (mask, min_um2) in masks.items():
        if mask.sum() * UM * UM < min_um2:
            continue
        contours[sid] = C.fit(mask, D, budgets.get(sid, 3000), min_area_um2=min_um2)
        labels[sid] = C.inner_point(mask, D)
        report["estruturas"].setdefault(sid, {})
        report["estruturas"][sid].update({"pecas": len(contours[sid]), "aderencia_borda_4um": adh(mask, edges)})
    C.write_contours(slug, {k: {"method": "segmentado", "pieces": v} for k, v in contours.items()})
    C.update_labels(slug, {k: v for k, v in labels.items() if v})
    C.write_report(slug, report)
    print(slug, {k: v.get("pecas") for k, v in report["estruturas"].items()})
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        C.draw(rgb, contours, D).resize((rgb.shape[1] // 3, rgb.shape[0] // 3)).save(os.path.join(audit_dir, f"{slug}-geral.png"))


def rep(slug):
    return {"slug": slug, "nivel_um_por_px": round(UM, 2), "estruturas": {}}


def cerebelo(audit):
    slug = "cerebelo"
    rgb, f, tissue = base(slug)
    h = gaussian(f["H"], 3)
    gran = G.clean(tissue & (h > threshold_otsu(h[tissue])), UM, 2, 20000, 5000)
    mol = tissue & ~gran
    purk = mol & dilation(gran, disk(px(20))) & ~gran
    r = rep(slug)
    other = G.clean(tissue & (f["H"] > threshold_otsu(f["H"][tissue])), UM, 2, 20000, 5000)
    r["estruturas"]["camada-granulosa"] = {"dice_entre_metodos": round(C.dice(gran, other), 3)}
    finish(
        slug,
        rgb,
        {
            "camada-molecular": (G.clean(mol & ~purk, UM, 1, 20000), 20000),
            "camada-purkinje": (opening(purk, disk(1)), 5000),
            "camada-granulosa": (gran, 20000),
        },
        r,
        audit,
    )


def cortex_vessels(f, tissue):
    """Luzes de vaso: espaços bem brancos (não o neurópilo claro da camada
    I), de ≥150 µm², cercados de tecido em ≥75% de um anel de 8 µm. Saem as
    bolhas do rasgo do corte (≥3 candidatos a menos de 40 µm) e o espaço
    das meninges (encosta no fundo da lâmina)."""
    body = ndi.binary_fill_holes(closing(tissue, disk(px(30))))
    white = opening((f["Lraw"] > 88) & body, disk(1))
    lab, _ = ndi.label(white)
    keep = []
    for r in regionprops(lab):
        if not (150 <= r.area * UM * UM <= 40000) or r.solidity < 0.6:
            continue
        y0, x0, y1, x1 = r.bbox
        pad = px(12)
        Y0, X0 = max(0, y0 - pad), max(0, x0 - pad)
        sub = lab[Y0 : y1 + pad, X0 : x1 + pad] == r.label
        ring = dilation(sub, disk(px(8))) & ~dilation(sub, disk(1))
        if tissue[Y0 : y1 + pad, X0 : x1 + pad][ring].mean() >= 0.75:
            keep.append(r)
    out = np.zeros(tissue.shape, bool)
    cy = np.array([r.centroid[0] for r in keep])
    cx = np.array([r.centroid[1] for r in keep])
    near = px(40)
    outside = dilation(~body, disk(px(30)))
    for i, r in enumerate(keep):
        d = np.hypot(cy - cy[i], cx - cx[i])
        if (d < near).sum() - 1 >= 3:
            continue
        coords = r.coords
        if outside[coords[:, 0], coords[:, 1]].any():
            continue
        out[coords[:, 0], coords[:, 1]] = True
    return dilation(out, disk(px(5)))


def cortex(audit):
    slug = "cortex-cerebral"
    rgb, f, tissue = base(slug)
    # Meninges: o tecido fino colado à superfície (a pia-máter e os vasos
    # das meninges) — some numa abertura de 40 µm, ao contrário do córtex.
    main = opening(tissue, disk(px(40)))
    lab, n = ndi.label(main)
    main = lab == (1 + int(np.argmax(ndi.sum(main, lab, range(1, n + 1)))))
    cortex_body = tissue & dilation(main, disk(px(40)))
    men = G.clean(tissue & ~cortex_body & (ndi.distance_transform_edt(~main) < px(500)), UM, 1, 2000)
    vessels = cortex_vessels(f, tissue) & cortex_body
    gray = G.clean(cortex_body & ~vessels, UM, 0, 50000)
    finish(
        slug,
        rgb,
        {"substancia-cinzenta": (gray, 50000), "vaso": (vessels, 100), "meninges": (men, 2000)},
        rep(slug),
        audit,
    )


def salivar(audit):
    slug = "glandula-salivar"
    rgb, f, tissue = base(slug)
    adip = G.adipose(f, UM, cell_um2=(500, 80000), lobule_um2=4000, solidity=0.7, eccentricity=0.95)
    inside = tissue & ~adip
    h = gaussian(f["H"], 4)
    lob = G.clean(inside & (h > threshold_otsu(h[inside])), UM, 3, 20000, 20000)
    lob = closing(lob, disk(px(10))) & inside
    # Os ductos dilatados dentro do lóbulo também são espaços brancos
    # redondos: o que fica dentro do lóbulo não é adiposo.
    adip = G.clean(adip & ~dilation(lob, disk(px(10))), UM, 0, 4000)
    # Tecido adiposo é um grupo de células: um espaço redondo sozinho é
    # vaso ou ducto dilatado.
    lab, n = ndi.label(adip)
    cells, _ = ndi.label((f["Lraw"] > 82) & adip)
    big = np.bincount(cells.ravel()) * UM * UM >= 500
    big[0] = False
    many = [i for i in range(1, n + 1) if big[np.unique(cells[lab == i])].sum() >= 3]
    adip = np.isin(lab, many)
    white = (f["Lraw"] > 78) & ndi.binary_fill_holes(tissue)
    ducts = dilation(walled_lumens(white & ~adip, inside, (180, 40000), 0.75), disk(px(8))) & ~adip
    septa = G.clean(inside & ~lob & ~ducts, UM, 1, 5000)
    finish(
        slug,
        rgb,
        {
            "lobulo": (lob & ~ducts, 20000),
            "ducto": (ducts, 180),
            "septo": (septa, 5000),
            "adiposo": (adip, 4000),
        },
        rep(slug),
        audit,
    )


def tireoide(audit):
    slug = "tireoide"
    rgb, f, tissue = base(slug)
    # Coloide: vermelho (a* alto), liso (textura baixa), pouco núcleo.
    a, t, h = gaussian(f["A"], 2), gaussian(f["T"], 2), gaussian(f["H"], 2)
    col = tissue & (a > threshold_otsu(a[tissue])) & (t < np.percentile(t[tissue], 60)) & (h < np.percentile(h[tissue], 60))
    col = ndi.binary_fill_holes(G.clean(col, UM, 2, 300))
    # O coloide enche o folículo: é compacto. As faixas de conjuntivo e
    # sangue entre os folículos, também vermelhas, são alongadas e tortas.
    lab, _ = ndi.label(col)
    col = np.isin(lab, [r.label for r in regionprops(lab) if r.solidity >= 0.75])
    epi = dilation(col, disk(px(12))) & tissue & ~col
    ct = G.clean(tissue & ~col & ~epi, UM, 2, 3000)
    # O epitélio é estrutura de célula: todas as instâncias, mas só em 4
    # campos de ~600 µm (o acordo da pergunta 1), para o arquivo não pesar.
    win = np.zeros(tissue.shape, bool)
    for x0, y0, x1, y1 in G.fields(closing(col | epi, disk(px(20))), D, n=4, half=600, min_gap=3000):
        win[max(0, y0 // D) : y1 // D, max(0, x0 // D) : x1 // D] = True
    epi &= win
    finish(
        slug,
        rgb,
        {"coloide": (col, 300), "epitelio-folicular": (epi, 100), "conjuntivo": (ct, 3000)},
        rep(slug),
        audit,
        {"coloide": 4000, "epitelio-folicular": 3000, "conjuntivo": 2000},
    )


def arteria(audit):
    slug = "arteria-muscular"
    rgb, f, tissue = base(slug)
    # Luz: o maior espaço branco fechado pela parede.
    filled = ndi.binary_fill_holes(closing(tissue, disk(px(40))))
    holes = filled & ~tissue
    lab, n = ndi.label(holes)
    lumen = lab == (1 + int(np.argmax(ndi.sum(holes, lab, range(1, n + 1)))))
    # Três grupos de cor (suavizados a ~12 µm): o músculo liso da média é o
    # mais escuro; a íntima espessada (mixoide, azulada) e o conjuntivo
    # (rosa claro) ficam nos outros dois. A média é o anel do grupo escuro;
    # o que está dentro dele é íntima, o que está fora é adventícia.
    sm = {k: gaussian(f[k], px(12)) for k in ("L", "A", "B", "H", "T")}
    x = np.stack([sm[k][tissue] for k in sm], -1)
    x = (x - x.mean(0)) / x.std(0)
    g = np.full(tissue.shape, -1)
    g[tissue] = C.kmeans(x, 3)
    dark = int(np.argmin([f["L"][g == k].mean() for k in range(3)]))
    med = closing(opening(g == dark, disk(px(6))), disk(px(20))) & tissue
    lab, n = ndi.label(med)
    med = lab == (1 + int(np.argmax(ndi.sum(med, lab, range(1, n + 1)))))
    med = remove_small_holes(med, max_size=px(200) ** 2)
    ring = ndi.binary_fill_holes(med)
    inti = G.clean(tissue & ring & ~med, UM, 2, 20000)
    adv = G.clean(tissue & ~ring, UM, 2, 20000)
    r = rep(slug)
    other = closing(gaussian(f["L"], px(12)) < threshold_otsu(gaussian(f["L"], px(12))[tissue]), disk(px(20))) & tissue
    r["estruturas"]["media"] = {"dice_entre_metodos": round(C.dice(med, other), 3)}
    finish(
        slug,
        rgb,
        {
            "luz": (lumen, 20000),
            "intima": (inti, 20000),
            "media": (med, 50000),
            "adventicia": (adv, 20000),
        },
        r,
        audit,
    )


def colon(audit):
    slug = "colon"
    rgb, f, tissue = base(slug)
    outside = ~tissue
    h = gaussian(f["H"], 4)
    rich = G.clean(tissue & (h > threshold_otsu(h[tissue])), UM, 3, 20000)
    lab, _ = ndi.label(rich)
    touching = np.unique(lab[dilation(outside, disk(3)) & (lab > 0)])
    muc = remove_small_holes(np.isin(lab, touching[touching > 0]), max_size=px(200) ** 2)
    rest = tissue & ~muc
    far = rest & ~dilation(muc, disk(px(100)))
    red, _ = two_groups(f, far, by="A")
    mus = G.clean(red, UM, 3, 50000, 20000)
    sub = G.clean(rest & ~mus, UM, 2, 20000)
    finish(slug, rgb, {"mucosa": (muc, 20000), "submucosa": (sub, 20000), "muscular-externa": (mus, 50000)}, rep(slug), audit)


RECIPES = {
    "cerebelo": cerebelo,
    "cortex-cerebral": cortex,
    "glandula-salivar": salivar,
    "tireoide": tireoide,
    "arteria-muscular": arteria,
    "colon": colon,
}

if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or list(RECIPES):
        RECIPES[k](audit)
