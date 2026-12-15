import type { SusBox, SusFigure, SusTone } from "./esquemas-sus";

/**
 * Os quadros feitos de dados da aula de osteologia (anatomia, MAC I): a
 * ossificação endocondral em etapas, o ciclo de remodelação, as fases da
 * consolidação da fratura e a homeostase do cálcio.
 *
 * Usam o mesmo motor de caixas e setas dos quadros de IESCG I
 * (domain/esquemas-sus e components/topics/esquemas-sus): o mesmo dado gera o
 * desenho e a descrição para quem não vê a imagem. Cada rótulo vem das páginas
 * lidas para a aula — Gartner, cap. 7 (PDF pp. 113–127), Junqueira, cap. 8
 * (PDF pp. 192–194) e Moore, cap. 1 (PDF pp. 58–62) —, com palavras próprias.
 * Os dois desenhos de forma (o osso longo em corte e o compacto × esponjoso)
 * ficam em components/topics/esquemas-osso.
 */

const box = (
  id: string,
  col: number,
  row: number,
  tone: SusTone,
  title: string,
  lines: readonly string[] = [],
  span = 1,
): SusBox => ({ id, col, row, tone, title, lines, span });

export const OSSO_FIGURES = {
  // Gartner, Quadro 7.3 e pp. 119–122; Moore pp. 58–60 (centros e linha epifisial).
  "osso-endocondral": {
    type: "grade",
    title: "Esquema da ossificação endocondral de um osso longo, em seis etapas",
    heading: "ossificação endocondral: do molde de cartilagem ao osso adulto",
    cols: 3,
    rows: 2,
    rowH: 112,
    boxes: [
      box("molde", 0, 0, "sage", "1. Molde de cartilagem", [
        "cartilagem hialina em miniatura;",
        "no meio, os condrócitos",
        "hipertrofiam e a matriz",
        "se calcifica",
      ]),
      box("colar", 1, 0, "primary", "2. Colar ósseo", [
        "o pericôndrio ganha vasos e",
        "vira periósteo; osteoblastos",
        "fazem um colar em volta da",
        "diáfise (intramembranosa)",
      ]),
      box("broto", 2, 0, "danger", "3. Centro primário", [
        "condrócitos sem nutrição morrem;",
        "o broto periosteal (vasos e",
        "células osteogênicas) entra",
        "pelo colar: forma-se a diáfise",
      ]),
      box("cavidade", 2, 1, "primary", "4. Cavidade medular", [
        "osso é depositado sobre a",
        "cartilagem calcificada, e os",
        "osteoclastos o reabsorvem:",
        "a cavidade se alarga",
      ]),
      box("secundario", 1, 1, "gold", "5. Centros secundários", [
        "nas epífises, quase sempre",
        "depois do nascimento, sem",
        "colar ósseo; entre epífise e",
        "diáfise fica a lâmina epifisial",
      ]),
      box("adulto", 0, 1, "sage", "6. Fim do crescimento", [
        "a lâmina vira osso (sinostose):",
        "linha epifisial no RX; só a",
        "cartilagem articular fica",
        "para a vida toda",
      ]),
    ],
    arrows: [
      ["molde", "colar"],
      ["colar", "broto"],
      ["broto", "cavidade"],
      ["cavidade", "secundario"],
      ["secundario", "adulto"],
    ],
    notes: ["o calcâneo é o único osso curto com centro secundário de ossificação"],
  },

  // Gartner pp. 113–115 (osteoclasto, borda ondulada, zona clara) e p. 123
  // (cavidades de absorção, novos sistemas de Havers, acoplamento).
  "osso-remodelacao": {
    type: "grade",
    title: "Esquema do ciclo de remodelação de um sistema de Havers e de quem o controla",
    heading: "remodelação: a reabsorção vem antes, a formação vem depois",
    cols: 3,
    rows: 3,
    rowH: 112,
    rowHeights: [112, 112, 98],
    boxes: [
      box("velho", 0, 0, "sage", "1. Ósteon velho", [
        "seus osteócitos morrem;",
        "precursores da medula se",
        "fundem em osteoclastos",
        "multinucleados",
      ]),
      box("reabsorve", 1, 0, "danger", "2. Reabsorção", [
        "a zona clara veda o espaço;",
        "a borda ondulada solta H⁺",
        "(dissolve o mineral) e enzimas",
        "(digerem o colágeno)",
      ]),
      box("cavidade", 2, 0, "danger", "3. Cavidade de absorção", [
        "a depressão rasa é a lacuna",
        "de Howship; o túnel cresce e",
        "vasos o invadem; aí a",
        "reabsorção para",
      ]),
      box("forma", 2, 1, "primary", "4. Formação", [
        "osteoblastos depositam lamelas",
        "concêntricas em volta do vaso:",
        "primeiro o osteoide, matriz",
        "ainda não calcificada",
      ]),
      box("mineraliza", 1, 1, "primary", "5. Mineralização", [
        "o osteoide se calcifica; o",
        "osteoblasto preso na matriz",
        "vira osteócito, na lacuna,",
        "unido aos outros por canalículos",
      ]),
      box("novo", 0, 1, "sage", "6. Novo ósteon", [
        "restos dos ósteons antigos",
        "ficam entre os novos:",
        "lamelas intersticiais",
      ]),
      box("pth", 0, 2, "gold", "PTH", [
        "age no osteoblasto, que solta",
        "OPGL e fator estimulante",
        "→ mais osteoclastos",
      ]),
      box("calcitonina", 1, 2, "gold", "Calcitonina", [
        "age no receptor do osteoclasto",
        "e inibe a reabsorção",
      ]),
      box("estrogeno", 2, 2, "gold", "Estrógeno", [
        "ativa o osteoblasto a fazer",
        "matriz; na menopausa cai e a",
        "reabsorção passa a formação",
      ]),
    ],
    arrows: [
      ["velho", "reabsorve"],
      ["reabsorve", "cavidade"],
      ["cavidade", "forma"],
      ["forma", "mineraliza"],
      ["mineraliza", "novo"],
    ],
    notes: ["acoplamento: a reabsorção é seguida de formação, a vida toda"],
  },

  // Gartner pp. 124–125 (reparo); Junqueira p. 192; Moore p. 62 (redução, calo, criança).
  "osso-consolidacao": {
    type: "grade",
    title: "Esquema das fases da consolidação de uma fratura",
    heading: "consolidação da fratura: do coágulo ao osso lamelar",
    cols: 3,
    rows: 2,
    rowH: 112,
    boxes: [
      box("hematoma", 0, 0, "danger", "1. Hematoma", [
        "vasos rompidos: coágulo; sem",
        "sangue, os osteócitos das",
        "pontas morrem (lacunas vazias)",
      ]),
      box("granulacao", 1, 0, "accent", "2. Tecido de granulação", [
        "capilares e fibroblastos",
        "invadem o coágulo; macrófagos",
        "removem restos de células",
        "e de matriz",
      ]),
      box("proliferacao", 2, 0, "primary", "3. Proliferação (48 h)", [
        "periósteo e endósteo",
        "multiplicam as células",
        "osteoprogenitoras: um colar",
        "em volta da fratura",
      ]),
      box("mole", 2, 1, "sage", "4. Calo mole", [
        "longe dos capilares, com pouco",
        "O₂, as células viram cartilagem",
        "(calo externo); por dentro, calo",
        "trabecular em ~1 semana",
      ]),
      box("duro", 1, 1, "gold", "5. Calo duro (ósseo)", [
        "a cartilagem calcifica e vira",
        "osso primário (endocondral);",
        "junto às pontas, osso direto",
        "(intramembranoso)",
      ]),
      box("remodela", 0, 1, "primary", "6. Remodelação (meses)", [
        "osso primário → lamelar,",
        "guiado pelas cargas; o calo",
        "é reabsorvido e não fica",
        "cicatriz",
      ]),
    ],
    arrows: [
      ["hematoma", "granulacao"],
      ["granulacao", "proliferacao"],
      ["proliferacao", "mole"],
      ["mole", "duro"],
      ["duro", "remodela"],
    ],
    notes: [
      "antes de tudo, a redução: as pontas voltam à posição normal",
      "no osso em crescimento, a consolidação é mais rápida",
    ],
  },

  // Gartner p. 125 (calcemia, PTH, OPGL, calcitonina, ósteons jovens) e p. 126
  // (vitamina D); Junqueira pp. 192–193 (fosfato renal, vitamina D).
  "osso-calcio": {
    type: "grade",
    title: "Esquema da homeostase do cálcio entre sangue, osso, rim e intestino",
    heading: "o osso guarda 99% do cálcio do corpo e o empresta ao sangue",
    cols: 3,
    rows: 3,
    rowH: 98,
    rowHeights: [98, 98, 84],
    boxes: [
      box("cai", 0, 0, "danger", "Ca²⁺ do sangue cai", ["o normal fica entre", "9 e 11 mg/dL"]),
      box("pth", 1, 0, "gold", "Paratireoide: PTH", [
        "as células da paratireoide",
        "sentem o cálcio baixo",
        "e secretam o PTH",
      ]),
      box("osteoblasto", 2, 0, "primary", "Osteoblasto", [
        "tem o receptor do PTH: para",
        "de fazer matriz e libera OPGL",
        "e fator estimulante",
      ]),
      box("osteoclasto", 2, 1, "danger", "Osteoclastos reabsorvem", [
        "o mineral sai da matriz:",
        "Ca²⁺ e fosfato vão ao",
        "sangue (dos ósteons jovens)",
      ]),
      box("rim", 1, 1, "accent", "Rim", [
        "o PTH aumenta a excreção",
        "de fosfato: o fosfato do",
        "sangue não sobe",
      ]),
      box("normal", 0, 1, "sage", "Ca²⁺ volta ao normal", [
        "sobe o cálcio, sem",
        "acumular fosfato",
      ]),
      box(
        "calcitonina",
        0,
        2,
        "gold",
        "Ca²⁺ alto: calcitonina",
        ["células parafoliculares da tireoide", "→ receptor do osteoclasto: inibe"],
        2,
      ),
      box("vitd", 2, 2, "sage", "Vitamina D", ["absorção intestinal de", "Ca²⁺ e de fosfato"]),
    ],
    arrows: [
      ["cai", "pth"],
      ["pth", "osteoblasto"],
      ["osteoblasto", "osteoclasto"],
      ["pth", "rim"],
      ["osteoclasto", "rim"],
      ["rim", "normal"],
    ],
  },
} as const satisfies Record<string, SusFigure>;

export type OssoFigureKind = keyof typeof OSSO_FIGURES;

export const OSSO_FIGURE_KINDS = Object.keys(OSSO_FIGURES) as [OssoFigureKind, ...OssoFigureKind[]];

export function isOssoFigureKind(kind: string): kind is OssoFigureKind {
  return (OSSO_FIGURE_KINDS as readonly string[]).includes(kind);
}
