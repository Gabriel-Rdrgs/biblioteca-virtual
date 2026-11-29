"""Lê o verso de cada ficha do Netter: lista numerada, campos e comentário.

O texto é o OCR do PDF, então passa por um corretor: uma palavra que quase
não aparece no livro e que, com uma troca típica de OCR (l/i, rn/m, ã/â...)
ou separada em duas, vira uma palavra comum, é trocada. O que sobra vai
para `rare` para conferir à mão (e entra em FIX).

Uso: python versos.py <textos.json> <indice.json> <versos-correcoes.json> <saida.json> [pt.json.gz]
"""
import json
import re
import sys
import unicodedata
from collections import Counter

texts = [unicodedata.normalize("NFC", t) for t in json.load(open(sys.argv[1], encoding="utf8"))]
index = json.load(open(sys.argv[2], encoding="utf8"))
FIX = json.load(open(sys.argv[3], encoding="utf8"))  # {"errado": "certo"} e {"code": {...}} manuais
OUT = sys.argv[4]

WORD = r"[A-Za-zÀ-ÿ]+(?:-[A-Za-zÀ-ÿ]+)*"

vocab = Counter()
for t in texts:
    vocab.update(w.lower() for w in re.findall(WORD, t))

# Dicionário de português (o pt.json.gz do pacote pyspellchecker), opcional:
# palavra comum da língua não é "corrigida". Sem ele, só o livro decide.
corp = Counter(vocab)
PT = set()
if len(sys.argv) > 5:
    import gzip
    _pt = json.load(gzip.open(sys.argv[5], "rt", encoding="utf8"))
    PT = {_w for _w, _n in _pt.items() if _n >= 20}
for _w in PT:
    vocab[_w] += 5


def good(w):
    return vocab[w.lower()] >= 3


SUBS = [
    ("rn", "m"), ("m", "rn"), ("nn", "rm"), ("nn", "m"), ("tem", "tern"), ("ã", "â"), ("â", "ã"), ("õ", "ô"),
    ("à", "á"), ("á", "à"), ("í", "i"), ("i", "í"), ("é", "ê"), ("ê", "é"), ("oo", "co"), ("oo", "oc"),
    ("o", "c"), ("c", "o"), ("ñ", "fi"), ("ñ", "f"), ("ii", "il"), ("ii", "li"), ("ll", "fl"), ("tl", "fl"),
    ("t", "f"), ("ebum", "ebur"), ("onne", "orme"), ("1", "l"), ("I", "l"), ("l", "I"), ("i", "l"),
    ("l", "i"), ("ai", "al"), ("ti", "fi"), ("rr", "m"), ("u", "o"), ("e", "c"), ("f", "t"),
    ("w", "tr"), ("ufi", "uti"), ("6", "ó"), ("0", "o"), ("ç", "ç"), ("hr", "hi"), ("roud", "ióid"),
    ("cf", "ce"), ("tt", "fi"), ("d", "o"),
]
FUNC = {"de", "da", "do", "das", "dos", "e", "é", "em", "no", "na", "nos", "nas", "para", "pelo", "pela",
        "pelos", "pelas", "por", "que", "se", "com", "ou", "à", "ao", "aos", "às", "são", "os", "as", "o",
        "a", "um", "uma", "entre", "sem", "sua", "seu", "suas", "seus", "este", "esta", "via", "também",
        "foram", "pode", "podem", "está", "estão", "lança", "existe", "ocupa", "fazem", "tomam-se"}


def candidates(w):
    for a, b in SUBS:
        start = 0
        while True:
            k = w.find(a, start)
            if k < 0:
                break
            yield w[:k] + b + w[k + len(a):]
            start = k + 1


def known(w):
    w = w.lower()
    return w in PT or corp[w] >= 2


def split(w):
    best = None
    for k in range(1, len(w)):
        a, b = w[:k], w[k:]
        la, lb = a.lower(), b.lower()
        ok = (lb in FUNC and known(la) and len(la) >= 3) or (
            la in FUNC and len(la) >= 2 and la not in {"as", "os", "ao", "à", "às"} and known(lb) and len(lb) >= 4
        )
        ok = ok or (
            known(la) and known(lb) and len(la) >= 4 and len(lb) >= 4 and not la.endswith(("o", "i"))
            and (la in PT or lb in PT)
            and la not in {"contra", "supra", "infra", "intra", "inter", "super", "extra", "ultra", "semi", "anti", "multi"}
        )
        if ok:
            score = min(vocab[la], vocab[lb])
            if best is None or score > best[0]:
                best = (score, a + " " + b)
    return best[1] if best else None


