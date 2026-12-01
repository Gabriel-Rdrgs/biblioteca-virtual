"""Troca o modelo das fichas: as peças antigas (écorché) pelas do Z-Anatomy.

    python scripts/anatomia/z-anatomy/aplicar.py

Reescreve `parts` em miolab.json, musculos-atlas.json e ossos.json pela
tabela z-anatomy/pecas.json (casamento.py) e põe em acidentes.json os pontos
levados para os ossos novos (z-anatomy/acidentes.json, de acidentes.py). Pode
rodar de novo: uma peça que já é do Z-Anatomy fica como está.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / "src/lib/data/anatomia"
PECAS = json.loads((DATA / "z-anatomy/pecas.json").read_text(encoding="utf8"))
Z_KEYS = {z for zs in PECAS.values() for z in zs}
SEM_PAR = {"semispinalis capitis"}


def remap(parts):
    out = []
    for p in parts:
        k = p.lower()
        if k in SEM_PAR:
            continue
        for z in PECAS.get(k, [k] if k in Z_KEYS else []):
            if z not in out:
                out.append(z)
        if k not in PECAS and k not in Z_KEYS:
            raise SystemExit(f"peça sem par: {p}")
    return out


def dump(data, raw):
    """No mesmo formato do arquivo: indentação de 1 e, se ele já fazia assim,
    listas curtas de texto numa linha só (musculos-atlas.json)."""
    text = json.dumps(data, ensure_ascii=False, indent=1)
    if re.search(r'"\w+": \["', raw):
        text = re.sub(r'\[\n\s+("(?:[^"\\]|\\.)*"(?:,\n\s+"(?:[^"\\]|\\.)*")*)\n\s+\]',
                      lambda m: "[" + re.sub(r",\n\s+", ", ", m.group(1)) + "]", text)
    return text + ("\n" if raw.endswith("\n") else "")


def main():
    for name in ("miolab.json", "musculos-atlas.json", "ossos.json"):
        path = DATA / name
        raw = path.read_text(encoding="utf8")
        data = json.loads(raw)
        if dump(data, raw) != raw:
            raise SystemExit(f"{name}: o formato do arquivo mudaria além das peças")
        for s in data["structures"]:
            s["parts"] = remap(s["parts"])
            if not s["parts"]:
                raise SystemExit(f"{s['id']} ficou sem peça")
        path.write_text(dump(data, raw), encoding="utf8", newline="\n")
        print("ok", name)
    moved = DATA / "z-anatomy/acidentes.json"
    if moved.exists():
        (DATA / "acidentes.json").write_text(moved.read_text(encoding="utf8"), encoding="utf8", newline="\n")
        moved.unlink()
        print("ok acidentes.json")


if __name__ == "__main__":
    main()
