"""Desenha os trajetos dos nervos dos membros sobre o modelo 3D.

    python scripts/anatomia/trajetos-nervos.py public/anatomia/ecorche.meshopt.glb

O modelo não tem nervos. Cada trajeto aqui é uma linha esquemática: uma
sequência de âncoras calculadas na própria geometria (a superfície de um
osso numa altura e direção, o ponto entre dois músculos, um acidente
ósseo), seguindo o "Trajeto" escrito nas fichas (nervos.json, do Moore).
O visualizador passa uma curva suave por essas âncoras.

Âncoras:
  bone(key, t, lat, ant, off)  superfície do osso no ponto t (0 = topo,
                               1 = ponta distal do eixo principal), na
                               direção (lateral, anterior) do membro, mais
                               `off` metros para fora.
  between(a, b, t_y, w, d)     entre os centróides dos músculos/ossos a e b
                               na altura y, com peso w para b e desvio d.
  lm(osso, id, d)              um acidente de acidentes.json, mais o desvio d.
  pt(x, y, z)                  um ponto dado.

Tudo no lado esquerdo do corpo (+X; o visualizador espelha). Saída:
src/lib/data/anatomia/nervos-3d.json.
"""
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from glbgeom import load  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "src/lib/data/anatomia/nervos-3d.json"
LANDMARKS = json.loads((ROOT / "src/lib/data/anatomia/acidentes.json").read_text(encoding="utf8"))

def cached_load(path):
    """Decodificar o GLB em Python leva minutos: guarda as posições num cache temporário."""
    import pickle
    import tempfile

    glb = Path(path)
    cache = Path(tempfile.gettempdir()) / f"atlas-glb-{glb.stat().st_mtime_ns}.pkl"
    if cache.exists():
        return pickle.loads(cache.read_bytes())
    data = load(str(glb))
    cache.write_bytes(pickle.dumps(data))
    return data


meshes = cached_load(sys.argv[1])


def verts(key):
    found = [m["pos"] for m in meshes if m["key"] == key and m["side"] in ("left", None, "midline")]
    found = [p[p[:, 0] > -0.002] for p in found]
    assert found and sum(len(p) for p in found), key
    return np.vstack(found)


AXES = {}


def axis(key):
    """Centro e eixo principal do osso, do proximal para o distal."""
    if key not in AXES:
        p = verts(key)
        c = p.mean(0)
        _, _, vt = np.linalg.svd(p - c, full_matrices=False)
        a = vt[0] if vt[0][1] < 0 else -vt[0]
        t = (p - c) @ a
        AXES[key] = (p, c, a, t.min(), t.max())
    return AXES[key]


def frame(a):
    """Lateral e anterior do membro, perpendiculares ao eixo."""
    lat = np.array([1.0, 0, 0]) - a * a[0]
    lat /= np.linalg.norm(lat)
    ant = np.cross(a, lat)
    if ant[2] < 0:
        ant = -ant
    return lat, ant


def bone(key, t, lat, ant, off):
    p, c, a, t0, t1 = axis(key)
    s = t0 + (t1 - t0) * t
    # Modelo leve: no meio da diáfise há poucos vértices; a faixa cresce até achar.
    band = 0.006
    sl = p[np.abs((p - c) @ a - s) < band]
    while len(sl) < 12 and band < 0.04:
        band *= 1.5
        sl = p[np.abs((p - c) @ a - s) < band]
    assert len(sl) >= 6, (key, t)
    center = sl.mean(0)
    L, A = frame(a)
    d = lat * L + ant * A
    d /= np.linalg.norm(d)
    r = ((sl - center) @ d).max()
    return center + d * (r + off)


def centroid_at(key, y, band=0.008):
    p = verts(key)
    sl = p[np.abs(p[:, 1] - y) < band]
    while len(sl) < 5 and band < 0.05:
        band *= 1.5
        sl = p[np.abs(p[:, 1] - y) < band]
    assert len(sl) >= 3, (key, y)
    return sl.mean(0)


def between(a, b, y, w=0.5, d=(0, 0, 0)):
    return centroid_at(a, y) * (1 - w) + centroid_at(b, y) * w + np.array(d)


