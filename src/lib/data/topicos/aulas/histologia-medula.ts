import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: medula espinal e gânglio sensitivo. Escrita a partir do Gartner
 * (cap. 9), com palavras próprias e a página de cada trecho; as lâminas são
 * fotos do Wikimedia Commons (CC BY-SA 3.0).
 */

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });
const q = (question: string, answer: string, ...src: Provenance[]) => ({ q: question, a: answer, sources: toSourceRefs(src) });
const lamina = (ref: string): SummaryBlock => ({ type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref } });

export const histologiaMedulaEspinal: Lesson = {
  areaId: "histologia",
  axisId: "medula-espinal",
  lead: "Na medula, o contrário do encéfalo: a substância branca por fora e a cinzenta por dentro, em forma de H. Fora do SNC, os corpos dos neurônios sensitivos ficam nos gânglios da raiz dorsal.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-nervo-periferico", why: "Para onde vão as fibras: o nervo" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Substância branca e cinzenta" },
    {
      type: "texto",
      text: "No sistema nervoso central não há conjuntivo entre os elementos: só a **substância branca** — fibras, a maioria **mielínicas**, e neuroglia; é branca pela mielina — e a **substância cinzenta** — corpos de neurônios, dendritos, partes amielínicas de axônios e neuroglia. No córtex do cérebro e do cerebelo, a cinzenta fica **por fora**; na **medula espinal** é o inverso: a branca na periferia e a cinzenta por dentro, em forma de **H** no corte transversal.",
    },
    {
      type: "lista",
      items: [
        "**Canal central**: no meio da barra do H, revestido pelo **epêndima** — é a luz do tubo neural original.",
        "**Cornos dorsais (posteriores)**: as barras de cima do H; recebem os prolongamentos centrais dos neurônios sensitivos.",
        "**Cornos ventrais (anteriores)**: as barras de baixo; têm os corpos dos **neurônios motores multipolares**, cujos axônios saem pelas raízes ventrais.",
      ],
    },
    fontes(G.medulaEspinal),
    lamina("medula-espinal"),
    { type: "secao", title: "O gânglio sensitivo" },
    {
      type: "texto",
      text: "**Gânglios** são grupos de corpos de neurônios **fora do SNC**. Os **sensitivos** acompanham os nervos cranianos V, VII, IX e X e cada nervo espinal — nestes, são os **gânglios da raiz dorsal**. Abrigam os corpos dos neurônios **pseudounipolares** (unipolares), cada um envolvido por **células capsulares** cúbicas; em volta delas fica uma **cápsula de conjuntivo** (com células satélites e colágeno). Os prolongamentos centrais seguem para a medula **sem fazer sinapse** no gânglio.",
    },
    fontes(G.ganglioSensitivo, G.ganglioCapsula),
    lamina("ganglio-espinal"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Onde fica a substância cinzenta na medula espinal?", "**Por dentro**, em forma de **H**; a branca fica na periferia.", G.medulaEspinal),
        q("O que há nos cornos ventrais?", "Os corpos dos **neurônios motores multipolares**.", G.medulaEspinal),
        q("O que reveste o canal central?", "O **epêndima**.", G.medulaEspinal),
        q("Que neurônios ficam no gânglio da raiz dorsal?", "Os **sensitivos pseudounipolares**, cada um cercado por **células capsulares** cúbicas.", G.ganglioSensitivo),
        q("Há sinapse no gânglio sensitivo?", "**Não**: os prolongamentos centrais passam direto para o SNC.", G.ganglioCapsula),
      ],
    },
    fontes(G.medulaEspinal, G.ganglioSensitivo, G.ganglioCapsula),
  ],
};
