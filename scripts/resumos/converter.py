"""Converte um resumo da turma (PDF impresso pelo Chrome) em blocos nativos do Atlas.

    python scripts/resumos/converter.py RESUMO.pdf SLUG SAIDA.json PASTA_DAS_FIGURAS

Os resumos foram feitos num modelo HTML fixo e impressos em PDF; o HTML não
existe mais. O conversor lê de volta a estrutura pela aparência:

  - os retângulos coloridos dizem o que é cartão (fundo branco, borda de
    cor), caixa de destaque (fundo claro, faixa de cor), tabela (cabeçalho
    de cor, texto branco), etapa e número (caixa clara solta), selo de seção
    e número de passo;
  - o tamanho da letra diz o que é título de seção (13,5), subtítulo (10,6),
    título de cartão (9,4), texto (9,6), célula de tabela (8,5);
  - o texto do corpo usa fontes Type3 sem estilo: negrito e itálico saem da
    imagem da palavra (estilo.py — espessura do traço e inclinação);
  - o que está lado a lado na página vira colunas, cartões ou etapas.

As figuras saem como WebP em PASTA_DAS_FIGURAS (SLUG-fN.webp), para irem ao
mesmo armazenamento privado dos PDFs. Cada resumo convertido é conferido à
mão contra o PDF antes de ir para o app.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import pymupdf as fitz  # noqa: E402
from estilo import render, word_style  # noqa: E402

PDF, SLUG, OUT, FIG_DIR = sys.argv[1], sys.argv[2], Path(sys.argv[3]), Path(sys.argv[4])
FIG_DIR.mkdir(parents=True, exist_ok=True)

GLYPHS = {"★": "conceito", "⚠": "atencao", "◆": "aprofundar", "✎": "memorize", "◉": "clinica", "✱": "conceito",
          "✚": "clinica", "✓": "conceito", "❖": "aprofundar"}
TONE_BY_TITLE = [
    (r"pegadinha|aten[cç][aã]o|cuidado", "atencao"),
    (r"macete|memoriz", "memorize"),
    (r"aprofund", "aprofundar"),
    (r"cl[ií]nic|na imagem|na pr[aá]tica", "clinica"),
    (r"prova", "prova"),
]


# --------------------------------------------------------------------------- cores

def hexc(c):
    return "#%02x%02x%02x" % tuple(int(v * 255) for v in c[:3])


def lum(h):
    r, g, b = (int(h[i:i + 2], 16) for i in (1, 3, 5))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def saturated(h):
    r, g, b = (int(h[i:i + 2], 16) for i in (1, 3, 5))
    return lum(h) < 200 and (max(r, g, b) - min(r, g, b)) > 40


def pale(h):
    return lum(h) > 215 and h not in ("#ffffff",)


# --------------------------------------------------------------------------- linhas

def page_lines(page, img):
    spans = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                if s["text"].strip():
                    spans.append(s)

    def span_of(box):
        cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
        best = None
        for s in spans:
            x0, y0, x1, y1 = s["bbox"]
            if x0 - 0.5 <= cx <= x1 + 0.5 and y0 - 0.5 <= cy <= y1 + 0.5:
                return s
            d = abs((x0 + x1) / 2 - cx) + abs((y0 + y1) / 2 - cy)
            if best is None or d < best[0]:
                best = (d, s)
        return best[1] if best else None

    groups = {}
    for order, w in enumerate(page.get_text("words", sort=False)):
        x0, y0, x1, y1, text, bno, lno, wno = w
        s = span_of((x0, y0, x1, y1))
        if s is None:
            continue
        size = round(s["size"], 1)
        color = "#%06x" % s["color"]
        font = s["font"]
        if font.startswith("Type3"):
            if lum(color) < 120:
                stroke, shear = word_style(img, (x0, y0, x1, y1))
                bold = stroke >= size * 5.0 * 0.135
                italic = shear >= 0.1 and any(c.isalpha() for c in text)
            else:
                bold, italic = False, False
        else:
            bold = bool(s["flags"] & 16) or "Bold" in font or "Semi" in font
            italic = bool(s["flags"] & 2) or "Italic" in font
        groups.setdefault((bno, lno), []).append(
            {"measured": font.startswith("Type3"), "t": text, "x0": x0, "y0": y0, "x1": x1, "y1": y1, "size": size, "color": color,
             "bold": bold, "italic": italic, "i": order})
    lines = []
    for ws in groups.values():
        ws.sort(key=lambda w: w["x0"])
        smooth(ws)
        sizes = [w["size"] for w in ws]
        size = max(set(sizes), key=sizes.count)
        colors = [w["color"] for w in ws]
        color = max(set(colors), key=colors.count)
        lines.append({
            "words": ws, "size": size, "color": color,
            "x0": min(w["x0"] for w in ws), "y0": min(w["y0"] for w in ws),
            "x1": max(w["x1"] for w in ws), "y1": max(w["y1"] for w in ws),
            "plain": " ".join(w["t"] for w in ws),
            "allbold": all(w["bold"] for w in ws),
        })
    # Marcadores desenhados (bolinhas de ~3 pt, não texto) viram "•".
    for d in page.get_drawings():
        r = d["rect"]
        if d.get("fill") and 1.5 <= r.width <= 5.5 and 1.5 <= r.height <= 5.5:
            w = {"t": "•", "x0": r.x0, "y0": r.y0 - 2, "x1": r.x1, "y1": r.y1 + 2, "size": 7.0,
                 "color": hexc(d["fill"]), "bold": False, "italic": False, "i": -1, "measured": False}
            lines.append({"words": [w], "size": 7.0, "color": w["color"], "x0": w["x0"], "y0": w["y0"],
                          "x1": w["x1"], "y1": w["y1"], "plain": "•", "allbold": False})
    lines.sort(key=lambda l: (round(l["y0"]), l["x0"]))
    return attach_bullets(lines)


def letters(t):
    return sum(c.isalpha() for c in t)


def smooth(ws):
    """Símbolo e palavra de uma ou duas letras não têm traço confiável: herdam dos vizinhos.
    "=" e "—" não ficam em negrito sozinhos; "A" maiúsculo não vira itálico; "T." de
    "T. solium" acompanha o nome."""
    for k, w in enumerate(ws):
        if letters(w["t"]) > 2 or not w.get("measured"):
            continue
        prev = ws[k - 1] if k > 0 else None
        nxt = ws[k + 1] if k + 1 < len(ws) else None
        neigh = [n for n in (prev, nxt) if n is not None and letters(n["t"]) > 2]
        if neigh:
            w["bold"] = all(n["bold"] for n in neigh)
            w["italic"] = bool(nxt is not None and letters(nxt["t"]) > 2 and nxt["italic"])
        else:
            w["italic"] = False


def attach_bullets(lines):
    """O "•" às vezes sai numa linha própria: vai para o começo da linha ao lado."""
    out = []
    bullets = [l for l in lines if l["plain"].strip() in ("•", "·")]
    marks = {id(b) for b in bullets}
    used = set()
    for l in lines:
        if id(l) in marks:
            continue
        if l["size"] >= 10 and l["allbold"]:
            # O quadradinho do subtítulo não é marcador de lista.
            for b in bullets:
                if abs((b["y0"] + b["y1"]) / 2 - (l["y0"] + l["y1"]) / 2) < 6 and 0 <= l["x0"] - b["x1"] < 16:
                    used.add(id(b))
            out.append(l)
            continue
        b = next((b for b in bullets if id(b) not in used and abs((b["y0"] + b["y1"]) / 2 - (l["y0"] + l["y1"]) / 2) < 4
                  and 0 <= l["x0"] - b["x1"] < 16), None)
        if b is not None:
            used.add(id(b))
            l = {**l, "words": [{**b["words"][0], "t": "•"}] + l["words"], "plain": "• " + l["plain"], "x0": b["x0"]}
        out.append(l)
    # Marcador que não achou texto ao lado fica (é conteúdo, não decoração).
    # (um ponto desenhado que sobrou é enfeite e sai.)
    out.extend(b for b in bullets if id(b) not in used and b["words"][0].get("i", 0) != -1)
    out.sort(key=lambda l: (round(l["y0"]), l["x0"]))
    return out


def md(words, plain_bold=False):
    """Palavras -> texto com **negrito** e *itálico* (o negrito total do título não marca)."""
    out, run, style = [], [], None
    for w in words:
        st = (w["bold"] and not plain_bold, w["italic"])
        if st != style and run:
            out.append(wrap(" ".join(run), style))
            run = []
        style = st
        run.append(w["t"])
    if run:
        out.append(wrap(" ".join(run), style))
    text = " ".join(out)
    # "**a** **b**" -> "**a b**"; pontuação colada.
    text = re.sub(r"\*\*\s+\*\*", " ", text)
    return text


def wrap(text, style):
    b, i = style
    if b and i:
        return f"***{text}***"
    if b:
        return f"**{text}**"
    if i:
        return f"*{text}*"
    return text


def join_md(lines, plain_bold=False):
    words = [w for l in lines for w in l["words"]]
    return md(words, plain_bold).replace(" ,", ",").replace(" .", ".")


# --------------------------------------------------------------------------- contêineres

def containers(page):
    rects = []
    for d in page.get_drawings():
        f = d.get("fill")
        r = d["rect"]
        if f and r.width > 6 and r.height > 6:
            rects.append({"fill": hexc(f), "x0": r.x0, "y0": r.y0, "x1": r.x1, "y1": r.y1})
    near = lambda a, b, t=4: abs(a - b) <= t
    same = lambda a, b: all(near(a[q], b[q]) for q in ("x0", "y0", "x1", "y1"))
    # Retângulos da mesma caixa (o Chrome desenha fundo, borda e faixa como
    # retângulos sobrepostos): o mais claro é o fundo; o saturado, a cor.
    groups = []
    for r in rects:
        for g in groups:
            if same(g[0], r):
                g.append(r)
                break
        else:
            groups.append([r])
    out = []
    singles = []
    for g in groups:
        fills = {r["fill"] for r in g}
        box = {q: (min if q in ("x0", "y0") else max)(r[q] for r in g) for q in ("x0", "y0", "x1", "y1")}
        w, h = box["x1"] - box["x0"], box["y1"] - box["y0"]
        if len(fills) >= 2 and w > 40 and h > 20:
            inner = max(fills, key=lum)
            accent = next((f for f in fills if saturated(f)), None)
            if inner in ("#ffffff", "#f5f7f9", "#f8fafb", "#fafbfc"):
                out.append({"kind": "card", "accent": accent, **box})
            elif pale(inner):
                out.append({"kind": "callout", "accent": accent, "fill": inner, **box})
            continue
        singles.append(g[0])
    # Cabeçalho de tabela: retângulos de cor lado a lado, na mesma altura.
    heads = [r for r in singles if saturated(r["fill"]) and 12 <= r["y1"] - r["y0"] <= 24 and r["x1"] - r["x0"] > 30]
    rows = {}
    for r in sorted(heads, key=lambda r: (round(r["y0"]), r["x0"])):
        rows.setdefault(round(r["y0"]), []).append(r)
    used = []
    for cells in rows.values():
        cells.sort(key=lambda r: r["x0"])
        contiguous = all(abs(cells[k + 1]["x0"] - cells[k]["x1"]) < 3 for k in range(len(cells) - 1))
        if len(cells) >= 2 and contiguous:
            out.append({"kind": "tablehead", "accent": cells[0]["fill"], "cols": [(c["x0"], c["x1"]) for c in cells],
                        "x0": cells[0]["x0"], "y0": cells[0]["y0"], "x1": cells[-1]["x1"], "y1": cells[0]["y1"]})
            used.extend(cells)
    # Soltos: selo de seção, número (cheio ou em caixinha), caixa clara, panorama.
    for r in singles:
        if r in used:
            continue
        w, h = r["x1"] - r["x0"], r["y1"] - r["y0"]
        geo = {q: r[q] for q in ("x0", "y0", "x1", "y1")}
        if saturated(r["fill"]) and h <= 18 and 18 < w <= 160:
            out.append({"kind": "tag", "accent": r["fill"], **geo})
        elif h <= 16 and w <= 16:
            out.append({"kind": "badge", "accent": r["fill"], **geo})
        elif pale(r["fill"]) and r["fill"] not in ("#f5f7f9",) and w > 60 and h > 25:
            out.append({"kind": "box", "fill": r["fill"], **geo})
        elif r["fill"] == "#f5f7f9" and w > 150 and h > 25 and r["y0"] < 200 and page.number == 0:
            out.append({"kind": "panorama", **geo})
    return out


def inside(line, box, pad=1.5):
    cx = (line["x0"] + line["x1"]) / 2
    cy = (line["y0"] + line["y1"]) / 2
    return box["x0"] - pad <= cx <= box["x1"] + pad and box["y0"] - pad <= cy <= box["y1"] + pad


def area(b):
    return (b["x1"] - b["x0"]) * (b["y1"] - b["y0"])


# --------------------------------------------------------------------------- figuras

FIG_COUNT = [0]


def save_figure(page, bbox):
    FIG_COUNT[0] += 1
    name = f"{SLUG}-f{FIG_COUNT[0]}.webp"
    pix = page.get_pixmap(matrix=fitz.Matrix(2.5, 2.5), clip=fitz.Rect(bbox))
    tmp = FIG_DIR / (name + ".png")
    pix.save(tmp)
    try:
        from PIL import Image
        im = Image.open(tmp)
        im.save(FIG_DIR / name, "WEBP", quality=82, method=6)
        tmp.unlink()
    except ImportError:
        name = name.replace(".webp", ".png")
        tmp.rename(FIG_DIR / name)
    return {"src": f"/api/resumos/{name}", "width": pix.width, "height": pix.height}


# --------------------------------------------------------------------------- conteúdo

def caps(l):
    letters = [c for c in l["plain"] if c.isalpha()]
    return letters and all(c.isupper() for c in letters)


def content_blocks(lines, page, badges=(), images=(), inner=()):
    """Linhas de um contêiner (ou de uma coluna livre) -> blocos."""
    # O número dentro de cada selo (passo ou legenda) diz a ordem.
    for b in badges:
        if "n" not in b:
            digit = next((l for l in lines if inside(l, b, 2) and re.fullmatch(r"\d{1,2}", l["plain"].strip())), None)
            b["n"] = int(digit["plain"]) if digit else 0
    lines = [l for l in lines if not (re.fullmatch(r"\d{1,2}", l["plain"].strip()) and any(inside(l, b, 2) for b in badges))]
    items = [("line", l["y0"], l) for l in lines]
    items += [("image", b["y0"], b) for b in images]
    items += [("inner", c["y0"], c) for c in inner]
    items.sort(key=lambda it: (round(it[1]), it[2]["x0"]))
    blocks, para, lst, steps = [], [], None, None
    ordered = False
    fig_last = None

    def flush_para():
        nonlocal para
        if para:
            blocks.append({"type": "texto", "text": join_md(para)})
            para = []

    def flush_list():
        nonlocal lst, ordered
        if lst:
            blocks.append({"type": "lista", "items": [join_md(it) for it in lst], **({"ordered": True} if ordered else {})})
            lst = None
            ordered = False

    def flush_steps():
        nonlocal steps
        if steps:
            steps.sort(key=lambda s: s[0])
            blocks.append({"type": "fluxo", "steps": [join_md(it) for _, it in steps]})
            steps = None

    def flush():
        flush_para(); flush_list(); flush_steps()

    prev = None
    for kind, _, it in items:
        if kind == "image":
            flush()
            fig = save_figure(page, (it["x0"], it["y0"], it["x1"], it["y1"]))
            blocks.append({"type": "figura", **fig})
            fig_last = (blocks[-1], it)
            prev = None
            continue
        if kind == "inner":
            flush()
            blocks.extend(it["blocks"])
            prev = None
            continue
        l = it
        text = l["plain"]
        # Legenda: o texto pequeno logo abaixo da figura, na largura dela.
        if fig_last is not None:
            fb, fbox = fig_last
            if l["size"] < 9 and 0 <= l["y0"] - fbox["y1"] < 30 and fbox["x0"] - 40 <= (l["x0"] + l["x1"]) / 2 <= fbox["x1"] + 40:
                fb["caption"] = (fb.get("caption", "") + " " + join_md([l])).strip()
                fbox = dict(fbox)
                fbox["y1"] = l["y1"]
                fig_last = (fb, fbox)
                continue
            fig_last = None
        # Número de passo: a linha começa ao lado de um selo numerado.
        badge = next((b for b in badges if abs((b["y0"] + b["y1"]) / 2 - (l["y0"] + l["y1"]) / 2) < 6
                      and b["x1"] <= l["x0"] + 2 and l["x0"] - b["x1"] < 20), None)
        first_word = l["words"][0] if l["words"] else None
        if badge is None and first_word and re.fullmatch(r"\d{1,2}", first_word["t"]):
            hit = next((b for b in badges if b["x0"] - 2 <= (first_word["x0"] + first_word["x1"]) / 2 <= b["x1"] + 2
                        and b["y0"] - 2 <= (first_word["y0"] + first_word["y1"]) / 2 <= b["y1"] + 2), None)
            if hit is not None:
                badge = {**hit, "n": int(first_word["t"])}
                l = {**l, "words": l["words"][1:], "plain": l["plain"].split(" ", 1)[-1],
                     "x0": l["words"][1]["x0"] if len(l["words"]) > 1 else l["x0"]}
        if badge is not None:
            flush_para(); flush_list()
            steps = steps or []
            steps.append((badge.get("n", 0) or len(steps) + 1, [l]))
            prev = l
            continue
        if steps and prev is not None and abs(l["x0"] - prev["x0"]) < 3 and l["y0"] - prev["y1"] < l["size"]:
            steps[-1][1].append(l)
            prev = l
            continue
        flush_steps()
        num = re.match(r"^(\d{1,2})[.)]\s", text)
        if num:
            flush_para()
            if lst and not ordered:
                flush_list()
            lst = lst or []
            ordered = True
            first = dict(l)
            first["words"] = l["words"][1:] if l["words"] and re.fullmatch(r"\d{1,2}[.)]", l["words"][0]["t"]) else l["words"]
            lst.append([first])
            prev = l
            continue
        if text.startswith("•") or text.startswith("· "):
            flush_para()
            if lst and ordered:
                flush_list()
            lst = lst or []
            first = dict(l)
            first["words"] = [w for w in l["words"] if w["t"] not in ("•", "·")] or l["words"]
            lst.append([first])
            prev = l
            continue
        if lst and prev is not None and l["x0"] > lst[-1][0]["x0"] - 6 and l["y0"] - prev["y1"] < l["size"] * 0.9:
            lst[-1].append(l)
            prev = l
            continue
        flush_list()
        if l["size"] >= 10 and l["allbold"]:
            flush()
            blocks.append({"type": "subsecao", "title": join_md([l], plain_bold=True), "color": l["color"]})
            prev = None
            continue
        if para and prev is not None and (l["y0"] - prev["y1"] > l["size"] * 0.9 or abs(l["x0"] - para[0]["x0"]) > 4):
            flush_para()
        para.append(l)
        prev = l
    flush()
    return blocks


def merge_titles(lines):
    """O título de seção pode vir em blocos lado a lado (o nome científico em
    itálico quebra à parte, num bloco flexível): a ordem de desenho do PDF, que
    é a do HTML, devolve a frase certa."""
    words = sorted((w for l in lines for w in l["words"]), key=lambda w: w["i"])
    text = md(words, plain_bold=True)
    return text.replace(" ,", ",").replace(" .", ".").replace("( ", "(").replace(" )", ")")


# --------------------------------------------------------------------------- página

def page_elements(page, img):
    lines = page_lines(page, img)
    # Fora: rodapé (5,2), o texto branco do cabeçalho em imagem da página 1.
    lines = [l for l in lines if l["size"] > 6]
    imgs = [{"x0": i["bbox"][0], "y0": i["bbox"][1], "x1": i["bbox"][2], "y1": i["bbox"][3]}
            for i in page.get_image_info()]
    banner = None
    if page.number == 0 and imgs and imgs[0]["y0"] < 60 and imgs[0]["x1"] - imgs[0]["x0"] > 400:
        banner = imgs.pop(0)
        lines = [l for l in lines if not inside(l, banner, 4)]
    conts = containers(page)
    els = []
    taken = set()
    boxes_all = [c for c in conts if c["kind"] in ("card", "callout", "box", "panorama", "tablehead")]
    in_box = lambda l: any(inside(l, c, 2) for c in boxes_all)
    is_glyph = lambda l: l["plain"].strip() in GLYPHS or l["plain"].strip() in ("➜", "→", "•")

    def take(pred):
        got = [l for l in lines if id(l) not in taken and pred(l)]
        for l in got:
            taken.add(id(l))
        return got

    # Selos de seção: o texto branco do selo e o título 13,5 ao lado.
    for c in [c for c in conts if c["kind"] == "tag"]:
        tag_lines = take(lambda l: inside(l, c, 3) and l["color"] == "#ffffff")
        if not tag_lines:
            continue
        title = take(lambda l: l["size"] >= 12 and l["y0"] < c["y1"] + 30 and l["y1"] > c["y0"] - 30 and l["x0"] > c["x1"] - 2
                     and not in_box(l) and not is_glyph(l))
        els.append({"kind": "section", "x0": c["x0"], "y0": min([c["y0"]] + [l["y0"] for l in title]),
                    "x1": 560, "y1": max([c["y1"]] + [l["y1"] for l in title]),
                    "block": {"type": "secao", "title": merge_titles(title) if title else join_md(tag_lines),
                              "eyebrow": " ".join(l["plain"] for l in tag_lines).title() if title else None,
                              "color": title[0]["color"] if title else c["accent"]}})
    # Títulos de seção sem selo (13,5).
    for l in [l for l in lines if id(l) not in taken and l["size"] >= 12 and not in_box(l) and not is_glyph(l)]:
        same = take(lambda m: m["size"] >= 12 and abs(m["y0"] - l["y0"]) < 40 and m["color"] == l["color"]
                    and not in_box(m) and not is_glyph(m))
        if same:
            els.append({"kind": "section", "x0": min(m["x0"] for m in same), "y0": min(m["y0"] for m in same),
                        "x1": 560, "y1": max(m["y1"] for m in same),
                        "block": {"type": "secao", "title": merge_titles(same), "color": l["color"]}})
    # Panorama (página 1): o que a aula cobre, por matéria.
    pano = [c for c in conts if c["kind"] == "panorama"]
    if pano:
        items = []
        for c in sorted(pano, key=lambda c: c["x0"]):
            ls = take(lambda l: inside(l, c))
            eyebrow = [l for l in ls if caps(l) and l["size"] < 8]
            rest = [l for l in ls if l not in eyebrow]
            items.append({"eyebrow": " ".join(l["plain"] for l in eyebrow).title(), "title": join_md(rest, True),
                          "color": eyebrow[0]["color"] if eyebrow else "#16222b"})
        els.append({"kind": "panorama", "x0": min(c["x0"] for c in pano), "y0": min(c["y0"] for c in pano),
                    "x1": max(c["x1"] for c in pano), "y1": max(c["y1"] for c in pano),
                    "block": {"type": "panorama", "items": items}})
    # Tabelas.
    for c in [c for c in conts if c["kind"] == "tablehead"]:
        head_lines = take(lambda l: inside(l, c, 2))
        cols = c["cols"]
        head = [join_md([l for l in head_lines if x0 - 2 <= (l["x0"] + l["x1"]) / 2 <= x1 + 2], True) for x0, x1 in cols]
        body = take(lambda l: l["y0"] > c["y1"] - 1 and l["x0"] >= c["x0"] - 2 and l["x1"] <= c["x1"] + 4 and l["size"] < 9.2
                    and not any(inside(l, o) for o in conts if o["kind"] in ("card", "callout") and o is not c))
        rows = table_rows(body, cols, c["y1"])
        # Linhas da tabela que passaram do fim dela voltam para o resto da página.
        last = rows[-1]["y1"] if rows else c["y1"]
        for l in body:
            if l["y0"] > last + 1:
                taken.discard(id(l))
        els.append({"kind": "table", "x0": c["x0"], "y0": c["y0"], "x1": c["x1"], "y1": last,
                    "cols": cols, "block": {"type": "tabela", "head": head,
                                            "rows": [r["cells"] for r in rows], "color": c["accent"]}})
    # Contêineres (do menor para o maior: o de dentro vira bloco do de fora).
    boxes = sorted([c for c in conts if c["kind"] in ("card", "callout", "box")], key=area)
    badges = [c for c in conts if c["kind"] == "badge"]
    done = []
    for c in boxes:
        ls = take(lambda l: inside(l, c))
        ims = [i for i in imgs if inside(i, c, 2)]
        for i in ims:
            imgs.remove(i)
        inner = [d for d in done if d["x0"] >= c["x0"] - 2 and d["x1"] <= c["x1"] + 2 and d["y0"] >= c["y0"] - 2 and d["y1"] <= c["y1"] + 2]
        for d in inner:
            done.remove(d)
            els.remove(d)
        block = container_block(c, ls, page, badges, ims, inner)
        if block is None:
            continue
        el = {"kind": c["kind"], **{q: c[q] for q in ("x0", "y0", "x1", "y1")}, "block": block}
        done.append(el)
        els.append(el)
    # Figuras soltas.
    for i in imgs:
        # A legenda: o texto pequeno logo abaixo, centrado na largura da figura (pode ser mais larga que ela).
        cap = take(lambda l: l["y0"] >= i["y1"] - 1 and l["y0"] - i["y1"] < 30 and l["size"] < 9
                   and i["x0"] - 40 <= (l["x0"] + l["x1"]) / 2 <= i["x1"] + 40)
        fig = save_figure(page, (i["x0"], i["y0"], i["x1"], i["y1"]))
        els.append({"kind": "figure", **i, "block": {"type": "figura", **fig,
                                                      **({"caption": join_md(cap)} if cap else {})}})
    # Texto livre, em colunas quando há duas lado a lado (setas soltas entre etapas ficam de fora).
    free = [l for l in lines if id(l) not in taken and l["plain"].strip() not in ("➜", "→", "➔", "›", "»")]
    for group in free_groups(free):
        blocks = content_blocks(group, page, badges)
        small = all(l["size"] < 8.6 for l in group)
        if small and len(blocks) == 1 and blocks[0]["type"] == "texto" and re.match(r"^\*?Figuras?:", group[0]["plain"]):
            blocks = [{"type": "rodape", "text": blocks[0]["text"]}]
        els.append({"kind": "free", "x0": min(l["x0"] for l in group), "y0": min(l["y0"] for l in group),
                    "x1": max(l["x1"] for l in group), "y1": max(l["y1"] for l in group), "blocks": blocks})
    return els


def table_rows(body, cols, top):
    body = sorted(body, key=lambda l: (round(l["y0"]), l["x0"]))
    rows = []
    for l in body:
        if rows and l["y0"] - rows[-1]["last"] < 15:
            row = rows[-1]
        else:
            if rows and l["y0"] - rows[-1]["y1"] > 30:
                break
            row = {"lines": [], "y0": l["y0"], "y1": l["y1"], "last": l["y0"]}
            rows.append(row)
        row["lines"].append(l)
        row["y1"] = max(row["y1"], l["y1"])
        row["last"] = max(row["last"], l["y0"])
    out = []
    for r in rows:
        cells = []
        for x0, x1 in cols:
            ls = [l for l in r["lines"] if x0 - 3 <= l["x0"] < x1 - 3]
            cells.append(join_md(ls))
        out.append({"cells": cells, "y1": r["y1"]})
    return out


def free_groups(lines):
    """Texto livre em grupos: blocos verticais e, dentro deles, a coluna da esquerda e a da direita."""
    if not lines:
        return []
    lines = sorted(lines, key=lambda l: (round(l["y0"]), l["x0"]))
    bands, cur = [], [lines[0]]
    for l in lines[1:]:
        if l["y0"] - max(m["y1"] for m in cur) > 14:
            bands.append(cur)
            cur = []
        cur.append(l)
    bands.append(cur)
    out = []
    for band in bands:
        left = [l for l in band if l["x0"] < 290]
        right = [l for l in band if l["x0"] >= 290]
        if left and right and min(l["y0"] for l in right) < max(l["y1"] for l in left) and max(l["x1"] for l in left) < 300:
            out.extend([left, right])
        else:
            out.append(band)
    return out


def container_block(c, ls, page, badges, ims, inner):
    ls = sorted(ls, key=lambda l: (round(l["y0"]), l["x0"]))
    inner_blocks = [{"x0": d["x0"], "y0": d["y0"], "blocks": [d["block"]] if "block" in d else d["blocks"]} for d in inner]
    if c["kind"] == "callout":
        glyph = next((l for l in ls if l["plain"].strip() in GLYPHS), None)
        rest = [l for l in ls if l is not glyph]
        title_lines = [l for l in rest if caps(l) and l["size"] < 8.2]
        body = [l for l in rest if l not in title_lines]
        title = " ".join(l["plain"] for l in title_lines)
        tone = GLYPHS.get(glyph["plain"].strip()) if glyph else None
        for pat, t in TONE_BY_TITLE:
            if not tone and re.search(pat, title, re.I):
                tone = t
        text_blocks = content_blocks(body, page, badges, ims, inner_blocks)
        text = "\n\n".join(b["text"] for b in text_blocks if b["type"] == "texto")
        others = [b for b in text_blocks if b["type"] != "texto"]
        block = {"type": "destaque", "tone": tone or "prova", "title": title.capitalize() if title else "",
                 "text": text, "color": c["accent"]}
        return {"type": "grupo", "blocks": [block] + others} if others else block
    if c["kind"] == "box" and ls and ls[0]["plain"].strip()[:1] in GLYPHS:
        glyph = ls[0]["plain"].strip()[:1]
        first = dict(ls[0])
        first["words"] = [w for w in ls[0]["words"] if w["t"] != glyph]
        return {"type": "destaque", "tone": GLYPHS[glyph], "title": "", "text": join_md([first] + ls[1:])}
    if c["kind"] == "box" and not ls and not ims and not inner:
        return None
    if c["kind"] == "box":
        big = [l for l in ls if l["size"] >= 14]
        if big:
            return {"type": "numero", "value": " ".join(l["plain"] for l in big),
                    "label": join_md([l for l in ls if l not in big])}
        head = ls[0] if ls and ls[0]["allbold"] else None
        return {"type": "etapa", "title": join_md([head], True) if head else "",
                "text": join_md([l for l in ls if l is not head])}
    # Cartão: o título é a primeira linha em negrito e cor.
    head = []
    for l in ls:
        if l["allbold"] and lum(l["color"]) < 170 and l["color"] not in ("#16222b",) and l["size"] >= 9:
            if not head or l["y0"] - head[-1]["y1"] < 4:
                head.append(l)
                continue
        break
    body = [l for l in ls if l not in head]
    return {"type": "cartao", "title": join_md(head, True) if head else "", "color": c["accent"],
            "blocks": content_blocks(body, page, badges, ims, inner_blocks)}


# --------------------------------------------------------------------------- montagem

def to_blocks(els):
    els = sorted(els, key=lambda e: (round(e["y0"]), e["x0"]))
    rows = []
    for e in els:
        for row in rows:
            top = max(r["y0"] for r in row)
            bot = min(r["y1"] for r in row)
            ov = min(bot, e["y1"]) - max(top, e["y0"])
            if ov > 0.25 * min(e["y1"] - e["y0"], bot - top) and not any(r["x0"] < e["x1"] - 5 and e["x0"] < r["x1"] - 5 for r in row):
                row.append(e)
                break
        else:
            rows.append([e])
    out = []
    for row in rows:
        row.sort(key=lambda e: e["x0"])
        blocks_of = lambda e: e["blocks"] if "blocks" in e else [e["block"]]
        if len(row) == 1:
            out.extend(blocks_of(row[0]))
            continue
        kinds = {b["type"] for e in row for b in blocks_of(e)}
        flat = [b for e in row for b in blocks_of(e)]
        if kinds == {"cartao"}:
            out.append({"type": "cartoes", "items": flat})
        elif kinds == {"etapa"}:
            out.append({"type": "etapas", "items": flat})
        elif kinds == {"numero"}:
            out.append({"type": "numeros", "items": flat})
        else:
            out.append({"type": "colunas", "columns": [blocks_of(e) for e in row]})
    return out


def unwrap(blocks):
    """Cartão/etapa/número/grupo isolados viram blocos que o app conhece."""
    out = []
    for b in blocks:
        t = b["type"]
        if t == "cartao":
            out.append({"type": "cartoes", "items": [b]})
        elif t == "etapa":
            out.append({"type": "etapas", "items": [b]})
        elif t == "numero":
            out.append({"type": "numeros", "items": [b]})
        elif t == "grupo":
            out.extend(unwrap(b["blocks"]))
        elif t == "colunas":
            out.append({"type": "colunas", "columns": [unwrap(c) for c in b["columns"]]})
        elif t == "cartoes":
            out.append({"type": "cartoes", "items": [{**i, "blocks": unwrap(i.get("blocks", []))} for i in b["items"]]})
        else:
            out.append(b)
    return out


def merge_tables(blocks):
    """Tabela que continua na página seguinte (o Chrome repete o cabeçalho) vira uma só."""
    out = []
    for b in blocks:
        prev = out[-1] if out else None
        if b["type"] == "tabela" and prev and prev["type"] == "tabela" and prev["head"] == b["head"]:
            prev["rows"].extend(b["rows"])
            continue
        out.append(b)
    return out


def main():
    doc = fitz.open(PDF)
    blocks = []
    for page in doc:
        img = render(page, fitz)
        blocks.extend(to_blocks(page_elements(page, img)))
    blocks = merge_tables(unwrap(blocks))
    OUT.write_text(json.dumps({"slug": SLUG, "pages": doc.page_count, "blocks": blocks}, ensure_ascii=False, indent=1) + "\n",
                   encoding="utf8", newline="\n")
    print(f"{SLUG}: {len(blocks)} blocos, {FIG_COUNT[0]} figuras -> {OUT}")


if __name__ == "__main__":
    main()
