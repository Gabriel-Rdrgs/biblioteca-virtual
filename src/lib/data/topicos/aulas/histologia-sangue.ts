import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: o esfregaço de sangue. Escrita a partir do Gartner (cap. 10), com
 * palavras próprias e a página de cada trecho; a figura é recortada da
 * lâmina (Cancer Moonshot Biobank, IDC, CC BY 4.0).
 */

const CMB: FigureCredit = {
  author: "Cancer Moonshot Biobank (NCI) · NCI Imaging Data Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });
const fig = (n: number, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/esfregaco-sangue-${n}.webp`,
  width,
  height,
  caption,
  credit: CMB,
});
const q = (question: string, answer: string, ...src: Provenance[]) => ({ q: question, a: answer, sources: toSourceRefs(src) });

export const histologiaEsfregacoSangue: Lesson = {
  areaId: "histologia",
  axisId: "esfregaco-sangue",
  lead: "Uma gota de sangue espalhada na lâmina e corada: hemácias sem núcleo, cinco tipos de leucócitos e as plaquetas.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-arteria-muscular", why: "O vaso por onde o sangue corre" }],
  sources: G,
  blocks: [
    { type: "secao", title: "O sangue e o esfregaço" },
    {
      type: "texto",
      text: "O sangue é um **tecido conjuntivo especializado**: os **elementos figurados** — hemácias, leucócitos e plaquetas — ficam suspensos num componente fluido, o **plasma**, que faz o papel da matriz extracelular.",
    },
    {
      type: "texto",
      text: "Para ver essas células ao microscópio óptico, espalha-se uma gota de sangue numa lâmina, deixa-se secar ao ar e cora-se com misturas derivadas da técnica de **Romanovsky** — hoje, quase sempre as modificações de **Wright** ou de **Giemsa**. O **azul de metileno** cora em azul os componentes ácidos; a **eosina**, em rosa os básicos; os **azures** (do azul de metileno oxidado) dão um tom azul-avermelhado. É pelas cores que se reconhece cada célula.",
    },
    fontes(G.sangueTecido, G.sangueEsfregaco),
    { type: "secao", title: "Hemácias e plaquetas" },
    {
      type: "lista",
      items: [
        "**Hemácia** (eritrócito): disco **bicôncavo** de **7,5 µm**, sem núcleo e sem organelas — por isso o centro mais claro. No Giemsa ou no Wright fica **rosa-salmão**. Vive cerca de **120 dias**.",
        "**Plaqueta**: fragmento de célula, **sem núcleo**, de **2 a 4 µm**, que vem dos megacariócitos da medula. Tem uma borda clara (**hialômero**) e um centro mais escuro e granuloso (**granulômero**).",
      ],
    },
    fontes(G.hemacias, G.hemaciasCor, G.plaquetas),
    { type: "secao", title: "Os cinco leucócitos" },
    {
      type: "texto",
      text: "Os leucócitos são bem menos numerosos que as hemácias e usam o sangue só como transporte: o trabalho é feito no tecido conjuntivo. Dividem-se pelos **grânulos específicos** do citoplasma: os **granulócitos** (neutrófilo, eosinófilo, basófilo) têm; os **agranulócitos** (linfócito, monócito) não.",
    },
    {
      type: "tabela",
      head: ["Célula", "No esfregaço", "Núcleo", "Citoplasma", "% dos leucócitos"],
      rows: [
        ["**Neutrófilo**", "9–12 µm", "3 a 4 lóbulos ligados por pontes finas", "grânulos pequenos, rosa-claros", "60–70%"],
        ["**Eosinófilo**", "10–14 µm", "2 lóbulos (em salsicha)", "grânulos grandes, rosa-escuros", "2–4%"],
        ["**Basófilo**", "8–10 µm", "em S, escondido pelos grânulos", "grânulos escuros a pretos", "< 1%"],
        ["**Linfócito**", "8–10 µm (o pequeno)", "redondo, denso, ocupa quase a célula toda", "uma faixa fina azul-clara", "20–25%"],
        ["**Monócito**", "12–15 µm, o maior", "grande, em rim, excêntrico", "cinza-azulado, com vacúolos", "3–8%"],
      ],
    },
    fig(1, 800, 600, "A ~40×: hemácias rosadas, sem núcleo, um **neutrófilo** (no centro, núcleo em lóbulos) e um **linfócito** (embaixo, à direita, núcleo redondo e denso)."),
    fontes(G.leucocitos, G.quadroLeucocitos, G.eosinofilos, G.basofilos, G.monocitosLinfocitos),
    {
      type: "texto",
      text: "Na lâmina, procure primeiro um leucócito no meio das hemácias e olhe o **núcleo**: vários lóbulos é neutrófilo; dois lóbulos com grânulos rosa-escuros, eosinófilo; um núcleo redondo que quase enche a célula, linfócito; um núcleo grande em rim numa célula grande, monócito.",
    },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "esfregaco-sangue" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Por que a hemácia não tem núcleo?", "Os precursores expulsam o **núcleo e as organelas** antes de entrar na circulação.", G.hemaciasCor),
        q("Qual é o leucócito mais numeroso? E o maior?", "O mais numeroso é o **neutrófilo** (60–70%); o maior é o **monócito** (12–15 µm).", G.leucocitos, G.monocitosLinfocitos),
        q("Como diferenciar o eosinófilo do neutrófilo?", "Eosinófilo: núcleo **bilobulado** e grânulos **grandes, rosa-escuros**. Neutrófilo: **3–4 lóbulos** e grânulos pequenos, rosa-claros.", G.eosinofilos, G.leucocitos),
        q("O que são o hialômero e o granulômero?", "As duas regiões da **plaqueta**: a borda clara e o centro granuloso.", G.plaquetas),
        q("O que acontece com o monócito quando sai do sangue?", "Migra para o conjuntivo e vira **macrófago**.", G.monocitosLinfocitos),
      ],
    },
    fontes(G.sangueTecido, G.hemacias, G.hemaciasCor, G.leucocitos, G.quadroLeucocitos, G.eosinofilos, G.basofilos, G.monocitosLinfocitos, G.plaquetas),
  ],
};
