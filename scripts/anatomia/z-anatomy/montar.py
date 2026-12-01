"""Monta os dados do Atlas a partir do que exportar.py tirou do Z-Anatomy.

    python scripts/anatomia/z-anatomy/montar.py SAIDA_DO_EXPORTAR

Grava:
  src/lib/data/anatomia/z-anatomy/nervos.json   o trajeto real de cada nervo do Atlas
      (as curvas do Z-Anatomy: o tronco e os ramos que são dele), lado esquerdo
      (+X; o visualizador espelha), e as peças do plexo braquial.
  SAIDA/plano.json   o que entra no modelo e em que camada (para empacotar.mjs).

Os nervos casam por nome, numa tabela escrita à mão (NERVOS): um nervo do
Atlas pode ser várias curvas (o radial e os seus ramos). Nervo sem curva no
Z-Anatomy fica sem trajeto — a ficha diz isso.
"""
import json, re, struct, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
ZOUT = Path(sys.argv[1])
OUT_DIR = ROOT / "src/lib/data/anatomia/z-anatomy"

NERVOS = {
    "facial": ["Facial nerve (VII)"],
    "mandibular": ["Anterior division of mandibular nerve", "Posterior division of mandibular nerve",
                   "Inferior alveolar nerve", "Lingual nerve", "Buccal nerve", "Mental nerve", "Nerve to mylohyoid muscle"],
    "acessorio": ["Accessory nerve (XI)"],
    "intercostais": ["Intercostal nerves"],
    "dorsal-da-escapula": ["Dorsal scapular nerve"],
    "toracico-longo": ["Long thoracic nerve"],
    "supraescapular": ["Suprascapular nerve"],
    "subclavio": ["Subclavian nerve"],
    "peitoral-lateral": ["Lateral pectoral nerve"],
    "peitoral-medial": ["Medial pectoral nerve"],
    "musculocutaneo": ["Musculocutaneous nerve", "Lateral antebrachial cutaneous nerve"],
    "mediano": ["Median nerve", "Muscular branches of median nerve", "Palmar branch of median nerve",
                "Common palmar digital branches of median nerve", "Proper palmar digital branches of median nerve"],
    "interosseo-anterior": ["Anterior interosseous nerve of forearm"],
    "ulnar": ["Ulnar nerve", "Muscular branches of ulnar nerve", "Dorsal branch of ulnar nerve", "Palmar branch of ulnar nerve",
              "Superficial branch of ulnar nerve", "Deep branch of ulnar nerve", "Dorsal digital branches of ulnar nerve",
              "Common palmar digital branches of ulnar nerve", "Proper palmar digital branches of ulnar nerve"],
    "subescapular-superior": ["Superior subscapular nerve"],
    "subescapular-inferior": ["Inferior subscapular nerve"],
    "toracodorsal": ["Thoracodorsal nerve"],
    "axilar": ["Axillary nerve", "Muscular branches of axillary nerve", "Superior lateral brachial cutaneous nerve"],
    "radial": ["Radial nerve", "Muscular branches of radial nerve", "Superficial branch of radial nerve",
               "Dorsal digital branches of radial nerve", "Posterior antebrachial cutaneous nerve",
               "Inferior lateral brachial cutaneous nerve"],
    "interosseo-posterior": ["Deep branch of radial nerve", "Posterior interosseous nerve of forearm"],
    "ilio-hipogastrico": ["Iliohypogastric nerve"],
    "ilioinguinal": ["Ilio-inguinal nerve"],
    "femoral": ["Femoral nerve", "Anterior cutaneous branches of femoral nerve", "Saphenous nerve",
                "Infrapatellar branch of saphenous nerve", "Medial crural cutaneous branches of saphenous nerve"],
    "obturatorio": ["Obturator nerve", "Anterior branch of obturator nerve", "Posterior branch of obturator nerve"],
    "gluteo-superior": ["Superior gluteal nerve"],
    "nervo-piriforme": ["Nerve to piriformis muscle"],
    "nervo-quadrado-femoral": ["Nerve to quadratus femoris muscle"],
    "isquiatico": ["Sciatic nerve"],
    "tibial": ["Tibial nerve", "Medial sural cutaneous nerve"],
    "plantar-medial": ["Medial plantar nerve", "Common plantar digital branches of medial plantar nerve",
                       "Proper plantar digital branches of medial plantar nerve"],
    "plantar-lateral": ["Lateral plantar nerve", "Common plantar digital branches of lateral plantar nerve",
                        "Proper plantar digital branches of lateral plantar nerve"],
    "fibular-comum": ["Common fibular nerve", "Sural communicating branch of common fibular nerve"],
    "fibular-superficial": ["Superficial fibular nerve", "Medial dorsal cutaneous nerve of foot",
                            "Intermediate dorsal cutaneous nerve of foot", "Dorsal digital branches of superficial fibular nerve"],
    "fibular-profundo": ["Deep fibular nerve", "Muscular branches of deep fibular nerve",
                         "Dorsal digital branches of deep fibular nerve"],
}

