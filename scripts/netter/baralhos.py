"""Monta os baralhos do Netter Flash Cards de Anatomia (Hansen, 3ª ed.).

Cada ficha do livro vira um cartão `prancha`: a frente é a figura numerada,
como no cartão de papel; o verso traz a lista numerada, os campos (origem,
inserção, ação, inervação), o comentário e a correlação clínica — o texto
lido do verso por `versos.py` — e a página original do verso, para ampliar.

As figuras vão para storage/flashcards (fora do git, como as dos outros
baralhos) e os baralhos para src/lib/data/flashcards/netter.json.

Uso:
    python scripts/netter/baralhos.py <livro.pdf> <versos.json> <raiz do repo>

Precisa do PyMuPDF e do Pillow. As imagens que já existem não são refeitas.
"""
import io
import json
import os
import re
import sys

import pymupdf
from PIL import Image

PDF, VERSOS, ROOT = sys.argv[1:4]
STORAGE = os.path.join(ROOT, "storage", "flashcards")
OUT = os.path.join(ROOT, "src", "lib", "data", "flashcards", "netter.json")

CREDIT = "Netter Flash Cards de Anatomia (Hansen, 3ª ed., Elsevier, 2011)"

# Capítulos do livro e, dentro deles, os baralhos — na ordem das fichas,
# que já vem por sistema (ossos, músculos, nervos, vasos, vísceras).
CHAPTERS = [
    (1, "cabeca-pescoco", "Cabeça e pescoço", "#b3261e", [
        ("cranio", "Crânio, ossos e articulações", 1, 16),
        ("face-mastigacao", "Músculos da face e da mastigação", 17, 31),
        ("cavidade-oral", "Cavidade oral e língua", 32, 39),
        ("faringe-laringe-pescoco", "Faringe, laringe e músculos do pescoço", 40, 56),
        ("nervos", "Nervos cranianos e cervicais", 57, 66),
        ("vasos-meninges", "Vasos e meninges", 67, 75),
        ("sentidos-glandulas", "Órgãos dos sentidos e glândulas", 76, 84),
    ]),
    (2, "dorso", "Dorso e medula espinal", "#8f6420", [
        ("coluna", "Coluna vertebral", 1, 7),
        ("musculos", "Músculos do dorso e trígono suboccipital", 8, 17, [22]),
        ("medula", "Medula espinal, nervos e vasos", 18, 24, [], [22]),
    ]),
    (3, "torax", "Tórax", "#9c2f4a", [
        ("paredes", "Paredes do tórax e mama", 1, 7, [17]),
        ("nervos-vasos", "Nervos e vasos do tórax", 9, 16, [], [13]),
        ("coracao-pulmoes", "Coração, pulmões e mediastino", 18, 27, [8, 13]),
    ]),
    (4, "abdome", "Abdome", "#6b4f1d", [
        ("paredes", "Paredes do abdome e canal inguinal", 1, 8, [13, 14]),
        ("nervos-vasos", "Nervos e vasos do abdome", 9, 20, [], [13, 14]),
        ("visceras", "Vísceras e cortes do abdome", 21, 31),
    ]),
    (5, "pelve", "Pelve e períneo", "#7a3b69", [
        ("ossos-perineo", "Pelve óssea, assoalho e períneo", 1, 9),
        ("nervos-vasos", "Nervos e vasos da pelve e do períneo", 10, 17),
        ("visceras", "Vísceras pélvicas", 18, 22),
    ]),
    (6, "membro-superior", "Membro superior", "#1f5f7a", [
        ("ossos", "Ossos e articulações do membro superior", 1, 13),
        ("ombro-braco", "Músculos do ombro e do braço", 14, 26),
        ("antebraco", "Músculos do antebraço", 27, 45),
        ("mao", "Músculos da mão", 46, 56),
        ("nervos-vasos", "Nervos e vasos do membro superior", 57, 65),
    ]),
    (7, "membro-inferior", "Membro inferior", "#22764f", [
        ("ossos", "Ossos e articulações do membro inferior", 1, 13),
        ("quadril-coxa", "Músculos do quadril e da coxa", 14, 38),
        ("perna", "Músculos da perna", 39, 51),
        ("pe", "Músculos do pé", 52, 61),
        ("nervos-vasos", "Nervos e vasos do membro inferior", 62, 71),
    ]),
]

