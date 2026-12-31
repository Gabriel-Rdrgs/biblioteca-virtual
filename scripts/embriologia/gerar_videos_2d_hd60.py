"""Gerador de animações 2D em HD (768x768) a 60 FPS reais na GPU T4 do Google Colab.

Pipeline 100% acelerado na GPU:
  1. Reaproveita os 7 roteiros anatômicos exatos de `gerar_sprites_sequencias.py` (36 quadros-chave
     por sequência = 252 poses anatômicas de alta precisão, do Dia 0 ao Dia 28).
  2. Pintura médica em 640x640 na GPU (ControlNet Canny + Stable Diffusion 1.5 FP16) com
     coerência temporal (reaproveita a textura do quadro anterior alinhado por fluxo óptico
     mantendo as bordas 100% presas ao guia anatômico).
  3. Interpolação neural/densa na GPU com RAFT (`torchvision.models.optical_flow.raft_large`)
     em fator 8x: 36 quadros-chave -> 281 quadros contínuos por sequência (1.967 quadros HD!).
  4. Upscale nítido para 768x768 + codificação H.264 60 FPS (`-crf 17 -g 8 -bf 0 +faststart`)
     para reprodução nativa por hardware sem perda de resolução em Tela Cheia e scrub instantâneo.

Saídas (em `--out-root/videos`):
  - <sequencia>.mp4
  - manifest.json
  - preview_hd.png
  - ../embriologia_videos_hd60.zip
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time

import cv2
import numpy as np
import torch
import torch.nn.functional as F
from PIL import Image, ImageFilter

# Importa os guias anatômicos exatos já validados
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from gerar_sprites_sequencias import (  # noqa: E402
    BASE_PROMPT,
    BG,
    GUIDES,
    NEG_PROMPT,
    PROMPTS,
    SEEDS,
    SEQUENCE_DAYS,
)

PAINT_SIZE = 768
OUT_SIZE = 768
FPS = 60
INTERP_FACTOR = 8  # 40 chaves -> 313 quadros nativos 768x768 por sequência (~5.2s a 60fps)


def make_gpu_raft():
    """Carrega RAFT Large na GPU para fluxo óptico sub-pixel de altíssima precisão."""
    from torchvision.models.optical_flow import Raft_Large_Weights, raft_large

    weights = Raft_Large_Weights.DEFAULT
    model = raft_large(weights=weights, progress=False).to("cuda").eval()
    transforms = weights.transforms()

    @torch.no_grad()
    def calc_flow(img_a: np.ndarray, img_b: np.ndarray) -> np.ndarray:
        # img_a, img_b: HxWx3 uint8 RGB (dimensões múltiplas de 8, ex.: 640x640)
        ta = torch.from_numpy(img_a).permute(2, 0, 1).unsqueeze(0).to("cuda")
        tb = torch.from_numpy(img_b).permute(2, 0, 1).unsqueeze(0).to("cuda")
        ta, tb = transforms(ta, tb)
        flow = model(ta, tb)[-1][0].permute(1, 2, 0).float().cpu().numpy()
        return flow

    return calc_flow


def warp_gpu_or_cv(img: np.ndarray, flow: np.ndarray, scale: float) -> np.ndarray:
    h, w = img.shape[:2]
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    return cv2.remap(
        img,
        gx + flow[..., 0] * scale,
        gy + flow[..., 1] * scale,
        interpolation=cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )


def make_hd_painter():
    from diffusers import (
        AutoencoderKL,
        ControlNetModel,
        EulerAncestralDiscreteScheduler,
        StableDiffusionControlNetImg2ImgPipeline,
        StableDiffusionXLControlNetImg2ImgPipeline,
        UniPCMultistepScheduler,
    )

    assert torch.cuda.is_available(), "Ative a GPU no Google Colab."
    gpu_name = torch.cuda.get_device_name(0)
    vram_gb = torch.cuda.get_device_properties(0).total_memory / (1024**3)
    print(f"GPU: {gpu_name} ({vram_gb:.1f} GB VRAM)", flush=True)

    rich_base = (
        "masterpiece medical textbook embryology illustration in Netter and Moore atlas style, "
        "lush organic watercolor and gouache shading, translucent soft biological cell membranes with "
        "volumetric 3D cytoplasmic lighting and subtle nuclei, silky smooth organic contours, "
        "deep dark navy background, clean museum quality scientific art, no text, no labels, "
    )
    rich_neg = (
        "dreamstime, shutterstock, getty, istock, alamy, watermark, logo, signature, text, letters, "
        "numbers, flat vector, geometric, sharp corners, squares, triangles, polygons, clip art, "
        "diagram icon, pixelated, blurry, messy, harsh white outlines"
    )

    # Tenta SDXL ControlNet primeiro (muito mais orgânico, zero marca d'água, brilha na A100 40GB!)
    if vram_gb >= 18.0:
        try:
            print("Carregando SDXL + ControlNet Canny (qualidade atlas médico orgânico)...", flush=True)
            controlnet = ControlNetModel.from_pretrained(
                "diffusers/controlnet-canny-sdxl-1.0", torch_dtype=torch.float16
            )
            vae = AutoencoderKL.from_pretrained(
                "madebyollin/sdxl-vae-fp16-fix", torch_dtype=torch.float16
            )
            pipe = StableDiffusionXLControlNetImg2ImgPipeline.from_pretrained(
                "stabilityai/stable-diffusion-xl-base-1.0",
                controlnet=controlnet,
                vae=vae,
                torch_dtype=torch.float16,
                variant="fp16",
                use_safetensors=True,
            ).to("cuda")
            pipe.scheduler = EulerAncestralDiscreteScheduler.from_config(pipe.scheduler.config)
            pipe.set_progress_bar_config(disable=True)
            print("Pipeline ativo: SDXL 1.0 + ControlNet suave!", flush=True)

            def paint_sdxl(seq_id: str, guide_hd: Image.Image, prev_aligned: np.ndarray | None) -> Image.Image:
                # Suaviza o guia antes do Canny para dissolver arestas geométricas em curvas orgânicas!
                guide_np = np.array(guide_hd)
                soft_np = cv2.GaussianBlur(guide_np, (5, 5), 1.4)
                edges = cv2.Canny(soft_np, 45, 130)
                ctrl = Image.fromarray(np.stack([edges] * 3, axis=-1))

                if prev_aligned is not None:
                    init_np = cv2.addWeighted(soft_np, 0.72, prev_aligned, 0.28, 0)
                    init_img = Image.fromarray(init_np)
                else:
                    init_img = Image.fromarray(soft_np)

                gen = torch.Generator(device="cuda").manual_seed(SEEDS[seq_id])
                return pipe(
                    prompt=rich_base + PROMPTS[seq_id],
                    negative_prompt=rich_neg,
                    image=init_img,
                    control_image=ctrl,
                    strength=0.58,
                    controlnet_conditioning_scale=0.56,
                    num_inference_steps=20,
                    guidance_scale=7.5,
                    generator=gen,
                ).images[0]

            return paint_sdxl
        except Exception as exc:  # noqa: BLE001
            print("SDXL indisponível, usando fallback SD 1.5 orgânico:", exc, flush=True)

    controlnet = ControlNetModel.from_pretrained(
        "lllyasviel/sd-controlnet-canny", torch_dtype=torch.float16
    )
    pipe = None
    for repo in ("runwayml/stable-diffusion-v1-5", "stable-diffusion-v1-5/stable-diffusion-v1-5"):
        try:
            pipe = StableDiffusionControlNetImg2ImgPipeline.from_pretrained(
                repo, controlnet=controlnet, torch_dtype=torch.float16, safety_checker=None
            ).to("cuda")
            print("Modelo base:", repo, flush=True)
            break
        except Exception as exc:  # noqa: BLE001
            print("Falhou", repo, exc, flush=True)
    assert pipe is not None, "Não consegui baixar o Stable Diffusion 1.5."
    pipe.scheduler = UniPCMultistepScheduler.from_config(pipe.scheduler.config)
    pipe.enable_attention_slicing()
    pipe.set_progress_bar_config(disable=True)

    def paint(seq_id: str, guide_hd: Image.Image, prev_aligned: np.ndarray | None) -> Image.Image:
        guide_np = np.array(guide_hd)
        soft_np = cv2.GaussianBlur(guide_np, (5, 5), 1.3)
        edges = cv2.Canny(soft_np, 50, 140)
        ctrl = Image.fromarray(np.stack([edges] * 3, axis=-1))

        if prev_aligned is not None:
            init_np = cv2.addWeighted(soft_np, 0.74, prev_aligned, 0.26, 0)
            init_img = Image.fromarray(init_np)
        else:
            init_img = Image.fromarray(soft_np)

        gen = torch.Generator(device="cuda").manual_seed(SEEDS[seq_id])
        return pipe(
            prompt=rich_base + PROMPTS[seq_id],
            negative_prompt=rich_neg,
            image=init_img,
            control_image=ctrl,
            strength=0.58,
            controlnet_conditioning_scale=0.62,
            num_inference_steps=22,
            guidance_scale=7.5,
            generator=gen,
        ).images[0]

    return paint


def stabilize_raft(frames: list[np.ndarray], calc_flow, keep: float = 0.68) -> list[np.ndarray]:
    out = [frames[0]]
    for cur in frames[1:]:
        prev = out[-1]
        flow = calc_flow(cur, prev)
        aligned_prev = warp_gpu_or_cv(prev, flow, 1.0)
        out.append(cv2.addWeighted(cur, keep, aligned_prev, 1.0 - keep, 0))
    return out


def upscale_sharp(frame: np.ndarray) -> np.ndarray:
    im = Image.fromarray(frame)
    if frame.shape[0] != OUT_SIZE or frame.shape[1] != OUT_SIZE:
        im = im.resize((OUT_SIZE, OUT_SIZE), Image.Resampling.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.0, percent=45, threshold=3))
    return np.array(im)


def interpolate_and_encode_mp4(
    frames: list[np.ndarray],
    calc_flow,
    out_mp4: str,
    factor: int = INTERP_FACTOR,
    fps: int = FPS,
) -> int:
    """Interpola 8x na GPU com RAFT e transmite direto ao FFmpeg em H.264 HD 60fps."""
    cmd = [
        "ffmpeg",
        "-y",
        "-f",
        "rawvideo",
        "-vcodec",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        f"{OUT_SIZE}x{OUT_SIZE}",
        "-r",
        str(fps),
        "-i",
        "-",
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        "17",
        "-pix_fmt",
        "yuv420p",
        "-g",
        "8",
        "-bf",
        "0",
        "-movflags",
        "+faststart",
        out_mp4,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None
    total = 0

    for a, b in zip(frames[:-1], frames[1:]):
        proc.stdin.write(upscale_sharp(a).tobytes())
        total += 1
        f_ab = calc_flow(a, b)
        f_ba = calc_flow(b, a)
        for s in range(1, factor):
            t = s / factor
            # Easing suave intra-intervalo
            wa = warp_gpu_or_cv(a, f_ba, t)
            wb = warp_gpu_or_cv(b, f_ab, 1.0 - t)
            blended = cv2.addWeighted(wa, 1.0 - t, wb, t, 0)
            proc.stdin.write(upscale_sharp(blended).tobytes())
            total += 1

    proc.stdin.write(upscale_sharp(frames[-1]).tobytes())
    total += 1
    proc.stdin.close()
    err = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
    ret = proc.wait()
    if ret != 0:
        raise RuntimeError(f"FFmpeg falhou ({ret}): {err[-500:]}")
    return total


def build_sequence_keys(seq_id: str, keys: int, work: str, paint, calc_flow) -> list[np.ndarray]:
    pdir = os.path.join(work, seq_id, "painted_hd")
    os.makedirs(pdir, exist_ok=True)
    painted: list[np.ndarray] = []
    prev_guide_np: np.ndarray | None = None

    for k in range(keys):
        p = k / (keys - 1)
        guide_512 = GUIDES[seq_id](p)
        guide_hd = guide_512.resize((PAINT_SIZE, PAINT_SIZE), Image.Resampling.LANCZOS)
        guide_np = np.array(guide_hd)

        out_path = os.path.join(pdir, f"p_{k:03d}.png")
        if os.path.exists(out_path):
            arr = np.array(Image.open(out_path).convert("RGB"))
            painted.append(arr)
            prev_guide_np = guide_np
            continue

        prev_aligned = None
        if painted and prev_guide_np is not None:
            g_flow = calc_flow(guide_np, prev_guide_np)
            prev_aligned = warp_gpu_or_cv(painted[-1], g_flow, 1.0)

        img = paint(seq_id, guide_hd, prev_aligned)
        img.save(out_path)
        painted.append(np.array(img))
        prev_guide_np = guide_np

    return stabilize_raft(painted, calc_flow, keep=0.68)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-root", default="/content/atlas_videos_sdxl60")
    ap.add_argument("--work", default="/content/atlas_videos_sdxl60_work")
    ap.add_argument("--keys", type=int, default=32)
    ap.add_argument("--factor", type=int, default=INTERP_FACTOR)
    ap.add_argument("--only", nargs="*", default=None)
    args = ap.parse_args()

    t0 = time.time()
    out_dir = os.path.join(args.out_root, "videos")
    os.makedirs(out_dir, exist_ok=True)

    calc_flow = make_gpu_raft()
    paint = make_hd_painter()

    manifest = {"version": 1, "fps": FPS, "sequences": []}
    preview_rows: list[list[np.ndarray]] = []

    for seq_id, (d0, d1) in SEQUENCE_DAYS.items():
        if args.only and seq_id not in args.only:
            continue
        ts = time.time()
        keys_frames = build_sequence_keys(seq_id, args.keys, args.work, paint, calc_flow)
        mp4_path = os.path.join(out_dir, f"{seq_id}.mp4")
        total_frames = interpolate_and_encode_mp4(keys_frames, calc_flow, mp4_path, factor=args.factor, fps=FPS)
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
            "width": OUT_SIZE,
            "height": OUT_SIZE,
        })
        picks = [int(round(i * (len(keys_frames) - 1) / 5)) for i in range(6)]
        preview_rows.append([keys_frames[i] for i in picks])
        print(
            f"[{seq_id}] {total_frames} frames ({duration_sec}s @ {FPS}fps), {size_kb} KB, {time.time() - ts:.0f}s",
            flush=True,
        )

    with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2, ensure_ascii=False)

    thumb = 192
    prev = Image.new("RGB", (6 * thumb, len(preview_rows) * thumb), BG)
    for r, row in enumerate(preview_rows):
        for c, fr in enumerate(row):
            prev.paste(Image.fromarray(fr).resize((thumb, thumb), Image.Resampling.LANCZOS), (c * thumb, r * thumb))
    prev.save(os.path.join(args.out_root, "preview_hd.png"))

    zip_base = os.path.join(os.path.dirname(os.path.abspath(args.out_root)), "embriologia_videos_hd60")
    zip_path = shutil.make_archive(zip_base, "zip", root_dir=args.out_root, base_dir="videos")
    total_kb = sum(os.path.getsize(os.path.join(out_dir, f)) for f in os.listdir(out_dir)) // 1024
    print(
        f"DONE videos={total_kb}KB zip={os.path.getsize(zip_path) // 1024}KB tempo={time.time() - t0:.0f}s -> {zip_path}",
        flush=True,
    )


if __name__ == "__main__":
    main()
