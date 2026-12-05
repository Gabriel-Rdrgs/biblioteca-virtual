"""Recorta as figuras dos resumos de histologia das próprias lâminas (GTEx,
CC BY 4.0): storage/histologia/figuras/<lâmina>-<n>.webp, servidas pela rota
da histologia (/api/histologia/figuras/...) e enviadas ao R2 com
scripts/histologia/enviar-figuras.mjs.

Cada figura é uma janela em torno do ponto do rótulo de uma estrutura (ou a
lâmina inteira), num nível de redução d — d=16 é o panorâmico, d=2 equivale
a ~10×, d=1 a ~20–40×. Imprime as dimensões, que vão no bloco "figura".

uso: python scripts/histologia/figuras.py [lâmina ...]
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "segmentar"))
import comum as C  # noqa: E402

OUT = os.path.join(C.STORAGE, "figuras")

# lâmina → [(estrutura do centro — ou um ponto (x, y), ou None para a lâmina
# inteira —, largura, altura em px cheios, d)]
FIGURES = {
    "nervo-periferico": [
        (None, 0, 0, 16),
        ("perineuro", 1300, 950, 2),
        ("fibras-mielinicas", 420, 300, 1),
    ],
    "musculo-esqueletico": [
        ("adiposo", 4800, 3600, 8),
        ("nucleos-perifericos", 500, 400, 1),
    ],
    "musculo-cardiaco": [
        ("nucleo-central", 1040, 840, 2),
    ],
    "musculo-liso": [
        ("feixe-liso", 8960, 7040, 16),
    ],
    "esofago": [("papila", 1120, 880, 2)],
    "pele": [("camada-basal", 1120, 880, 2)],
    "bexiga": [("urotelio", 4480, 3520, 8)],
    "aorta": [("media", 4480, 3520, 8)],
    "tecido-adiposo": [("septo", 4480, 3520, 8)],
    "pulmao": [("vaso", 4480, 3520, 8)],
    "cerebelo": [("camada-granulosa", 4480, 3520, 8)],
    "cortex-cerebral": [("substancia-cinzenta", 4480, 3520, 8)],
    "glandula-salivar": [("lobulo", 4480, 3520, 8)],
    "tireoide": [("coloide", 4480, 3520, 8)],
    "arteria-muscular": [("media", 4480, 3520, 8)],
    "colon": [("mucosa", 4480, 3520, 8)],
    # um neutrófilo e um linfócito no mesmo campo, a ~40× (1 px = 0,25 µm)
    "esfregaco-sangue": [((8600, 6450), 800, 600, 1)],
}


def label_point(slug, sid):
    if isinstance(sid, tuple):
        return sid
    data = json.load(open(os.path.join(C.DATA, "laminas", f"{slug}.json"), encoding="utf8"))
    s = next(s for s in data["structures"] if s["id"] == sid)
    return s["x"], s["y"]


def main(only):
    os.makedirs(OUT, exist_ok=True)
    for slug, figs in FIGURES.items():
        if only and slug not in only:
            continue
        w, h = C.size(slug)
        for n, (sid, fw, fh, d) in enumerate(figs, 1):
            if sid is None:
                box = (0, 0, w, h)
            else:
                x, y = label_point(slug, sid)
                x0 = min(max(0, x - fw // 2), w - fw)
                y0 = min(max(0, y - fh // 2), h - fh)
                box = (x0, y0, x0 + fw, y0 + fh)
            from PIL import Image

            img = Image.fromarray(C.read(slug, *box, d))
            path = os.path.join(OUT, f"{slug}-{n}.webp")
            img.save(path, "WEBP", quality=82, method=6)
            print(f"{slug}-{n}.webp", img.size[0], img.size[1], os.path.getsize(path) // 1024, "KB")


if __name__ == "__main__":
    main(set(sys.argv[1:]))
