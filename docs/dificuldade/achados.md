# Achados de qualidade durante a classificação de dificuldade

Ao aplicar a rubrica, cada questão é lida por inteiro (enunciado, opções ou itens, gabarito e
explicação). O que parecer errado ou ambíguo **não é corrigido** aqui (regra 4 do CLAUDE.md): fica
listado com o id, o problema e a fonte a conferir, para o Gabriel decidir.

## Anatomia (122 questões)

Nenhum achado. Gabaritos e explicações conferem com o que as próprias questões citam (Moore). Itens
que dependem de figura (por exemplo, `anat-o44`, afirmação III, "5 é o forame transversário") não
puderam ser conferidos sem a imagem.

## Histologia (79 objetivas)

Nenhum erro de gabarito. Três questões de redação truncada, sem efeito no gabarito (o enunciado
termina em dois-pontos e o comando repete a pergunta):

| Id                       | Problema                                                                                                             | Fonte                       |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| histo-tireoide-02        | Enunciado "a tireoide armazena o hormônio:" seguido do comando "Onde?"                                               | Gartner, tireoide           |
| histo-aorta-03           | Enunciado "São exemplos de artérias elásticas (condutoras):" sem caso, e o comando "Assinale a alternativa correta:" | Gartner, artérias elásticas |
| histo-cortex-cerebral-02 | Enunciado "Sobre a organização do córtex cerebral:" sem conteúdo próprio                                             | Gartner, córtex cerebral    |

## Parasitologia (60 questões)

Nenhum achado: gabaritos e explicações coerentes com o enunciado. Itens que dependem das figuras
(f1 a f22) não puderam ser conferidos sem a imagem.

## IC I (60 questões)

Nenhum achado: gabaritos, explicações e marcos legais citados (Res. CNS 466/2012 e 510/2016, Lei
11.794/2008, Lei 14.874/2024) coerentes entre enunciado e explicação. A `ic-o29` depende dos números
da Figura 8 (30 e 10 infartos em 1.000), que a explicação repete.

## AES 2

Nenhum achado de qualidade nas 60 questões.

## AES 1

Nenhum achado de qualidade nas 155 questões. Três delas (aes1-mem-o14, aes1-mit-o10,
aes1-lis-o07) dependem de qual livro se adota (colesterol, rendimento de ATP, critério do
endossomo tardio); a explicação já diz isso, então não é erro.

## Estações da prova prática

- `seta-g_osso_desgastado`, primeira pergunta: as opções "Canal de Havers" (gabarito) e "Canal de
  Havers (centro do ósteon)" dizem a mesma coisa, então há duas respostas certas. Parece efeito da
  montagem automática dos distratores das estações de seta.
- `seta-moore_145`, pergunta aberta: chama de "lâmina" uma imagem de ultrassonografia, e o modelo de
  resposta fala em "saco coriônico de 3 semanas" enquanto a estação st9, com a mesma figura, diz
  "≈5 semanas de IG" (3 semanas de desenvolvimento correspondem a cerca de 5 de idade gestacional;
  vale deixar a mesma referência nas duas).
