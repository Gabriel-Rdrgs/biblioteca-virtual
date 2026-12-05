"""Monta a lâmina do esfregaço de sangue (storage/histologia/esfregaco-sangue)
a partir do IDC: coleção CMB-MML (Cancer Moonshot Biobank), sangue total
corado por Giemsa/Wright, licença CC BY 4.0.

A lâmina inteira tem ~8 GB a 0,25 µm/px, quase toda em camada grossa. Só
interessa a faixa em monocamada, logo antes da franja do esfregaço: o script
lê apenas os blocos JPEG dessa janela, por requisições HTTP Range no bucket
público do IDC (a tabela de offsets do DICOM diz onde fica cada bloco), e
monta a pirâmide Deep Zoom como scripts/histologia/laminas.py.

uso: python scripts/histologia/esfregaco.py <cache> <repo>
"""
import io
import json
import math
import os
import random
import struct
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import pydicom
from PIL import Image

CACHE, REPO = sys.argv[1], sys.argv[2]
SLUG = "esfregaco-sangue"
TILE = 512
QUALITY = 82
OUT = os.path.join(REPO, "storage", "histologia", SLUG)
DATA = os.path.join(REPO, "src", "lib", "data", "histologia", "medidas.json")
UA = {"User-Agent": "atlas-study-app"}

SERIES = "1.3.6.1.4.1.5962.99.1.1224933031.419367712.1714916916903.4.0"
BASE = "https://idc-open-data.s3.amazonaws.com/61ddb293-6276-44cc-bbc2-bff4dde687a4/"
FULL = BASE + "56bba592-55d6-4c6b-94f9-be84639be9b4.dcm"  # 173303 × 97865, 0,252 µm/px
MPP = 0.252
# A janela em monocamada (px da resolução cheia), escolhida pelas sondas.
CROP = (121000, 41000, 16384, 12288)


