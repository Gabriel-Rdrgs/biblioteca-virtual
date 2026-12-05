"""Migração única (dez/2026): estruturas.ts + regioes.json → um JSON por lâmina.

Lê a foto das lâminas antes da migração (tests/fixtures/histologia-legado.json,
tirada do app em funcionamento) e grava:

  src/lib/data/histologia/laminas/<lâmina>.json    o ensino: textos da lâmina,
      fonte da imagem e as estruturas (nome, sinônimos, descrição, ponto do
      rótulo e objetiva);
  src/lib/data/histologia/contornos/<lâmina>.json  os contornos, por
      estrutura: o método que os gerou e as peças (cada peça é um polígono;
      o 1º anel é a borda e os seguintes são furos).

Nada é recalculado: cada contorno antigo vira a 1ª (e única) peça. O teste
tests/histologia-migracao.test.ts confere isso contra a mesma foto.

uso: python scripts/histologia/migrar.py
"""
import json
import os

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DATA = os.path.join(REPO, "src", "lib", "data", "histologia")
LEGADO = os.path.join(REPO, "tests", "fixtures", "histologia-legado.json")
SPEC = os.path.join(os.path.dirname(__file__), "estruturas_spec.json")

# Como o contorno antigo foi feito: à mão, por forma geométrica, ou pela cor.
METODO = {"escura": "cor", "area": "cor", "faixa": "cor"}

GTEX = {
    "collection": "GTEx",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "credit": "GTEx Consortium · NCI Imaging Data Commons",
}

TEXTOS = ("slug", "title", "organ", "category", "system", "lead", "lookFor", "recognize",
          "confuseWith", "topic", "body3d")


def write(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")


def write_contours(path, contours):
    """Uma estrutura por linha: o arquivo é de máquina, mas o diff fica legível."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    lines = [f" {json.dumps(k)}: {json.dumps(v, separators=(',', ':'))}" for k, v in contours.items()]
    with open(path, "w", encoding="utf8", newline="\n") as fh:
        fh.write("{\n" + ",\n".join(lines) + "\n}\n")


def main():
    slides = json.load(open(LEGADO, encoding="utf8"))
    spec = json.load(open(SPEC, encoding="utf8"))
    for s in slides:
        authored = {k: s[k] for k in TEXTOS if k in s}
        authored["source"] = GTEX
        authored["structures"] = []
        contours = {}
        for st in s["structures"]:
            item = {"id": st["id"], "name": st["name"]}
            if st.get("aliases"):
                item["aliases"] = st["aliases"]
            item["description"] = st["hint"]
            item.update({"x": st["x"], "y": st["y"], "magnification": st["magnification"]})
            authored["structures"].append(item)
            if st.get("region"):
                tipo = spec.get(s["slug"], {}).get(st["id"], {}).get("tipo")
                contours[st["id"]] = {"method": METODO.get(tipo, "aproximado"), "pieces": [st["region"]]}
        write(os.path.join(DATA, "laminas", f"{s['slug']}.json"), authored)
        write_contours(os.path.join(DATA, "contornos", f"{s['slug']}.json"), contours)
        print(s["slug"], len(authored["structures"]), "estruturas,", len(contours), "contornos")


if __name__ == "__main__":
    main()
