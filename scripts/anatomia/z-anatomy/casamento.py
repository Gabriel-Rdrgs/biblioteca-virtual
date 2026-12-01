"""Casa cada peça do modelo antigo (parts das fichas e acidentes) com as malhas do Z-Anatomy.

    python scripts/anatomia/z-anatomy/casamento.py SAIDA_DO_EXPORTAR

Lê os nomes das malhas exportadas (esqueleto.glb, musculos.glb) e grava
src/lib/data/anatomia/z-anatomy/pecas.json: { peça antiga: [peças do Z-Anatomy] }.
A ordem das tentativas: regra explícita (abaixo) > nome igual > nome igual sem
"muscle"/"bone". Sai com erro se alguma peça ficar sem par e não estiver em
SEM_PAR — nada some do atlas em silêncio.
"""
import json, re, struct, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "src/lib/data/anatomia/z-anatomy/pecas.json"
ZOUT = Path(sys.argv[1])


def glb_nodes(path):
    b = path.read_bytes()
    n = struct.unpack("<I", b[12:16])[0]
    return json.loads(b[20:20 + n])["nodes"]


def key(name):
    return re.sub(r"\s+", " ", re.sub(r"\b(left|right)\b", " ", name, flags=re.I)).strip().lower()


Z = set()
for f in ("esqueleto.glb", "musculos.glb", "sentidos.glb"):
    for nd in glb_nodes(ZOUT / f):
        Z.add(key(nd["extras"]["name"]))

ORD = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth",
       "tenth", "eleventh", "twelfth"]
REGION = {"cervical": "c", "thoracic": "t", "lumbar": "l"}
COUNT = {"c": 7, "t": 12, "l": 5}
NEXT = {"c": "t", "t": "l", "l": "s"}
FINGER = {"thumb": "first", "index": "second", "middle": "third", "ring": "fourth", "little": "fifth"}
TOE = {"big": "first", "second": "second", "third": "third", "fourth": "fourth", "little": "fifth"}

# Peças que o Z-Anatomy não tem: o semiespinal da cabeça não existe no modelo.
SEM_PAR = {"semispinalis capitis"}

EXPLICIT = {
    "humeral head of pronator teres": ["superficial head of pronator teres"],
    "ulnar head of pronator teres": ["deep head of pronator teres"],
    "flexor digitorum superficialis": ["humero-ulnar head of flexor digitorum superficialis"],
    "flexor digitorum superficialis (2)": ["radial head of flexor digitorum superficialis"],
    "extensor carpi ulnaris": ["humeral head of extensor carpi ulnaris"],
    "extensor carpi ulnaris (2)": ["ulnar head of extensor carpi ulnaris"],
    "spinal part of deltoid": ["scapular spinal part of deltoid muscle"],
    "clavicular part of pectoralis major": ["clavicular head of pectoralis major muscle"],
    "sternocostal part of pectoralis major": ["sternocostal head of pectoralis major muscle"],
    "abdominal part of pectoralis major": ["(abdominal part of pectoralis major muscle)"],
    "external oblique": ["external abdominal oblique muscle"],
    "internal oblique": ["internal abdominal oblique muscle"],
    "external ear": ["helix", "antihelix", "crura of antihelix", "scapha", "triangular fossa", "concha of auricle",
                     "cymba conchae", "cavity of concha", "tragus", "antitragus", "intertragic incisure",
                     "lobule of auricle", "apex of auricle"],
    "external intercostal muscle": ["external intercostal muscles"],
    "flexor pollicis brevis": ["superficial head of flexor pollicis brevis", "deep head of flexor pollicis brevis"],
    "set of dorsal interossei of hand": ["dorsal interossei muscles of hand"],
    "set of palmar interossei of hand": ["palmar interossei muscles"],
    "set of lumbricals of hand": ["lumbrical muscles of hand"],
    "flexor digiti minimi brevis of hand": ["flexor digiti minimi of hand"],
    "flexor digiti minimi brevis of foot": ["flexor digiti minimi of foot"],
    "opponens digiti minimi of hand": ["opponens digiti minimi muscle of hand"],
    "opponens digiti minimi of foot": ["(opponens digiti minimi muscle of foot)"],
    "adductor minimus": ["(adductor minimus)"],
    "gemellus superior": ["superior gemellus muscle"],
    "gemellus inferior": ["inferior gemellus muscle"],
    "obliquus capitis inferior": ["obliquus inferior capitis muscle"],
    "obliquus capitis superior": ["obliquus superior capitis muscle"],
    "rectus capitis posterior major": ["rectus posterior major capitis muscle"],
    "rectus capitis posterior minor": ["rectus posterior minor capitis muscle"],
    "splenius cervicis": ["splenius colli muscle"],
    "iliocostalis cervicis": ["iliocostalis colli muscle"],
    "longissimus cervicis": ["longissimus colli muscle"],
    "semispinalis cervicis": ["semispinalis colli muscle"],
    "multifidus cervicis": ["multifidus colli muscle"],
    "atlas": ["atlas (c1)"],
    "axis": ["axis (c2)"],
    "manubrium": ["manubrium of sternum"],
    "navicular bone of foot": ["navicular bone"],
    "lateral nasal cartilage": ["lateral process of nasal septal cartilage"],
    "septal nasal cartilage": ["nasal septal cartilage"],
    "upper central secondary incisor tooth": ["upper medial incisor"],
    "lower central secondary incisor tooth": ["lower medial incisor"],
    "upper lateral secondary incisor tooth": ["upper lateral incisor"],
    "lower lateral secondary incisor tooth": ["lower lateral incisor"],
    "upper secondary canine tooth": ["upper canine"],
    "lower secondary canine tooth": ["lower canine"],
    "upper first secondary premolar tooth": ["upper first premolar"],
    "upper second secondary premolar tooth": ["upper second premolar"],
    "lower first secondary premolar tooth": ["lower first premolar"],
    "lower second secondary premolar tooth": ["lower second premolar"],
    "upper first secondary molar tooth": ["upper first molar tooth"],
    "upper second secondary molar tooth": ["upper second molar tooth"],
    "lower first secondary molar tooth": ["lower first molar tooth"],
    "lower second secondary molar tooth": ["lower second molar tooth"],
}