def normalize(w):
    """Trocas que nunca formam português: ñ, nn, ã antes de consoante."""
    w = w.replace("ñ", "fi")
    if w.lower() not in PT:
        w = w.replace("nn", "rm")
    w = re.sub(r"ã(?=[bcdfghjklmnpqrtvxz])", "â", w)
    w = re.sub(r"õ(?=[bcdfghjklmnpqrtvxz])", "ô", w)
    w = re.sub(r"^(?i:(e[sx]|in))tem", lambda m: m.group(1) + "tern", w)
    return w


def fix_word(w, depth=0):
    lw = w.lower()
    if lw in FIX.get("words", {}):
        return keep_case(w, FIX["words"][lw])
    w = normalize(w)
    lw = w.lower()
    if lw in PT or len(w) <= 3:
        return w
    # "iacrimal", "iinfa": i no lugar de l no começo.
    for pat, rep in ((r"^[iI](?=[aeouáéâóú])", "l"), (r"^[iI][iíI]", "lí" if lw[1:2] == "í" else "li")):
        cand = re.sub(pat, rep, lw)
        if cand != lw and (cand in PT or corp[cand] >= 1 or re.match(r"[iI][aeuáéú]", w)):
            return keep_case(w, cand) if not w[:1] == "I" else cand
    # Um erro de OCR pode se repetir no livro ("intemo"): troca quando a
    # forma corrigida existe no próprio livro e é mais comum que a lida.
    floor = max(2, corp[lw] + 1)
    best = None
    for cand in candidates(w):
        n = corp[cand.lower()]
        if n >= floor and (best is None or n > best[0]):
            best = (n, cand)
    if best:
        return best[1]
    if corp[lw] >= 4:
        return w
    sp = split(w)
    if sp:
        return " ".join(fix_word(x, depth + 1) for x in sp.split(" "))
    if depth == 0:
        for cand in candidates(w):
            for c2 in candidates(cand):
                if corp[c2.lower()] >= 3:
                    return c2
    return w


def keep_case(orig, new):
    return new[:1].upper() + new[1:] if orig[:1].isupper() else new


FOOT_END = re.compile(
    r"(?<=[.!?)\]])\s+(do\w{2,3} e medula espinal|cabe\w+ e \w+|membro (superior|inferior)|"
    r"t[oó]rax|abdome|pelve e per\w+)\s*$",
    re.I,
)


def fix_l(m, s):
    """'Ievantador', 'Iombares': I no lugar de l antes de vogal."""
    w = m.group(0)
    lw = "l" + w[1:].lower()
    if w.lower() in PT or corp[lw] < 1:
        return w
    before = s[max(0, m.start() - 2):m.start()]
    start = m.start() == 0 or re.search(r"[.:;!?]\s$", before)
    return ("L" if start else "l") + w[1:]


def fix_text(s):
    s = re.sub(WORD, lambda m: fix_word(m.group(0)), s)
    s = re.sub(r"\b[Ii][aeoáéâóú][a-zà-ÿ-]+", lambda m: fix_l(m, s), s)
    for a, b in FIX.get("phrases", {}).items():
        s = s.replace(a, b)
    s = re.sub(r"\bLe Fort l\b", "Le Fort I", s)
    s = re.sub(r"\bLe Fort Il\b", "Le Fort II", s)
    s = re.sub(r"(?<![\w,.])0 (?=[a-zà-ÿ])", "O ", s)
    s = re.sub(r",(?=[A-Za-zÀ-ÿ])", ", ", s)
    s = re.sub(r"(?<=[a-zà-ÿ])\((?=[a-zà-ÿ])", " (", s)
    s = re.sub(r"\s+([,;:.)\]])", r"\1", s)
    s = re.sub(r"([(\[])\s+", r"\1", s)
    s = re.sub(r"\s{2,}", " ", s)
    s = FOOT_END.sub("", s)
    return s.strip()


NUM = r"[\dIlO]{1,2}|[\dIl] ?'?[\dOlI]"


def to_int(s):
    s = s.replace(" ", "").replace("'", "").replace("O", "0").replace("l", "1").replace("I", "1")
    return int(s) if s.isdigit() else None


