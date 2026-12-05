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


def blobs(mask, area, solidity=0.0, ecc=1.0):
    lb, _ = ndi.label(mask)
    keep = [r.label for r in regionprops(lb) if area[0] <= r.area <= area[1] and r.solidity >= solidity and r.eccentricity <= ecc]
    return np.isin(lb, keep)


CANAIS = [
    (163, 20), (345, 90), (380, 65), (462, 62), (605, 30), (620, 70), (770, 95), (830, 115),
    (462, 160), (525, 160), (735, 205), (812, 210), (515, 235), (320, 225), (215, 197), (135, 225),
    (330, 330), (290, 410), (475, 368), (620, 360), (710, 400), (820, 330), (775, 505), (665, 510),
    (462, 545), (555, 580), (260, 575), (350, 650), (465, 690), (550, 680), (630, 650), (720, 775),
    (90, 765), (285, 770), (595, 815), (775, 640), (205, 515),
]


def osso(audit):
    slug, d = "osso-compacto", 1
    rgb = C.whole(slug, d)
    lab = rgb2lab(rgb / 255.0)
    L, A = gaussian(lab[..., 0], 2), gaussian(lab[..., 1], 2)
    field = remove_small_objects(L > 25, max_size=5000)  # fora os cantos pretos da ocular
    field = ndi.binary_erosion(ndi.binary_fill_holes(field), iterations=10)
    Lf = gaussian(lab[..., 0], 1)
    # Os centros dos canais foram marcados de olho (CANAIS, px da imagem de
    # 850 px → ×2): a cor sozinha confunde a luz com as lamelas claras. Cada
    # canal cresce a partir do ponto, pela região clara, até 34 px de raio.
    yy, xx = np.mgrid[: Lf.shape[0], : Lf.shape[1]]
    canais = np.zeros(Lf.shape, bool)
    light = Lf > 74
    for cx, cy in CANAIS:
        x, y = cx * 2, cy * 2
        near = (xx - x) ** 2 + (yy - y) ** 2 <= 34**2
        lbn, _ = ndi.label(light & near)
        k = lbn[y, x]
        one = (lbn == k) if k else ((xx - x) ** 2 + (yy - y) ** 2 <= 14**2)
        if one.sum() < 150:
            one = (xx - x) ** 2 + (yy - y) ** 2 <= 14**2
        canais |= ndi.binary_fill_holes(closing(one, disk(3)))
    # Volkmann: o claro comprido (L* > 86) que atravessa.
    pale = opening((Lf > 86) & field, disk(2))
    lb, _ = ndi.label(pale)
    volk = np.zeros_like(pale)
    for r in regionprops(lb):
        if r.eccentricity > 0.93 and r.major_axis_length > 120 and r.area > 1500:
            volk[lb == r.label] = True
    canais &= ~volk
    volk = ndi.binary_fill_holes(closing(volk, disk(4)))
    matriz = field & ~canais & ~volk
    matriz = remove_small_objects(opening(matriz, disk(3)), max_size=50000)
    finish(
        slug,
        rgb,
        d,
        {"canal-havers": (canais, 250, 1500), "canal-volkmann": (volk, 1500, 600), "matriz-ossea": (matriz, 50000, 2500)},
        audit,
    )