# As peças do plexo braquial, para a lição do plexo (nome em português da TA2).
PLEXO = {
    "raizes": ["Roots of brachial plexus"],
    "tronco-superior": ["Superior trunk of brachial plexus"],
    "tronco-medio": ["Middle trunk of brachial plexus"],
    "tronco-inferior": ["Inferior trunk of brachial plexus"],
    "divisoes-anteriores": ["Anterior division of superior trunk of brachial plexus",
                            "Anterior division of middle trunk of brachial plexus",
                            "Anterior division of inferior trunk of brachial plexus"],
    "divisoes-posteriores": ["Posterior division of superior trunk of brachial plexus",
                             "Posterior division of middle trunk of brachial plexus",
                             "Posterior division of inferior trunk of brachial plexus"],
    "fasciculo-posterior": ["Posterior cord of brachial plexus"],
}

# Fora do modelo: bolsas, bainhas e fáscias (cobrem o resto como uma pele).
FORA = re.compile(r"fascia|aponeurosis|bursa|tendon sheath|retinaculum", re.I)


def simplify(points, tol=0.0008):
    """Douglas-Peucker: mantém a forma com menos pontos (tolerância em metros)."""
    if len(points) < 3:
        return points
    import math
    a, b = points[0], points[-1]
    ab = [b[i] - a[i] for i in range(3)]
    L = math.sqrt(sum(c * c for c in ab)) or 1e-9
    best, idx = -1.0, 0
    for i in range(1, len(points) - 1):
        ap = [points[i][k] - a[k] for k in range(3)]
        cross = [ab[1] * ap[2] - ab[2] * ap[1], ab[2] * ap[0] - ab[0] * ap[2], ab[0] * ap[1] - ab[1] * ap[0]]
        d = math.sqrt(sum(c * c for c in cross)) / L
        if d > best:
            best, idx = d, i
    if best <= tol:
        return [a, b]
    return simplify(points[: idx + 1], tol)[:-1] + simplify(points[idx:], tol)


def lines_of(curves, names):
    out, missing = [], []
    for n in names:
        c = curves.get(f"{n}.l")
        if not c:
            missing.append(n)
            continue
        out.extend(simplify(line) for line in c["lines"])
    return out, missing


def glb_nodes(path):
    b = path.read_bytes()
    n = struct.unpack("<I", b[12:16])[0]
    return json.loads(b[20:20 + n])["nodes"]


def main():
    curves = json.loads((ZOUT / "nervos-curves.json").read_text(encoding="utf8"))
    nerves, missing = {}, {}
    for nid, names in NERVOS.items():
        lines, miss = lines_of(curves, names)
        if miss:
            missing[nid] = miss
        if lines:
            nerves[nid] = {"curves": names, "lines": lines}
    plexo = {}
    for pid, names in PLEXO.items():
        lines, miss = lines_of(curves, names)
        if miss:
            missing[pid] = miss
        plexo[pid] = {"curves": names, "lines": lines}
    if missing:
        print("CURVAS QUE NÃO EXISTEM:", json.dumps(missing, ensure_ascii=False, indent=1))
        sys.exit(1)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = {
        "about": "Trajetos dos nervos do Z-Anatomy (CC BY-SA 4.0), lado esquerdo (+X), gerados por scripts/anatomia/z-anatomy/montar.py.",
        "nerves": nerves,
        "plexoBraquial": plexo,
    }
    (OUT_DIR / "nervos.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8", newline="\n")
    pts = sum(len(l) for n in nerves.values() for l in n["lines"])
    print(f"nervos com trajeto: {len(nerves)} de {len(NERVOS)} casados; {pts} pontos")

    # A camada dos músculos com ficha vem da ficha (o botão "superficiais" do atlas
    # tem de esconder o que a ficha chama de superficial); os outros, do Z-Anatomy.
    pecas = json.loads((OUT_DIR / "pecas.json").read_text(encoding="utf8"))
    ficha_layer = {}
    for f in ("miolab.json", "musculos-atlas.json", "ossos.json"):
        for s in json.loads((ROOT / "src/lib/data/anatomia" / f).read_text(encoding="utf8"))["structures"]:
            for p in s["parts"]:
                for z in pecas.get(p.lower(), [p.lower()]):
                    ficha_layer[z] = s["layer"]
    LAYER = {"superficial": "superficial muscles", "deep": "deep muscles", "skeleton": "skeleton"}

    # O plano do modelo: o que entra e em que camada.
    plan = {}
    for f, layer in (("esqueleto.glb", "skeleton"), ("sentidos.glb", "skeleton"), ("musculos.glb", None)):
        for nd in glb_nodes(ZOUT / f):
            ex = nd["extras"]
            key = re.sub(r"\s+", " ", re.sub(r"\b(left|right)\b", " ", ex["name"], flags=re.I)).strip().lower()
            # Fora, a não ser que uma ficha use a peça (a fáscia toracolombar tem ficha).
            excluded = FORA.search(ex["zanatomy"]) or {"Bursae", "Tendon sheaths", "Fascia"} & set(ex["colls"])
            if excluded and key not in ficha_layer:
                continue
            if layer:
                plan[ex["name"]] = layer
            elif key in ficha_layer:
                plan[ex["name"]] = LAYER[ficha_layer[key]]
            else:
                plan[ex["name"]] = "superficial muscles" if "Superficial muscles" in ex["colls"] else "deep muscles"
    (ZOUT / "plano.json").write_text(json.dumps(plan, ensure_ascii=False, indent=0), encoding="utf8", newline="\n")
    from collections import Counter
    print("plano do modelo:", dict(Counter(plan.values())))


if __name__ == "__main__":
    main()