FUNC = {"de", "da", "do", "das", "dos", "e", "em", "no", "na", "nos", "nas", "com", "ao", "à", "a", "o", "os", "as"}
TITLE_FIX = {
    "lnfra-hnoldeos": "Infra-hióideos", "Supra-hloldeos": "Supra-hióideos", "ln": "In", "Dorsa": "Dorso",
    "Sacra": "Sacro", "Duetos": "Ductos", "intrínsecos": "Intrínsecos",
}


def clean_title(t):
    words = [w for w in t.split() if "_" not in w]
    out = []
    for i, w in enumerate(words):
        core = w.rstrip(":,")
        w = TITLE_FIX.get(core, core) + w[len(core):]
        if i > 0 and w.lower() in FUNC and not out[-1].endswith(":"):
            w = w.lower()
        elif w[:1].islower():
            w = w[:1].upper() + w[1:]
        out.append(w)
    return " ".join(out).replace(" :", ":")


def render(doc, page, path, gray):
    if os.path.exists(path):
        return Image.open(path).size
    pix = doc[page].get_pixmap(matrix=pymupdf.Matrix(1, 1), alpha=False)
    im = Image.open(io.BytesIO(pix.tobytes("png")))
    im = im.convert("L" if gray else "RGB")
    im.save(path, quality=70 if gray else 80, optimize=True, progressive=True)
    return im.size


versos = {c["code"]: c for c in json.load(open(VERSOS, encoding="utf8"))}
doc = pymupdf.open(PDF)
os.makedirs(STORAGE, exist_ok=True)

decks = []
used = set()
for ch, chslug, chname, color, groups in CHAPTERS:
    for g in groups:
        slug, title, first, last = g[:4]
        extra = g[4] if len(g) > 4 else []
        skip = g[5] if len(g) > 5 else []
        nums = [n for n in range(first, last + 1) if n not in skip] + extra
        nums = sorted(set(nums))
        cards, images = [], []
        for n in nums:
            code = f"{ch}-{n}"
            c = versos[code]
            assert code not in used, code
            used.add(code)
            name = clean_title(c["title"])
            front_id, back_id = f"netter-{code}-frente", f"netter-{code}-verso"
            fw, fh = render(doc, c["front_page"], os.path.join(STORAGE, front_id + ".jpg"), gray=False)
            bw, bh = render(doc, c["back_page"], os.path.join(STORAGE, back_id + ".jpg"), gray=True)
            images.append({"id": front_id, "file": front_id + ".jpg", "width": fw, "height": fh,
                           "caption": f"Netter {code} · {name}"})
            images.append({"id": back_id, "file": back_id + ".jpg", "width": bw, "height": bh,
                           "caption": f"Netter {code} · verso"})
            details = [{"label": k, "text": v} for k, v in c["sections"] if k != "Correlação clínica" and v]
            tip = next(({"label": k, "text": v} for k, v in c["sections"] if k == "Correlação clínica" and v), None)
            card = {
                "id": f"netter-{code}",
                "kind": "prancha",
                "imageId": front_id,
                "backImageId": back_id,
                "code": code,
                "answer": name,
                "items": c["items"],
            }
            if details:
                card["details"] = details
            if tip:
                card["tip"] = tip
            cards.append(card)
        decks.append({
            "id": f"oficial:netter-{chslug}-{slug}",
            "slug": f"netter-{chslug}-{slug}",
            "origin": "oficial",
            "title": title,
            "description": f"{chname} · fichas {ch}-{nums[0]} a {ch}-{nums[-1]} do Netter: a figura numerada na frente, "
                           "as respostas, o comentário e a correlação clínica no verso.",
            "disciplineId": "mac-1",
            "collection": f"Netter · {chname}",
            "color": color,
            "cards": cards,
            "images": images,
            "sourceNote": f"{CREDIT}, capítulo {ch} ({chname}). Frente e verso de cada ficha reproduzidos só para "
                          "estudo da turma; o texto do verso foi transcrito do livro — na dúvida, vale a página "
                          "original, que abre em \"Ver o verso do livro\".",
        })

missing = sorted(set(versos) - used, key=lambda k: tuple(map(int, k.split("-"))))
assert not missing, missing
json.dump(decks, open(OUT, "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1)
open(OUT, "a", encoding="utf8", newline="\n").write("\n")
print(len(decks), "baralhos,", sum(len(d["cards"]) for d in decks), "fichas")
for ch, chslug, chname, _, groups in CHAPTERS:
    print(f'    {{ title: "Netter · {chname}", slugs: [' +
          ", ".join(f'"netter-{chslug}-{g[0]}"' for g in groups) + "] },")
