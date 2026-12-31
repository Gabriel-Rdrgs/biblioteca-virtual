"""Motor cinematográfico Blender 4.2 Cycles (GPU CUDA) para as 7 animações 2D em 16:9 HD (1280x720).

Estética inspirada em Nucleus Medical Media / Harvard BioVisions / Moore & Langman:
- Iluminação 3 pontos de microscopia + AgX + Depth of Field sutil + bokeh de micro-partículas
- Materiais orgânicos com Subsurface Scattering (SSS), membrana úmida (Coat), Fresnel rim glow
  e bump celular procedural (sem aparência geométrica chapada)
- 100% fiel à embriologia humana (Dia 0 -> Dia 28), sem alucinações ou marcas d'água

Uso no Colab (A100 GPU):
  # Prévia rápida (1 quadro-chave por sequência em ~15s):
  blender -b --python /content/render_cinema_2d_cycles.py -- --preview-only
  # Render completo (75 quadros Cycles por sequência para interpolar 4x -> 297 quadros @ 60fps):
  blender -b --python /content/render_cinema_2d_cycles.py -- --frames 75
"""

from __future__ import annotations

import argparse
import math
import os
import sys
import time

import bpy
from mathutils import Euler, Vector

TAU = math.tau

SEQUENCE_IDS = [
    "ovulacao-fecundacao",
    "clivagem",
    "morula-blastocisto",
    "implantacao",
    "disco-bilaminar",
    "gastrulacao",
    "neurulacao",
]


def ease(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def seg(p: float, a: float, b: float) -> float:
    return ease((p - a) / (b - a))


def mix_rgb(c1: tuple[float, float, float], c2: tuple[float, float, float], t: float) -> tuple[float, float, float]:
    return (lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t))


# --------------------------------------------------------------------------------------
# Configuração Cycles GPU + Iluminação Cinematográfica de Microscopia
# --------------------------------------------------------------------------------------
def configure_cycles(scene: bpy.types.Scene, width: int, height: int, samples: int) -> None:
    scene.render.engine = "CYCLES"
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"

    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.03
    scene.cycles.use_denoising = True
    try:
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
    except Exception:
        pass
    scene.cycles.max_bounces = 6
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 3
    scene.cycles.transmission_bounces = 6
    scene.cycles.transparent_max_bounces = 6

    # Ativa CUDA na GPU (A100 / T4)
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "CUDA"
        prefs.get_devices()
        enabled_gpu = False
        for d in prefs.devices:
            if d.type == "CUDA":
                d.use = True
                enabled_gpu = True
            else:
                d.use = False
        scene.cycles.device = "GPU" if enabled_gpu else "CPU"
        print(f"Cycles device: {scene.cycles.device} (CUDA={enabled_gpu})", flush=True)
    except Exception as exc:
        print("Aviso Cycles GPU:", exc, flush=True)
        scene.cycles.device = "CPU"

    # Color management cinematográfico
    for vt, look in (("AgX", "AgX - Medium High Contrast"), ("Filmic", "Medium High Contrast")):
        try:
            scene.view_settings.view_transform = vt
            scene.view_settings.look = look
            scene.view_settings.exposure = 0.15
            break
        except Exception:
            continue