LABELS = [
    ("Origem", r"Origem"),
    ("Inserção proximal", r"Inser[cç](?:[aã]?o)? proximal"),
    ("Inserção distal", r"Inser[cç][aã]o distal"),
    ("Inserção", r"Inser[cç][aã]o"),
    ("Ação", r"A[cç][oõ]es|A[cç][aã]o"),
    ("Inervação", r"[IlL]nerva[cç][aã]o"),
    ("Irrigação", r"Irriga[cç][aã]o"),
    ("Comentário", r"[Cc]oment[aá]rio"),
    ("Correlação clínica", r"(?:Correla|Colrela|Conwela)[cç][aã]o cl[ií]nica"),
]
LABEL_RE = re.compile(r"^(" + "|".join(p for _, p in LABELS) + r")\s*:\s*", re.I)
JUNK = re.compile(
    r"^(prancha \d+.*|ver tamb[eé]m.*|.*\bdo at[lf]as\b.*|"
    r"cabe[cç]a e pesco[cç]o|do[rf]so e medula espinal|t[oó]rax|abdome|pelve e per[ií]neo|"
    r"membro (superior|inferior)|o|ob|(?-i:_?[ÉA-Z#]{2,6}#?))$",
    re.I,
)
ITEM = re.compile(rf"^({NUM})\s*\.\s*(.*)$")


def label_name(raw):
    for name, pat in LABELS:
        if re.fullmatch(pat, raw, re.I):
            return name
    return raw


def parse(t):
    lines = [l.strip() for l in t.splitlines() if l.strip()]
    title = []
    i = 0
    while i < len(lines) and not ITEM.match(lines[i]) and not LABEL_RE.match(lines[i]):
        if not JUNK.match(lines[i]):
            title.append(lines[i])
        i += 1
    items = []
    while i < len(lines):
        l = lines[i]
        if LABEL_RE.match(l):
            break
        m = ITEM.match(l)
        if m:
            rest = m.group(2).strip()
            if not rest and i + 1 < len(lines) and not ITEM.match(lines[i + 1]) and not LABEL_RE.match(lines[i + 1]):
                rest = lines[i + 1]
                i += 1
            items.append([to_int(m.group(1)), rest])
        elif items and not JUNK.match(l):
            items[-1][1] += " " + l
        i += 1
    sections = []
    while i < len(lines):
        l = lines[i]
        m = LABEL_RE.match(l)
        if m:
            sections.append([label_name(m.group(1)), l[m.end():]])
        elif sections and not JUNK.match(l):
            # Marcador de lista ("o" sozinho) já caiu no JUNK; o texto segue.
            sections[-1][1] += " " + l
        i += 1
    return " ".join(title), items, sections


out = []
bad = []
for c in index:
    t = texts[c["back_page"]]
    title, items, sections = parse(t)
    manual = FIX.get("cards", {}).get(c["code"])
    if manual and "items" in manual:
        items = [[n + 1, x] for n, x in enumerate(manual["items"])]
    nums = [n for n, _ in items]
    ok = nums == list(range(1, len(nums) + 1)) and len(nums) > 0
    if not ok:
        bad.append((c["code"], nums[:20]))
    MID = re.compile(r"\s(" + "|".join(p for _, p in LABELS) + r")\s*:\s*")
    for it in items:
        m = MID.search(it[1])
        if m:
            sections.insert(0, [label_name(m.group(1)), it[1][m.end():]])
            it[1] = it[1][: m.start()]
    title = fix_text(manual.get("title", title) if manual else title)
    title = re.sub(r"\s*:\s*", ": ", title).strip(" :")
    out.append({
        "code": c["code"],
        "chapter": c["chapter"],
        "front_page": c["front_page"],
        "back_page": c["back_page"],
        "title": title,
        "items": [fix_text(x) for _, x in items],
        "sections": [[k, fix_text(v)] for k, v in sections],
    })

json.dump(out, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(out), "fichas;", len(bad), "com numeração estranha", bad)

rare = Counter()
for c in out:
    blob = " ".join([c["title"], *c["items"], *(v for _, v in c["sections"])])
    for w in re.findall(WORD, blob):
        if vocab[w.lower()] < 2 and len(w) > 3:
            rare[w.lower()] += 1
print(len(rare), "palavras raras")
print(" ".join(sorted(rare)))
