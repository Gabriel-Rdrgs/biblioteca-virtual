"""Monta as lâminas do microscópio (storage/histologia) a partir do GTEx.

As lâminas são do GTEx Consortium, distribuídas pelo NCI Imaging Data
Commons em DICOM, licença CC BY 4.0. Baixe antes os níveis de imagem
(ImageType VOLUME) de cada série para <origem>/<slug>/<largura>x<altura>.dcm
e um manifest.json com { slug: { tissue, series, levels: [{file, w, h, mm}] } }.

Uso: python scripts/histologia/laminas.py <origem> <repo> [slug ...]

Para cada lâmina:
1. acha o tecido na imagem de menor resolução e escolhe a maior peça (o
   GTEx põe várias réplicas na mesma lâmina);
2. recorta essa peça na resolução cheia (0,49 µm/px) e monta a pirâmide
   Deep Zoom (blocos de 512 px, JPEG), pulando os blocos só de fundo;
3. grava a miniatura e, em src/lib/data/histologia/medidas.json, o
   tamanho, a escala e pontos de tecido para o "Que tecido é esse?".

Os blocos DICOM do GTEx são JPEG em RGB (marca Adobe, sem conversão
YCbCr); o Pillow os lê certo, e a saída é JPEG comum.
"""
import io
import json
import math
import os
import random
import sys
from collections import deque

import pydicom
from PIL import Image
from pydicom.encaps import generate_frames

SRC, REPO = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
TILE = 512
QUALITY = 80
OUT = os.path.join(REPO, "storage", "histologia")
DATA = os.path.join(REPO, "src", "lib", "data", "histologia", "medidas.json")


