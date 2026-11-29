"""Índice das fichas do Netter Flash Cards de Anatomia (3ª ed.).

Cada ficha tem a frente (figura numerada) numa página e o verso (título,
respostas numeradas, comentário) na seguinte. O verso é reconhecido pelo
texto; a frente é a página anterior. O capítulo vem da frente (o OCR é
ruidoso, então por palavra-chave) e, quando falta, do anterior.

Uso: python indice.py <textos.json> <saida.json>
"""
import json
import re
import sys
import unicodedata

texts = json.load(open(sys.argv[1], encoding="utf8"))


def fold(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").lower()


CHAPTERS = [
    (1, "Cabeça e pescoço", ["pescoco"]),
    (2, "Dorso e medula espinal", ["dorso", "medula espinal", "dorsa e"]),
    (3, "Tórax", ["torax"]),
    (4, "Abdome", ["abdome"]),
    (5, "Pelve e períneo", ["pelve", "perineo"]),
    (6, "Membro superior", ["membro superior"]),
    (7, "Membro inferior", ["membro inferior"]),
]


def chapter_of(front):
    f = fold(front)
    for n, _, keys in CHAPTERS:
        if any(k in f for k in keys):
            return n
    return None


def is_back(t):
    f = fold(t)
    if "sumario" in f[:40]:
        return False
    numbered = len(re.findall(r"(?m)^\s*[\dIlO']{1,2}\s?[\dO]?\s*\.\s*$", t)) >= 2
    # Versos sem comentário, com o número na mesma linha do nome ("1. Corpo").
    numbered = numbered or len(re.findall(r"(?m)^\s*\d{1,2}\s*\.\s+\S", t)) >= 3
    return ("comentario" in f) or numbered


def title_of(t):
    lines = [l.strip() for l in t.splitlines() if l.strip()]
    title = []
    for l in lines:
        if re.fullmatch(r"[\dIlO' ]{1,4}\.?", l) or re.match(r"^\s*1\s*\.", l):
            break
        title.append(l)
        if len(title) == 2:
            break
    out = " ".join(title)
    out = re.sub(r"\s+", " ", out).strip(" :")
    return out


def system_of(title):
    f = fold(title)
    rules = [
        ("musculos", ["musculo", "diafragma", "manguito"]),
        ("nervos", ["nervo", "plexo", "ganglio", "nervos", "medula espinal", "raizes", "dermatomo", "meninges", "autonom", "simpatic"]),
        ("vasos", ["arteria", "veia", "venos", "vasos", "linfat", "aorta", "seios venosos", "drenagem", "porta"]),
        ("ossos", ["cranio", "osso", "vertebra", "articulac", "ligament", "mandibula", "dente", "cartilage", "esqueleto", "costela", "pelve ossea", "ossicul", "arcabouco", "carpo", "tarso", "femur", "umero", "escapula", "tibia", "fibula", "radio", "ulna", "clavicula", "joelho", "quadril", "punho", "cotovelo", "tornozelo", "pe direito", "esterno", "sacro", "coluna", "atlas"]),
    ]
    for name, keys in rules:
        if any(k in f for k in keys):
            return name
    return "visceras"


cards = []
chapter = 1
count = {}
i = 11
while i < len(texts):
    t = texts[i]
    if is_back(t) and i - 1 >= 0 and "comentario" not in fold(texts[i - 1]):
        front = texts[i - 1]
        ch = chapter_of(front) or chapter
        chapter = ch
        count[ch] = count.get(ch, 0) + 1
        title = title_of(t)
        cards.append({
            "code": f"{ch}-{count[ch]}",
            "chapter": ch,
            "front_page": i - 1,
            "back_page": i,
            "title": title,
            "system": system_of(title),
            "text": " ".join(t.split()),
        })
        i += 2
        continue
    i += 1

json.dump(cards, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)
from collections import Counter
print(len(cards), "fichas")
print(sorted(Counter(c["chapter"] for c in cards).items()))
print(sorted(Counter((c["chapter"], c["system"]) for c in cards).items()))
