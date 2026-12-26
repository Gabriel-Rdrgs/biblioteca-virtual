"""Renderizador HD (1280x720, 30fps) da progressão contínua de Embriologia (Dia 1 → Dia 28)
para execução no Google Colab (GPU Tesla T4).

Gera:
  - `embriologia_atlas_hd.mp4`: animação contínua (~36s, 1080 quadros) com
    transições suaves em cross-fade, compactação/polarização celular, cavitação
    osmótica da blastocele, diferenciação citotrofoblasto × sinciciotrofoblasto,
    disco bilaminar, gastrulação (invaginação em 2 ondas) e neurulação.
  - `embriologia_auditoria_hd.png`: prancha 2x2 de conferência em alta definição.

Referência: Moore, Persaud & Torchia — Embriologia Clínica (cap. 2 a 5).
"""
import math
import os
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageFont

try:
    import torch
    DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
except Exception:
    torch = None
    DEVICE = "cpu"

W, H = 1280, 720
FPS = 30
DURATION_S = 36
TOTAL_FRAMES = FPS * DURATION_S


def clamp01(v):
    return max(0.0, min(1.0, v))


def smooth(t):
    c = clamp01(t)
    return c * c * (3.0 - 2.0 * c)


def lerp(a, b, t):
    return a + (b - a) * t


def rng(v, a, b):
    return smooth((v - a) / (b - a))


def load_font(size, bold=False):
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        ]
    )
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


FONT_TITLE = load_font(26, bold=True)
FONT_SUB = load_font(18, bold=False)
FONT_LABEL = load_font(17, bold=True)
FONT_BADGE = load_font(18, bold=True)


def make_studio_bg():
    """Gera o fundo de estúdio médico em GPU (PyTorch CUDA quando disponível)."""
    if torch is not None and DEVICE == "cuda":
        yy, xx = torch.meshgrid(
            torch.linspace(-1, 1, H, device=DEVICE),
            torch.linspace(-1, 1, W, device=DEVICE),
            indexing="ij",
        )
        dist = torch.clamp(torch.sqrt(xx * xx * 0.8 + yy * yy), 0, 1)
        c0 = torch.tensor([24.0, 34.0, 56.0], device=DEVICE)
        c1 = torch.tensor([10.0, 14.0, 24.0], device=DEVICE)
        img = (c0 * (1 - dist[..., None]) + c1 * dist[..., None]).to(torch.uint8).cpu().numpy()
        return Image.fromarray(img, mode="RGB")
    yy, xx = np.mgrid[0:H, 0:W]
    nx = (xx / W) * 2 - 1
    ny = (yy / H) * 2 - 1
    dist = np.clip(np.sqrt(nx * nx * 0.8 + ny * ny), 0, 1)
    c0 = np.array([24.0, 34.0, 56.0])
    c1 = np.array([10.0, 14.0, 24.0])
    img = (c0 * (1 - dist[..., None]) + c1 * dist[..., None]).astype(np.uint8)
    return Image.fromarray(img, mode="RGB")


STUDIO_BG = make_studio_bg()


def draw_cell(dr, x, y, r, fill, outline, nucleus=(23, 37, 84), alpha=255):
    dr.ellipse((x - r, y - r, x + r, y + r), fill=(*fill, alpha), outline=(*outline, alpha), width=2)
    # Brilho orgânico no citoplasma
    hr = r * 0.35
    dr.ellipse(
        (x - r * 0.45 - hr * 0.5, y - r * 0.45 - hr * 0.5, x - r * 0.45 + hr * 0.5, y - r * 0.45 + hr * 0.5),
        fill=(255, 255, 255, int(alpha * 0.25)),
    )
    nr = max(3.5, r * 0.3)
    dr.ellipse((x - nr + r * 0.08, y - nr + r * 0.06, x + nr + r * 0.08, y + nr + r * 0.06), fill=(*nucleus, alpha))


