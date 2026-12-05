"""Epitélios estratificados sobre conjuntivo: esôfago (mucosa), pele e bexiga.

O mesmo raciocínio nas três (a 2 µm/px):

- Epitélio (todo): a faixa rica em hematoxilina (núcleos empilhados) que
  toca a superfície livre do corte. O conjuntivo e o músculo têm menos
  núcleos por área; as glândulas da derme são ricas em núcleos mas não
  tocam a superfície.
- Camadas, medidas a partir das duas bordas do epitélio: a basal (junto ao
  conjuntivo), a superficial (junto à luz) e o meio (espinhosa). Na pele, a
  camada córnea é o tecido pálido, sem núcleos, por cima do epitélio.
- Conjuntivo, pela distância ao epitélio: lâmina própria ou derme papilar
  (perto) e derme reticular (longe); papilas = o conjuntivo que entra no
  epitélio (dentro do fechamento do epitélio).
- Músculo liso (muscular da mucosa, detrusor): o grupo vermelho (a* alto)
  longe do epitélio, como nos músculos.

As larguras das faixas (em µm) estão em cada configuração e foram medidas
nas próprias lâminas.

uso: python scripts/histologia/segmentar/epitelios.py [esofago|pele|bexiga ...] [--auditoria pasta]
"""
import os
import sys
import warnings

import numpy as np
from scipy import ndimage as ndi
from skimage.filters import gaussian, threshold_otsu
from skimage.morphology import closing, dilation, disk, opening, remove_small_holes, remove_small_objects

sys.path.insert(0, os.path.dirname(__file__))
import comum as C  # noqa: E402
import generico as G  # noqa: E402

warnings.filterwarnings("ignore")
D = 4
UM = C.MPP * D

SLIDES = {
    "esofago": {
        "slug": "esofago",
        "epi": "epitelio",
        "basal": ("camada-basal", 14),
        "surface": ("celulas-superficiais", 20),
        "papila": "papila",
        "near_ct": ("lamina-propria", 300),
        "muscle": "muscular-mucosa",
    },
    "bexiga": {
        "slug": "bexiga",
        "epi": "urotelio",
        "surface": ("guarda-chuva", 14),
        "near_ct": ("lamina-propria", 400),
        "muscle": "detrusor",
    },
    "pele": {
        "slug": "pele",
        "epi": "camada-espinhosa",
        "basal": ("camada-basal", 12),
        "cornea": ("camada-cornea", 80),
        "near_ct": ("derme-papilar", 120),
        "far_ct": "derme-reticular",
        "glands": "sudoripara",
    },
}


def adh(mask, edges, tol, control):
    value, ctrl = C.boundary_adherence(mask, edges, tol, control)
    return {"contorno": round(value, 3), "controle": round(ctrl, 3)}


def px(um):
    return max(1, int(round(um / UM)))


