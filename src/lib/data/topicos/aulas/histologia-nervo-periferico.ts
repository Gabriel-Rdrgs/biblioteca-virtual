import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: o nervo periférico.
 *
 * A ideia central é uma só: o nervo é um feixe de feixes, e cada nível tem
 * a sua bainha — o nervo inteiro (epineuro), o fascículo (perineuro), a fibra
 * (endoneuro). Depois, a fibra por dentro (a mielina da célula de Schwann, os
 * nódulos) e por que isso acelera o impulso. Fecha com o que procurar na
 * lâmina. Escrita a partir do Gartner, com palavras próprias; cada trecho
 * termina com as páginas. As figuras são recortes da própria lâmina do
 * microscópio (GTEx, CC BY 4.0).
 */

const GTEX: FigureCredit = {
  author: "GTEx Consortium · NCI Imaging Data Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });

const fig = (n: number, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/nervo-periferico-${n}.webp`,
  width,
  height,
  caption,
  credit: GTEX,
});

export const histologiaNervoPeriferico: Lesson = {
  areaId: "histologia",
  axisId: "nervo-periferico",
  lead: "Um feixe de feixes: o nervo inteiro, o fascículo e a fibra, cada um com a sua bainha de conjuntivo. Depois, a mielina por dentro e por que ela acelera o impulso.",
  reviewStatus: "ok",
  next: [
    {
      kind: "topico",
      slug: "anatomia-plexo-braquial-nervos-ms",
      why: "Os nervos do membro superior, um por um, com o trajeto no corpo 3D",
    },
  ],
  sources: G,
  blocks: [
    { type: "secao", title: "Um feixe de feixes" },
    {
      type: "texto",
      text: "O nervo periférico é um conjunto de **fibras nervosas** (axônios) agrupadas em feixes — os **fascículos** — e mantidas por três envoltórios de tecido conjuntivo. Em geral, cada fascículo, grande ou pequeno, leva fibras **sensitivas e motoras**.",
    },
    fig(
      1,
      627,
      506,
      "O nervo tibial em corte transversal, no aumento panorâmico: os **fascículos** (arroxeados) dentro do **epineuro** (rosa), com **tecido adiposo** na periferia.",
    ),
    {
      type: "tabela",
      head: ["Bainha", "Envolve", "Do que é feita", "Na lâmina (HE)"],
      rows: [
        [
          "**Epineuro**",
          "O nervo inteiro",
          "Conjuntivo **denso não modelado**, com fibras elásticas grossas",
          "Rosa intenso, entre e em volta dos fascículos",
        ],
        [
          "**Perineuro**",
          "Cada fascículo",
          "Conjuntivo denso, mais delgado; por dentro, **células epitelioides** unidas por **zônulas de oclusão**",
          "Bainha fina, em lamelas, bem na borda do fascículo",
        ],
        [
          "**Endoneuro**",
          "Cada fibra",
          "Conjuntivo **frouxo**: fibras reticulares, fibroblastos, macrófagos, capilares, mastócitos",
          "O delicado conjuntivo entre as fibras, dentro do fascículo",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "A barreira do perineuro",
      text: "As camadas de células epitelioides do perineuro, unidas por **zônulas de oclusão** e com lâmina basal, **isolam o ambiente neural**: as fibras e o endoneuro ficam num compartimento à parte, o que ajuda a regular o microambiente da fibra.",
    },
    {
      type: "texto",
      text: "O epineuro é mais espesso onde continua com a **dura-máter**, na saída dos nervos, e vai afinando à medida que o nervo se ramifica, até desaparecer. As suas fibras colágenas se orientam de modo a proteger o nervo do **estiramento**.",
    },
    fontes(G.nervosPerifericos, G.endoneuro),
    fig(
      2,
      650,
      476,
      "A ~10×: dois fascículos, cada um com o **perineuro** em lamelas concêntricas, separados pelo **epineuro**, com pequenos vasos.",
    ),

    { type: "secao", title: "A fibra por dentro" },
    {
      type: "texto",
      text: "No sistema nervoso periférico, quem faz a mielina é a **célula de Schwann**: a mielina é o próprio **plasmalema** dela, enrolado várias vezes em volta do axônio (no SNC, esse papel é do oligodendrócito).",
    },
    {
      type: "lista",
      items: [
        "**Nódulo de Ranvier**: a interrupção regular da mielina, onde o axônio fica exposto — o limite entre a bainha de duas células de Schwann.",
        "**Segmento internodal**: o trecho mielinizado por uma só célula de Schwann, de **200 a 1.000 µm**.",
        "**Lâmina basal**: cobre cada célula de Schwann e mergulha no nódulo; depois de uma lesão, guia o axônio que se regenera.",
      ],
    },
    fontes(G.schwann, G.ranvier),
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Por que a mielina sai pálida no HE",
      text: "Na mielina, o **lipídio** pesa cerca de **4 vezes** mais que a proteína — e o processamento de rotina extrai lipídio (é o mesmo motivo de o adipócito aparecer vazio). Por isso, em corte transversal, cada fibra mielínica aparece como um **círculo claro** com o axônio no centro.",
    },
    fontes(G.membranaLipidios, G.adiposoExtraido),
    fig(
      3,
      420,
      300,
      "A ~40×: as **fibras mielínicas** em corte transversal — perfis claros e redondos, com o axônio no centro — e os núcleos achatados entre elas.",
    ),

    { type: "secao", title: "Por que a mielina acelera" },
    {
      type: "texto",
      text: "Na fibra mielínica, os canais de **Na⁺** sensíveis à voltagem se concentram nos **nódulos**, e a mielina impede a saída de íons no internódulo. A despolarização só acontece de nódulo em nódulo: o impulso **salta** — é a **condução saltatória**. Na fibra amielínica, os canais se espalham por todo o axônio e a condução é **contínua**, mais lenta e mais cara em energia.",
    },
    {
      type: "numeros",
      items: [
        { value: "0,5–2 m/s", label: "fibras finas **amielínicas**" },
        { value: "15–120 m/s", label: "fibras fortemente **mielinizadas**" },
      ],
    },
    fontes(G.conducao),

    { type: "secao", title: "Na lâmina" },
    {
      type: "lista",
      items: [
        "A **4×**: compartimentos arredondados (os fascículos), cada um com a **própria bainha**, num conjuntivo rosa (o epineuro).",
        "A **10×**: o **perineuro** como uma faixa fina em lamelas, bem na borda de cada fascículo.",
        "A **40×**: dentro do fascículo, os **círculos claros** com um ponto no centro — as fibras mielínicas.",
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Não confundir",
      text: "**Músculo liso**: células fusiformes com núcleo central, sem fascículos com perineuro nem os perfis claros da mielina. **Tendão**: feixes paralelos de colágeno com fibroblastos achatados, sem axônios.",
    },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "nervo-periferico" } },

    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        {
          q: "Quais são as três bainhas do nervo, e o que cada uma envolve?",
          a: "**Epineuro**: o nervo inteiro. **Perineuro**: cada fascículo. **Endoneuro**: cada fibra.",
          sources: toSourceRefs([G.nervosPerifericos, G.endoneuro]),
        },
        {
          q: "O que faz do perineuro uma barreira?",
          a: "As camadas de **células epitelioides** unidas por **zônulas de oclusão**, com lâmina basal, que isolam o ambiente neural.",
          sources: toSourceRefs([G.nervosPerifericos]),
        },
        {
          q: "Quem forma a mielina no SNP, e o que ela é?",
          a: "A **célula de Schwann**; a mielina é o **plasmalema** dela, enrolado em várias voltas em torno do axônio.",
          sources: toSourceRefs([G.schwann]),
        },
        {
          q: "O que é o nódulo de Ranvier, e quanto mede o internódulo?",
          a: "A interrupção da mielina entre **duas células de Schwann**; o segmento internodal mede de **200 a 1.000 µm**.",
          sources: toSourceRefs([G.schwann, G.ranvier]),
        },
        {
          q: "Por que a fibra mielínica conduz mais rápido?",
          a: "Os canais de **Na⁺** se concentram nos nódulos e a mielina impede a saída de íons no internódulo: o impulso **salta** de nódulo em nódulo (15–120 m/s, contra 0,5–2 m/s nas amielínicas finas).",
          sources: toSourceRefs([G.conducao]),
        },
        {
          q: "Por que a mielina aparece pálida no HE?",
          a: "Porque é muito rica em **lipídio**, e o processamento de rotina extrai lipídio — como no adipócito, que aparece vazio.",
          sources: toSourceRefs([G.membranaLipidios, G.adiposoExtraido]),
        },
      ],
    },
  ],
};
