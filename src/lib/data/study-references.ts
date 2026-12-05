/**
 * Onde estudar cada eixo: o livro, a seção e a página.
 *
 * Nada aqui foi inventado. As páginas de Parasitologia Contemporânea vêm
 * do sumário navegável do próprio PDF; as do Moore, do índice de seções
 * extraído do arquivo — o livro não traz sumário navegável, e o número
 * impresso na página não coincide com o do PDF, então a página citada é
 * sempre a do arquivo, que é a que o leitor abre.
 *
 * `page` é a página do PDF. Quando a edição do arquivo mudar, estes
 * números mudam junto: por isso cada entrada diz de onde saiu.
 */

export interface StudyReference {
  /** Eixo do banco de questões a que esta leitura responde. */
  readonly axisId: string;
  readonly areaId: string;
  /** Id do livro no catálogo. */
  readonly bookId: string;
  /** Como a seção se chama no livro. */
  readonly section: string;
  /** Página do PDF, não a impressa. */
  readonly page: number;
  /** Capítulo, quando o livro os numera. */
  readonly chapter?: string;
}

const MOORE = "moore-anatomia-clinica";
const FERREIRA = "parasitologia-contemporanea";
/**
 * Lippert, Cinesiologia Clínica e Anatomia: o arquivo da biblioteca é a 5ª
 * edição (2013), escaneada; a página citada é a do PDF (a impressa é 7 a menos).
 */
const LIPPERT = "cinesiologia-clinica-e-anatomia";

