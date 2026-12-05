import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: cartilagem. Escrita a partir do Gartner (cap. 7), com palavras
 * próprias e a página de cada trecho; a lâmina é do TCGA (CC BY 3.0).
 */

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });
const q = (question: string, answer: string, ...src: Provenance[]) => ({ q: question, a: answer, sources: toSourceRefs(src) });

export const histologiaCartilagem: Lesson = {
  areaId: "histologia",
  axisId: "cartilagem",
  lead: "Um conjuntivo especializado de matriz firme e flexível: condrócitos presos em lacunas, sem vasos, nutridos pelo pericôndrio.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-pulmao", why: "Onde a cartilagem some: o bronquíolo" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Células, lacunas e matriz" },
    {
      type: "texto",
      text: "As células da cartilagem, os **condrócitos**, ficam em pequenas cavidades — as **lacunas** — dentro da matriz que elas mesmas secretaram. A cartilagem **não tem vasos sanguíneos, linfáticos nem nervos**: os nutrientes chegam por difusão pela matriz, vindos dos vasos do conjuntivo em volta.",
    },
    {
      type: "texto",
      text: "Um condrócito ainda pode se dividir dentro da lacuna, formando **grupos isógenos** de 2 a 4 ou mais células — o crescimento **intersticial**, por dentro. Na matriz da cartilagem hialina, a faixa em volta de cada lacuna (a **matriz territorial**, ~50 µm) é mais basófila; o resto é a matriz **interterritorial**.",
    },
    fontes(G.cartilagem, G.cartilagemCrescimento, G.cartilagemTipos),
    { type: "secao", title: "O pericôndrio" },
    {
      type: "texto",
      text: "O **pericôndrio** é a bainha de conjuntivo que cobre a maior parte da cartilagem, com duas camadas: a **fibrosa externa** (colágeno tipo I, fibroblastos e vasos) e a **celular interna** (células condrogênicas, que viram condroblastos e fazem a cartilagem crescer pela borda — o crescimento por **aposição**). As superfícies articulares não têm pericôndrio.",
    },
    fontes(G.cartilagem, G.cartilagemCrescimento),
    { type: "secao", title: "Os três tipos" },
    {
      type: "tabela",
      head: ["Tipo", "Matriz", "Pericôndrio", "Onde"],
      rows: [
        ["**Hialina**", "colágeno tipo II, basófila; condrócitos em grupos", "na maioria dos locais", "nariz, laringe, traqueia, brônquios, costelas, superfícies articulares"],
        ["**Elástica**", "colágeno tipo II + fibras elásticas", "presente", "pavilhão da orelha, epiglote, tuba auditiva, cartilagem cuneiforme da laringe"],
        ["**Fibrocartilagem**", "colágeno tipo I, acidófila; condrócitos em fileiras", "ausente", "discos intervertebrais, sínfise púbica, inserção de tendões"],
      ],
    },
    fontes(G.cartilagemTipos),
    {
      type: "texto",
      text: "Na **fibrocartilagem**, o colágeno é do **tipo I**, em feixes grossos, e os condrócitos ficam **em fileiras** entre eles; ela não tem pericôndrio e está sempre junto de conjuntivo denso ou de cartilagem hialina — nos discos intervertebrais, na sínfise púbica e na inserção de tendões.",
    },
    fontes(G.cartilagemTipos),
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "fibrocartilagem" } },
    {
      type: "texto",
      text: "A lâmina abaixo é de uma peça da **laringe ou da faringe**. No HE, a hialina e a elástica se parecem; para ver as fibras elásticas, é preciso uma coloração própria — por isso a lâmina não diz o tipo.",
    },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "cartilagem" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Onde fica o condrócito?", "Numa **lacuna**, dentro da matriz que ele secretou.", G.cartilagem),
        q("Como a cartilagem se nutre, se não tem vasos?", "Por **difusão** pela matriz, a partir dos vasos do **pericôndrio** (ou do líquido sinovial, nas articulações).", G.cartilagem),
        q("O que é um grupo isógeno?", "2 a 4 ou mais condrócitos que vieram da **divisão de um só** — o crescimento intersticial.", G.cartilagemCrescimento),
        q("Quais são as camadas do pericôndrio?", "A **fibrosa externa** e a **celular interna** (condrogênica).", G.cartilagemCrescimento),
        q("Que cartilagem não tem pericôndrio?", "A **fibrocartilagem** (e a cartilagem articular).", G.cartilagemTipos),
      ],
    },
  ],
};