def by_rule(p):
    m = re.fullmatch(r"(\w+) (cervical|thoracic|lumbar) vertebra", p)
    if m and m.group(1) in ORD:
        return [f"vertebra {REGION[m.group(2)]}{ORD.index(m.group(1)) + 1}"]
    m = re.fullmatch(r"intervertebral disk of (?:(axis)|(\w+) (cervical|thoracic|lumbar) vertebra)", p)
    if m:
        if m.group(1):
            r, n = "c", 2
        else:
            r, n = REGION[m.group(3)], ORD.index(m.group(2)) + 1
        nxt = f"{r}{n + 1}" if n < COUNT[r] else f"{NEXT[r]}1"
        return [f"intervertebral disc {r}{n}-{nxt}"]
    m = re.fullmatch(r"(proximal|middle|distal) phalanx of (thumb|(\w+) finger)", p)
    if m:
        finger = "first" if m.group(2) == "thumb" else FINGER[m.group(3)]
        return [f"{m.group(1)} phalanx of {finger} finger of hand"]
    m = re.fullmatch(r"(proximal|middle|distal) phalanx of (\w+) toe", p)
    if m:
        return [f"{m.group(1)} phalanx of {TOE[m.group(2)]} finger of foot"]
    m = re.fullmatch(r"(\w+) costal cartilage", p)
    if m and m.group(1) in ORD:
        return [f"costal cartilage of {m.group(1)} rib"]
    m = re.fullmatch(r"(first|second|third|fourth) lumbrical of foot", p)
    if m:
        return ["lumbrical muscles of foot"]
    m = re.fullmatch(r"(first|second|third) plantar interosseous of foot", p)
    if m:
        return ["plantar interossei muscles"]
    return None


def candidates(p):
    yield EXPLICIT.get(p)
    yield by_rule(p)
    yield [p] if p in Z else None
    for suffix in (" muscle", " bone", " muscles"):
        yield [p + suffix] if p + suffix in Z else None


def main():
    structs = []
    for f in ("miolab.json", "musculos-atlas.json", "ossos.json"):
        structs += json.loads((ROOT / "src/lib/data/anatomia" / f).read_text(encoding="utf8"))["structures"]
    parts = {p.lower() for s in structs for p in s["parts"]}
    for items in json.loads((ROOT / "src/lib/data/anatomia/acidentes.json").read_text(encoding="utf8")).values():
        parts |= {it["part"].lower() for it in items}

    table, missing = {}, []
    for p in sorted(parts):
        if p in SEM_PAR:
            continue
        found = next((c for c in candidates(p) if c), None)
        if not found:
            missing.append(p)
            continue
        bad = [z for z in found if z not in Z]
        if bad:
            missing.append(f"{p} -> {bad} (não existe no Z-Anatomy)")
            continue
        table[p] = found
    if missing:
        print("SEM PAR:", *missing, sep="\n  ")
        sys.exit(1)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(table, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf8", newline="\n")
    print(f"{len(table)} peças casadas, {len(SEM_PAR)} sem par conhecidas -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