export const studyReferences: readonly StudyReference[] = [
  // ------------------------------------------------------------ anatomia
  {
    axisId: "referenciais",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Terminologia anatômica",
    page: 36,
  },
  {
    axisId: "referenciais",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Posição anatômica e planos anatômicos",
    page: 37,
  },
  {
    axisId: "osteologia-geral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Sistema esquelético",
    page: 53,
  },
  {
    axisId: "osteologia-geral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Classificação dos ossos",
    page: 55,
  },
  {
    axisId: "osteologia-geral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Desenvolvimento ósseo",
    page: 58,
  },
  {
    axisId: "cranio",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Crânio",
    page: 1126,
    chapter: "8 — Cabeça",
  },
  {
    axisId: "cranio",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Vista lateral do crânio",
    page: 1133,
    chapter: "8 — Cabeça",
  },
  {
    axisId: "contracao",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Tecido muscular e sistema muscular",
    page: 68,
  },
  {
    axisId: "contracao",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Contração dos músculos",
    page: 72,
  },
  {
    axisId: "miologia",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Músculos da face e do couro cabeludo",
    page: 1155,
    chapter: "8 — Cabeça",
  },
  {
    axisId: "miologia",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Músculos da mastigação",
    page: 1242,
    chapter: "8 — Cabeça",
  },
  {
    axisId: "miologia",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Região esternocleidomastóidea",
    page: 1332,
    chapter: "9 — Pescoço",
  },
  {
    axisId: "coluna",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Considerações gerais sobre o dorso e a coluna vertebral",
    page: 128,
    chapter: "2 — Dorso",
  },
  {
    axisId: "coluna",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Vértebras",
    page: 132,
    chapter: "2 — Dorso",
  },
  {
    axisId: "dorso",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Músculos do dorso",
    page: 184,
    chapter: "2 — Dorso",
  },
  {
    axisId: "dorso",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Músculos próprios do dorso",
    page: 185,
    chapter: "2 — Dorso",
  },
  {
    axisId: "parede-abdominal",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Parede anterolateral do abdome",
    page: 587,
    chapter: "5 — Abdome",
  },
  {
    axisId: "parede-abdominal",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Bainha do músculo reto do abdome, linha alba e umbigo",
    page: 594,
    chapter: "5 — Abdome",
  },
  {
    axisId: "assoalho-pelvico",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Assoalho pélvico",
    page: 786,
    chapter: "6 — Pelve e Períneo",
  },
  {
    axisId: "assoalho-pelvico",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Períneo",
    page: 859,
    chapter: "6 — Pelve e Períneo",
  },

  // N2: artrologia, membros e prática articular (páginas conferidas no texto do arquivo).
  {
    axisId: "artrologia-geral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Articulações",
    page: 64,
    chapter: "1 — Visão Geral e Conceitos Básicos",
  },
  {
    axisId: "artrologia-geral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Anatomia clínica: Articulações",
    page: 67,
    chapter: "1 — Visão Geral e Conceitos Básicos",
  },
  {
    axisId: "esqueleto-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Ossos do membro superior",
    page: 232,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "esqueleto-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Anatomia clínica: Ossos do membro superior",
    page: 244,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "articulacoes-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Articulações do membro superior",
    page: 379,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "articulacoes-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Anatomia clínica: Articulações do membro superior",
    page: 405,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "miologia-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Músculos do braço",
    page: 302,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "miologia-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Antebraço",
    page: 319,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "miologia-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Mão: fáscia, compartimentos e músculos",
    page: 355,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "plexo-braquial-nervos-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Plexo braquial",
    page: 291,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "plexo-braquial-nervos-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Anatomia clínica: Axila (lesões do plexo braquial)",
    page: 298,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "irrigacao-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Axila: artéria axilar (Quadro 3.7) e anastomoses periescapulares",
    page: 287,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "irrigacao-ms",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Braço: artéria braquial e seus ramos",
    page: 308,
    chapter: "3 — Membro Superior",
  },
  {
    axisId: "esqueleto-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Ossos do membro inferior",
    page: 918,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "esqueleto-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Anatomia clínica: Ossos do membro inferior",
    page: 934,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "articulacoes-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Articulações do membro inferior",
    page: 1056,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "articulacoes-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Anatomia clínica: Articulações do membro inferior",
    page: 1092,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "miologia-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Músculos anteriores da coxa",
    page: 964,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "miologia-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Regiões glútea e femoral posterior",
    page: 984,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "miologia-mi",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Fossa poplítea e perna",
    page: 1009,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "nervos-mi-plexo-lombossacral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Nervos periféricos do membro inferior",
    page: 954,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "nervos-mi-plexo-lombossacral",
    areaId: "anatomia",
    bookId: MOORE,
    section: "Estruturas neurovasculares das regiões glútea e femoral posterior",
    page: 998,
    chapter: "7 — Membro Inferior",
  },
  {
    axisId: "pratica-articular",
    areaId: "anatomia",
    bookId: LIPPERT,
    section: "Sistema articular — Planos e eixos",
    page: 29,
    chapter: "3",
  },
  {
    axisId: "pratica-articular",
    areaId: "anatomia",
    bookId: LIPPERT,
    section: "Graus de liberdade e termos de doenças comuns",
    page: 30,
    chapter: "3",
  },
  // ------------------------------------------------------- histologia
  {
    axisId: "nervo-periferico",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Nervos periféricos",
    page: 166,
    chapter: "9",
  },
  ...(["musculo-esqueletico", "musculo-cardiaco", "musculo-liso"] as const).map((axisId) => ({
    axisId,
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Comparação entre os três tipos de músculo (Quadro 8.3)",
    page: 149,
    chapter: "8",
  })),
  {
    axisId: "esofago",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Esôfago",
    page: 310,
    chapter: "17",
  },
  {
    axisId: "pele",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Pele: epiderme e derme",
    page: 264,
    chapter: "14",
  },
  {
    axisId: "bexiga",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Epitélio de transição",
    page: 73,
    chapter: "5",
  },
  {
    axisId: "aorta",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Artérias elásticas",
    page: 209,
    chapter: "11",
  },
  {
    axisId: "tecido-adiposo",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Tecido adiposo",
    page: 94,
    chapter: "6",
  },
  {
    axisId: "pulmao",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Alvéolos",
    page: 291,
    chapter: "15",
  },
  {
    axisId: "cortex-cerebral",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Córtex cerebral",
    page: 176,
    chapter: "9",
  },
  {
    axisId: "cerebelo",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Córtex cerebelar",
    page: 177,
    chapter: "9",
  },
  {
    axisId: "arteria-muscular",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Túnicas da parede dos vasos",
    page: 207,
    chapter: "11",
  },
  {
    axisId: "glandula-salivar",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Glândulas salivares",
    page: 334,
    chapter: "18",
  },
  {
    axisId: "tireoide",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Glândula tireoide",
    page: 252,
    chapter: "13",
  },
  {
    axisId: "colon",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Intestino grosso — cólon",
    page: 330,
    chapter: "17",
  },
  {
    axisId: "esfregaco-sangue",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Sangue: hemácias, leucócitos e plaquetas",
    page: 181,
    chapter: "10",
  },
  {
    axisId: "cartilagem",
    areaId: "histologia",
    bookId: "gartner-tratado-de-histologia",
    section: "Cartilagem: hialina, elástica e fibrocartilagem",
    page: 106,
    chapter: "7",
  },
  // ------------------------------------------------------- parasitologia
  {
    axisId: "introducao",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Introdução à Parasitologia",
    page: 27,
    chapter: "1",
  },
  {
    axisId: "giardia-amebiase",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Os Protozoários Intestinais Clássicos",
    page: 329,
    chapter: "8",
  },
  {
    axisId: "malaria-chagas",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Os Plasmódios e a Malária",
    page: 88,
    chapter: "3",
  },
  {
    axisId: "malaria-chagas",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Trypanosoma cruzi e a Doença de Chagas",
    page: 188,
    chapter: "5",
  },
  {
    axisId: "leishmania-toxo",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Toxoplasma gondii e a Toxoplasmose",
    page: 147,
    chapter: "4",
  },
  {
    axisId: "leishmania-toxo",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "O Gênero Leishmania e as Leishmanioses",
    page: 291,
    chapter: "7",
  },
  {
    axisId: "tricomoniase",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Trichomonas vaginalis e a Tricomoníase",
    page: 487,
    chapter: "12",
  },
  {
    axisId: "tenia",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Os Cestoides",
    page: 751,
    chapter: "18",
  },
  {
    axisId: "esquistossomose",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Trematódeos | Schistosoma mansoni e Fasciola hepatica",
    page: 662,
    chapter: "16",
  },
  {
    axisId: "larva-migrans",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Larva migrans Visceral e Cutânea",
    page: 580,
    chapter: "14",
  },
  {
    axisId: "ascaris-enterobius",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Os Nematódeos Intestinais",
    page: 509,
    chapter: "13",
  },
  {
    axisId: "ancilostoma-strongyloides",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Os Nematódeos Intestinais",
    page: 509,
    chapter: "13",
  },
  {
    axisId: "ancilostoma-strongyloides",
    areaId: "parasitologia",
    bookId: FERREIRA,
    section: "Diagnóstico Parasitológico",
    page: 899,
    chapter: "20",
  },
];

/** As leituras de um eixo, na ordem em que estão aqui. */
export function referencesForAxis(axisId: string): readonly StudyReference[] {
  return studyReferences.filter((reference) => reference.axisId === axisId);
}

/** O link que abre o livro na página certa. */
export function readerHref(reference: StudyReference): string {
  return `/livros/${reference.bookId}/ler?pagina=${reference.page}`;
}
