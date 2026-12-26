"""Gera quadros intermediários reais (Optical Flow Denso DIS) e mapas de profundidade
anatômica para as pranchas médicas em `public/assets/embriologia/pranchas/`.

Uso:
    python scripts/embriologia/gerar_frames_morph.py

Saídas:
    - public/assets/embriologia/frames/frame_0000.webp .. frame_0080.webp
    - public/assets/embriologia/frames/manifest.json
    - public/assets/embriologia/depth/<stem>-depth.png
"""

from __future__ import annotations

import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
PRANCHAS_DIR = ROOT / "public" / "assets" / "embriologia" / "pranchas"
FRAMES_DIR = ROOT / "public" / "assets" / "embriologia" / "frames"
DEPTH_DIR = ROOT / "public" / "assets" / "embriologia" / "depth"

TARGET_W, TARGET_H = 720, 410
STEPS_PER_PAIR = 16  # 16 quadros intermediários por transição (81 frames totais para 6 pranchas)

PLATE_ORDER = [
    ("01-morula.jpg", 3.2),
    ("02-blastocisto.jpg", 5.2),
    ("03-implantacao.jpg", 7.6),
    ("04-disco-bilaminar.jpg", 12.0),
    ("05-gastrulacao.jpg", 17.5),
    ("06-neurulacao.jpg", 25.0),
]


def load_fit(path: Path) -> np.ndarray:
    im = Image.open(path).convert("RGB")
    # Fundo azul-noite idêntico às pranchas médicas reais (#0b101b) — sem barras laterais!
    canvas = Image.new("RGB", (TARGET_W, TARGET_H), (11, 16, 27))
    im.thumbnail((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)
    canvas.paste(im, ((TARGET_W - im.width) // 2, (TARGET_H - im.height) // 2))
    return np.array(canvas)


def warp_frame(img: np.ndarray, flow: np.ndarray, scale: float) -> np.ndarray:
    h, w = img.shape[:2]
    grid_x, grid_y = np.meshgrid(
        np.arange(w, dtype=np.float32),
        np.arange(h, dtype=np.float32),
    )
    map_x = grid_x + flow[..., 0] * scale
    map_y = grid_y + flow[..., 1] * scale
    return cv2.remap(
        img,
        map_x,
        map_y,
        interpolation=cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )


def build_anatomical_depth(path: Path, out_path: Path) -> None:
    """Constrói mapa de relevo 3D suave a partir da segmentação do fundo escuro (#0b101b)
    + transformada de distância euclidiana + sombreamento estrutural."""
    im = Image.open(path).convert("RGB").resize((512, 512), Image.Resampling.LANCZOS)
    arr = np.array(im, dtype=np.float32)

    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
    sat = (np.max(arr, axis=-1) - np.min(arr, axis=-1)) / 255.0

    # Fundo escuro (#0b101b, lum ~ 0.06) fica em Z = 0; estruturas biológicas sobem em relevo 3D!
    fg_mask = ((lum > 0.13) | (sat > 0.14)).astype(np.uint8) * 255
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))

    # Transformada de distância cria volume convexo 3D real no centro das estruturas!
    dist = cv2.distanceTransform(fg_mask, cv2.DIST_L2, 5)
    if dist.max() > 0:
        dist = np.power(dist / dist.max(), 0.62)

    # Detalhe fino de textura celular (células, núcleos, vilosidades) dentro da máscara
    mask_f = (fg_mask > 0).astype(np.float32)
    detail = np.clip(lum * 0.75 + sat * 0.45, 0.0, 1.0) * mask_f
    detail = cv2.GaussianBlur(detail.astype(np.float32), (9, 9), 2.5)

    depth = np.clip(dist * 0.68 + detail * 0.32, 0.0, 1.0) * mask_f
    depth = cv2.GaussianBlur(depth.astype(np.float32), (11, 11), 3.0)
    depth_u8 = np.clip(depth * 255.0, 0, 255).astype(np.uint8)

    Image.fromarray(depth_u8, mode="L").save(out_path, optimize=True)


def main() -> None:
    FRAMES_DIR.mkdir(parents=True, exist_ok=True)
    DEPTH_DIR.mkdir(parents=True, exist_ok=True)

    available = [(PRANCHAS_DIR / name, day) for name, day in PLATE_ORDER if (PRANCHAS_DIR / name).exists()]
    if len(available) < 2:
        raise SystemExit("Menos de 2 pranchas encontradas em public/assets/embriologia/pranchas/")

    # 1. Gera mapas de profundidade anatômica 3D
    for path, _ in available:
        out_depth = DEPTH_DIR / f"{path.stem}-depth.png"
        build_anatomical_depth(path, out_depth)
        print(f"[depth] {out_depth.name} ({out_depth.stat().st_size // 1024} KB)")

    # 2. Gera quadros intermediários por Optical Flow Denso Bidirecional (DIS)
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    manifest_frames: list[str] = []
    frame_days: list[float] = []
    frame_idx = 0

    for i in range(len(available) - 1):
        path_a, day_a = available[i]
        path_b, day_b = available[i + 1]
        img_a = load_fit(path_a)
        img_b = load_fit(path_b)
        gray_a = cv2.cvtColor(img_a, cv2.COLOR_RGB2GRAY)
        gray_b = cv2.cvtColor(img_b, cv2.COLOR_RGB2GRAY)

        flow_ab = dis.calc(gray_a, gray_b, None)
        flow_ba = dis.calc(gray_b, gray_a, None)

        for s in range(STEPS_PER_PAIR):
            t = s / STEPS_PER_PAIR
            te = t * t * (3.0 - 2.0 * t)  # easing suave
            warped_a = warp_frame(img_a, flow_ba, te)
            warped_b = warp_frame(img_b, flow_ab, 1.0 - te)
            blended = cv2.addWeighted(warped_a, 1.0 - te, warped_b, te, 0)

            fname = f"frame_{frame_idx:04d}.webp"
            out_path = FRAMES_DIR / fname
            Image.fromarray(blended).save(out_path, "WEBP", quality=84, method=5)
            manifest_frames.append(f"/assets/embriologia/frames/{fname}")
            frame_days.append(round(day_a + (day_b - day_a) * t, 3))
            frame_idx += 1

    # Último quadro exato (Neurulação)
    last_path, last_day = available[-1]
    last_fname = f"frame_{frame_idx:04d}.webp"
    Image.fromarray(load_fit(last_path)).save(FRAMES_DIR / last_fname, "WEBP", quality=86, method=5)
    manifest_frames.append(f"/assets/embriologia/frames/{last_fname}")
    frame_days.append(last_day)

    manifest = {
        "minDay": available[0][1],
        "maxDay": available[-1][1],
        "days": frame_days,
        "frames": manifest_frames,
    }
    manifest_path = FRAMES_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    total_kb = sum((FRAMES_DIR / Path(f).name).stat().st_size for f in manifest_frames) // 1024
    print(f"[frames] {len(manifest_frames)} quadros WebP gerados ({total_kb} KB total) + manifest.json")


if __name__ == "__main__":
    main()
