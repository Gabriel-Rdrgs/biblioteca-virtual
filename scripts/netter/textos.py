"""Extrai o texto de cada página do Netter Flash Cards (o OCR que vem no PDF).

Primeiro passo da cadeia:

    python scripts/netter/textos.py <livro.pdf> textos.json
    python scripts/netter/indice.py textos.json indice.json
    python scripts/netter/versos.py textos.json indice.json \\
        scripts/netter/versos-correcoes.json versos.json [pt.json.gz]
    python scripts/netter/baralhos.py <livro.pdf> versos.json .

`indice.py` acha as 324 fichas (frente = figura, verso = respostas) e confere
com o sumário do livro; `versos.py` lê a lista numerada, os campos e o
comentário, corrigindo o OCR (o que a regra não pega fica em
versos-correcoes.json); `baralhos.py` grava as figuras em storage/flashcards e
os baralhos em src/lib/data/flashcards/netter.json.

Precisa do PyMuPDF. O livro não vai para o repositório.
"""
import json
import sys

import pymupdf

doc = pymupdf.open(sys.argv[1])
json.dump([page.get_text() for page in doc], open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False)
print(len(doc), "páginas")
