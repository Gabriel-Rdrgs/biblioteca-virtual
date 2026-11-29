"""Prepara as gravações do som para focar (public/sons).

Fontes (todas em domínio público ou CC0; os créditos aparecem no app):

  chuva.mp3     https://archive.org/download/aporee_58350_66941/Langelandsoundofrainonleaves.mp3
  mar.mp3       https://archive.org/download/aporee_55131_63018/coxbazarsea.mp3
  floresta.mp3  https://archive.org/download/aporee_56410_64527/ventoeavesnooutono.mp3
  lareira.mp3   https://archive.org/download/aporee_51595_58876/Knistern20201204215349.mp3
  aviao.flac    https://upload.wikimedia.org/wikipedia/commons/9/94/Sound_inside_the_Copa_Airlines_flight.flac

Baixe para uma pasta com esses nomes e rode, com numpy e soundfile:

  python scripts/sons/preparar.py <pasta-originais> public/sons

Para cada gravação: o trecho mais estável (o volume que menos varia segundo
a segundo, o que evita anúncio, porta, pico), corte abaixo de 30 Hz, agudos
abaixados acima de 6 kHz, compressor lento (nada passa de ~8 dB acima do
fundo), nível em torno de -30 dBFS e picos amaciados em -9 dBFS. O loop sem
emenda é feito no app, com transição cruzada.
"""
import os
import sys

import numpy as np
import soundfile as sf

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

# nome: (arquivo, segundos, agudos acima de 6 kHz em dB, RMS alvo em dBFS)
JOBS = {
    "chuva": ("chuva.mp3", 150, -4.0, -30.0),
    "mar": ("mar.mp3", 150, -3.0, -29.0),
    "lareira": ("lareira.mp3", 150, -5.0, -32.0),
    "floresta": ("floresta.mp3", 120, -2.0, -31.0),
    "aviao": ("aviao.flac", 150, -2.0, -28.0),
}


def db(x):
    return 20 * np.log10(np.maximum(x, 1e-9))


def stable_segment(x, sr, seconds):
    """O trecho cujo volume, segundo a segundo, menos varia — sem picos."""
    mono = x.mean(axis=1)
    win = sr
    n = len(mono) // win
    rms = np.sqrt((mono[: n * win].reshape(n, win) ** 2).mean(axis=1))
    levels = db(rms)
    span = min(seconds, n - 2)
    best, best_score = 1, None
    for start in range(1, n - span, 2):
        seg = levels[start : start + span]
        score = seg.std() + 0.5 * max(0.0, seg.max() - np.median(seg) - 6)
        if best_score is None or score < best_score:
            best, best_score = start, score
    return x[best * sr : (best + span) * sr], best, span, best_score


def shape(x, sr, treble_db):
    """Corta o grave abaixo de 30 Hz e abaixa os agudos (prateleira em 6 kHz)."""
    spec = np.fft.rfft(x, axis=0)
    f = np.fft.rfftfreq(x.shape[0], 1 / sr)
    hp = 1 / np.sqrt(1 + (30 / np.maximum(f, 1e-3)) ** 4)
    shelf = 10 ** (treble_db / 20)
    tilt = 1 + (shelf - 1) / (1 + (6000 / np.maximum(f, 1e-3)) ** 2)
    return np.fft.irfft(spec * (hp * tilt)[:, None], n=x.shape[0], axis=0)


def compress(x, sr, above=8.0, ratio=3.0):
    """Compressor lento: o que passa `above` dB do fundo (a mediana) desce
    para 1/`ratio` do excesso. Ataque de ~20 ms, soltura de ~400 ms."""
    block = int(sr * 0.02)
    n = len(x) // block
    env = db(np.sqrt((x[: n * block].mean(axis=1).reshape(n, block) ** 2).mean(axis=1)))
    threshold = np.median(env) + above
    want = np.where(env > threshold, -(env - threshold) * (1 - 1 / ratio), 0.0)
    gain = np.empty(n)
    g = 0.0
    release = np.exp(-1 / (0.4 / 0.02))
    for i, w in enumerate(want):
        g = w if w < g else release * g + (1 - release) * w
        gain[i] = g
    centers = (np.arange(n) + 0.5) * block
    per_sample = np.interp(np.arange(len(x)), centers, gain)
    return x * (10 ** (per_sample / 20))[:, None]


for name, (file, seconds, treble, target) in JOBS.items():
    x, sr = sf.read(os.path.join(SRC, file), dtype="float32", always_2d=True)
    if x.shape[1] == 1:
        x = np.repeat(x, 2, axis=1)
    x = x[:, :2].astype(np.float64)
    seg, start, span, score = stable_segment(x, sr, seconds)
    seg = shape(seg, sr, treble)
    seg = compress(seg, sr)
    rms = np.sqrt((seg**2).mean())
    seg *= 10 ** (target / 20) / rms
    # Picos amaciados (estalos, ondas mais fortes): nada passa de -9 dBFS.
    ceiling = 10 ** (-9 / 20)
    seg = ceiling * np.tanh(seg / ceiling)
    fade = int(sr * 0.02)
    ramp = np.linspace(0, 1, fade)[:, None]
    seg[:fade] *= ramp
    seg[-fade:] *= ramp[::-1]
    path = os.path.join(OUT, f"{name}.mp3")
    sf.write(
        path,
        seg.astype(np.float32),
        sr,
        format="MP3",
        subtype="MPEG_LAYER_III",
        bitrate_mode="VARIABLE",
        compression_level=0.55,
    )
    out_rms = db(np.sqrt((seg**2).mean()))
    print(
        f"{name:9} {sr} Hz | trecho {start}s-{start + span}s de {x.shape[0] // sr}s "
        f"(variacao {score:.2f} dB) | RMS {out_rms:.1f} dBFS, pico {db(np.abs(seg).max()):.1f} | "
        f"{os.path.getsize(path) / 1e6:.2f} MB"
    )