def run(key, audit_dir=None):
    cfg = SLIDES[key]
    slug = cfg["slug"]
    rgb = C.whole(slug, D)
    f = C.features(rgb)
    tissue, white = G.tissue(f)
    tissue = remove_small_holes(remove_small_objects(tissue, max_size=px(150) ** 2), max_size=px(80) ** 2)
    outside = ~tissue
    surface_line = tissue & dilation(outside, disk(2))

    # Epitélio: hematoxilina alta (núcleos empilhados), em faixa que toca a superfície.
    h = gaussian(f["H"], 2)
    rich = tissue & (h > threshold_otsu(h[tissue]))
    rich = opening(rich, disk(2))
    lab, n = ndi.label(rich)
    touching = np.unique(lab[surface_line & (lab > 0)])
    epi = np.isin(lab, touching[touching > 0])
    epi = remove_small_holes(closing(epi, disk(2)), max_size=px(60) ** 2)
    epi = remove_small_objects(epi, max_size=px(300) ** 2)
    rest = tissue & ~epi

    contours, labels, report = {}, {}, {"slug": slug, "nivel_um_por_px": round(UM, 2), "estruturas": {}}
    edges = C.edges_of(rgb)

    def put(sid, mask, budget=3000, min_um2=2000):
        if mask.sum() * UM * UM < min_um2:
            return
        contours[sid] = C.fit(mask, D, budget, min_area_um2=min_um2)
        labels[sid] = C.inner_point(mask, D)
        report["estruturas"][sid] = {"pecas": len(contours[sid]), "aderencia_borda_4um": adh(mask, edges, 2, 5)}

    # Camadas medidas das bordas do epitélio.
    d_surface = ndi.distance_transform_edt(~(outside & dilation(epi, disk(2))))
    d_ct = ndi.distance_transform_edt(~(rest & dilation(epi, disk(2))))
    core = epi.copy()
    if "basal" in cfg:
        sid, width = cfg["basal"]
        basal = epi & (d_ct <= px(width)) & (d_surface > px(width))
        put(sid, opening(basal, disk(1)), min_um2=1000)
        core &= ~basal
    if "surface" in cfg:
        sid, width = cfg["surface"]
        top = epi & (d_surface <= px(width))
        put(sid, opening(top, disk(1)), min_um2=1000)
        core &= ~top
    if "cornea" in cfg:
        sid, width = cfg["cornea"]
        # A córnea: tecido pálido, sem núcleos, entre o epitélio e o lado de fora.
        corn = rest & (h < np.percentile(h[tissue], 35)) & (d_surface <= px(width)) & dilation(epi, disk(px(width)))
        corn = opening(corn, disk(1))
        put(sid, corn, min_um2=1000)
        rest &= ~corn
    put(cfg["epi"], core if "basal" in cfg or "surface" in cfg else epi)

    # Papilas: o conjuntivo que entra no epitélio.
    if "papila" in cfg:
        pap = rest & closing(epi, disk(px(40))) & ~opening(rest, disk(px(25)))
        put(cfg["papila"], opening(pap, disk(1)), min_um2=800)
        rest &= ~pap

    # Músculo liso: o grupo vermelho, longe do epitélio.
    if "muscle" in cfg:
        inside = rest & (d_ct > px(30))
        x = np.stack([f["L"][inside], f["A"][inside], f["B"][inside], f["T"][inside]], -1)
        if len(x) > 1000:
            x = (x - x.mean(0)) / x.std(0)
            grp = np.full(inside.shape, -1)
            grp[inside] = C.kmeans(x, 2)
            red = int(np.argmax([f["A"][grp == g].mean() for g in (0, 1)]))
            mus = G.clean(grp == red, UM, 2, 15000, 3000)
            if f["A"][mus].mean() - f["A"][rest & ~mus].mean() > 3:
                put(cfg["muscle"], mus, min_um2=15000)
                rest &= ~mus

    # Glândulas da derme (sudoríparas): núcleos agrupados que não tocam a superfície.
    if "glands" in cfg:
        deep = np.isin(lab, np.setdiff1d(np.unique(lab[lab > 0]), touching)) & rest
        gl = remove_small_objects(closing(deep, disk(2)), max_size=px(40) ** 2)
        put(cfg["glands"], gl, min_um2=1500)
        rest &= ~gl

    sid, dist = cfg["near_ct"]
    near = rest & (d_ct <= px(dist))
    put(sid, G.clean(near, UM, 1, 2000))
    if "far_ct" in cfg:
        put(cfg["far_ct"], G.clean(rest & ~near, UM, 2, 20000), min_um2=20000)

    # Concordância do epitélio com um segundo método: Otsu na hematoxilina sem o filtro da superfície.
    other = remove_small_objects(opening(tissue & (h > threshold_otsu(h[tissue])), disk(2)), max_size=px(300) ** 2)
    report["estruturas"].setdefault(cfg["epi"], {})["dice_entre_metodos"] = round(C.dice(epi, other), 3)

    # Núcleos do epitélio, em 3 campos de 40×.
    nuc, dices = [], []
    for win in G.fields(epi, D, n=3, half=200, min_gap=2500):
        _, m, m_b = G.nuclei(slug, win, area_um2=(8, 100))
        nuc += C.to_pieces(m, 1, offset=win[:2], min_area_um2=8, eps_px=0.8)
        dices.append(C.dice(m, m_b))
    report["campos_nucleos"] = {"pecas": len(nuc), "dice_entre_metodos": round(float(np.mean(dices)), 3) if dices else None}

    # Mescla: o que esta receita não refaz (folículo, sebácea) continua como estava.
    import json

    current = json.load(open(os.path.join(C.DATA, "contornos", f"{slug}.json"), encoding="utf8"))
    current.update({k: {"method": "segmentado", "pieces": v} for k, v in contours.items()})
    C.write_contours(slug, current)
    C.update_labels(slug, {k: v for k, v in labels.items() if v})
    C.write_report(slug, report)
    print(report)
    if audit_dir:
        os.makedirs(audit_dir, exist_ok=True)
        C.draw(rgb, contours, D).resize((rgb.shape[1] // 3, rgb.shape[0] // 3)).save(
            os.path.join(audit_dir, f"{slug}-geral.png")
        )


if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or list(SLIDES):
        run(k, audit)