class Level:
    """Um nível DICOM em grade completa: lê regiões montando os blocos."""

    def __init__(self, path):
        self.ds = pydicom.dcmread(path)
        self.fw, self.fh = int(self.ds.Columns), int(self.ds.Rows)
        self.w, self.h = int(self.ds.TotalPixelMatrixColumns), int(self.ds.TotalPixelMatrixRows)
        self.cols = -(-self.w // self.fw)
        self.frames = list(generate_frames(self.ds.PixelData, number_of_frames=int(self.ds.NumberOfFrames)))
        self.cache = {}

    def frame(self, col, row):
        key = (col, row)
        if key not in self.cache:
            img = Image.open(io.BytesIO(self.frames[row * self.cols + col]))
            self.cache[key] = img.convert("RGB")
        return self.cache[key]

    def region(self, x, y, w, h):
        out = Image.new("RGB", (w, h), (255, 255, 255))
        for row in range(y // self.fh, (y + h - 1) // self.fh + 1):
            for col in range(x // self.fw, (x + w - 1) // self.fw + 1):
                if col >= self.cols or row * self.cols + col >= len(self.frames):
                    continue
                out.paste(self.frame(col, row), (col * self.fw - x, row * self.fh - y))
        return out

    def forget_above(self, row):
        """Solta da memória os blocos de linhas que já ficaram para trás."""
        for key in [k for k in self.cache if k[1] < row]:
            del self.cache[key]


def is_tissue(px):
    r, g, b = px
    return (max(px) - min(px) > 18 and (r + g + b) / 3 < 235) or (r + g + b) / 3 < 200


def tissue_mask(img, step):
    """Grade booleana (1 célula = step px) de onde há tecido."""
    w, h = img.size
    small = img.resize((max(1, w // step), max(1, h // step)), Image.BILINEAR)
    sw, sh = small.size
    data = small.load()
    return [[is_tissue(data[x, y]) for x in range(sw)] for y in range(sh)], sw, sh


def largest_piece(mask, sw, sh):
    """Caixa da maior região conexa de tecido (BFS, vizinhança de 8, com folga de 2 células)."""
    seen = [[False] * sw for _ in range(sh)]
    best = None
    for y0 in range(sh):
        for x0 in range(sw):
            if not mask[y0][x0] or seen[y0][x0]:
                continue
            q = deque([(x0, y0)])
            seen[y0][x0] = True
            n, x1, y1, x2, y2 = 0, x0, y0, x0, y0
            while q:
                x, y = q.popleft()
                n += 1
                x1, y1, x2, y2 = min(x1, x), min(y1, y), max(x2, x), max(y2, y)
                for dy in (-2, -1, 0, 1, 2):
                    for dx in (-2, -1, 0, 1, 2):
                        nx, ny = x + dx, y + dy
                        if 0 <= nx < sw and 0 <= ny < sh and mask[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True
                            q.append((nx, ny))
            if best is None or n > best[0]:
                best = (n, x1, y1, x2, y2)
    return best


def blank(tile):
    """Bloco só de fundo: menos de 1% de tecido numa amostra de 32×32."""
    small = tile.resize((32, 32), Image.BILINEAR).load()
    hits = sum(1 for y in range(32) for x in range(32) if is_tissue(small[x, y]))
    return hits < 10


def build(slug, info):
    levels = sorted(info["levels"], key=lambda l: l["w"])
    low = Level(os.path.join(SRC, slug, levels[0]["file"]))
    base = Level(os.path.join(SRC, slug, levels[-1]["file"]))
    ratio = base.w / low.w

    # 1. a maior peça, na imagem pequena
    overview = low.region(0, 0, low.w, low.h)
    step = 4
    mask, sw, sh = tissue_mask(overview, step)
    _, x1, y1, x2, y2 = largest_piece(mask, sw, sh)
    margin = 0.04
    bx1, by1 = x1 * step, y1 * step
    bx2, by2 = (x2 + 1) * step, (y2 + 1) * step
    mx, my = (bx2 - bx1) * margin, (by2 - by1) * margin
    cx = max(0, int((bx1 - mx) * ratio))
    cy = max(0, int((by1 - my) * ratio))
    cw = min(base.w, int((bx2 + mx) * ratio)) - cx
    ch = min(base.h, int((by2 + my) * ratio)) - cy

    out = os.path.join(OUT, slug)
    files = os.path.join(out, f"{slug}_files")
    top = math.ceil(math.log2(max(cw, ch)))

    # 2. o nível de cima: a peça em resolução cheia
    tx_n, ty_n = -(-cw // TILE), -(-ch // TILE)
    present = set()
    os.makedirs(os.path.join(files, str(top)), exist_ok=True)
    for ty in range(ty_n):
        base.forget_above((cy + ty * TILE) // base.fh)
        for tx in range(tx_n):
            w = min(TILE, cw - tx * TILE)
            h = min(TILE, ch - ty * TILE)
            tile = base.region(cx + tx * TILE, cy + ty * TILE, w, h)
            if blank(tile):
                continue
            tile.save(os.path.join(files, str(top), f"{tx}_{ty}.jpg"), quality=QUALITY)
            present.add((tx, ty))
    base.cache.clear()
    kept = {top: present}
    print(f"  {slug}: {cw}x{ch} px, nível {top}: {len(present)} de {tx_n * ty_n} blocos", flush=True)

    # 3. os níveis de baixo, cada um metade do anterior
    lw, lh = cw, ch
    for level in range(top - 1, -1, -1):
        lw, lh = max(1, -(-lw // 2)), max(1, -(-lh // 2))
        above = kept[level + 1]
        now = set()
        os.makedirs(os.path.join(files, str(level)), exist_ok=True)
        for ty in range(-(-lh // TILE)):
            for tx in range(-(-lw // TILE)):
                kids = [(2 * tx + i, 2 * ty + j) for j in (0, 1) for i in (0, 1)]
                if not any(k in above for k in kids):
                    continue
                canvas = Image.new("RGB", (2 * TILE, 2 * TILE), (255, 255, 255))
                for (kx, ky) in kids:
                    if (kx, ky) in above:
                        with Image.open(os.path.join(files, str(level + 1), f"{kx}_{ky}.jpg")) as kid:
                            canvas.paste(kid, ((kx - 2 * tx) * TILE, (ky - 2 * ty) * TILE))
                w = min(TILE, lw - tx * TILE)
                h = min(TILE, lh - ty * TILE)
                half = canvas.resize((TILE, TILE), Image.LANCZOS).crop((0, 0, w, h))
                half.save(os.path.join(files, str(level), f"{tx}_{ty}.jpg"), quality=QUALITY)
                now.add((tx, ty))
        kept[level] = now

    with open(os.path.join(out, f"{slug}.dzi"), "w", encoding="utf8") as fh:
        fh.write(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<Image xmlns="http://schemas.microsoft.com/deepzoom/2008" TileSize="{TILE}" '
            f'Overlap="0" Format="jpg"><Size Width="{cw}" Height="{ch}"/></Image>\n'
        )

    # 4. miniatura e pontos de tecido (para sortear campos no quiz)
    crop_low = overview.crop((int(cx / ratio), int(cy / ratio), int((cx + cw) / ratio), int((cy + ch) / ratio)))
    thumb = crop_low.copy()
    thumb.thumbnail((640, 640))
    thumb.save(os.path.join(out, "miniatura.jpg"), quality=82)
    tmask, tw, th = tissue_mask(crop_low, 2)
    points = [(x / tw, y / th) for y in range(th) for x in range(tw) if tmask[y][x]]
    random.Random(slug).shuffle(points)
    mm = float(levels[-1]["mm"])
    return {
        "slug": slug,
        "width": cw,
        "height": ch,
        "mpp": round(mm * 1000, 4),
        "tissuePoints": [[round(x, 4), round(y, 4)] for x, y in points[:240]],
        "source": {
            "series": info["series"],
            "tissue": info["tissue"],
            "crop": [cx, cy, cw, ch],
        },
    }


def main():
    manifest = json.load(open(os.path.join(SRC, "manifest.json"), encoding="utf8"))
    try:
        data = {d["slug"]: d for d in json.load(open(DATA, encoding="utf8"))}
    except FileNotFoundError:
        data = {}
    for slug, info in manifest.items():
        if ONLY and slug not in ONLY:
            continue
        data[slug] = build(slug, info)
    os.makedirs(os.path.dirname(DATA), exist_ok=True)
    with open(DATA, "w", encoding="utf8", newline="\n") as fh:
        json.dump(sorted(data.values(), key=lambda d: d["slug"]), fh, ensure_ascii=False, indent=1)
        fh.write("\n")


if __name__ == "__main__":
    main()