def draw_callout(dr, tx, ty, lx, ly, text, accent=(226, 181, 82), alpha=255):
    if alpha < 15:
        return
    dr.line((tx, ty, lx, ly), fill=(255, 255, 255, int(alpha * 0.6)), width=2)
    dr.ellipse((tx - 5, ty - 5, tx + 5, ty + 5), fill=(*accent, alpha))
    bbox = dr.textbbox((0, 0), text, font=FONT_LABEL)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad_x, pad_y = 14, 7
    bx = max(16, min(W - tw - pad_x * 2 - 16, lx - (tw + pad_x * 2) / 2))
    by = max(68, min(H - 135 - th - pad_y * 2, ly - (th + pad_y * 2) / 2))
    dr.rounded_rectangle(
        (bx, by, bx + tw + pad_x * 2, by + th + pad_y * 2),
        radius=18,
        fill=(11, 15, 25, int(alpha * 0.9)),
        outline=(*accent, alpha),
        width=2,
    )
    dr.text((bx + pad_x, by + pad_y - 1), text, font=FONT_LABEL, fill=(248, 250, 252, alpha))


def narration_for(day):
    if day < 3.5:
        return (
            "1ª semana · Compactação e polarização (Mórula)",
            "Células externas polarizam-se (futuro trofoblasto, rosa) e internas apolares formam o embrioblasto (azul).",
        )
    if day < 6.0:
        return (
            "1ª semana · Cavitação osmótica → Blastocele",
            "Bombas de Na+/K+ no trofoblasto atraem fluido por osmose, abrindo a blastocele e deslocando o embrioblasto.",
        )
    if day < 8.5:
        return (
            "1ª–2ª semana · Citotrofoblasto × Sinciciotrofoblasto",
            "Citotrofoblasto (celular, mitótico) funde células gerando o sinciciotrofoblasto (multinucleado, invasivo, secreta β-hCG).",
        )
    if day < 14.5:
        return (
            "2ª semana · Disco bilaminar e anexos extraembrionários",
            "Epiblasto colunar e hipoblasto cúbico entre cavidade amniótica e saco vitelino, envoltos pelo córion.",
        )
    if day < 18.5:
        return (
            "3ª semana · Gastrulação: linha primitiva e 1ª onda (Endoderma)",
            "Células do epiblasto migram pela linha primitiva, invaginam e substituem o hipoblasto formando o endoderma.",
        )
    if day < 21.0:
        return (
            "3ª semana · 2ª onda de invaginação → Mesoderma e Ectoderma",
            "Nova onda espalha-se no meio (mesoderma); o epiblasto restante torna-se ectoderma. Todos vêm do epiblasto.",
        )
    if day < 25.0:
        return (
            "4ª semana · Indução pela notocorda, sulco neural e somitos",
            "A notocorda induz a placa neural a dobrar-se em sulco e pregas neurais; ao lado condensam-se os somitos.",
        )
    return (
        "4ª semana · Fechamento do tubo neural, crista neural e dobramento",
        "As pregas fundem-se no tubo neural, a crista neural migra lateralmente e o endoderma encurva-se no intestino primitivo.",
    )


