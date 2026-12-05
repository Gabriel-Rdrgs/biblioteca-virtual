"""As lâminas normais do TCGA (IDC, CC BY 3.0), escaneadas a ~0,25 µm/px:
cartilagem (laringe/faringe), mucosa da boca com músculo esquelético e
pulmão com bronquíolo. Lidas a d = 8 (~2 µm/px).

- Tecido: L* < 88, com os furos claros pequenos tapados (lacunas, capilares).
- Cartilagem: a placa é o tecido compacto (≥ 80% de tecido numa janela de
  50 µm), a maior peça; o pericôndrio é a faixa rosa (a* alto, pouca
  hematoxilina) a até 120 µm da borda da placa; o conjuntivo frouxo é o resto
  do tecido. (As lacunas não têm contorno: a matriz em volta é lilás em
  muitos pontos e os métodos de cor não as separaram com segurança.)
- Pulmão: o parênquima está colabado (tão denso quanto as paredes), então
  cada via e vaso parte de um ponto dentro da luz (SEEDS, escolhido de olho):
  a luz é o que não é tecido compacto em volta do ponto, a parede é o tecido
  compacto até 150 µm (bronquíolo) ou 250 µm (artéria). O epitélio é a borda
  da luz do bronquíolo rica em hematoxilina; agregados linfoides =
  hematoxilina muito alta e densa; antracose = pigmento preto.
- Mucosa oral: quatro grupos de cor (k-means); o epitélio é o grupo mais
  rico em hematoxilina que toca a superfície (a faixa principal e o que
  está a até 1 mm dela), o músculo esquelético os dois grupos mais
  vermelhos (fechados em região), a lâmina própria o conjuntivo até 600 µm
  do epitélio.

uso: python scripts/histologia/segmentar/tcga.py [lâmina ...] [--auditoria pasta]
"""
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

warnings.filterwarnings("ignore")
D = 8
MPPS = {"cartilagem": 0.2457, "mucosa-oral": 0.252, "bronquiolo": 0.2457}
# Furos claros que ainda são tecido (lacunas, luz de capilar), em µm²: as
# lacunas da cartilagem são quase tão claras quanto o fundo.
HOLES = {"cartilagem": 900, "mucosa-oral": 300, "bronquiolo": 150}


class Slide:
    def __init__(self, slug):
        self.slug = slug
        C.MPP = MPPS[slug]
        self.um = C.MPP * D
        self.rgb = C.whole(slug, D)
        self.f = C.features(self.rgb, sigma=1.5)
        t = remove_small_objects(self.f["Lraw"] < 88, max_size=20)
        t = remove_small_holes(t, max_size=int(HOLES[slug] / self.um**2))
        self.tissue = remove_small_objects(t, max_size=self.px(40) ** 2)
        self.report = {"slug": slug, "nivel_um_por_px": round(self.um, 2), "estruturas": {}}

    def px(self, um):
        return max(1, int(round(um / self.um)))

    def density(self, win_um):
        return ndi.uniform_filter(self.tissue.astype(float), self.px(win_um))

    def largest(self, mask):
        lab, n = ndi.label(mask)
        if not n:
            return mask
        return lab == (1 + int(np.argmax(ndi.sum(mask, lab, range(1, n + 1)))))

    def finish(self, masks, audit, extra=None, budgets=None):
        budgets = budgets or {}
        contours, labels = {}, {}
        edges = C.edges_of(self.rgb)
        for sid, (mask, min_um2) in masks.items():
            if mask.sum() * self.um**2 < min_um2:
                print("  sem", sid)
                continue
            contours[sid] = {"method": "segmentado", "pieces": C.fit(mask, D, budgets.get(sid, 3000), min_area_um2=min_um2)}
            labels[sid] = C.inner_point(mask, D)
            value, ctrl = C.boundary_adherence(mask, edges, 2, 5)
            self.report["estruturas"].setdefault(sid, {}).update(
                {"pecas": len(contours[sid]["pieces"]), "aderencia_borda_4um": {"contorno": round(value, 3), "controle": round(ctrl, 3)}}
            )
        for sid, pieces in (extra or {}).items():
            contours[sid] = {"method": "segmentado", "pieces": pieces}
            self.report["estruturas"].setdefault(sid, {})["pecas"] = len(pieces)
        C.write_contours(self.slug, contours)
        C.update_labels(self.slug, {k: v for k, v in labels.items() if v})
        C.write_report(self.slug, self.report)
        print(self.slug, {k: v.get("pecas") for k, v in self.report["estruturas"].items()})
        if audit:
            os.makedirs(audit, exist_ok=True)
            C.draw(self.rgb, {k: v["pieces"] for k, v in contours.items()}, D).save(os.path.join(audit, f"{self.slug}-geral.png"))


