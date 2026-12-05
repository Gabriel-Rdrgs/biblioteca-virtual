"""Monta lâminas a partir de fotos de microscópio do Wikimedia Commons
(imagens estáticas, sem escala): storage/histologia/<lâmina>, no mesmo
formato Deep Zoom das outras, com mpp = 0 em medidas.json (o visor então não
mostra objetivas nem barra de escala).

Só entram licenças livres para uso comercial (CC BY, CC BY-SA, domínio
público): o script lê a licença e o autor pela API do Commons e para se não
for uma delas. Imprime o crédito para o laminas/<lâmina>.json.

Atenção: CC BY-SA pede que a imagem adaptada (os blocos, os recortes) siga
com a mesma licença — o crédito na lâmina diz isso.

uso: python scripts/histologia/estaticas.py <cache> <repo> [lâmina ...]
"""
import json
import math
import os
import random
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
CACHE, REPO = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
TILE = 512
QUALITY = 85
OUT = os.path.join(REPO, "storage", "histologia")
DATA = os.path.join(REPO, "src", "lib", "data", "histologia", "medidas.json")
UA = {"User-Agent": "atlas-study-app"}
FREE = ("CC BY", "CC BY-SA", "Public domain", "CC0", "PD", "Public Domain")

# lâmina → (arquivo no Commons, recorte (x0, y0, x1, y1) ou None)
SLIDES = {
    "cerebelo-prata": ("Brain tissue (Silver staining).jpg", None),
    # o campo redondo da ocular: fica o quadrado de dentro
    "osso-compacto": ("Compact Bone.jpg", (374, 374, 2074, 2074)),
    "ganglio-espinal": ("SFEC-2012-EXP-DOG-SPINAL GANGLION-H&E008.JPG", None),
    "medula-espinal": ("Spinal cord (26 2 16) Rat; cross-section.jpg", None),
    "tendao": ("Dense connective tissue-400x.jpg", None),
    "fibrocartilagem": ("Connective Tissue Fibrocartilage (27988652098).jpg", None),
}


# Figuras de aula tiradas do Commons: storage/histologia/figuras/<nome>.webp
# (nome → (arquivo, recorte)). A foto do cerebelo tem bordas espelhadas
# (artefato da montagem): o recorte fica no meio.
FIGURES = {
    "cerebelo-prata-1": ("Cerebellum silver stain.jpg", (300, 0, 5300, 3500)),
}


def figure(name, title, crop):
    info = api(title)
    lic = info["license"]
    if not lic.startswith(FREE) or "NC" in lic or "ND" in lic:
        raise SystemExit(f"{name}: licença {lic!r} não serve")
    path = os.path.join(CACHE, title.replace(" ", "_"))
    if not os.path.exists(path):
        open(path, "wb").write(fetch(info["url"]))
    img = Image.open(path).convert("RGB").crop(crop)
    img.thumbnail((1000, 1000))
    out = os.path.join(OUT, "figuras", f"{name}.webp")
    img.save(out, "WEBP", quality=82, method=6)
    print(name, img.size, "·", info["author"], "·", lic, "·", info["page"])


def fetch(url, timeout=300):
    """GET com paciência: o Commons responde 429 quando chegam pedidos demais."""
    import time

    for wait in (0, 15, 30, 60, 120):
        time.sleep(wait)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
    raise SystemExit(f"o Commons continua recusando: {url}")


def api(title):
    q = urllib.parse.urlencode(
        {"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "titles": f"File:{title}"}
    )
    page = next(iter(json.loads(fetch(f"https://commons.wikimedia.org/w/api.php?{q}", 60))["query"]["pages"].values()))
    info = page["imageinfo"][0]
    meta = info["extmetadata"]
    text = lambda k: re.sub("<[^>]+>", "", meta.get(k, {}).get("value", "")).strip()  # noqa: E731
    return {
        "url": info["url"],
        "page": info["descriptionurl"],
        "author": text("Artist"),
        "license": text("LicenseShortName"),
        "licenseUrl": text("LicenseUrl"),
    }


def build(slug, title, crop):
    info = api(title)
    lic = info["license"]
    if not lic.startswith(FREE) or "NC" in lic or "ND" in lic:
        raise SystemExit(f"{slug}: licença {lic!r} não serve (só CC BY, CC BY-SA ou domínio público)")
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, title.replace(" ", "_"))
    if not os.path.exists(path):
        open(path, "wb").write(fetch(info["url"]))
    img = Image.open(path).convert("RGB")
    if crop:
        img = img.crop(crop)
    w, h = img.size
    files = os.path.join(OUT, slug, f"{slug}_files")
    top = math.ceil(math.log2(max(w, h)))
    level, cur = top, img
    while True:
        os.makedirs(os.path.join(files, str(level)), exist_ok=True)
        lw, lh = cur.size
        for ty in range(-(-lh // TILE)):
            for tx in range(-(-lw // TILE)):
                box = (tx * TILE, ty * TILE, min(lw, (tx + 1) * TILE), min(lh, (ty + 1) * TILE))
                cur.crop(box).save(os.path.join(files, str(level), f"{tx}_{ty}.jpg"), quality=QUALITY)
        if level == 0:
            break
        cur = cur.resize((max(1, -(-lw // 2)), max(1, -(-lh // 2))), Image.LANCZOS)
        level -= 1
    with open(os.path.join(OUT, slug, f"{slug}.dzi"), "w", encoding="utf8") as fh:
        fh.write(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<Image xmlns="http://schemas.microsoft.com/deepzoom/2008" TileSize="{TILE}" '
            f'Overlap="0" Format="jpg"><Size Width="{w}" Height="{h}"/></Image>\n'
        )
    thumb = img.copy()
    thumb.thumbnail((640, 640))
    thumb.save(os.path.join(OUT, slug, "miniatura.jpg"), quality=82)
    # Pontos de tecido: onde a imagem não é fundo claro.
    small = img.resize((64, max(1, 64 * h // w)))
    px = small.load()
    # fundo = quase branco e sem cor; o resto (mesmo o azul claro de uma
    # coloração de colágeno) é tecido
    def is_tissue(c):
        return not (min(c) > 215 and max(c) - min(c) < 25)

    pts = [(x / small.width, y / small.height) for y in range(small.height) for x in range(small.width) if is_tissue(px[x, y])]
    random.Random(slug).shuffle(pts)
    print(slug, w, h, "·", info["author"], "·", lic, "·", info["page"])
    return {
        "slug": slug,
        "width": w,
        "height": h,
        "mpp": 0,
        "tissuePoints": [[round(x, 4), round(y, 4)] for x, y in pts[:240]],
        "source": {"series": info["page"], "tissue": title, "crop": list(crop) if crop else None},
    }


def main():
    for name, (title, crop) in FIGURES.items():
        if not ONLY or name in ONLY:
            figure(name, title, crop)
    data = {d["slug"]: d for d in json.load(open(DATA, encoding="utf8"))}
    for slug, (title, crop) in SLIDES.items():
        if ONLY and slug not in ONLY:
            continue
        data[slug] = build(slug, title, crop)
    with open(DATA, "w", encoding="utf8", newline="\n") as fh:
        json.dump(sorted(data.values(), key=lambda d: d["slug"]), fh, ensure_ascii=False, indent=1)
        fh.write("\n")


if __name__ == "__main__":
    main()