def render_frame(frame_idx):
    t_norm = frame_idx / max(1, TOTAL_FRAMES - 1)
    day = 1.0 + t_norm * 27.0
    elapsed = frame_idx / FPS

    base = STUDIO_BG.copy().convert("RGBA")
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(overlay, "RGBA")

    wA = 1.0 - rng(day, 7.8, 9.2)
    wB = rng(day, 7.8, 9.2) * (1.0 - rng(day, 14.0, 15.4))
    wC = rng(day, 14.0, 15.4) * (1.0 - rng(day, 20.4, 21.6))
    wD = rng(day, 20.4, 21.6)

    cx, cy = W // 2, 320

    # ---- FASE A: Clivagem → Compactação/Polarização → Cavitação → Implantação ----
    if wA > 0.01:
        a = int(255 * wA)
        cy_a = lerp(320, 275, rng(day, 5.5, 8.2))
        R = lerp(165, 195, rng(day, 7.8, 9.2))
        implant = rng(day, 5.2, 8.2)
        if implant > 0.02:
            ey = lerp(630, 435, implant)
            dr.rectangle((0, ey, W, H), fill=(190, 24, 93, int(a * 0.55)))
            dr.line((0, ey, W, ey), fill=(251, 113, 133, a), width=4)

        zp_a = int(a * (1.0 - rng(day, 5.0, 6.4)))
        if zp_a > 8:
            dr.ellipse(
                (cx - R - 22, cy_a - R - 22, cx + R + 22, cy_a + R + 22),
                outline=(226, 181, 82, int(zp_a * 0.65)),
                width=12,
            )

        cavit = rng(day, 3.4, 6.2)
        morula_a = int(a * (1.0 - rng(day, 3.5, 4.7)))
        if morula_a > 8:
            d1 = rng(day, 1.15, 1.75)
            d2 = rng(day, 1.8, 2.35)
            d3 = rng(day, 2.4, 2.95)
            d4 = rng(day, 3.0, 3.55)
            polar = rng(day, 2.7, 3.6)
            cr = lerp(115, lerp(80, lerp(62, lerp(46, 36, d4), d3), d2), d1)
            step = 1 if d4 > 0.02 else 2 if d3 > 0.02 else 4 if d2 > 0.02 else 8 if d1 > 0.02 else 16
            for i in range(0, 16, step):
                s1 = -1 if i < 8 else 1
                s2 = -1 if (i % 8) < 4 else 1
                ang = (i / 16.0) * math.tau
                x3 = s1 * 56 * d1 + math.cos(ang) * 28 * d3
                y3 = s2 * 44 * d2 + math.sin(ang) * 28 * d3
                tring = 96 if i < 10 else 44
                tang = (i / 10.0) * math.tau if i < 10 else ((i - 10) / 6.0) * math.tau + 0.3
                fx = lerp(x3, math.cos(tang) * tring, d4)
                fy = lerp(y3, math.sin(tang) * tring, d4)
                if i < 10 and polar > 0.25:
                    draw_cell(dr, cx + fx, cy_a + fy, cr, (219, 39, 119), (252, 231, 243), (131, 24, 67), morula_a)
                else:
                    draw_cell(dr, cx + fx, cy_a + fy, cr, (37, 99, 235), (219, 234, 254), (23, 37, 84), morula_a)

        if cavit > 0.02:
            ba = int(a * rng(day, 3.5, 4.7))
            dr.ellipse((cx - R, cy_a - R, cx + R, cy_a + R), fill=(56, 189, 248, int(ba * 0.26)))
            sync = rng(day, 6.0, 8.2)
            if sync > 0.05:
                pts = [(cx - 125, cy_a + 105)]
                for k in range(-3, 4):
                    pts.append((cx + k * 42, cy_a + 150 + (58 if k % 2 == 0 else 28) * sync))
                pts.append((cx + 125, cy_a + 105))
                dr.polygon(pts, fill=(190, 24, 93, int(ba * 0.82)), outline=(249, 168, 212, ba))
                for n in range(10):
                    nx = cx - 90 + n * 20
                    ny = cy_a + 142 + (n % 2) * 20 * sync
                    dr.ellipse((nx - 5, ny - 5, nx + 5, ny + 5), fill=(253, 242, 248, ba))
            for i in range(24):
                ang = (i / 24.0) * math.tau
                draw_cell(dr, cx + math.cos(ang) * R, cy_a + math.sin(ang) * R, 20, (219, 39, 119), (252, 231, 243), (131, 24, 67), ba)
            for ox, oy in [(-58, -76), (-22, -90), (22, -90), (58, -76), (-36, -50), (0, -56), (36, -50), (-18, -28), (18, -28)]:
                draw_cell(dr, cx + ox, cy_a + oy, 22, (37, 99, 235), (219, 234, 254), (23, 37, 84), ba)

        if wA >= 0.5:
            if cavit < 0.05:
                draw_callout(dr, cx - 80, cy_a - 40, 240, 160, "Células externas (futuro trofoblasto)", (244, 114, 182), a)
                draw_callout(dr, cx, cy_a, 1020, 160, "Células internas (embrioblasto)", (96, 165, 250), a)
            else:
                draw_callout(dr, cx, cy_a - 74, 230, 140, "Embrioblasto (massa interna)", (96, 165, 250), a)
                draw_callout(dr, cx + R, cy_a, 1040, 240, "Citotrofoblasto (celular)" if implant > 0.35 else "Trofoblasto", (244, 114, 182), a)
                draw_callout(dr, cx - 35, cy_a + 55, 230, 390, "Blastocele (fluido osmótico)", (56, 189, 248), a)
                if implant > 0.35:
                    draw_callout(dr, cx, cy_a + 165, 980, 490, "Sinciciotrofoblasto (multinucleado · β-hCG)", (250, 204, 21), a)

    # ---- FASE B: 2ª semana — Disco Bilaminar e Anexos ----
    if wB > 0.01:
        a = int(255 * wB)
        open_t = rng(day, 8.0, 12.2)
        zoom = lerp(0.92, 1.48, rng(day, 13.4, 15.2))
        crx, cry = lerp(210, 380, open_t) * zoom, lerp(165, 245, open_t) * zoom
        dr.ellipse((cx - crx, cy - cry, cx + crx, cy + cry), fill=(244, 114, 182, int(a * 0.12)), outline=(244, 114, 182, a), width=6)
        cav_w = lerp(120, 195, open_t) * zoom
        cav_h = lerp(60, 125, open_t) * zoom
        dr.chord((cx - cav_w, cy - 22 - cav_h, cx + cav_w, cy - 22 + cav_h), 180, 360, fill=(56, 189, 248, int(a * 0.3)), outline=(56, 189, 248, a), width=3)
        dr.chord((cx - cav_w, cy + 22 - cav_h, cx + cav_w, cy + 22 + cav_h), 0, 180, fill=(251, 191, 36, int(a * 0.25)), outline=(251, 191, 36, a), width=3)
        for i in range(13):
            x = cx - cav_w * 0.92 + (cav_w * 1.84 / 13) * (i + 0.5)
            cw = (cav_w * 1.84 / 13) - 3
            dr.rounded_rectangle((x - cw / 2, cy - 36, x + cw / 2, cy - 2), radius=5, fill=(37, 99, 235, a), outline=(219, 234, 254, a), width=2)
            dr.rounded_rectangle((x - cw / 2, cy + 2, x + cw / 2, cy + 26), radius=4, fill=(217, 119, 6, a), outline=(254, 243, 199, a), width=2)
        if wB >= 0.5:
            draw_callout(dr, cx, cy - 95, 240, 140, "Cavidade amniótica (âmnio)", (56, 189, 248), a)
            draw_callout(dr, cx + 140, cy - 18, 1050, 230, "Epiblasto (colunar)", (96, 165, 250), a)
            draw_callout(dr, cx + 140, cy + 14, 1050, 360, "Hipoblasto (cúbico)", (251, 191, 36), a)
            draw_callout(dr, cx, cy + 100, 250, 490, "Saco vitelino", (251, 191, 36), a)

    # ---- FASE C: 3ª semana — Gastrulação ----
    if wC > 0.01:
        a = int(255 * wC)
        streak = rng(day, 14.8, 16.5)
        endo_w = rng(day, 16.2, 18.6)
        meso_w = rng(day, 18.2, 20.8)
        disc_w = 760
        x0 = cx - disc_w / 2
        ecto_y, meso_y, endo_y = 210, 325, 440
        cols = 19
        cw = disc_w / cols
        for i in range(cols):
            x = x0 + cw * (i + 0.5)
            dn = abs(i - (cols - 1) / 2) / ((cols - 1) / 2)
            is_endo = endo_w > dn * 0.92
            fill = (217, 119, 6, a) if is_endo else (161, 98, 7, a)
            dr.rounded_rectangle((x - cw / 2 + 2, endo_y - 16, x + cw / 2 - 2, endo_y + 16), radius=5, fill=fill, outline=(254, 240, 138, a), width=2)
        if meso_w > 0.02:
            mc = max(2, int(18 * meso_w))
            for i in range(mc):
                u = 0 if mc == 1 else (i / (mc - 1)) * 2 - 1
                mx = cx + u * (disc_w * 0.46) * meso_w
                my = meso_y + math.sin(i * 1.9) * 14
                draw_cell(dr, mx, my, 20, (220, 38, 38), (254, 226, 226), (127, 29, 29), a)
        for i in range(cols):
            x = x0 + cw * (i + 0.5)
            d = i - (cols - 1) / 2
            dip = math.exp(-(d * d) / 2.2) * 44 * streak
            dr.rounded_rectangle((x - cw / 2 + 2, ecto_y + dip - 22, x + cw / 2 - 2, ecto_y + dip + 22), radius=6, fill=(37, 99, 235, a), outline=(219, 234, 254, a), width=2)
        if endo_w > 0.05:
            for k in range(8):
                side = 1 if k % 2 == 0 else -1
                u = (elapsed * 0.42 + (k % 4) / 4.0) % 1.0
                is_m = meso_w > 0.15 and k >= 4
                ty = meso_y if is_m else endo_y - 14
                if u < 0.35:
                    px, py = cx + side * lerp(180, 12, u / 0.35), ecto_y + 32 * (u / 0.35)
                elif u < 0.6:
                    px, py = cx + side * 10, lerp(ecto_y + 32, ty, (u - 0.35) / 0.25)
                else:
                    px, py = cx + side * lerp(12, 280, (u - 0.6) / 0.4), ty
                draw_cell(dr, px, py, 14, (220, 38, 38) if is_m else (217, 119, 6), (255, 255, 255), (30, 41, 59), a)
        if wC >= 0.5:
            draw_callout(dr, cx, ecto_y + 38 * streak, cx, 110, "Linha primitiva (invaginação)", (226, 181, 82), a)
            draw_callout(dr, x0 + 80, ecto_y, 210, 150, "Ectoderma" if meso_w > 0.6 else "Epiblasto", (96, 165, 250), a)
            if meso_w > 0.2:
                draw_callout(dr, cx + 210, meso_y, 1080, 325, "Mesoderma", (248, 113, 113), a)
            draw_callout(dr, x0 + 95, endo_y, 230, 520, "Endoderma" if endo_w > 0.5 else "Hipoblasto → Endoderma", (251, 191, 36), a)

    # ---- FASE D: 4ª semana — Neurulação, Somitos e Dobramento ----
    if wD > 0.01:
        a = int(255 * wD)
        nt = rng(day, 21.5, 26.8)
        st = rng(day, 22.8, 26.2)
        ct = rng(day, 25.8, 28.0)
        ft = rng(day, 23.5, 28.0)
        for i in range(17):
            u = i / 16.0 - 0.5
            gx = cx + u * lerp(740, 520, ft)
            gy = 465 + (u * 2) ** 2 * (16 + ft * 85)
            dr.rounded_rectangle((gx - 15, gy - 13, gx + 15, gy + 13), radius=4, fill=(217, 119, 6, a), outline=(254, 240, 138, a), width=2)
        for side in (-1, 1):
            sx, sy = cx + side * 165, 345
            sr = lerp(28, 54, st)
            dr.ellipse((sx - sr * 1.1, sy - sr * 0.9, sx + sr * 1.1, sy + sr * 0.9), fill=(248, 113, 113, int(a * 0.35)), outline=(248, 113, 113, a), width=3)
            for j in range(7):
                ang = (j / 7.0) * math.tau
                draw_cell(dr, sx + math.cos(ang) * sr * 0.58, sy + math.sin(ang) * sr * 0.48, 13, (220, 38, 38), (254, 226, 226), (127, 29, 29), a)
        draw_cell(dr, cx, 355, 34, (202, 138, 4), (254, 249, 195), (66, 32, 6), a)
        tube_r = 62
        tube_cy = lerp(195, 242, nt)
        for i in range(14):
            u = i / 13.0 - 0.5
            fx = cx + u * 310
            fy = 192 + math.cos(u * math.pi) * 22 * nt
            ang = math.pi / 2 - u * math.pi * 1.92
            x = lerp(fx, cx + math.cos(ang) * tube_r, nt)
            y = lerp(fy, tube_cy + math.sin(ang) * tube_r, nt)
            draw_cell(dr, x, y, 16, (29, 78, 216), (219, 234, 254), (23, 37, 84), a)
        for side in (-1, 1):
            for j in range(4):
                mig = ct * (0.45 + j * 0.22)
                x = cx + side * lerp(145 * (1 - nt) + 42 * nt, 102 + j * 38, mig)
                y = lerp(184, 204 + j * 22, mig)
                draw_cell(dr, x, y, 12, (147, 51, 234), (243, 232, 255), (59, 7, 100), a)
        if wD >= 0.5:
            draw_callout(dr, cx, tube_cy - (tube_r if nt > 0.6 else 12), 260, 110, "Tubo neural" if nt > 0.78 else "Sulco e pregas neurais", (96, 165, 250), a)
            if ct > 0.15:
                draw_callout(dr, cx + 115, 206, 1030, 155, "Crista neural (migrando)", (192, 132, 252), a)
            draw_callout(dr, cx, 355, 1050, 495, "Notocorda", (226, 181, 82), a)
            draw_callout(dr, cx - 165, 345, 200, 330, "Somito (paraxial)", (248, 113, 113), a)
            draw_callout(dr, cx - 60, 475, 260, 535, "Intestino primitivo (endoderma)", (251, 191, 36), a)

    # ---- HUD superior (Dia + IG) e faixa didática inferior ----
    ig = (day + 14.0) / 7.0
    dr.rounded_rectangle((24, 18, 340, 56), radius=19, fill=(11, 15, 25, 220), outline=(226, 181, 82, 255), width=2)
    dr.text((40, 26), f"Dia {int(round(day))}  ·  ≈ {ig:.1f} sem de IG", font=FONT_BADGE, fill=(226, 181, 82, 255))

    title, sub = narration_for(day)
    dr.rectangle((0, H - 112, W, H), fill=(8, 11, 20, 235))
    dr.line((0, H - 112, W, H - 112), fill=(226, 181, 82, 120), width=2)
    dr.text((32, H - 96), title, font=FONT_TITLE, fill=(226, 181, 82, 255))
    dr.text((32, H - 58), sub, font=FONT_SUB, fill=(226, 232, 240, 255))
    # Barra de progresso contínua na base
    dr.rectangle((32, H - 18, W - 32, H - 10), fill=(255, 255, 255, 40))
    dr.rectangle((32, H - 18, 32 + (W - 64) * t_norm, H - 10), fill=(226, 181, 82, 255))

    return Image.alpha_composite(base, overlay).convert("RGB")