def cartilagem(audit):
    s = Slide("cartilagem")
    dens = s.density(50)
    plate = s.largest(opening(s.tissue & (dens >= 0.8), disk(s.px(20))))
    plate = remove_small_holes(closing(plate, disk(s.px(10))), max_size=s.px(200) ** 2) & ndi.binary_fill_holes(s.tissue)
    edge = plate & (ndi.distance_transform_edt(plate) <= s.px(120))
    a, h = gaussian(s.f["A"], 3), gaussian(s.f["H"], 3)
    pink = edge & (a > np.median(a[plate])) & (h < np.median(h[plate]))
    peri = G.clean(pink, s.um, 2, 20000)
    cart = G.clean(plate & ~peri, s.um, 2, 50000)
    loose = G.clean(s.tissue & ~plate, s.um, 1, 5000)

    s.finish(
        {"cartilagem": (cart, 50000), "pericondrio": (peri, 20000), "conjuntivo-frouxo": (loose, 5000)},
        audit,
    )


# Um ponto dentro de cada luz (px cheios), escolhido de olho na auditoria —
# o resto do contorno sai da imagem. O parênquima desta lâmina está
# colabado e é tão denso quanto as paredes, então a luz é o ponto de partida.
SEEDS = {
    "bronquiolo": [(12160, 3280)],
    "arteria": [(9600, 8000), (7520, 13600), (11040, 15200), (5920, 18880)],
}
WALL_UM = {"bronquiolo": 150, "arteria": 400}


def walled(s, seed, wall_um, dens, color=None):
    """A luz que contém o ponto (o que não é tecido compacto; se o ponto caiu
    em sangue ou fibrina, o ponto aberto mais perto, até 60 µm) e a parede em
    volta: o tecido ligado à luz, até wall_um."""
    x, y = seed[0] // D, seed[1] // D
    near = np.zeros(s.tissue.shape, bool)
    r = s.px(900)
    near[max(0, y - r) : y + r, max(0, x - r) : x + r] = True
    open_ = (dens < 0.6) & near
    if not open_[y, x]:
        win = s.px(60)
        ys, xs = np.nonzero(open_[y - win : y + win, x - win : x + win])
        if not len(ys):
            return None, None
        i = int(np.argmin((ys - win) ** 2 + (xs - win) ** 2))
        y, x = y - win + ys[i], x - win + xs[i]
    lab, _ = ndi.label(open_)
    lumen = ndi.binary_fill_holes(remove_small_holes(lab == lab[y, x], max_size=s.px(80) ** 2))
    dist = ndi.distance_transform_edt(~lumen)
    wall = s.tissue & (dens >= 0.6) & (dist <= s.px(wall_um))
    if color is not None:
        # a média (junto à luz, até 150 µm) + a adventícia rosada mais fora
        wall &= (dist <= s.px(150)) | color
    lab2, _ = ndi.label(wall | dilation(lumen, disk(1)))
    whole = ndi.binary_fill_holes(closing(lab2 == lab2[y, x], disk(s.px(10))))
    return lumen, opening(whole, disk(s.px(6)))


def bronquiolo(audit):
    s = Slide("bronquiolo")
    dens = ndi.uniform_filter(s.tissue.astype(float), s.px(20))
    h = gaussian(s.f["H"], 2)
    # A parede da artéria (média de músculo liso + adventícia) é rosada; o
    # parênquima colabado em volta, arroxeado.
    a = gaussian(s.f["A"], 4)
    pinkish = closing(a > threshold_otsu(a[s.tissue]), disk(s.px(8)))
    found = {}
    lumens = {}
    for kind, seeds in SEEDS.items():
        m = np.zeros(s.tissue.shape, bool)
        l = np.zeros(s.tissue.shape, bool)
        for seed in seeds:
            lumen, whole = walled(s, seed, WALL_UM[kind], dens, pinkish if kind == "arteria" else None)
            if whole is not None:
                m |= whole
                l |= lumen
        found[kind], lumens[kind] = m, l
    bron, art = found["bronquiolo"], found["arteria"] & ~found["bronquiolo"]
    # A adventícia rosada que liga trechos da mesma artéria (cortada em S).
    sleeve = pinkish & s.tissue & (dens >= 0.6) & (ndi.distance_transform_edt(~lumens["arteria"]) <= s.px(600)) & ~bron
    lab, _ = ndi.label(sleeve | art)
    keep = np.unique(lab[art])
    art = ndi.binary_fill_holes(closing(np.isin(lab, keep[keep > 0]), disk(s.px(10)))) & ~bron
    rim = dilation(lumens["bronquiolo"], disk(s.px(35))) & ~lumens["bronquiolo"] & s.tissue
    epi = G.clean(rim & (h > np.median(h[s.tissue])), s.um, 1, 2000)
    lymph = G.clean(s.tissue & (h > np.percentile(h[s.tissue], 93)) & (dens >= 0.9) & ~bron & ~art, s.um, 3, 15000, 2000)
    lymph = closing(lymph, disk(s.px(15))) & s.tissue & ~bron & ~art
    soot = G.clean((gaussian(s.f["Lraw"], 1) < 22) & s.tissue, s.um, 0, 30)
    paren = G.clean(ndi.binary_fill_holes(closing(s.tissue, disk(s.px(25)))) & ~bron & ~art & ~lymph, s.um, 2, 50000)
    s.report["sementes"] = SEEDS
    s.finish(
        {
            "bronquiolo": (bron, 20000),
            "epitelio-bronquiolar": (epi, 2000),
            "arteria": (art, 20000),
            "agregado-linfoide": (lymph, 15000),
            "antracose": (soot, 30),
            "parenquima-alveolar": (paren, 50000),
        },
        audit,
    )