def ganglio(audit):
    slug, d = "ganglio-espinal", 2
    rgb = C.whole(slug, d)
    lab = rgb2lab(rgb / 255.0)
    L = gaussian(lab[..., 0], 2)
    tissue = ndi.binary_fill_holes(remove_small_objects(L < 88, max_size=20000))
    # Corpo do neurônio: liso (textura quase nula) e redondo, do tamanho de
    # uma célula grande; em volta, as satélites e as fibras dão textura.
    lr = lab[..., 0]
    tex = gaussian(np.sqrt(np.maximum(ndi.uniform_filter(lr * lr, 7) - ndi.uniform_filter(lr, 7) ** 2, 0)), 2)
    soma = blobs(opening((tex < 1.6) & tissue, disk(4)), (500, 6000), 0.85, 0.85)
    soma = ndi.binary_fill_holes(closing(soma, disk(2)))
    # um buraco vazio (branco) também é liso e redondo: fora
    lbs, n = ndi.label(soma)
    if n:
        bright = np.array(ndi.mean(L, lbs, range(1, n + 1))) > 72
        soma &= ~np.isin(lbs, np.flatnonzero(bright) + 1)
    zone = closing(ndi.binary_dilation(soma, iterations=25), disk(20)) & tissue
    zone = remove_small_objects(zone, max_size=30000)
    caps_band = tissue & (ndi.distance_transform_edt(tissue) <= 25)
    lb, _ = ndi.label(~tissue)
    h, w = tissue.shape
    # a cápsula é a borda do tecido que dá para o fundo de baixo
    bottom = np.zeros_like(tissue)
    bottom[h // 2 :, :] = True
    caps = remove_small_objects(caps_band & bottom & ~soma, max_size=3000)
    fibras = remove_small_objects(opening(tissue & ~zone & ~caps, disk(4)), max_size=30000)
    finish(
        slug,
        rgb,
        d,
        {
            "corpo-neuronio": (soma, 1400, 4000),
            "zona-neuronios": (zone & ~soma, 30000, 2000),
            "feixes-fibras": (fibras, 30000, 1500),
            "capsula": (caps, 3000, 600),
        },
        audit,
    )


def medula(audit):
    slug, d = "medula-espinal", 2
    rgb = C.whole(slug, d)
    lab = rgb2lab(rgb / 255.0)
    L, A, B = (gaussian(lab[..., i], 6) for i in range(3))
    cord = ndi.binary_fill_holes(remove_small_objects(gaussian(lab[..., 0], 3) < 84, max_size=40000))
    lbc, n = ndi.label(cord)
    cord = lbc == (1 + int(np.argmax(ndi.sum(cord, lbc, range(1, n + 1)))))
    # A branca é esponjosa (textura alta) e clara; a cinzenta, mais lisa e
    # mais escura.
    lr = lab[..., 0]
    tex = gaussian(np.sqrt(np.maximum(ndi.uniform_filter(lr * lr, 9) - ndi.uniform_filter(lr, 9) ** 2, 0)), 12)
    score = (tex - tex[cord].mean()) / tex[cord].std() + (L - L[cord].mean()) / L[cord].std()
    gray = cord & (score < threshold_otsu(score[cord]))
    gray = remove_small_holes(remove_small_objects(closing(opening(gray, disk(6)), disk(10)), max_size=20000), max_size=20000)
    lbg, n = ndi.label(gray)
    gray = lbg == (1 + int(np.argmax(ndi.sum(gray, lbg, range(1, n + 1)))))
    white = remove_small_objects(opening(cord & ~gray, disk(4)), max_size=20000)
    # Canal central: o furo claro e pequeno no meio da cinzenta.
    pale = blobs((gaussian(lab[..., 0], 1) > 88) & ndi.binary_fill_holes(gray), (15, 600), 0.7)
    lbp, n = ndi.label(pale)
    cy0, cx0 = np.argwhere(gray).mean(0)
    canal = np.zeros_like(gray)
    if n:
        cents = ndi.center_of_mass(pale, lbp, range(1, n + 1))
        k = int(np.argmin([(y - cy0) ** 2 + (x - cx0) ** 2 for y, x in cents]))
        canal = ndi.binary_dilation(lbp == k + 1, iterations=4)
        cy = int(cents[k][0])
    else:
        cy = int(cy0)
    rows = np.arange(gray.shape[0])[:, None]
    ant = remove_small_objects(gray & (rows > cy + 40), max_size=5000)
    post = remove_small_objects(gray & (rows < cy - 40), max_size=5000)
    finish(
        slug,
        rgb,
        d,
        {
            "substancia-cinzenta": (gray & ~canal, 20000, 2500),
            "substancia-branca": (white, 20000, 2500),
            "corno-anterior": (ant, 5000, 1200),
            "corno-posterior": (post, 5000, 1200),
            "canal-central": (canal, 15, 200),
        },
        audit,
    )


def tendao(audit):
    slug, d = "tendao", 1
    rgb = C.whole(slug, d)
    lab = rgb2lab(rgb / 255.0)
    L = gaussian(lab[..., 0], 2)
    tissue = remove_small_objects(opening(L < 80, disk(4)), max_size=40000)
    tissue = remove_small_holes(tissue, max_size=5000)
    lr = gaussian(lab[..., 0], 1)
    # Núcleos: os traços escuros e alongados (L* bem abaixo da vizinhança).
    dark = (lr - gaussian(lab[..., 0], 12) < -8) & (lr < 45) & tissue
    # (núcleos vizinhos se encostam em cadeias: área e forma folgadas)
    nuc = blobs(opening(dark, disk(1)), (40, 5000), 0.5)
    finish(slug, rgb, d, {"feixe-colageno": (tissue & ~nuc, 40000, 2500), "nucleo-fibroblasto": (nuc, 60, 8000)}, audit)


def fibrocartilagem(audit):
    slug, d = "fibrocartilagem", 1
    rgb = C.whole(slug, d)
    lab = rgb2lab(rgb / 255.0)
    A = gaussian(lab[..., 1], 2)
    # Condrócitos: os núcleos roxos — escuros (L* < 45) e com a* alto (> 12) —
    # no colágeno azul (L* ≈ 60, a* ≈ 2); os riscos finos saem pela forma.
    L = gaussian(lab[..., 0], 2)
    nuc = opening((L < 45) & (A > 12), disk(3))
    cells = blobs(nuc, (600, 9000), 0.75, 0.95)
    cells = ndi.binary_fill_holes(ndi.binary_dilation(cells, iterations=4))
    rest = remove_small_objects(opening(~cells, disk(3)), max_size=50000)
    finish(slug, rgb, d, {"condrocito": (cells, 250, 4000), "fibras-colageno": (rest, 50000, 2500)}, audit)


RECIPES = {
    "cerebelo-prata": cerebelo,
    "osso-compacto": osso,
    "ganglio-espinal": ganglio,
    "medula-espinal": medula,
    "tendao": tendao,
    "fibrocartilagem": fibrocartilagem,
}

if __name__ == "__main__":
    args = sys.argv[1:]
    audit = None
    if "--auditoria" in args:
        audit = args[args.index("--auditoria") + 1]
        args = [a for a in args if a not in ("--auditoria", audit)]
    for k in args or list(RECIPES):
        RECIPES[k](audit)