def main():
    print(f"Renderizando {TOTAL_FRAMES} quadros HD ({W}x{H} @ {FPS}fps) usando device={DEVICE}...")
    out_mp4 = "embriologia_atlas_hd.mp4"
    cmd = [
        "ffmpeg", "-y", "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS), "-i", "-",
        "-an", "-vcodec", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "fast",
        out_mp4,
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
    audit_days = {3.2: None, 7.2: None, 18.0: None, 27.0: None}

    for f in range(TOTAL_FRAMES):
        im = render_frame(f)
        proc.stdin.write(im.tobytes())
        day = 1.0 + (f / max(1, TOTAL_FRAMES - 1)) * 27.0
        for target in list(audit_days.keys()):
            if audit_days[target] is None and abs(day - target) < 0.08:
                audit_days[target] = im.resize((640, 360))

    proc.stdin.close()
    proc.wait()

    sheet = Image.new("RGB", (1280, 720), (10, 14, 24))
    imgs = [audit_days[k] for k in (3.2, 7.2, 18.0, 27.0) if audit_days[k] is not None]
    for idx, im in enumerate(imgs):
        sheet.paste(im, ((idx % 2) * 640, (idx // 2) * 360))
    sheet.save("embriologia_auditoria_hd.png")
    print(f"Concluído! Vídeo: {out_mp4} ({os.path.getsize(out_mp4) // 1024} KB), Auditoria: embriologia_auditoria_hd.png")


if __name__ == "__main__":
    main()