def mucosa(audit):
    s = Slide("mucosa-oral")
    t = s.tissue
    # Quatro grupos de cor (suavizados a ~10 µm): o epitélio é o mais rico em
    # hematoxilina, o conjuntivo o menos vermelho, e os outros dois são
    # músculo (claro e comprimido).
    sm = {k: gaussian(s.f[k], s.px(10)) for k in ("L", "A", "B", "H", "T")}
    x = np.stack([sm[k][t] for k in sm], -1)
    x = (x - x.mean(0)) / x.std(0)
    g = np.full(t.shape, -1)
    g[t] = C.kmeans(x, 4)
    stats = {k: {n: float(sm[n][g == k].mean()) for n in ("L", "A", "H")} for k in range(4)}
    k_epi = max(stats, key=lambda k: stats[k]["H"])
    rest = [k for k in stats if k != k_epi]
    # Os dois grupos mais vermelhos são músculo: o claro e o comprimido (as
    # faixas escuras são o próprio músculo dobrado no corte).
    k_ct = min(rest, key=lambda k: stats[k]["A"])
    k_red = [k for k in rest if k != k_ct]
    s.report["grupos"] = {str(k): {n: round(v, 2) for n, v in st.items()} for k, st in stats.items()}
    s.report["grupos_papel"] = {"epitelio": k_epi, "musculo": k_red, "conjuntivo": k_ct}
    # O epitélio primeiro: o grupo mais rico em hematoxilina que toca a
    # superfície — a faixa principal e o que está a até 1 mm dela (a faixa
    # roxa solta na borda de baixo — dobra? tecido linfoide? — não dá para
    # afirmar).
    rich = G.clean(g == k_epi, s.um, 2, 30000, 3000)
    lab, _ = ndi.label(rich)
    out = dilation(~ndi.binary_fill_holes(closing(t, disk(s.px(20)))), disk(s.px(30)))
    touch = np.unique(lab[out & (lab > 0)])
    epi = remove_small_holes(np.isin(lab, touch[touch > 0]), max_size=s.px(80) ** 2) & t
    main = s.largest(epi)
    lab, _ = ndi.label(epi)
    near = np.unique(lab[(ndi.distance_transform_edt(~main) <= s.px(1000)) & (lab > 0)])
    epi = np.isin(lab, near[near > 0])
    # Músculo: o grupo vermelho claro; o vermelho-escuro (músculo comprimido
    # ou dobrado no corte) só longe do epitélio — junto dele é o conjuntivo
    # denso da lâmina própria.
    light, dark = sorted(k_red, key=lambda k: -stats[k]["L"])
    far = ndi.distance_transform_edt(~epi) > s.px(400)
    red = (g == light) | ((g == dark) & far)
    # logo abaixo do epitélio (150 µm) é sempre lâmina própria
    under = ndi.distance_transform_edt(~epi) <= s.px(150)
    mus = G.clean(closing(red, disk(s.px(20))) & ndi.binary_fill_holes(t) & ~epi & ~under, s.um, 3, 30000, 40000)
    lp = G.clean(t & ~mus & ~epi & (ndi.distance_transform_edt(~epi) <= s.px(600)), s.um, 2, 20000, 20000)
    s.finish({"epitelio": (epi, 30000), "lamina-propria": (lp, 20000), "musculo-esqueletico": (mus, 30000)}, audit)


RECIPES = {"cartilagem": cartilagem, "bronquiolo": bronquiolo, "mucosa-oral": mucosa}

if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or list(RECIPES):
        RECIPES[k](audit)