def get(url, a, b):
    req = urllib.request.Request(url, headers={**UA, "Range": f"bytes={a}-{b}"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return r.read()


class RemoteLevel:
    """Um nível DICOM (TILED_FULL, JPEG) lido aos pedaços pela rede."""

    def __init__(self, url, cache):
        self.url, self.cache = url, cache
        os.makedirs(cache, exist_ok=True)
        meta = os.path.join(cache, "meta.json")
        if os.path.exists(meta):
            m = json.load(open(meta))
        else:
            head = get(url, 0, 16 * 1024 * 1024 - 1)
            ds = pydicom.dcmread(io.BytesIO(head), stop_before_pixels=True, force=True)
            pos = head.find(b"\xe0\x7f\x10\x00")
            bot_len = struct.unpack("<I", head[pos + 16 : pos + 20])[0]
            m = {"w": int(ds.TotalPixelMatrixColumns), "h": int(ds.TotalPixelMatrixRows),
                 "tw": int(ds.Columns), "th": int(ds.Rows)}
            if bot_len:
                m["first"] = pos + 20 + bot_len
                m["offsets"] = list(struct.unpack(f"<{bot_len // 4}I", head[pos + 20 : pos + 20 + bot_len]))
            else:
                m["first"] = pos + 20
                m["offsets"] = [int(v) for v in np.frombuffer(ds[0x7FE0, 0x0001].value, "<u8")]
            json.dump(m, open(meta, "w"))
        self.m = m
        self.cols = -(-m["w"] // m["tw"])

    def fetch(self, r, c):
        path = os.path.join(self.cache, f"{r}-{c}.jpg")
        if os.path.exists(path):
            return path
        m, i = self.m, r * self.cols + c
        a = m["first"] + m["offsets"][i]
        b = m["first"] + m["offsets"][i + 1] - 1
        raw = get(self.url, a, b)
        assert raw[:4] == b"\xfe\xff\x00\xe0"
        n = struct.unpack("<I", raw[4:8])[0]
        open(path + ".part", "wb").write(raw[8 : 8 + n])
        os.replace(path + ".part", path)
        return path

    def prefetch(self, x, y, w, h):
        m = self.m
        keys = [(r, c) for r in range(y // m["th"], (y + h - 1) // m["th"] + 1)
                for c in range(x // m["tw"], (x + w - 1) // m["tw"] + 1)]
        with ThreadPoolExecutor(16) as pool:
            list(pool.map(lambda k: self.fetch(*k), keys))

    def region(self, x, y, w, h):
        m = self.m
        out = Image.new("RGB", (w, h), (255, 255, 255))
        for r in range(y // m["th"], (y + h - 1) // m["th"] + 1):
            for c in range(x // m["tw"], (x + w - 1) // m["tw"] + 1):
                with Image.open(self.fetch(r, c)) as t:
                    out.paste(t.convert("RGB"), (c * m["tw"] - x, r * m["th"] - y))
        return out


def build():
    cx, cy, cw, ch = CROP
    src = RemoteLevel(FULL, os.path.join(CACHE, "l0"))
    files = os.path.join(OUT, f"{SLUG}_files")
    top = math.ceil(math.log2(max(cw, ch)))
    tx_n, ty_n = -(-cw // TILE), -(-ch // TILE)
    os.makedirs(os.path.join(files, str(top)), exist_ok=True)
    for ty in range(ty_n):
        src.prefetch(cx, cy + ty * TILE, cw, min(TILE, ch - ty * TILE))
        for tx in range(tx_n):
            w, h = min(TILE, cw - tx * TILE), min(TILE, ch - ty * TILE)
            src.region(cx + tx * TILE, cy + ty * TILE, w, h).save(
                os.path.join(files, str(top), f"{tx}_{ty}.jpg"), quality=QUALITY
            )
        print(f"  linha {ty + 1}/{ty_n}", flush=True)
    lw, lh = cw, ch
    for level in range(top - 1, -1, -1):
        lw, lh = max(1, -(-lw // 2)), max(1, -(-lh // 2))
        os.makedirs(os.path.join(files, str(level)), exist_ok=True)
        for ty in range(-(-lh // TILE)):
            for tx in range(-(-lw // TILE)):
                canvas = Image.new("RGB", (2 * TILE, 2 * TILE), (255, 255, 255))
                for j in (0, 1):
                    for i in (0, 1):
                        kid = os.path.join(files, str(level + 1), f"{2 * tx + i}_{2 * ty + j}.jpg")
                        if os.path.exists(kid):
                            with Image.open(kid) as k:
                                canvas.paste(k, (i * TILE, j * TILE))
                w, h = min(TILE, lw - tx * TILE), min(TILE, lh - ty * TILE)
                canvas.resize((TILE, TILE), Image.LANCZOS).crop((0, 0, w, h)).save(
                    os.path.join(files, str(level), f"{tx}_{ty}.jpg"), quality=QUALITY
                )
    with open(os.path.join(OUT, f"{SLUG}.dzi"), "w", encoding="utf8") as fh:
        fh.write(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<Image xmlns="http://schemas.microsoft.com/deepzoom/2008" TileSize="{TILE}" '
            f'Overlap="0" Format="jpg"><Size Width="{cw}" Height="{ch}"/></Image>\n'
        )
    # Miniatura: o nível da pirâmide com ~640 px.
    level = top - math.ceil(math.log2(max(cw, ch) / 640))
    lw, lh = cw >> (top - level), ch >> (top - level)
    thumb = Image.new("RGB", (lw, lh), (255, 255, 255))
    for name in os.listdir(os.path.join(files, str(level))):
        tx, ty = map(int, name[:-4].split("_"))
        with Image.open(os.path.join(files, str(level), name)) as t:
            thumb.paste(t, (tx * TILE, ty * TILE))
    thumb.thumbnail((640, 640))
    thumb.save(os.path.join(OUT, "miniatura.jpg"), quality=82)
    # O campo todo é sangue: pontos sorteados em grade, longe da borda.
    rnd = random.Random(SLUG)
    points = [[round(rnd.uniform(0.05, 0.95), 4), round(rnd.uniform(0.05, 0.95), 4)] for _ in range(240)]
    return {
        "slug": SLUG,
        "width": cw,
        "height": ch,
        "mpp": MPP,
        "tissuePoints": points,
        "source": {"series": SERIES, "tissue": "Whole Blood", "crop": list(CROP)},
    }


def main():
    data = {d["slug"]: d for d in json.load(open(DATA, encoding="utf8"))}
    data[SLUG] = build()
    with open(DATA, "w", encoding="utf8", newline="\n") as fh:
        json.dump(sorted(data.values(), key=lambda d: d["slug"]), fh, ensure_ascii=False, indent=1)
        fh.write("\n")


if __name__ == "__main__":
    main()