def lm(bone_id, lid, d=(0, 0, 0)):
    for item in LANDMARKS[bone_id]:
        if item["id"] == lid:
            return np.array(item["pos"]) + np.array(d)
    raise KeyError(lid)


def pt(x, y, z):
    return np.array([x, y, z], dtype=float)


def mix(p, q, w):
    return p * (1 - w) + q * w


# A axila: entre a face medial do úmero e a parede torácica, atrás do peitoral menor.
AXILA = mix(bone("humerus", 0.12, -1, 0, 0.0), pt(0.10, 1.35, 0.0), 0.5)
CUBITAL = mix(lm("umero", "epicondilo-medial"), lm("umero", "epicondilo-lateral"), 0.4) + pt(0, -0.008, 0.024)
POPLITEA = bone("femur", 0.86, 0, -1, 0.022)

PATHS = {
    # ------------------------------------------------------------------ membro superior
    # Sai da axila pelo espaço quadrangular e espirala-se em volta do colo cirúrgico, sob o deltoide.
    "axilar": [
        AXILA + pt(0.0, 0, -0.012),
        bone("humerus", 0.15, -0.8, -0.6, 0.010),
        bone("humerus", 0.17, -0.1, -1, 0.008),
        bone("humerus", 0.17, 0.7, -0.7, 0.009),
        bone("humerus", 0.17, 1, 0.1, 0.011),
        bone("humerus", 0.17, 0.6, 0.8, 0.012),
    ],
    # Posterior à axilar; no sulco do nervo radial, entre as cabeças do tríceps; perfura o septo
    # lateral e chega à fossa cubital, onde se divide (aqui segue o ramo superficial até o punho).
    "radial": [
        AXILA + pt(0.0, -0.004, -0.010),
        bone("humerus", 0.25, -0.8, -0.6, 0.010),
        bone("humerus", 0.40, -0.1, -1, 0.007),
        bone("humerus", 0.55, 0.6, -0.8, 0.007),
        bone("humerus", 0.70, 1, -0.1, 0.009),
        bone("humerus", 0.86, 0.8, 0.6, 0.012),
        lm("umero", "epicondilo-lateral", (0.0, -0.006, 0.022)),
        bone("radius", 0.15, 0.7, 0.7, 0.012),
        bone("radius", 0.50, 0.8, 0.5, 0.010),
        bone("radius", 0.85, 0.7, -0.6, 0.006),
        lm("radio", "tuberculo-dorsal", (0.004, 0.0, 0.006)),
    ],
    # O ramo profundo: em volta do colo do rádio, para o compartimento posterior do antebraço.
    "interosseo-posterior": [
        lm("umero", "epicondilo-lateral", (0.0, -0.006, 0.022)),
        bone("radius", 0.10, 0.9, -0.2, 0.008),
        bone("radius", 0.20, 0.2, -1, 0.008),
        mix(bone("radius", 0.45, -0.3, -1, 0.0), bone("ulna", 0.45, 0.3, -1, 0.0), 0.5) + pt(0, 0, -0.010),
        mix(bone("radius", 0.80, -0.3, -1, 0.0), bone("ulna", 0.80, 0.3, -1, 0.0), 0.5) + pt(0, 0, -0.008),
    ],
    # Perfura o coracobraquial, desce entre o bíceps e o braquial e continua como cutâneo lateral do antebraço.
    "musculocutaneo": [
        AXILA + pt(0.006, 0.010, 0.012),
        centroid_at("coracobrachialis", bone("humerus", 0.22, -1, 0.3, 0.0)[1]),
        bone("humerus", 0.45, 0.1, 1, 0.016),
        bone("humerus", 0.72, 0.4, 0.9, 0.016),
        bone("humerus", 0.92, 0.8, 0.6, 0.016),
        bone("radius", 0.30, 1, 0.5, 0.010),
        bone("radius", 0.75, 1, 0.2, 0.007),
    ],
    # Desce junto à artéria braquial, cruzando-a pela frente; medial a ela na fossa cubital;
    # entre os flexores no antebraço e pelo túnel do carpo até a palma.
    "mediano": [
        AXILA + pt(0.002, 0.004, 0.014),
        bone("humerus", 0.30, -1, 0.4, 0.014),
        bone("humerus", 0.55, -1, 0.4, 0.015),
        bone("humerus", 0.80, -0.8, 0.7, 0.015),
        CUBITAL,
        mix(bone("radius", 0.25, 0, 1, 0.0), bone("ulna", 0.25, 0, 1, 0.0), 0.5) + pt(0, 0, 0.012),
        mix(bone("radius", 0.55, 0, 1, 0.0), bone("ulna", 0.55, 0, 1, 0.0), 0.5) + pt(0, 0, 0.012),
        mix(bone("radius", 0.88, 0, 1, 0.0), bone("ulna", 0.88, 0, 1, 0.0), 0.5) + pt(0, 0, 0.010),
        centroid_at("capitate", 0.872, 0.012) + pt(0, 0, 0.014),
        centroid_at("third metacarpal bone", 0.845, 0.01) + pt(0, 0, 0.012),
    ],
    # O ramo do mediano que desce sobre a membrana interóssea.
    "interosseo-anterior": [
        mix(bone("radius", 0.20, 0, 1, 0.0), bone("ulna", 0.20, 0, 1, 0.0), 0.5) + pt(0, 0, 0.010),
        mix(bone("radius", 0.50, 0, 1, 0.0), bone("ulna", 0.50, 0, 1, 0.0), 0.5) + pt(0, 0, 0.005),
        mix(bone("radius", 0.85, 0, 1, 0.0), bone("ulna", 0.85, 0, 1, 0.0), 0.5) + pt(0, 0, 0.004),
    ],
    # Face medial do braço, atrás do epicôndilo medial, face ulnar do antebraço até a mão.
    "ulnar": [
        AXILA + pt(-0.004, 0.0, 0.006),
        bone("humerus", 0.35, -1, 0.1, 0.014),
        bone("humerus", 0.62, -1, -0.4, 0.012),
        bone("humerus", 0.84, -0.8, -0.6, 0.008),
        lm("umero", "epicondilo-medial", (-0.002, -0.004, -0.010)),
        bone("ulna", 0.18, -0.7, 0.7, 0.010),
        bone("ulna", 0.50, -0.6, 0.8, 0.010),
        bone("ulna", 0.85, -0.5, 0.9, 0.008),
        centroid_at("pisiform", 0.873, 0.008) + pt(0.006, 0, 0.006),
        centroid_at("fifth metacarpal bone", 0.85, 0.01) + pt(0, 0, 0.010),
    ],
    # Pela região cervical lateral, acima do plexo; incisura da escápula; fossas supra e infraespinal.
    "supraescapular": [
        pt(0.060, 1.452, -0.004),
        pt(0.090, 1.437, -0.014),
        lm("escapula", "coracoide", (-0.016, 0.006, -0.032)),
        mix(lm("escapula", "angulo-superior"), lm("escapula", "acromio"), 0.55) + pt(0, -0.008, -0.010),
        lm("escapula", "cavidade-glenoidal", (-0.020, 0.004, -0.024)),
        mix(lm("escapula", "fossa-infraespinal"), lm("escapula", "margem-lateral"), 0.5) + pt(0, 0.006, -0.012),
    ],
    # Do pescoço pela face superficial do serrátil anterior, na linha axilar média.
    "toracico-longo": [
        pt(0.050, 1.445, -0.020),
        pt(0.072, 1.405, -0.012),
    ] + [
        (lambda p: p + np.array([0.008, 0, 0]))(
            verts(k)[np.argmax(verts(k)[:, 0] - 4 * np.abs(verts(k)[:, 2] - zc))]
        )
        for k, zc in (("third rib", 0.0), ("fourth rib", 0.0), ("fifth rib", 0.0), ("sixth rib", 0.0), ("seventh rib", -0.005), ("eighth rib", -0.01))
    ],
    # Pela parede axilar posterior até o latíssimo do dorso.
    "toracodorsal": [
        AXILA + pt(-0.004, -0.004, -0.018),
        lm("escapula", "margem-lateral", (0.014, -0.004, 0.012)),
        mix(lm("escapula", "margem-lateral"), lm("escapula", "angulo-inferior"), 0.6) + pt(0.014, 0, 0.012),
        lm("escapula", "angulo-inferior", (0.020, -0.020, 0.010)),
    ],
    # Perfura o escaleno médio e desce sob o levantador da escápula e os romboides, junto à margem medial.
    "dorsal-da-escapula": [
        pt(0.040, 1.470, -0.030),
        lm("escapula", "angulo-superior", (-0.012, 0.010, -0.002)),
        mix(lm("escapula", "angulo-superior"), lm("escapula", "margem-medial"), 0.6) + pt(-0.012, 0, 0.0),
        mix(lm("escapula", "margem-medial"), lm("escapula", "angulo-inferior"), 0.6) + pt(-0.012, 0, 0.0),
    ],
    # ------------------------------------------------------------------ membro inferior
    # Sob o ligamento inguinal, lateral à artéria femoral; termina no trígono femoral.
    "femoral": [
        pt(0.055, 1.000, 0.010),
        pt(0.075, 0.955, 0.035),
        mix(lm("osso-do-quadril", "eias"), lm("osso-do-quadril", "tuberculo-pubico"), 0.38) + pt(0, -0.008, 0.012),
        bone("femur", 0.13, -0.3, 1, 0.024),
        bone("femur", 0.22, -0.3, 1, 0.030),
    ],
    # Forame isquiático maior acima do piriforme; lateralmente entre glúteos médio e mínimo até o tensor da fáscia lata.
    "gluteo-superior": [
        pt(0.030, 0.960, -0.050),
        mix(lm("osso-do-quadril", "eips"), lm("osso-do-quadril", "espinha-isquiatica"), 0.45) + pt(0.020, 0, -0.008),
        mix(lm("osso-do-quadril", "crista-iliaca"), lm("osso-do-quadril", "acetabulo"), 0.55) + pt(0.012, 0, -0.030),
        lm("osso-do-quadril", "tuberculo-iliaco", (0.010, -0.030, 0.010)),
        lm("osso-do-quadril", "eias", (0.012, -0.035, -0.012)),
    ],
    # Abaixo do piriforme, profundamente à parte inferior do glúteo máximo.
    "gluteo-inferior": [
        pt(0.030, 0.950, -0.055),
        lm("osso-do-quadril", "espinha-isquiatica", (0.022, 0.004, -0.014)),
        mix(lm("osso-do-quadril", "espinha-isquiatica"), lm("femur", "trocanter-maior"), 0.35) + pt(0, -0.010, -0.040),
        mix(lm("osso-do-quadril", "tuber-isquiatico"), lm("femur", "trocanter-maior"), 0.4) + pt(0, 0.010, -0.060),
    ],
    # Abaixo do piriforme; entre o trocânter maior e o túber isquiático; sob o bíceps femoral até o ápice da fossa poplítea.
    "isquiatico": [
        pt(0.030, 0.955, -0.045),
        lm("osso-do-quadril", "espinha-isquiatica", (0.020, 0.008, -0.010)),
        mix(lm("osso-do-quadril", "tuber-isquiatico"), lm("femur", "trocanter-maior"), 0.45) + pt(0, 0.012, -0.022),
        bone("femur", 0.25, -0.1, -1, 0.030),
        bone("femur", 0.50, -0.1, -1, 0.026),
        bone("femur", 0.72, -0.1, -1, 0.024),
        POPLITEA,
    ],
    # Pela fossa poplítea sobre o poplíteo; sobre o tibial posterior; sob o retináculo dos flexores, atrás do maléolo medial.
    "tibial": [
        POPLITEA,
        bone("femur", 0.97, -0.1, -1, 0.018),
        bone("tibia", 0.12, -0.2, -1, 0.020),
        bone("tibia", 0.40, -0.3, -1, 0.016),
        bone("tibia", 0.70, -0.5, -0.9, 0.012),
        bone("tibia", 0.90, -0.8, -0.6, 0.010),
        lm("tibia", "maleolo-medial", (-0.004, -0.010, -0.022)),
    ],
    # Distal ao maléolo medial: para a planta, do lado do hálux (medial) e do dedo mínimo (lateral).
    "plantar-medial": [
        lm("tibia", "maleolo-medial", (-0.004, -0.010, -0.022)),
        lm("tibia", "maleolo-medial", (0.002, -0.040, -0.004)),
        centroid_at("first metatarsal bone", 0.030, 0.012) + pt(0, -0.018, -0.020),
        centroid_at("first metatarsal bone", 0.030, 0.012) + pt(0.004, -0.018, 0.020),
    ],
    "plantar-lateral": [
        lm("tibia", "maleolo-medial", (-0.004, -0.010, -0.022)),
        lm("tibia", "maleolo-medial", (0.006, -0.042, -0.006)),
        centroid_at("cuboid bone", 0.035, 0.012) + pt(0, -0.020, 0.0),
        centroid_at("fifth metatarsal bone", 0.022, 0.010) + pt(0, -0.012, 0.010),
    ],
    # Margem medial do bíceps femoral; atrás da cabeça da fíbula; em volta do colo da fíbula.
    "fibular-comum": [
        POPLITEA,
        mix(POPLITEA, lm("fibula", "cabeca-fibula", (0.004, 0.004, -0.012)), 0.5) + pt(0.004, 0, -0.006),
        lm("fibula", "cabeca-fibula", (0.004, 0.004, -0.012)),
        lm("fibula", "colo-fibula", (0.010, 0.0, -0.002)),
        lm("fibula", "colo-fibula", (0.006, -0.006, 0.010)),
    ],
    # Compartimento lateral da perna; subcutâneo no terço distal, para o dorso do pé.
    "fibular-superficial": [
        lm("fibula", "colo-fibula", (0.006, -0.006, 0.010)),
        bone("fibula", 0.25, 1, 0.3, 0.012),
        bone("fibula", 0.55, 1, 0.5, 0.013),
        bone("fibula", 0.82, 0.7, 0.8, 0.012),
        centroid_at("third metatarsal bone", 0.045, 0.012) + pt(0.0, 0.016, -0.020),
        centroid_at("third metatarsal bone", 0.035, 0.012) + pt(0.0, 0.014, 0.020),
    ],
    # Sobre a membrana interóssea; cruza a extremidade distal da tíbia; dorso do pé.
    "fibular-profundo": [
        lm("fibula", "colo-fibula", (0.006, -0.006, 0.010)),
        mix(bone("tibia", 0.20, 1, 0, 0.0), bone("fibula", 0.20, -1, 0, 0.0), 0.5) + pt(0, 0, 0.014),
        mix(bone("tibia", 0.50, 1, 0, 0.0), bone("fibula", 0.50, -1, 0, 0.0), 0.5) + pt(0, 0, 0.014),
        bone("tibia", 0.88, 0.4, 1, 0.010),
        mix(lm("tibia", "maleolo-medial"), lm("fibula", "maleolo-lateral"), 0.5) + pt(0, 0.008, 0.040),
        mix(centroid_at("first metatarsal bone", 0.04, 0.012), centroid_at("second metatarsal bone", 0.04, 0.012), 0.5) + pt(0, 0.014, 0.0),
    ],
}


def describe(points):
    pts = np.array(points)
    step = np.linalg.norm(np.diff(pts, axis=0), axis=1)
    return f"{len(pts)} âncoras, {step.sum() * 100:.1f} cm"


if __name__ == "__main__":
    out = {}
    for nid, points in PATHS.items():
        pts = [[round(float(v), 4) for v in p] for p in points]
        out[nid] = pts
        print(f"{nid:22s} {describe(points)}")
    OUT.write_text(
        json.dumps(
            {
                "about": "Trajetos esquemáticos dos nervos, lado esquerdo (+X), gerados por scripts/anatomia/trajetos-nervos.py.",
                "paths": out,
            },
            ensure_ascii=False,
            indent=1,
        )
        + "\n",
        encoding="utf8",
    )
    print("->", OUT.relative_to(ROOT))