def reset_scene() -> bpy.types.Scene:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene

    # Fundo azul-profundo microscópico com leve vinheta luminosa
    world = bpy.data.worlds.new("MicroscopyWorld")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    bg = nt.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = (0.008, 0.014, 0.032, 1.0)
    bg.inputs["Strength"].default_value = 0.65
    out = nt.nodes.new("ShaderNodeOutputWorld")
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])

    # Câmera frontal teleobjetiva (65mm) com Depth of Field suave
    cam_data = bpy.data.cameras.new("CinemaCam")
    cam_data.lens = 65.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 12.0
    cam_data.dof.aperture_fstop = 4.5
    cam_obj = bpy.data.objects.new("CinemaCam", cam_data)
    scene.collection.objects.link(cam_obj)
    cam_obj.location = (0.0, -12.0, 0.0)
    cam_obj.rotation_euler = (math.pi / 2.0, 0.0, 0.0)
    scene.camera = cam_obj

    # Iluminação 3 pontos + luz traseira para translucidez SSS
    def add_area(name: str, loc, rot_deg, energy: float, size: float, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        scene.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        return lo

    add_area("KeyLight", (4.5, -7.5, 5.5), (58, 0, 32), 420.0, 5.5, (1.0, 0.96, 0.92))
    add_area("RimBackLight", (-3.5, 6.5, 4.0), (118, 0, -28), 520.0, 6.5, (0.58, 0.82, 1.0))
    add_area("FillWarm", (-5.5, -6.5, -3.5), (108, 0, -40), 170.0, 6.0, (1.0, 0.78, 0.86))
    add_area("TopGlow", (0.0, -1.0, 7.5), (10, 0, 0), 210.0, 5.0, (0.82, 0.92, 1.0))

    return scene


# --------------------------------------------------------------------------------------
# Biblioteca de Shaders Biológicos Orgânicos (SSS + Fresnel Rim + Bump Procedural)
# --------------------------------------------------------------------------------------
def make_bio_mat(
    name: str,
    color: tuple[float, float, float],
    subsurface: float = 0.55,
    roughness: float = 0.24,
    transmission: float = 0.0,
    rim_strength: float = 0.45,
    bump_scale: float = 7.0,
    bump_strength: float = 0.10,
    emission_strength: float = 0.05,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    if "Subsurface Weight" in bsdf.inputs:
        bsdf.inputs["Subsurface Weight"].default_value = subsurface
    if "Subsurface Scale" in bsdf.inputs:
        bsdf.inputs["Subsurface Scale"].default_value = 0.22
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.75
        bsdf.inputs["Coat Roughness"].default_value = 0.12
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if "IOR" in bsdf.inputs:
        bsdf.inputs["IOR"].default_value = 1.38

    # Bump orgânico sutil de membrana viva
    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = bump_scale
    noise.inputs["Detail"].default_value = 4.0
    noise.inputs["Roughness"].default_value = 0.55
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = bump_strength
    bump.inputs["Distance"].default_value = 0.04
    nt.links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    # Brilho Fresnel nas bordas (visual icônico de microscopia cinematográfica!)
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.35
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.35
    ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    ramp.color_ramp.elements[1].position = 0.92
    ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(lw.outputs["Facing"], ramp.inputs["Fac"])

    rim_col = mix_rgb(color, (1.0, 1.0, 1.0), 0.55)
    math_mul = nt.nodes.new("ShaderNodeMath")
    math_mul.operation = "MULTIPLY"
    math_mul.inputs[1].default_value = rim_strength
    nt.links.new(ramp.outputs["Color"], math_mul.inputs[0])

    math_add = nt.nodes.new("ShaderNodeMath")
    math_add.operation = "ADD"
    math_add.inputs[1].default_value = emission_strength
    nt.links.new(math_mul.outputs["Value"], math_add.inputs[0])

    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*rim_col, 1.0)
        nt.links.new(math_add.outputs["Value"], bsdf.inputs["Emission Strength"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_glass_membrane_mat(
    name: str,
    color: tuple[float, float, float],
    alpha_core: float = 0.14,
    rim_boost: float = 1.15,
) -> bpy.types.Material:
    """Membrana translúcida de vidro biológico (zona pelúcida, âmnio, córion) com brilho Fresnel."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    transp = nt.nodes.new("ShaderNodeBsdfTransparent")
    transp.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)

    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.14
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.9
    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*mix_rgb(color, (1.0, 1.0, 1.0), 0.35), 1.0)
        bsdf.inputs["Emission Strength"].default_value = rim_boost

    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.42
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (alpha_core, alpha_core, alpha_core, 1.0)
    ramp.color_ramp.elements[1].position = 0.88
    ramp.color_ramp.elements[1].color = (0.95, 0.95, 0.95, 1.0)
    nt.links.new(lw.outputs["Facing"], ramp.inputs["Fac"])

    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(ramp.outputs["Color"], mix.inputs["Fac"])
    nt.links.new(transp.outputs["BSDF"], mix.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


# --------------------------------------------------------------------------------------
# Primitivas Orgânicas Suaves
# --------------------------------------------------------------------------------------
def add_sphere(name: str, loc, radius: float, mat, scale=(1.0, 1.0, 1.0), rot=(0.0, 0.0, 0.0), segs=28):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=segs // 2, radius=radius, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    obj.rotation_euler = rot
    bpy.ops.object.shade_smooth()
    obj.data.materials.append(mat)
    return obj


def add_cell_with_nucleus(name: str, loc, radius: float, cyto_mat, nuc_mat, scale=(1.0, 1.0, 1.0), rot=(0.0, 0.0, 0.0)):
    outer = add_sphere(name, loc, radius, cyto_mat, scale=scale, rot=rot, segs=24)
    inner = add_sphere(
        f"{name}_nuc",
        (loc[0], loc[1] - radius * 0.12, loc[2]),
        radius * 0.36,
        nuc_mat,
        scale=(scale[0] * 0.9, scale[1] * 0.9, scale[2] * 0.9),
        rot=rot,
        segs=16,
    )
    return outer, inner


def add_capsule_cell(name: str, loc, rx: float, rz: float, mat, nuc_mat=None, rot_y: float = 0.0):
    outer = add_sphere(name, loc, 1.0, mat, scale=(rx, rx * 0.85, rz), rot=(0.0, rot_y, 0.0), segs=22)
    if nuc_mat is not None:
        add_sphere(
            f"{name}_nuc",
            (loc[0], loc[1] - rx * 0.25, loc[2] - rz * 0.08),
            1.0,
            nuc_mat,
            scale=(rx * 0.42, rx * 0.35, rz * 0.34),
            rot=(0.0, rot_y, 0.0),
            segs=14,
        )
    return outer


def add_curve_tube(name: str, points: list[tuple[float, float, float]], radius: float, mat, bevel_res=6):
    cd = bpy.data.curves.new(name, type="CURVE")
    cd.dimensions = "3D"
    cd.bevel_depth = radius
    cd.bevel_resolution = bevel_res
    cd.use_fill_caps = True
    spline = cd.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for i, (x, y, z) in enumerate(points):
        spline.points[i].co = (x, y, z, 1.0)
    obj = bpy.data.objects.new(name, cd)
    bpy.context.scene.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def add_micro_bokeh_particles(p: float, mat_p) -> None:
    """Partículas biológicas sutis em bokeh no fundo (dá profundidade de microscopia real)."""
    for i in range(32):
        ang = i * 2.39996
        rad = 1.6 + (i % 7) * 0.72
        x = math.cos(ang + p * 0.25) * rad * 1.45
        z = math.sin(ang * 1.15 - p * 0.2) * rad * 0.82
        y = 1.8 + (i % 5) * 0.9
        r = 0.028 + (i % 4) * 0.015
        add_sphere(f"Bokeh_{i}", (x, y, z), r, mat_p, segs=10)


def make_palette():
    return {
        "zona": make_glass_membrane_mat("Zona", (0.98, 0.76, 0.16), alpha_core=0.12, rim_boost=1.4),
        "zona_hard": make_glass_membrane_mat("ZonaHard", (1.0, 0.90, 0.35), alpha_core=0.18, rim_boost=1.9),
        "oocyte": make_bio_mat("Oocyte", (0.98, 0.64, 0.38), subsurface=0.68, roughness=0.22, rim_strength=0.55),
        "corona": make_bio_mat("Corona", (0.76, 0.56, 0.98), subsurface=0.6, roughness=0.24, rim_strength=0.5),
        "corona_nuc": make_bio_mat("CoronaNuc", (0.28, 0.10, 0.48), subsurface=0.2, roughness=0.3, rim_strength=0.15),
        "sperm_head": make_bio_mat("SpermHead", (0.82, 0.88, 0.96), subsurface=0.35, roughness=0.16, rim_strength=0.6),
        "sperm_acro": make_bio_mat("SpermAcro", (1.0, 0.86, 0.32), subsurface=0.4, roughness=0.15, rim_strength=0.9, emission_strength=0.25),
        "sperm_tail": make_bio_mat("SpermTail", (0.85, 0.92, 1.0), subsurface=0.3, roughness=0.2, rim_strength=0.7, emission_strength=0.18),
        "pn_f": make_bio_mat("PNFemale", (0.98, 0.32, 0.50), subsurface=0.6, roughness=0.18, rim_strength=0.85, emission_strength=0.22),
        "pn_m": make_bio_mat("PNMale", (0.26, 0.62, 1.0), subsurface=0.6, roughness=0.18, rim_strength=0.85, emission_strength=0.22),
        "zygote_nuc": make_bio_mat("ZygNuc", (0.72, 0.38, 1.0), subsurface=0.6, roughness=0.16, rim_strength=1.0, emission_strength=0.35),
        "cortical": make_glass_membrane_mat("CorticalWave", (0.25, 0.86, 1.0), alpha_core=0.06, rim_boost=2.4),
        "peach_cell": make_bio_mat("PeachCell", (0.98, 0.66, 0.40), subsurface=0.62, roughness=0.2, rim_strength=0.55),
        "peach_nuc": make_bio_mat("PeachNuc", (0.48, 0.16, 0.06), subsurface=0.25, roughness=0.28, rim_strength=0.15),
        "tropho": make_bio_mat("Tropho", (0.96, 0.38, 0.66), subsurface=0.62, roughness=0.22, rim_strength=0.55),
        "tropho_nuc": make_bio_mat("TrophoNuc", (0.46, 0.08, 0.24), subsurface=0.2, roughness=0.3, rim_strength=0.12),
        "syncytio": make_bio_mat("Syncytio", (0.76, 0.10, 0.38), subsurface=0.58, roughness=0.28, rim_strength=0.45, bump_scale=9.0, bump_strength=0.16),
        "endometrium": make_bio_mat("Endometrium", (0.56, 0.12, 0.22), subsurface=0.5, roughness=0.35, rim_strength=0.3, bump_scale=5.5, bump_strength=0.18),
        "gland": make_bio_mat("Gland", (0.38, 0.07, 0.16), subsurface=0.4, roughness=0.25, rim_strength=0.45),
        "blood": make_bio_mat("Blood", (0.85, 0.08, 0.12), subsurface=0.4, roughness=0.16, rim_strength=0.7, emission_strength=0.22),
        "epi": make_bio_mat("Epiblast", (0.18, 0.50, 0.98), subsurface=0.62, roughness=0.2, rim_strength=0.65),
        "epi_nuc": make_bio_mat("EpiNuc", (0.06, 0.14, 0.42), subsurface=0.2, roughness=0.28, rim_strength=0.15),
        "surf_ecto": make_bio_mat("SurfEcto", (0.48, 0.78, 1.0), subsurface=0.58, roughness=0.2, rim_strength=0.6),
        "hypo": make_bio_mat("Hypoblast", (0.98, 0.64, 0.10), subsurface=0.58, roughness=0.22, rim_strength=0.5),
        "endo": make_bio_mat("Endoderm", (0.98, 0.80, 0.14), subsurface=0.6, roughness=0.22, rim_strength=0.55),
        "endo_nuc": make_bio_mat("EndoNuc", (0.46, 0.22, 0.04), subsurface=0.2, roughness=0.28, rim_strength=0.12),
        "meso": make_bio_mat("Mesoderm", (0.94, 0.22, 0.26), subsurface=0.6, roughness=0.22, rim_strength=0.55),
        "meso_nuc": make_bio_mat("MesoNuc", (0.42, 0.06, 0.08), subsurface=0.2, roughness=0.28, rim_strength=0.12),
        "crest": make_bio_mat("NeuralCrest", (0.72, 0.34, 1.0), subsurface=0.6, roughness=0.18, rim_strength=0.85, emission_strength=0.25),
        "noto": make_bio_mat("Notochord", (0.98, 0.74, 0.12), subsurface=0.6, roughness=0.2, rim_strength=0.75, emission_strength=0.18),
        "fluid": make_glass_membrane_mat("BlastocoelFluid", (0.12, 0.74, 0.98), alpha_core=0.32, rim_boost=1.25),
        "amnion": make_glass_membrane_mat("Amnion", (0.28, 0.76, 1.0), alpha_core=0.20, rim_boost=1.1),
        "yolk": make_glass_membrane_mat("YolkSac", (0.96, 0.72, 0.18), alpha_core=0.24, rim_boost=1.0),
        "bokeh": make_bio_mat("Bokeh", (0.55, 0.78, 1.0), subsurface=0.4, roughness=0.3, rim_strength=0.8, emission_strength=0.35),
    }


# --------------------------------------------------------------------------------------
# 1) Ovulação -> Fecundação (Dia 0 -> 1,6)
# --------------------------------------------------------------------------------------
def build_ovulacao_fecundacao(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    phase = p * 36.0
    # Zona pelúcida translúcida de vidro dourado
    zona_mat = pal["zona_hard"] if p > 0.5 else pal["zona"]
    add_sphere("ZonaPellucida", (0.0, 0.0, 0.0), 2.18, zona_mat, segs=40)
    # Oócito secundário translúcido
    add_sphere("Oocyte", (0.0, 0.1, 0.0), 1.82, pal["oocyte"], segs=36)

    # Corona radiata em anel 3D orgânico
    for i in range(22):
        a = i / 22 * TAU + 0.08
        wrap = math.atan2(math.sin(a), math.cos(a))
        push = 0.35 * seg(p, 0.2, 0.44) if abs(wrap) < 0.32 else 0.0
        r = 2.55 + push + 0.22 * seg(p, 0.72, 1.0)
        z_bob = 0.06 * math.sin(phase * 0.15 + i * 1.3)
        add_cell_with_nucleus(
            f"Corona_{i}",
            (math.cos(a) * r, 0.08 * math.sin(i * 1.7), math.sin(a) * r + z_bob),
            0.26,
            pal["corona"],
            pal["corona_nuc"],
            scale=(1.08, 0.85, 0.86),
            rot=(0.0, -a, 0.0),
        )

    # Corpúsculos polares
    add_sphere("Polar1", (0.0, -0.35, 1.98), 0.11, pal["sperm_acro"], segs=16)
    if p > 0.55:
        add_sphere("Polar2", (0.28, -0.35, 1.95), 0.10, pal["sperm_acro"], segs=16)

    # Espermatozoides 3D com flagelo ondulante e capuz acrossômico luminoso
    for i, a in enumerate([-0.58, -0.28, 0.0, 0.28, 0.56, 0.82]):
        if i == 2:
            if p < 0.30:
                r = lerp(4.65, 2.38, ease(p / 0.30))
            elif p < 0.48:
                r = lerp(2.38, 1.75, seg(p, 0.30, 0.48))
            else:
                continue
        else:
            r = lerp(4.85 + i * 0.12, 2.76 + (i % 2) * 0.16, seg(p, 0.0, 0.36)) + 0.25 * seg(p, 0.52, 0.78)
        hx, hz = math.cos(a) * r, math.sin(a) * r
        hy = -0.35 + (i % 3 - 1) * 0.18
        ang = a + math.pi
        dx, dz = math.cos(ang), math.sin(ang)
        px, pz = -dz, dx
        add_sphere(f"SpermHead_{i}", (hx, hy, hz), 0.13, pal["sperm_head"], scale=(1.5, 0.85, 0.85), rot=(0.0, -ang, 0.0), segs=16)
        add_sphere(f"SpermAcro_{i}", (hx + dx * 0.12, hy, hz + dz * 0.12), 0.085, pal["sperm_acro"], segs=14)
        pts = []
        for s_idx in range(18):
            u = s_idx / 17.0
            dist = 0.16 + u * 1.55
            lat = math.sin(phase + i * 1.5 - u * 7.5) * (0.03 + u * 0.18)
            pts.append((hx - dx * dist + px * lat, hy + 0.04 * math.cos(phase - u * 5.0), hz - dz * dist + pz * lat))
        add_curve_tube(f"SpermTail_{i}", pts, 0.022, pal["sperm_tail"])

    # Onda cortical de Ca2+
    cr = seg(p, 0.45, 0.70)
    if 0.02 < cr < 0.98:
        add_sphere("CorticalWave", (0.0, -0.1, 0.0), lerp(1.80, 2.28, cr), pal["cortical"], segs=32)

    # Pró-núcleos masculino e feminino convergindo e fundindo no zigoto
    fuse = seg(p, 0.62, 0.90)
    if 0.48 <= p < 0.93:
        add_sphere("PNFemale", (lerp(-0.58, -0.22, fuse), -0.85, lerp(0.12, 0.0, fuse)), 0.34, pal["pn_f"], segs=24)
    if 0.54 <= p < 0.93:
        add_sphere("PNMale", (lerp(0.95, 0.22, fuse), -0.85, 0.0), 0.34, pal["pn_m"], segs=24)
    if p >= 0.92:
        add_sphere("ZygoteNuc", (0.0, -0.85, 0.0), 0.45, pal["zygote_nuc"], segs=26)


# --------------------------------------------------------------------------------------
# 2) Clivagem 1 -> 2 -> 4 -> 8 -> 16 (Dia 1,6 -> 3,0)
# --------------------------------------------------------------------------------------
def _cleavage_3d_levels():
    R = 1.58
    l0 = [(0.0, 0.0, 0.0)]
    l1 = [(-0.48, 0.0, 0.0), (0.48, 0.0, 0.0)]
    l2 = [(-0.48, 0.14, -0.45), (-0.48, -0.14, 0.45), (0.48, -0.14, -0.45), (0.48, 0.14, 0.45)]
    p1, p2 = [0, 0], [0, 0, 1, 1]
    l3, p3 = [], []
    for j, (x, y, z) in enumerate(l2):
        th = math.atan2(z, x)
        for s in (-1, 1):
            a = th + s * math.radians(22.5)
            l3.append((0.58 * math.cos(a), s * 0.22, 0.58 * math.sin(a)))
            p3.append(j)
    l4, p4 = [], []
    for j, (x, y, z) in enumerate(l3):
        th = math.atan2(z, x)
        if j % 2 == 0:
            for s in (-1, 1):
                a = th + s * math.radians(11.5)
                l4.append((0.76 * math.cos(a), s * 0.18, 0.76 * math.sin(a)))
                p4.append(j)
        else:
            l4.append((0.76 * math.cos(th), 0.12, 0.76 * math.sin(th)))
            p4.append(j)
            l4.append((0.30 * math.cos(th), -0.22, 0.30 * math.sin(th)))
            p4.append(j)
    levels = [[(x * R, y * R, z * R) for x, y, z in lv] for lv in (l0, l1, l2, l3, l4)]
    return levels, [None, p1, p2, p3, p4]


CLEAV_L, CLEAV_P = _cleavage_3d_levels()
CLEAV_R = [1.50 / (2 ** (lv / 3)) * (0.92 if lv >= 3 else 1.0) for lv in range(5)]
CLEAV_W = [(0.05, 0.27), (0.29, 0.51), (0.53, 0.74), (0.76, 0.95)]


def build_clivagem(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    add_sphere("ZonaPellucida", (0.0, 0.0, 0.0), 2.25, pal["zona"], segs=44)
    add_sphere("Polar1", (0.0, -0.3, 2.02), 0.10, pal["sperm_acro"], segs=14)

    if p < CLEAV_W[0][0]:
        cells = [(CLEAV_L[0][0], CLEAV_R[0])]
        level = 0
    else:
        k, t = 0, 1.0
        for idx, (a, b) in enumerate(CLEAV_W):
            if p >= a:
                k, t = idx, seg(p, a, b)
        level = k + 1
        cells = []
        for idx, pos in enumerate(CLEAV_L[level]):
            par = CLEAV_P[level][idx]
            ppos = CLEAV_L[level - 1][par]
            x = lerp(ppos[0], pos[0], ease(t))
            y = lerp(ppos[1], pos[1], ease(t))
            z = lerp(ppos[2], pos[2], ease(t))
            r = lerp(CLEAV_R[level - 1] * 0.82, CLEAV_R[level], ease(t))
            cells.append(((x, y, z), r))

    polar = seg(p, 0.84, 1.0) if level == 4 else 0.0
    for idx, ((x, y, z), r) in enumerate(cells):
        inner = math.hypot(x, z) < 0.78
        if polar > 0.45:
            mat = pal["epi"] if inner else pal["tropho"]
            nmat = pal["epi_nuc"] if inner else pal["tropho_nuc"]
        else:
            mat = pal["peach_cell"]
            nmat = pal["peach_nuc"]
        add_cell_with_nucleus(f"Blast_{idx}", (x, y, z), r, mat, nmat)


# --------------------------------------------------------------------------------------
# 3) Mórula -> Blastocisto (Dia 3 -> 6)
# --------------------------------------------------------------------------------------
def build_morula_blastocisto(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    compact = seg(p, 0.0, 0.28)
    cavit = seg(p, 0.24, 0.96)
    add_sphere("ZonaPellucida", (0.0, 0.0, 0.0), 2.28, pal["zona"], segs=44)

    # Bolsões de fluido coalescendo na blastocele luminosa
    pockets = seg(p, 0.18, 0.42) * (1.0 - seg(p, 0.42, 0.62))
    if pockets > 0.02:
        gather = seg(p, 0.34, 0.58)
        for k in range(6):
            a = k / 6 * TAU + 0.4
            rr = lerp(0.95, 0.35, gather)
            add_sphere(f"Pocket_{k}", (math.cos(a) * rr, -0.15, -0.22 + math.sin(a) * rr), 0.18 * pockets + 0.05, pal["fluid"], segs=18)

    if cavit > 0.02:
        br = lerp(0.22, 1.44, cavit)
        bz = lerp(-0.12, -0.44, cavit)
        add_sphere("Blastocoel", (0.0, 0.12, bz), br, pal["fluid"], segs=36)

    # Trofoblasto periférico achatando suavemente
    for i in range(16):
        a = i / 16 * TAU
        rd = lerp(1.42, 1.88, cavit) * lerp(1.04, 0.95, compact * (1 - cavit))
        sx = lerp(0.32, 0.40, cavit)
        sz = lerp(0.32, 0.18, cavit)
        add_cell_with_nucleus(
            f"Tropho_{i}",
            (math.cos(a) * rd, 0.0, math.sin(a) * rd),
            1.0,
            pal["tropho"],
            pal["tropho_nuc"],
            scale=(sx, 0.28, sz),
            rot=(0.0, -(a + math.pi / 2.0), 0.0),
        )

    # Massa celular interna (embrioblasto) agrupando-se no polo embrionário superior
    for i in range(10):
        if i == 9:
            mx, mz = 0.0, 0.0
        else:
            a = i / 9 * TAU + 0.25
            rr = 0.78 * lerp(1.0, 0.84, compact)
            mx, mz = math.cos(a) * rr, math.sin(a) * rr
        ix = ((i % 4) - 1.5) * 0.36 if i < 4 else ((i - 4) % 3 - 1.0) * 0.38
        iz = 1.24 - (0 if i < 4 else (0.30 if i < 7 else 0.54))
        iy = -0.18 if i % 2 == 0 else 0.12
        add_cell_with_nucleus(
            f"ICM_{i}",
            (lerp(mx, ix, cavit), iy, lerp(mz, iz, cavit)),
            lerp(0.30, 0.25, cavit),
            pal["epi"],
            pal["epi_nuc"],
        )


# --------------------------------------------------------------------------------------
# 4) Implantação (Dia 6 -> 8): endométrio em cima, sinciciotrofoblasto orgânico invadindo
# --------------------------------------------------------------------------------------
def build_implantacao(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    inv = seg(p, 0.14, 0.92)
    cz = lerp(-1.05, -0.15, seg(p, 0.0, 0.62))
    R = 1.48

    # Endométrio decidualizado (bloco orgânico curvo no topo)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.6, 2.35))
    endo = bpy.context.active_object
    endo.scale = (9.5, 2.0, 2.2)
    bpy.ops.object.shade_smooth()
    endo.data.materials.append(pal["endometrium"])

    # Glândulas endometriais tubulares sinuosas 3D
    for gx in (-3.2, -1.9, 1.9, 3.2):
        pts = [(gx + 0.14 * math.sin(s * 0.8 + gx), -0.25, 1.45 + s * 0.22) for s in range(9)]
        add_curve_tube(f"Gland_{gx}", pts, 0.13, pal["gland"])

    # Vasos sanguíneos maternos
    for idx, (vx, vz, vr) in enumerate(((-2.5, 2.4, 0.18), (-1.1, 1.95, 0.15), (1.1, 2.35, 0.17), (2.6, 1.85, 0.16))):
        add_sphere(f"Vessel_{idx}", (vx, -0.28, vz), vr, pal["blood"], segs=16)

    # Epitélio superficial endometrial com células arredondadas
    gap = 0.30 + inv * 1.45
    for k in range(-18, 19):
        x = k * 0.24
        if abs(x) < gap:
            continue
        z = 1.24 + 0.08 * math.sin(x * 1.2)
        add_capsule_cell(f"EndoEpi_{k}", (x, -0.22, z), 0.11, 0.10, pal["tropho"], pal["tropho_nuc"])

    # Sinciciotrofoblasto: massa multinucleada com projeções digitiformes ORGÂNICAS arredondadas!
    top = cz + R
    if inv > 0.01:
        for k in range(7):
            u = (k + 0.5) / 7.0
            lx = -1.45 + u * 2.90
            env = math.sin(u * math.pi) ** 0.55
            reach = inv * env * (0.92 + 0.22 * math.sin(k * 2.1))
            pts = [
                (lx * 0.82, -0.05, top - 0.15),
                (lx * 0.94, -0.10, top + reach * 0.52),
                (lx, -0.12, top + reach),
            ]
            add_curve_tube(f"SyncFinger_{k}", pts, 0.24 + 0.05 * env, pal["syncytio"], bevel_res=8)
            add_sphere(f"SyncBulb_{k}", (lx, -0.12, top + reach), 0.26, pal["syncytio"], segs=20)

        # Lacunas trofoblásticas cheias de sangue materno
        lac = seg(p, 0.48, 0.86)
        if lac > 0.02:
            for k in range(5):
                lx = -1.0 + k * 0.50
                lz = top + inv * (0.35 + 0.14 * math.sin(k * 1.8))
                add_sphere(f"Lacuna_{k}", (lx, -0.36, lz), 0.16 * lac + 0.03, pal["blood"], scale=(1.2, 0.6, 0.85), segs=16)

    # Eclosão da zona pelúcida no início
    hatch = seg(p, 0.0, 0.18)
    if hatch < 0.95:
        add_sphere("ZonaHatch", (0.0, 0.05, cz - hatch * 0.4), R + 0.22, pal["zona"], segs=32)

    # Blastocele + citotrofoblasto
    add_sphere("Blastocoel", (0.0, 0.15, cz - 0.08), R - 0.26, pal["fluid"], segs=32)
    for i in range(18):
        a = i / 18 * TAU
        add_cell_with_nucleus(
            f"Cyto_{i}",
            (math.cos(a) * R, 0.0, cz + math.sin(a) * R),
            1.0,
            pal["tropho"],
            pal["tropho_nuc"],
            scale=(0.28, 0.24, 0.16),
            rot=(0.0, -(a + math.pi / 2.0), 0.0),
        )

    # Embrioblasto -> Disco Bilaminar (epiblasto + hipoblasto) + cavidade amniótica
    if p < 0.50:
        for idx, (ox, oz) in enumerate(((-0.48, 0.0), (-0.16, 0.08), (0.16, 0.08), (0.48, 0.0), (-0.30, -0.24), (0.0, -0.20), (0.30, -0.24))):
            add_cell_with_nucleus(f"ICM_{idx}", (ox, -0.22, top - 0.52 + oz), 0.19, pal["epi"], pal["epi_nuc"])
    else:
        for k in range(7):
            x = -0.72 + k * 0.24
            add_capsule_cell(f"Epi_{k}", (x, -0.25, top - 0.56), 0.11, 0.21, pal["epi"], pal["epi_nuc"])
            add_capsule_cell(f"Hypo_{k}", (x, -0.25, top - 0.86), 0.11, 0.10, pal["hypo"], pal["endo_nuc"])
        amn = seg(p, 0.64, 0.95)
        if amn > 0.02:
            add_sphere("Amnion", (0.0, -0.15, top - 0.26), 1.0, pal["amnion"], scale=(0.65 * amn + 0.08, 0.4, 0.16 * amn + 0.04), segs=24)


# --------------------------------------------------------------------------------------
# 5) Disco Bilaminar e Anexos (Dia 8 -> 14,5)
# --------------------------------------------------------------------------------------
def build_disco_bilaminar(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    a = seg(p, 0.0, 0.45)
    sec = seg(p, 0.55, 0.85)
    villi = seg(p, 0.08, 0.72)

    # Saco coriônico translúcido + vilosidades coriônicas orgânicas ao redor
    bpy.ops.mesh.primitive_torus_add(major_radius=2.65, minor_radius=0.14, location=(0.0, 0.1, 0.0), rotation=(math.pi / 2.0, 0.0, 0.0))
    ch = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    ch.data.materials.append(pal["tropho"])

    for k in range(22):
        ang = k / 22 * TAU
        reach = 0.12 + 0.38 * villi
        pts = [
            (math.cos(ang) * 2.65, 0.08, math.sin(ang) * 2.65),
            (math.cos(ang) * (2.65 + reach), 0.08, math.sin(ang) * (2.65 + reach)),
        ]
        add_curve_tube(f"Villus_{k}", pts, 0.11, pal["syncytio"], bevel_res=6)
        add_sphere(f"VillusTip_{k}", pts[1], 0.13, pal["tropho"], segs=14)

    # Pedículo de fixação
    if p > 0.36:
        stalk = seg(p, 0.36, 0.70)
        pts = [(0.0, 0.05, 2.55), (0.0, 0.05, 2.55 - 1.35 * stalk)]
        add_curve_tube("Stalk", pts, 0.18, pal["meso"])

    # Cavidade amniótica acima do epiblasto
    amn_h = lerp(0.24, 0.92, a)
    add_sphere("AmnioticCavity", (0.0, 0.05, 0.34 + amn_h * 0.75), 1.0, pal["amnion"], scale=(1.58, 0.85, amn_h), segs=32)

    # Saco vitelino primário -> secundário + cisto exocelômico
    yrx = lerp(1.62, 1.12, sec)
    yrz = lerp(0.95, 0.68, sec)
    add_sphere("YolkSac", (0.0, 0.05, -0.32 - yrz * 0.88), 1.0, pal["yolk"], scale=(yrx, 0.85, yrz), segs=32)
    if p > 0.64:
        cyst = seg(p, 0.64, 0.95)
        add_sphere("ExocoelomicCyst", (0.0, 0.0, -2.18), 0.12 + 0.20 * cyst, pal["yolk"], segs=20)

    # Disco bilaminar: epiblasto colunar + hipoblasto cúbico
    for k in range(13):
        x = -1.44 + k * 0.24
        add_capsule_cell(f"Epi_{k}", (x, -0.25, 0.14), 0.11, 0.24, pal["epi"], pal["epi_nuc"])
        add_capsule_cell(f"Hypo_{k}", (x, -0.25, -0.20), 0.11, 0.11, pal["hypo"], pal["endo_nuc"])


# --------------------------------------------------------------------------------------
# 6) Gastrulação (Dia 14,5 -> 21): corte transversal 3D luminoso
# --------------------------------------------------------------------------------------
def build_gastrulacao(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    # Contexto translúcido: cavidade amniótica (cima) e saco vitelino (baixo)
    add_sphere("AmnionDome", (0.0, 0.55, 1.55), 1.0, pal["amnion"], scale=(3.4, 1.1, 1.05), segs=32)
    add_sphere("YolkFloor", (0.0, 0.55, -1.65), 1.0, pal["yolk"], scale=(3.4, 1.1, 1.15), segs=32)

    depth = 0.42 * seg(p, 0.0, 0.22)
    xs = [-2.85 + k * 0.30 for k in range(20)]
    reach1 = 2.95 * seg(p, 0.22, 0.55)

    # Endoderma / hipoblasto
    for idx, x in enumerate(xs):
        replaced = abs(x) < reach1
        push = 0.0 if replaced else 0.22 * seg(p, 0.22, 0.55) * (1 if x > 0 else -1)
        mat = pal["endo"] if replaced else pal["hypo"]
        add_capsule_cell(f"Endo_{idx}", (x + push, -0.2, -0.62), 0.13, 0.12, mat, pal["endo_nuc"])

    # 2ª onda: células mesenquimais do mesoderma migrando lateralmente
    reach2 = int(9 * seg(p, 0.48, 0.95))
    for k in range(1, reach2 + 1):
        for s in (-1, 1):
            x = s * k * 0.28
            z_off = 0.06 * math.sin(k * 1.4 + p * 6.0)
            add_cell_with_nucleus(
                f"Meso_{s}_{k}",
                (x, -0.18 + (k % 2) * 0.14, -0.04 + z_off),
                0.15,
                pal["meso"],
                pal["meso_nuc"],
                scale=(1.22, 0.85, 0.78),
                rot=(0.0, s * 0.22, 0.0),
            )

    # Células mergulhando pela linha primitiva (EMT!)
    for i in range(6):
        t0 = 0.18 + i * 0.08
        u = seg(p, t0, t0 + 0.24)
        if u <= 0.0 or u >= 1.0:
            continue
        s = -1 if i % 2 == 0 else 1
        tz = -0.62 if i < 3 else -0.04
        if u < 0.4:
            k = u / 0.4
            x, z = lerp(s * 1.15, s * 0.08, k), 0.50
        elif u < 0.7:
            k = (u - 0.4) / 0.3
            x, z = s * 0.08, lerp(0.32, tz, k)
        else:
            k = (u - 0.7) / 0.3
            x, z = s * lerp(0.08, 1.05, k), tz
        add_cell_with_nucleus(f"Migr_{i}", (x, -0.35, z), 0.13, pal["endo"] if i < 3 else pal["meso"], pal["meso_nuc"])

    # Epiblasto colunar com sulco primitivo central
    for idx, x in enumerate(xs):
        groove = depth * math.exp(-((x) / 0.48) ** 2)
        add_capsule_cell(f"Epi_{idx}", (x, -0.2, 0.62 - groove), 0.12, 0.27, pal["epi"], pal["epi_nuc"])


# --------------------------------------------------------------------------------------
# 7) Neurulação (Dia 21 -> 28): corte transversal 3D luminoso
# --------------------------------------------------------------------------------------
def build_neurulacao(p: float, pal: dict) -> None:
    add_micro_bokeh_particles(p, pal["bokeh"])
    f = seg(p, 0.18, 0.80)
    g = seg(p, 0.45, 0.90)
    fold = seg(p, 0.60, 1.0)
    tube_cz = lerp(0.85, 0.45, f)

    # Endoderma -> dobramento formando intestino primitivo
    for k in range(22):
        u = k / 21.0 - 0.5
        fx, fz = u * 6.0, -1.28
        if abs(u) < 0.28:
            ang = math.pi / 2.0 - (u / 0.28) * math.pi
            tx, tz = math.cos(ang + math.pi) * 0.52, -1.78 + math.sin(ang + math.pi) * 0.52
        else:
            tx, tz = u * 6.0 * lerp(1.0, 0.86, fold), -1.28 - 0.08 * fold
        add_capsule_cell(f"Endo_{k}", (lerp(fx, tx, fold), -0.15, lerp(fz, tz, fold)), 0.13, 0.12, pal["endo"], pal["endo_nuc"])

    # Mesoderma lateral, intermediário e somitos em roseta 3D
    split = seg(p, 0.40, 0.80)
    som = seg(p, 0.25, 0.65)
    for s in (-1, 1):
        # Somático e esplâncnico
        add_curve_tube(f"LatTop_{s}", [(s * 2.45, -0.15, -0.45 + 0.18 * split), (s * 3.35, -0.15, -0.45 + 0.18 * split)], 0.10, pal["meso"])
        add_curve_tube(f"LatBot_{s}", [(s * 2.45, -0.15, -0.75 - 0.18 * split), (s * 3.35, -0.15, -0.75 - 0.18 * split)], 0.10, pal["meso"])
        add_cell_with_nucleus(f"Interm_{s}", (s * 2.15, -0.15, -0.60), 0.22, pal["meso"], pal["meso_nuc"], scale=(1.1, 0.85, 0.82))

        sx = s * 1.45
        rr = lerp(0.38, 0.52, som)
        add_sphere(f"SomiteCore_{s}", (sx, 0.08, -0.48), rr, pal["meso"], scale=(lerp(1.25, 1.0, som), 0.75, 0.92), segs=24)
        for j in range(8):
            a = j / 8 * TAU
            add_cell_with_nucleus(f"SomCell_{s}_{j}", (sx + math.cos(a) * rr * 0.62, -0.22, -0.48 + math.sin(a) * rr * 0.62), 0.12, pal["meso"], pal["meso_nuc"])

    # Notocorda indutora luminosa
    add_sphere("Notochord", (0.0, -0.15, -0.38), 0.30, pal["noto"], segs=24)

    # Ectoderma superficial fechando por cima
    for s in (-1, 1):
        for j in range(8):
            fx, fz = s * (1.38 + j * 0.29), 0.85
            tx = s * (0.16 + j * 0.42)
            tz = tube_cz + 1.05 - (j * 0.42 / 3.4) ** 2 * 0.95
            add_capsule_cell(f"SurfEcto_{s}_{j}", (lerp(fx, tx, g), -0.15, lerp(fz, tz, g)), 0.15, 0.11, pal["surf_ecto"], pal["epi_nuc"])

    # Placa neural -> sulco -> tubo neural fechado
    for i in range(14):
        u = i / 13.0 - 0.5
        flat_x, flat_z = u * 2.55, 0.85 - math.cos(u * math.pi) * 0.22 * f
        ang = -math.pi / 2.0 + u * math.pi * 1.92
        circ_x, circ_z = math.cos(ang) * 0.64, tube_cz + math.sin(ang) * 0.64
        x, z = lerp(flat_x, circ_x, f), lerp(flat_z, circ_z, f)
        orient = lerp(0.0, ang + math.pi / 2.0, f)
        add_capsule_cell(f"Neuro_{i}", (x, -0.2, z), 0.11, 0.25, pal["epi"], pal["epi_nuc"], rot_y=-orient)

    # Crista neural migrando lateralmente
    if p >= 0.70:
        for s in (-1, 1):
            for j in range(4):
                mig = seg(p, 0.72 + j * 0.04, 0.98)
                x = lerp(s * 0.24, s * (0.78 + j * 0.26), mig)
                z = lerp(tube_cz + 0.68, tube_cz + 0.26 - j * 0.20, mig)
                add_sphere(f"Crest_{s}_{j}", (x, -0.32, z), 0.12, pal["crest"], segs=16)


BUILDERS = {
    "ovulacao-fecundacao": build_ovulacao_fecundacao,
    "clivagem": build_clivagem,
    "morula-blastocisto": build_morula_blastocisto,
    "implantacao": build_implantacao,
    "disco-bilaminar": build_disco_bilaminar,
    "gastrulacao": build_gastrulacao,
    "neurulacao": build_neurulacao,
}


def render_single(seq_id: str, p: float, out_png: str, width: int, height: int, samples: int) -> None:
    scene = reset_scene()
    configure_cycles(scene, width, height, samples)
    pal = make_palette()
    # Leve movimento orgânico de câmera (micro-respiração cinematográfica)
    cam = scene.camera
    cam.location.x = 0.18 * math.sin(p * math.pi)
    cam.location.z = 0.10 * math.sin(p * TAU)
    BUILDERS[seq_id](p, pal)
    scene.render.filepath = out_png
    bpy.ops.render.render(write_still=True)


def main() -> None:
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-root", default="/content/cinema_frames")
    ap.add_argument("--frames", type=int, default=75)
    ap.add_argument("--width", type=int, default=1280)
    ap.add_argument("--height", type=int, default=720)
    ap.add_argument("--samples", type=int, default=24)
    ap.add_argument("--preview-only", action="store_true")
    ap.add_argument("--only", nargs="*", default=None)
    args = ap.parse_args(argv)

    t0 = time.time()
    os.makedirs(args.out_root, exist_ok=True)
    targets = [s for s in SEQUENCE_IDS if not args.only or s in args.only]

    if args.preview_only:
        prev_dir = os.path.join(args.out_root, "preview")
        os.makedirs(prev_dir, exist_ok=True)
        for seq_id in targets:
            out_png = os.path.join(prev_dir, f"{seq_id}.png")
            ts = time.time()
            render_single(seq_id, 0.72, out_png, args.width, args.height, args.samples)
            print(f"[PREVIEW {seq_id}] {time.time() - ts:.1f}s -> {out_png}", flush=True)
        print(f"PREVIEW DONE in {time.time() - t0:.1f}s", flush=True)
        return

    for seq_id in targets:
        seq_dir = os.path.join(args.out_root, seq_id)
        os.makedirs(seq_dir, exist_ok=True)
        ts = time.time()
        for k in range(args.frames):
            out_png = os.path.join(seq_dir, f"f_{k:03d}.png")
            if os.path.exists(out_png):
                continue
            p = k / max(1, args.frames - 1)
            render_single(seq_id, p, out_png, args.width, args.height, args.samples)
        print(f"[CYCLES {seq_id}] {args.frames} quadros ({args.width}x{args.height}) em {time.time() - ts:.0f}s", flush=True)

    print(f"CYCLES ALL DONE in {time.time() - t0:.0f}s", flush=True)


if __name__ == "__main__":
    main()
