import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aulas: os três tecidos musculares. Cada tema é uma lâmina; os três
 * compartilham a tabela que os compara (Quadro 8.3 do Gartner) — o
 * diagnóstico diferencial da prova prática. Escritas a partir do Gartner,
 * cap. 8, com palavras próprias; figuras recortadas das lâminas (GTEx).
 */

const GTEX: FigureCredit = {
  author: "GTEx Consortium · NCI Imaging Data Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });

const fig = (slug: string, n: number, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/${slug}-${n}.webp`,
  width,
  height,
  caption,
  credit: GTEX,
});

/** Os três lado a lado: o que distingue cada um na lâmina e na função. */
const COMPARACAO: SummaryBlock[] = [
  { type: "secao", title: "Os três músculos lado a lado" },
  {
    type: "tabela",
    head: ["", "Esquelético", "Cardíaco", "Liso"],
    rows: [
      ["**Célula**", "Longa, cilíndrica", "Ramificada", "Fusiforme"],
      ["**Núcleo**", "Muitos, **periféricos**", "Um (ou dois), **central**", "Um, **central**"],
      ["**Estrias** (sarcômeros)", "Sim", "Sim", "**Não**"],
      ["**Junções entre células**", "Não", "**Discos intercalares**", "Nexus (comunicantes)"],
      ["**Conjuntivo**", "Epimísio, perimísio e endomísio", "Bainhas de conjuntivo e endomísio", "Bainhas de conjuntivo e endomísio"],
      ["**Contração**", "Voluntária; tudo ou nada", "Involuntária; rítmica e espontânea", "Involuntária; lenta e vigorosa"],
      ["**Regeneração**", "Sim (células satélites)", "Não", "Sim (mitose)"],
    ],
  },
  fontes(G.quadroMusculos),
];

const perguntasComuns = {
  q: "Na lâmina, como separar os três músculos em uma frase?",
  a: "Estrias com núcleos **periféricos**: esquelético. Estrias com núcleo **central** e células ramificadas: cardíaco. **Sem estrias**, núcleo central em fuso: liso.",
  sources: toSourceRefs([G.quadroMusculos]),
};

export const histologiaMusculoEsqueletico: Lesson = {
  areaId: "histologia",
  axisId: "musculo-esqueletico",
  lead: "Fibras longas e multinucleadas, com os núcleos na borda, organizadas em fascículos por três bainhas de conjuntivo.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-musculo-cardiaco", why: "O outro músculo estriado: núcleo central e discos intercalares" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Três bainhas, do músculo à fibra" },
    {
      type: "texto",
      text: "O músculo inteiro é envolvido pelo **epimísio** (conjuntivo denso não modelado). Do epimísio sai o **perimísio**, menos denso, que envolve cada **fascículo** — um feixe de fibras. Cada fibra, por sua vez, tem o seu **endomísio**: fibras reticulares e uma lâmina externa (basal). Como as bainhas são contínuas entre si e com o **tendão**, a força de cada célula chega ao osso.",
    },
    fig("musculo-esqueletico", 1, 600, 451, "A ~4×, em corte longitudinal: os **fascículos** (vermelho) separados pelo **perimísio**, com **tecido adiposo** entre eles."),
    fontes(G.musculoEnvoltorios),
    { type: "secao", title: "A fibra" },
    {
      type: "texto",
      text: "A fibra muscular esquelética é **uma célula** longa, cilíndrica e **multinucleada**, com os núcleos **na periferia**, logo abaixo da membrana. Pequenas **células satélites**, de núcleo único, ficam em depressões da superfície da fibra e são as células que regeneram o músculo.",
    },
    fig("musculo-esqueletico", 2, 500, 400, "A ~40×: as **estrias** transversais e os **núcleos** alongados na borda das fibras."),
    fontes(G.musculoEnvoltorios, G.musculoCorteTransversal),
    ...COMPARACAO,
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "musculo-esqueletico" } },
    {
      type: "texto",
      text: "Outra lâmina: a parede da **boca**, com o músculo esquelético logo abaixo da mucosa — as fibras aparecem cortadas **de través** (pontos, com os núcleos na borda) e **de comprido** (faixas) no mesmo campo.",
    },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "mucosa-oral" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        {
          q: "Que bainha envolve o fascículo? E cada fibra?",
          a: "O **perimísio** envolve o fascículo; o **endomísio**, cada fibra. O **epimísio** envolve o músculo inteiro.",
          sources: toSourceRefs([G.musculoEnvoltorios]),
        },
        {
          q: "De que é feito o endomísio?",
          a: "De **fibras reticulares** e de uma **lâmina externa** (basal).",
          sources: toSourceRefs([G.musculoEnvoltorios]),
        },
        {
          q: "Onde ficam os núcleos da fibra esquelética?",
          a: "Na **periferia**, logo abaixo da membrana; são muitos por fibra.",
          sources: toSourceRefs([G.musculoEnvoltorios]),
        },
        {
          q: "Quem regenera o músculo esquelético?",
          a: "As **células satélites**, de núcleo único, nas depressões da superfície da fibra.",
          sources: toSourceRefs([G.musculoEnvoltorios, G.quadroMusculos]),
        },
        perguntasComuns,
      ],
    },
  ],
};

export const histologiaMusculoCardiaco: Lesson = {
  areaId: "histologia",
  axisId: "musculo-cardiaco",
  lead: "Células estriadas e ramificadas, com um núcleo central, unidas ponta a ponta pelos discos intercalares.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-musculo-liso", why: "O músculo sem estrias" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Células que se ramificam e se encaixam" },
    {
      type: "texto",
      text: "O cardiomiócito é **estriado** como a fibra esquelética — as bandas A e I e o sarcômero são os mesmos —, mas é uma célula **ramificada**, com **um (ou dois) núcleo central**. As células se unem ponta a ponta pelos **discos intercalares**.",
    },
    fig("musculo-cardiaco", 1, 521, 420, "A ~20×: os **cardiomiócitos** ramificados, com núcleo central, e o **endomísio** claro entre eles."),
    fontes(G.cardiacoDiscos, G.quadroMusculos),
    { type: "secao", title: "O disco intercalar" },
    {
      type: "lista",
      items: [
        "**Partes transversais**: ricas em **zônulas de aderência** e **desmossomos** — prendem uma célula à outra; os filamentos finos se ancoram ali, como num disco Z.",
        "**Partes laterais**: ricas em **junções comunicantes**, que passam a excitação rapidamente de uma célula para a seguinte.",
      ],
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "Por que o coração não regenera como o esquelético",
      text: "O músculo cardíaco **não regenera**: as células não se dividem. Depois de uma lesão (um infarto, por exemplo), fibroblastos invadem a área e formam **tecido conjuntivo fibroso** — uma cicatriz.",
    },
    fontes(G.cardiacoDiscos, G.cardiacoDiagrama, G.cardiacoRegeneracao, G.quadroMusculos),
    ...COMPARACAO,
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "musculo-cardiaco" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        {
          q: "Quantos núcleos tem o cardiomiócito, e onde?",
          a: "**Um (ou dois)**, em posição **central**.",
          sources: toSourceRefs([G.quadroMusculos]),
        },
        {
          q: "O que há nas partes transversais do disco intercalar?",
          a: "**Zônulas de aderência** e **desmossomos**.",
          sources: toSourceRefs([G.cardiacoDiscos]),
        },
        {
          q: "E nas partes laterais?",
          a: "**Junções comunicantes**, que levam a excitação de uma célula à seguinte.",
          sources: toSourceRefs([G.cardiacoDiscos]),
        },
        {
          q: "O músculo cardíaco regenera?",
          a: "**Não**: não tem células satélites nem mitose.",
          sources: toSourceRefs([G.quadroMusculos]),
        },
        perguntasComuns,
      ],
    },
  ],
};

export const histologiaMusculoLiso: Lesson = {
  areaId: "histologia",
  axisId: "musculo-liso",
  lead: "Células fusiformes, sem estrias, com um núcleo central — nas paredes das vísceras ocas e dos vasos.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-musculo-esqueletico", why: "Volte ao estriado esquelético e compare" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Sem estrias" },
    {
      type: "texto",
      text: "As células do músculo liso **não têm estrias** nem túbulos T. São **fusiformes**, com **um núcleo central**. Ficam nas paredes das **vísceras ocas** (o tubo digestório, o trato urinário), dos **vasos**, das vias respiratórias, dos grandes ductos de glândulas e em pequenos feixes da derme.",
    },
    fig("musculo-liso", 1, 561, 441, "A ~4×: a camada muscular do esôfago — **feixes** de músculo liso separados por **septos** de conjuntivo."),
    fontes(G.liso, G.quadroMusculos),
    { type: "secao", title: "Involuntário, em dois tipos" },
    {
      type: "lista",
      items: [
        "É regulado pelo **sistema nervoso autônomo**, por **hormônios** e por condições locais — por isso, **involuntário**.",
        "**Multiunitário**: cada célula tem a sua inervação e se contrai independente das outras.",
        "**Unitário**: as células se unem por **junções comunicantes** e se contraem em conjunto.",
        "A contração é **lenta e vigorosa**, e não é do tipo tudo ou nada; o músculo liso **se regenera** (as células fazem mitose).",
      ],
    },
    fontes(G.liso, G.quadroMusculos),
    ...COMPARACAO,
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "musculo-liso" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        {
          q: "O que falta ao músculo liso que os estriados têm?",
          a: "As **estrias** (sarcômeros em série) e os **túbulos T**.",
          sources: toSourceRefs([G.liso]),
        },
        {
          q: "Qual é a forma da célula e onde fica o núcleo?",
          a: "**Fusiforme**, com **um núcleo central**.",
          sources: toSourceRefs([G.quadroMusculos]),
        },
        {
          q: "Onde há músculo liso no corpo?",
          a: "Nas paredes das **vísceras ocas**, dos **vasos**, das vias respiratórias, dos grandes ductos de glândulas e na **derme**.",
          sources: toSourceRefs([G.liso]),
        },
        {
          q: "Músculo liso multiunitário × unitário.",
          a: "**Multiunitário**: cada célula tem a sua inervação. **Unitário**: células unidas por junções comunicantes, que se contraem juntas.",
          sources: toSourceRefs([G.liso]),
        },
        perguntasComuns,
      ],
    },
  ],
};
