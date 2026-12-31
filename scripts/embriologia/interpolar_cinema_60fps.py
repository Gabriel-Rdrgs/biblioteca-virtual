"""Interpola os quadros Cycles 1280x720 em 4x na GPU (RAFT Large) e codifica H.264 60 FPS.

Entrada: /content/cinema_frames/<seq_id>/f_000.png .. f_074.png (75 quadros Cycles)
Saída:   /content/atlas_cinema_60fps/videos/<seq_id>.mp4 (297 quadros @ 60fps = 4.95s, 1280x720)
         /content/atlas_cinema_60fps/videos/manifest.json
         /content/embriologia_videos_hd60.zip
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import shutil
import subprocess
import time

import cv2
import numpy as np
import torch
from PIL import Image

SEQUENCE_DAYS: dict[str, tuple[float, float]] = {
    "ovulacao-fecundacao": (0.0, 1.6),
    "clivagem": (1.6, 3.0),
    "morula-blastocisto": (3.0, 6.0),
    "implantacao": (6.0, 8.0),
    "disco-bilaminar": (8.0, 14.5),
    "gastrulacao": (14.5, 21.0),
    "neurulacao": (21.0, 28.0),
}

FPS = 60


def make_gpu_raft():
    from torchvision.models.optical_flow import Raft_Large_Weights, raft_large

    weights = Raft_Large_Weights.DEFAULT
    model = raft_large(weights=weights, progress=False).to("cuda").eval()
    transforms = weights.transforms()

    @torch.no_grad()
    def calc_flow(img_a: np.ndarray, img_b: np.ndarray) -> np.ndarray:
        ta = torch.from_numpy(img_a).permute(2, 0, 1).unsqueeze(0).to("cuda")
        tb = torch.from_numpy(img_b).permute(2, 0, 1).unsqueeze(0).to("cuda")
        ta, tb = transforms(ta, tb)
        return model(ta, tb)[-1][0].permute(1, 2, 0).float().cpu().numpy()

    return calc_flow


def warp(img: np.ndarray, flow: np.ndarray, scale: float) -> np.ndarray:
    h, w = img.shape[:2]
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    return cv2.remap(
        img,
        gx + flow[..., 0] * scale,
        gy + flow[..., 1] * scale,
        interpolation=cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )


def encode_seq(seq_dir: str, out_mp4: str, calc_flow, factor: int) -> tuple[int, int, int]:
    paths = sorted(glob.glob(os.path.join(seq_dir, "f_*.png")))
    assert len(paths) >= 2, f"Poucos quadros em {seq_dir}"
    frames = [np.array(Image.open(p).convert("RGB")) for p in paths]
    h, w = frames[0].shape[:2]

    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{w}x{h}", "-r", str(FPS), "-i", "-",
        "-c:v", "libx264", "-preset", "slow", "-crf", "16",
        "-pix_fmt", "yuv420p", "-g", "8", "-bf", "0", "-movflags", "+faststart",
        out_mp4,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None
    total = 0

    for a, b in zip(frames[:-1], frames[1:]):
        proc.stdin.write(a.tobytes())
        total += 1
        if factor > 1:
            f_ab = calc_flow(a, b)
            f_ba = calc_flow(b, a)
            for s in range(1, factor):
                t = s / factor
                wa = warp(a, f_ba, t)
                wb = warp(b, f_ab, 1.0 - t)
                proc.stdin.write(cv2.addWeighted(wa, 1.0 - t, wb, t, 0).tobytes())
                total += 1

    proc.stdin.write(frames[-1].tobytes())
    total += 1
    proc.stdin.close()
    err = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
    ret = proc.wait()
    if ret != 0:
        raise RuntimeError(f"FFmpeg falhou ({ret}): {err[-500:]}")
    return total, w, h


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--frames-root", default="/content/cinema_frames")
    ap.add_argument("--out-root", default="/content/atlas_cinema_60fps")
    ap.add_argument("--factor", type=int, default=4)
    args = ap.parse_args()

    t0 = time.time()
    out_dir = os.path.join(args.out_root, "videos")
    os.makedirs(out_dir, exist_ok=True)
    calc_flow = make_gpu_raft() if args.factor > 1 else None

    manifest = {"version": 2, "fps": FPS, "sequences": []}
    for seq_id, (d0, d1) in SEQUENCE_DAYS.items():
        seq_dir = os.path.join(args.frames_root, seq_id)
        if not os.path.isdir(seq_dir):
            continue
        ts = time.time()
        mp4_path = os.path.join(out_dir, f"{seq_id}.mp4")
        total_frames, w, h = encode_seq(seq_dir, mp4_path, calc_flow, args.factor)
        duration_sec = round(total_frames / FPS, 3)
        size_kb = os.path.getsize(mp4_path) // 1024
        manifest["sequences"].append({
            "id": seq_id,
            "dayStart": d0,
            "dayEnd": d1,
            "videoUrl": f"/assets/embriologia/videos/{seq_id}.mp4",
            "fps": FPS,
            "frames": total_frames,
            "durationSec": duration_sec,
            "width": w,
            "height": h,
        })
        print(f"[MP4 {seq_id}] {total_frames} frames ({w}x{h} @ {FPS}fps), {size_kb} KB, {time.time() - ts:.0f}s", flush=True)

    with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2, ensure_ascii=False)

    zip_base = "/content/embriologia_videos_hd60"
    zip_path = shutil.make_archive(zip_base, "zip", root_dir=args.out_root, base_dir="videos")
    total_kb = sum(os.path.getsize(os.path.join(out_dir, f)) for f in os.listdir(out_dir)) // 1024
    print(f"DONE cinema={total_kb}KB zip={os.path.getsize(zip_path) // 1024}KB tempo={time.time() - t0:.0f}s -> {zip_path}", flush=True)


if __name__ == "__main__":
    main()
