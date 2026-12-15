import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock, TopicFigure } from "@/lib/domain/topic-types";
import { gartner } from "../../questions/histologia-fontes";
import { corpo3d } from "./util";

/**
 * Aula: osteologia e remodelação óssea — o osso como órgão vivo.
 *
 * Quatro livros da bibliografia, reescritos com palavras próprias e com a
 * página do PDF da biblioteca em cada trecho: o capítulo 1 do Moore (o
 * sistema esquelético e a anatomia clínica dos ossos) e as correlações dos
 * capítulos 3 e 7 (escafoide, colo do fêmur); o capítulo 7 do Gartner e o 8
 * do Junqueira (células, ossificação, remodelação, cálcio e hormônios); e o
 * capítulo 2 do Lippert (composição, tipos, acidentes, epífises de pressão e
 * de tração, patologias comuns). A ideia central: o osso é tecido vivo, que
 * se forma, se mede pela carga e se refaz — e quase toda a clínica dos ossos
 * sai daí.
 *
 * Dois nomes não aparecem nas páginas lidas e ficam por decisão do Gabriel,
 * com a fonte apontando a página que descreve o fenômeno: "lei de Wolff"
 * (osso que se adapta à carga: Gartner, p. 111 e 123; Junqueira, p. 192;
 * Moore, p. 62) e "calo mole / calo duro" (o calo cartilaginoso e o ósseo do
 * reparo: Gartner, p. 124–125; Junqueira, p. 192). A ativação renal da
 * vitamina D (Guyton) não entrou: o livro não estava disponível.
 *
 * As imagens não acrescentam fato: renders do atlas 3D (Z-Anatomy, CC BY-SA
 * 4.0) gerados por tools/render-osteologia.mjs, os esquemas próprios
 * (components/topics/esquemas-osso e domain/esquemas-osso) e o corpo 3D. As
 * figuras dos livros ficam só apontadas, com número e página, nas fontes.
 */

const moore = (chapter: string, section: string, page: number, locator?: string): Provenance => ({
  book: "moore-anatomia-clinica",
  chapter,
  section,
  page,
  ...(locator ? { locator } : {}),
});

/** Junqueira, 10ª ed.: `page` é a do PDF; a impressa é a do PDF menos 44. */
const junqueira = (section: string, page: number, locator?: string): Provenance => ({
  book: "histologia-basica-junqueira",
  chapter: "8 — Tecido ósseo",
  section,
  page,
  printedPage: String(page - 44),
  ...(locator ? { locator } : {}),
});

/** Lippert, 5ª ed.: `page` é a do PDF; a impressa é a do PDF menos 7. */
const lippert = (section: string, page: number, locator?: string): Provenance => ({
  book: "cinesiologia-clinica-e-anatomia",
  chapter: "2 — Sistema esquelético",
  section,
  page,
  printedPage: String(page - 7),
  ...(locator ? { locator } : {}),
});

const OSSO = "7 — Cartilagem e osso";

export const OSTEOLOGIA_SRC = {
  // Moore, cap. 1 — Visão geral e conceitos básicos (PDF).
  esqueleto: moore("1", "Sistema esquelético — esqueleto axial e apendicular", 53, "Figura 1.11"),
  cartilagemOsso: moore("1", "Sistema esquelético — cartilagem e ossos", 54),
  compacto: moore("1", "Ossos — osso compacto e esponjoso", 54, "Figura 1.12"),
  compactoDiafise: moore("1", "Ossos — osso compacto e esponjoso", 55),
  classificacao: moore("1", "Classificação dos ossos", 55),
  acidentes: moore("1", "Acidentes e formações ósseas", 56, "Figura 1.13"),
  acidentesTermos: moore("1", "Acidentes e formações ósseas", 58),
  desenvolvimento: moore("1", "Desenvolvimento dos ossos", 58),
  centros: moore("1", "Desenvolvimento dos ossos", 59, "Figura 1.14"),
  fusao: moore("1", "Desenvolvimento dos ossos; vascularização dos ossos", 60),
  inervacao: moore("1", "Vascularização e inervação dos ossos", 61, "Figura 1.15"),
  acessorios: moore("1", "Anatomia clínica — ossos acessórios", 61),
  alteracoes: moore("1", "Anatomia clínica — alterações ósseas e fraturas", 62, "Figura B1.3"),
  puncao: moore("1", "Anatomia clínica — punção do esterno; idade óssea", 63),
  epifises: moore(
    "1",
    "Anatomia clínica — deslocamento das epífises; necrose avascular",
    64,
    "Figura B1.5",
  ),
  // Moore, caps. 3 e 7 — as correlações de necrose avascular.
  escafoide: moore("3", "Anatomia clínica — fratura do escafoide", 246),
  escafoideIrrigacao: moore("3", "Anatomia clínica — fratura do escafoide e irrigação", 431),
  intraossea: moore("7", "Anatomia clínica — infusão intraóssea na tíbia", 942),
  coloFemur: moore("7", "Anatomia clínica — fraturas do colo do fêmur", 1093),
  cabecaFemurCrianca: moore("7", "Anatomia clínica — necrose da cabeça do fêmur em crianças", 1094),
  // Gartner, cap. 7 (a impressa é a do PDF menos 1).
  gFuncoes: gartner(OSSO, "Osso — funções; pressão e tração", 111, 110),
  gOsteoblastos: gartner(OSSO, "Células osteoprogenitoras e osteoblastos", 112, 111),
  gOsteocitos: gartner(OSSO, "Osteoblastos e osteócitos; o PTH e o OPGL", 113, 112),
  gOsteoclastos: gartner(OSSO, "Osteoclastos", 114, 113),
  gReabsorcao: gartner(OSSO, "Osteoclastos — reabsorção; classificação dos ossos", 115, 114),
  gEstrutura: gartner(
    OSSO,
    "Estrutura macroscópica; medula; diáfise e epífises",
    116,
    115,
    "Fig. 7.10",
  ),
  gPeriosteo: gartner(OSSO, "Periósteo e endósteo; osso primário e secundário", 117, 116),
  gIntramembranosa: gartner(OSSO, "Histogênese — ossificação intramembranosa", 118, 117),
  gEndocondral: gartner(OSSO, "Ossificação endocondral", 120, 119, "Quadro 7.3"),
  gPlaca: gartner(OSSO, "Placa epifisária — zonas", 122, 121),
  gRemodelacao: gartner(OSSO, "Calcificação e remodelação óssea", 123, 122),
  gReparo: gartner(OSSO, "Reparo ósseo", 124, 123),
  gCalcio: gartner(OSSO, "Reparo ósseo; histofisiologia — cálcio e hormônios", 125, 124),
  gOsteoporose: gartner(
    OSSO,
    "Hormônios; osteoporose; efeitos nutricionais",
    126,
    125,
    "Quadro 7.4",
  ),
  gOsteomalacia: gartner(OSSO, "Osteomalácia e escorbuto", 127, 126),
  // Junqueira, cap. 8.
  jFuncoes: junqueira("Funções e componentes do tecido ósseo", 180),
  jCelulas: junqueira("Células — osteócitos e osteoblastos", 181, "Figura 8.3"),
  jOsteoclastos: junqueira("Osteoclastos; matriz óssea", 182),
  jPeriosteo: junqueira("Periósteo e endósteo; tipos de tecido ósseo", 184),
  jMedula: junqueira("Tecido ósseo primário e secundário; medula", 185),
  jCrescimento: junqueira("Crescimento, remodelação e reparação das fraturas", 192),
  jMetabolico: junqueira("Papel metabólico; deficiências nutricionais; osteoporose", 193),
  jHormonios: junqueira("Hormônios que atuam nos ossos; tumores", 194),
  // Lippert, cap. 2.
  lFuncoes: lippert("Funções, composição e estrutura do osso", 19),
  lEpifises: lippert("Estrutura do osso; epífises de pressão e de tração", 20, "Figura 2.5"),
  lTipos: lippert("Tipos de ossos", 21, "Figura 2.6"),
  lAcidentes: lippert("Tipos de ossos; acidentes ósseos", 22, "Tabelas 2.2 e 2.3"),
  lPatologias: lippert("Patologias esqueléticas comuns", 23),
} as const;

const S = OSTEOLOGIA_SRC;

/** O crédito dos renders do atlas 3D. */
const Z_ANATOMY = {
  author: "Z-Anatomy (Gauthier Kervyn e colaboradores, sobre a BodyParts3D)",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

/** Uma foto do atlas 3D (tools/render-osteologia.mjs). */
const oss = (name: string, caption: string): TopicFigure => ({
  src: `/api/flashcards/figuras/anat3d-oss-${name}.jpg`,
  width: 1000,
  height: 1000,
  caption,
  credit: Z_ANATOMY,
});

const figuras = (...items: TopicFigure[]): SummaryBlock => ({ type: "figuras", items });

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

/** Atalho para o acidente aceso no atlas 3D (lib/topic-links, ferramenta "atlas"). */
const noAtlas = (ref: string): SummaryBlock => ({
  type: "ligacao",
  link: { kind: "ferramenta", tool: "atlas", ref },
});

export const anatomiaOsteologiaGeral: Lesson = {
  areaId: "anatomia",
  axisId: "osteologia-geral",
  lead: "O osso é um órgão vivo: tem vasos, nervos e células que o formam, o mantêm e o reabsorvem. Por isso cresce, se adapta à carga, guarda o cálcio do corpo e se consolida depois de uma fratura — e quase toda a clínica dos ossos sai daí.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "anatomia-artrologia-geral",
      why: "Onde dois ossos se encontram: as articulações",
    },
    {
      kind: "topico",
      slug: "histologia-cartilagem",
      why: "A cartilagem que serve de molde e de lâmina de crescimento",
    },
    {
      kind: "topico",
      slug: "anatomia-esqueleto-ms",
      why: "Os acidentes ósseos do membro superior, um a um",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "O osso **não é peça morta**: o **osteoblasto** forma, o **osteócito** mantém e percebe a carga, o **osteoclasto** reabsorve. Esse trabalho conjunto explica o **crescimento** (na lâmina epifisial e no periósteo), a **adaptação à carga**, a **reserva de cálcio** e a **consolidação** das fraturas. Quem entende o ciclo forma → reabsorve deduz a osteoporose, o raquitismo e a necrose avascular.",
    },
    {
      type: "numeros",
      items: [
        { value: "206", label: "ossos no adulto: cerca de 80 axiais e 126 apendiculares" },
        { value: "99%", label: "do cálcio do corpo fica no esqueleto" },
        { value: "1/3", label: "de matéria orgânica (elasticidade); 2/3 inorgânica (rigidez)" },
        { value: "5", label: "tipos pela forma: longo, curto, plano, irregular e sesamoide" },
      ],
    },

    // ------------------------------------------------------------ 1. funções
    { type: "secao", title: "1. Para que serve o esqueleto" },
    {
      type: "tabela",
      head: ["Função", "Como", "Exemplo que cai"],
      rows: [
        [
          "**Sustentação e forma**",
          "arcabouço rígido que dá forma ao corpo",
          "o esqueleto axial é o eixo; o apendicular, os membros",
        ],
        [
          "**Proteção**",
          "envolve órgãos vitais",
          "crânio → encéfalo; coluna → medula espinal; caixa torácica → coração",
        ],
        [
          "**Movimento**",
          "alavancas onde os músculos se inserem",
          "os acidentes ósseos marcam essas inserções (seção 4)",
        ],
        [
          "**Reserva mineral**",
          "depósito de **cálcio** e **fosfato**, trocados com o sangue",
          "99% do cálcio do corpo; o PTH o mobiliza (seção 7)",
        ],
        [
          "**Formação do sangue**",
          "a **medula óssea vermelha** produz as células do sangue",
          "no adulto, principalmente nos ossos planos: ílio, vértebras, esterno, costelas",
        ],
      ],
    },
    {
      type: "texto",
      text: "O osso é um **órgão**: reúne tecido ósseo, cartilagem (nas faces articulares), tecido conjuntivo (periósteo), vasos e nervos. A **matriz** tem uma parte **orgânica** — quase toda **colágeno tipo I** —, que dá **elasticidade**, e uma parte **inorgânica** — cristais de **hidroxiapatita** (fosfato de cálcio) —, que dá **rigidez** e deixa o osso **radiopaco** na radiografia. O Lippert resume a proporção em cerca de 1/3 e 2/3.",
    },
    {
      type: "destaque",
      tone: "prova",
      title: "A experiência clássica",
      text: "Osso **descalcificado** (sem a parte mineral) mantém a forma, mas fica **flexível** como um tendão. Osso **incinerado** (sem a parte orgânica) mantém a forma, mas fica **quebradiço**. Rigidez = mineral; resistência à flexão = colágeno.",
    },
    fontes(S.esqueleto, S.cartilagemOsso, S.lFuncoes, S.jFuncoes, S.jPeriosteo, S.gFuncoes),

    // ------------------------------------------------------------ 2. classificação
    { type: "secao", title: "2. Classificação pela forma", espacial: true },
    {
      type: "tabela",
      caption: "A forma acompanha a função",
      head: ["Tipo", "Como é", "Exemplos", "Por quê"],
      rows: [
        [
          "**Longo**",
          "comprimento maior que a largura; diáfise tubular e duas epífises",
          "[úmero](musculo:umero), [fêmur](musculo:femur), tíbia",
          "alavancas dos membros; formam a maior parte do esqueleto apendicular",
        ],
        [
          "**Curto**",
          "cuboide, dimensões parecidas; articula-se com vários ossos",
          "**só** os ossos do **carpo** e do **tarso** ([capitato](musculo:capitato), [calcâneo](musculo:calcaneo))",
          "muitas faces articulares para pequenos deslizamentos",
        ],
        [
          "**Plano**",
          "largo e fino (muitas vezes curvo): duas lâminas compactas com esponjoso entre elas",
          "parietal, frontal, esterno, costelas, escápula, ílio",
          "**proteção** (calvária) e área larga de inserção",
        ],
        [
          "**Irregular**",
          "não cabe nas outras formas",
          "vértebras, sacro, esfenoide, etmoide, ossos da face",
          "formas complexas para funções variadas",
        ],
        [
          "**Sesamoide**",
          "pequeno, formado **dentro de um tendão**",
          "[patela](musculo:patela); outros no hálux e no polegar",
          "protege o tendão do desgaste e **muda o ângulo** de tração dele",
        ],
      ],
    },
    figuras(
      oss("tipo-umero", "Osso longo: o úmero aceso no esqueleto"),
      oss("tipo-capitato", "Osso curto: o capitato, um dos ossos do carpo"),
      oss("tipo-calcaneo", "Osso curto: o calcâneo, no tarso"),
      oss("tipo-parietal", "Osso plano: o parietal, na calvária"),
      oss("tipo-vertebras-lombares", "Ossos irregulares: as vértebras lombares"),
      oss("tipo-patela", "Osso sesamoide: a patela, formada dentro de um tendão"),
    ),
    {
      type: "destaque",
      tone: "atencao",
      title: "Dois detalhes de tabela",
      text: "Não há ossos **longos nem curtos no esqueleto axial**, e não há ossos **irregulares no apendicular**. E o nome vem da **forma**, não do tamanho: as **falanges** e os **metacarpais** são pequenos, mas longos (diáfise e epífises).",
    },
    corpo3d([
      "umero",
      "femur",
      "capitato",
      "calcaneo",
      "parietal",
      "esterno",
      "escapula",
      "vertebras-lombares",
      "maxila",
      "patela",
    ]),
    fontes(S.classificacao, S.lTipos, S.lAcidentes, S.gReabsorcao),

    // ------------------------------------------------------------ 3. osso longo
    { type: "secao", title: "3. O osso longo por dentro", espacial: true },
    {
      type: "esquema",
      spec: { kind: "osso-longo" },
      caption:
        "Um osso longo em crescimento, em corte: epífises, lâminas epifisiais, metáfises, diáfise e os vasos (no Moore, Figuras 1.12 e 1.14, pp. 54 e 59; no Gartner, Fig. 7.10, p. 116).",
    },
    {
      type: "ficha",
      rows: [
        {
          label: "Diáfise",
          text: "o corpo: parede de **osso compacto** em volta da **cavidade medular**; o compacto é mais grosso no meio, onde o osso mais se curva",
        },
        {
          label: "Epífises",
          text: "as extremidades: **osso esponjoso** com fina capa compacta; a face articular é coberta por **cartilagem hialina** (sem periósteo)",
        },
        {
          label: "Lâmina epifisial",
          text: "disco de **cartilagem de crescimento** entre epífise e diáfise; no adulto, vira a **linha epifisial**",
        },
        {
          label: "Metáfise",
          text: "a parte alargada da diáfise junto à lâmina, com colunas de esponjoso: é ali que o osso novo se acrescenta",
        },
        {
          label: "Periósteo",
          text: "membrana de tecido conjuntivo por fora: vasos, **nervos sensitivos**, camada interna **osteogênica**; fixa tendões pelas **fibras de Sharpey**",
        },
        {
          label: "Endósteo",
          text: "camada fina que reveste a cavidade medular e as trabéculas; tem células osteogênicas e osteoclastos",
        },
      ],
    },
    {
      type: "esquema",
      spec: { kind: "compacto-esponjoso" },
      caption:
        "Osso compacto (ósteons em torno dos canais de Havers) e osso esponjoso (trabéculas com medula entre elas) (no Gartner, pp. 116–118).",
    },
    {
      type: "tabela",
      head: ["", "Osso compacto", "Osso esponjoso"],
      rows: [
        ["**Aspecto**", "maciço, sem cavidades a olho nu", "rede de **trabéculas**, com espaços"],
        [
          "**Onde**",
          "reveste **todo** osso; forma a parede da diáfise e as tábuas dos ossos planos",
          "epífises, interior dos ossos curtos, planos (a **díploe** da calvária) e irregulares",
        ],
        [
          "**Arquitetura**",
          "**ósteons** (sistemas de Havers): lamelas em torno de um canal com vasos; canais de **Volkmann** ligam os de Havers",
          "trabéculas orientadas pelas **linhas de força**; **sem** sistemas de Havers",
        ],
        [
          "**Nutrição**",
          "vasos dos canais de Havers e Volkmann",
          "difusão a partir da medula, entre as trabéculas",
        ],
        [
          "**Para quê**",
          "resistência onde o osso sofre flexão",
          "leveza e resistência às pressões; aloja a medula",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Compacto × esponjoso não é diferença de tecido",
      text: "É classificação **macroscópica**: os dois têm as mesmas células e a mesma matriz; muda a **quantidade de matéria sólida** e o tamanho dos espaços. Não confunda com **osso primário** (imaturo, de fibras colágenas desordenadas: no feto e no reparo) × **secundário** (lamelar, do adulto).",
    },
    {
      type: "tabela",
      caption: "Medula óssea vermelha × amarela",
      head: ["", "Vermelha", "Amarela"],
      rows: [
        [
          "**O que é**",
          "tecido **hematopoético**: forma as células do sangue",
          "medula infiltrada por **gordura**",
        ],
        [
          "**Quando e onde**",
          "no recém-nascido, **toda** a medula; no adulto, sobretudo no esponjoso dos ossos planos (ílio, vértebras, esterno, costelas)",
          "com a idade, ocupa a cavidade medular dos ossos longos",
        ],
      ],
    },
    figuras(
      oss("tipo-femur", "O fêmur: diáfise longa entre duas epífises"),
      oss("tipo-esterno", "O esterno: osso plano, subcutâneo, com medula vermelha no adulto"),
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Punção do esterno",
      text: "O esterno é **subcutâneo** e tem **medula vermelha** a vida toda: uma agulha atravessa a cortical fina até o esponjoso e aspira medula para exame (e para transplante, na leucemia). No choque, quando não se acha veia, a **infusão intraóssea** usa a medula da **tíbia** (preferida) ou do esterno.",
    },
    fontes(
      S.compacto,
      S.compactoDiafise,
      S.lFuncoes,
      S.lTipos,
      S.gEstrutura,
      S.gPeriosteo,
      S.jPeriosteo,
      S.jMedula,
      S.puncao,
    ),

    // ------------------------------------------------------------ 4. acidentes
    { type: "secao", title: "4. Acidentes ósseos: a língua da superfície", espacial: true },
    {
      type: "texto",
      text: "Os **acidentes ósseos** (saliências, depressões, orifícios) aparecem onde **tendões, ligamentos e fáscias se fixam**, onde **artérias entram** no osso, onde passa um tendão ou um vaso e onde o osso se articula. Saber o termo genérico basta para imaginar a forma de um acidente que nunca se viu.",
    },
    {
      type: "tabela",
      caption: "Os termos, agrupados pelo que fazem",
      head: ["Grupo", "Termo", "O que é", "Exemplo"],
      rows: [
        [
          "**Articulam**",
          "**cabeça**",
          "extremidade arredondada, separada do corpo por um **colo**",
          "cabeça do fêmur, cabeça do úmero",
        ],
        ["", "**côndilo**", "projeção arredondada que se articula", "côndilo medial do fêmur"],
        [
          "",
          "**capítulo / tróclea**",
          "pequena cabeça articular / processo em forma de roldana",
          "capítulo e tróclea do úmero",
        ],
        [
          "",
          "**face (faceta)**",
          "superfície articular plana ou rasa",
          "face articular da cabeça da costela",
        ],
        ["**Inserem**", "**tubérculo**", "elevação pequena", "tubérculos maior e menor do úmero"],
        [
          "",
          "**tuberosidade (túber)**",
          "elevação grande, arredondada",
          "tuberosidade da tíbia; túber isquiático",
        ],
        ["", "**trocanter**", "grande elevação romba", "trocanteres maior e menor do fêmur"],
        ["", "**epicôndilo**", "eminência **acima** de um côndilo", "epicôndilo medial do úmero"],
        [
          "",
          "**crista / linha / espinha**",
          "borda saliente / elevação linear / processo pontudo",
          "crista ilíaca; linha áspera do fêmur; espinha da escápula",
        ],
        [
          "",
          "**processo / maléolo**",
          "projeção com forma ou direção própria / processo arredondado",
          "processos espinhoso e transverso da vértebra; maléolo lateral da fíbula",
        ],
        [
          "**Escavam ou furam**",
          "**fossa**",
          "área oca ou deprimida",
          "fossa mandibular do temporal",
        ],
        [
          "",
          "**sulco / incisura**",
          "depressão alongada (aloja tendão ou vaso) / entalhe na margem",
          "sulco intertubercular do úmero; incisura isquiática maior",
        ],
        [
          "",
          "**forame / meato / seio**",
          "orifício / canal / cavidade com ar",
          "forame transversário; meato acústico externo; seio frontal",
        ],
      ],
    },
    figuras(
      oss(
        "acid-femur-cabeca",
        "Cabeça do fêmur: extremidade articular, separada do corpo pelo colo",
      ),
      oss("acid-femur-trocanter-maior", "Trocânter maior do fêmur"),
      oss("acid-femur-trocanter-menor", "Trocânter menor do fêmur"),
      oss("acid-umero-tuberculo-maior", "Tubérculo maior do úmero"),
      oss("acid-tibia-tuberosidade", "Tuberosidade da tíbia: grande elevação para inserção"),
      oss("acid-femur-epicondilo-lateral", "Epicôndilo lateral do fêmur, acima do côndilo"),
    ),
    noAtlas("femur/trocanter-maior"),
    noAtlas("umero/tuberculo-maior"),
    noAtlas("tibia/tuberosidade-tibia"),
    {
      type: "destaque",
      tone: "prova",
      title: "Como a prova cobra",
      text: '"Ponto de inserção" → **tubérculo, tuberosidade, trocanter, epicôndilo, crista, linha, espinha**. "Superfície articular" → **cabeça, côndilo, tróclea, capítulo, face**. **Epicôndilo** fica **sobre** o côndilo e não se articula. Os detalhes de cada osso estão em [esqueleto do membro superior](topico:anatomia-esqueleto-ms) e [do membro inferior](topico:anatomia-esqueleto-mi).',
    },
    fontes(S.acidentes, S.acidentesTermos, S.lAcidentes),

    // ------------------------------------------------------------ 5. vasos e nervos
    { type: "secao", title: "5. Vascularização e inervação", espacial: true },
    {
      type: "tabela",
      head: ["Artérias", "Por onde entram", "O que nutrem"],
      rows: [
        [
          "**Nutrícias**",
          "pelo **forame nutrício**, no meio da diáfise; dividem-se em ramos longitudinais",
          "a **medula**, o esponjoso e a parte **profunda** do compacto",
        ],
        [
          "**Periosteais**",
          "pelo periósteo, em muitos pontos",
          "a **maior parte do osso compacto**",
        ],
        [
          "**Metafisárias e epifisárias**",
          "vêm das artérias da articulação vizinha (o plexo periarticular)",
          "as extremidades do osso",
        ],
      ],
    },
    {
      type: "texto",
      text: "As veias acompanham as artérias; os linfáticos correm no periósteo. O **periósteo** tem rica **inervação sensitiva** — por isso a fratura dói tanto —, enquanto o osso em si tem poucas terminações. Nos ossos também chegam nervos **vasomotores**, que controlam o calibre dos vasos.",
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "Sem periósteo, o osso morre",
      text: "Como os ramos **periosteais** nutrem a maior parte do compacto, um segmento de osso **descolado do periósteo** fica sem sangue e morre. Esse é o raciocínio de toda **necrose avascular**: perde-se o suprimento → morre o osso daquela região.",
    },
    figuras(oss("acid-femur-cabeca", "A cabeça do fêmur: irrigação frágil, que chega pelo colo")),
    {
      type: "tabela",
      caption: "Necrose avascular: onde a anatomia vascular trai",
      head: ["Onde", "Por que a irrigação falha", "O que acontece"],
      rows: [
        [
          "**Colo do fêmur** (idoso, sobretudo mulheres com osteoporose)",
          "a cabeça e o colo recebem quase todo o sangue da **artéria circunflexa femoral medial**, por ramos do retináculo que se rompem na fratura intracapsular; a artéria do ligamento da cabeça costuma ser insuficiente",
          "**necrose avascular da cabeça do fêmur**",
        ],
        [
          "**Escafoide**",
          "o sangue entra pela parte **distal** e chega à proximal de forma **retrógrada**; a parte proximal tem pouca irrigação",
          "o fragmento **proximal** pode necrosar; consolidação lenta (3 meses ou mais); risco de artrose",
        ],
        [
          "**Cabeça do fêmur na criança** (3 a 9 anos)",
          "luxação traumática ou separação da epífise superior interrompem a irrigação",
          "necrose pós-traumática; dor que pode irradiar para o **joelho**",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "O escafoide engana na primeira radiografia",
      text: "Dor na **tabaqueira anatômica** depois de um trauma no punho pede cuidado: a radiografia inicial pode ser normal, e a fratura só aparece 10 a 14 dias depois, quando a reabsorção óssea alarga a linha. A RM é mais sensível. Ver [articulações do membro superior](topico:anatomia-articulacoes-ms).",
    },
    fontes(
      S.fusao,
      S.inervacao,
      S.epifises,
      S.coloFemur,
      S.cabecaFemurCrianca,
      S.escafoide,
      S.escafoideIrrigacao,
    ),

    // ------------------------------------------------------------ 6. desenvolvimento
    { type: "secao", title: "6. Como o osso se forma e cresce" },
    {
      type: "texto",
      text: "Todo osso vem do **mesênquima** e se forma por um de dois caminhos. O tecido final é **o mesmo**: o que muda é se existe ou não um molde de cartilagem. O úmero, por exemplo, começa a ossificar por volta da **8ª semana** de vida embrionária e só termina perto dos **20 anos**.",
    },
    {
      type: "tabela",
      head: ["", "Intramembranosa", "Endocondral"],
      rows: [
        [
          "**Molde**",
          "membrana de mesênquima — **sem cartilagem**",
          "um **modelo de cartilagem hialina**, depois substituído por osso",
        ],
        [
          "**Como**",
          "células mesenquimais viram osteoblastos e depositam matriz diretamente (um centro de ossificação)",
          "a cartilagem se calcifica, os condrócitos morrem e vasos com células osteogênicas entram no molde",
        ],
        [
          "**Ossos**",
          "ossos **planos do crânio** (calvária); as **fontanelas** do recém-nascido são o que ainda falta ossificar",
          "a **maioria** dos ossos longos e curtos",
        ],
        [
          "**Crescimento**",
          "por aposição na superfície",
          "em **comprimento** na **lâmina epifisial**; em espessura pelo periósteo",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "osso-endocondral" },
      caption:
        "A ossificação endocondral, passo a passo (no Moore, Figura 1.14, p. 59; no Gartner, Quadro 7.3, p. 120).",
    },
    {
      type: "texto",
      text: "No osso longo, o **centro primário** surge na diáfise: o pericôndrio vira periósteo e forma um **colar ósseo**, e um **broto periosteal** (vasos e células osteogênicas) invade a cartilagem calcificada. Os **centros secundários** aparecem nas epífises, em sua maioria **depois do nascimento**. Entre os dois, fica a **lâmina epifisial**, que continua produzindo cartilagem do lado da epífise enquanto ela é trocada por osso do lado da diáfise.",
    },
    {
      type: "texto",
      text: "As **zonas da lâmina epifisial**, da epífise para a diáfise:",
    },
    {
      type: "lista",
      ordered: true,
      items: [
        "**Reserva** — cartilagem hialina em repouso.",
        "**Proliferação** — condrócitos se dividem e se empilham em colunas.",
        "**Hipertrofia (maturação)** — as células crescem.",
        "**Calcificação** — a matriz calcifica e os condrócitos morrem.",
        "**Ossificação** — osteoblastos depositam osso sobre as traves de cartilagem calcificada.",
      ],
    },
    {
      type: "texto",
      text: "O osso cresce em **comprimento** pela lâmina epifisial e em **espessura** pela **aposição** de osso sob o periósteo, enquanto osteoclastos **reabsorvem por dentro** e alargam a cavidade medular — formação e reabsorção ao mesmo tempo. Entre a **puberdade** e a maturidade, a lâmina se ossifica e epífise e diáfise se fundem (**sinostose**); na radiografia, sobra a **linha epifisial**.",
    },
    {
      type: "tabela",
      caption: "Dois tipos de epífise (Lippert)",
      head: ["Epífise", "Onde", "Problema típico, só durante o crescimento"],
      rows: [
        [
          "**De pressão**",
          "nas extremidades articulares, comprimidas pelo osso vizinho; é onde o osso longo cresce",
          "pode **deslizar** ou se deformar: doença de Legg-Calvé-Perthes, deslizamento da epífise da cabeça do fêmur",
        ],
        [
          "**De tração**",
          "onde tendões se inserem: trocanteres do fêmur, tuberosidade da tíbia",
          "inflamação por uso excessivo: **Osgood-Schlatter** na tuberosidade da tíbia",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Idade óssea",
      text: "Uma radiografia da **mão** estima a idade óssea pelo **grau de calcificação dos centros** e pelo **estreitamento e desaparecimento** da faixa radiotransparente das lâminas epifisiais. Serve para avaliar o crescimento, prever a altura final e, na medicina legal, estimar a idade. As **meninas** fundem as epífises 1 a 2 anos antes dos meninos.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "O calcâneo é a exceção",
      text: "Entre os ossos curtos, o **calcâneo** é o **único com centro secundário** de ossificação.",
    },
    fontes(
      S.desenvolvimento,
      S.centros,
      S.fusao,
      S.puncao,
      S.gIntramembranosa,
      S.gEndocondral,
      S.gPlaca,
      S.jCrescimento,
      S.lEpifises,
    ),

    // ------------------------------------------------------------ 7. remodelação
    { type: "secao", title: "7. Remodelação: o osso que se refaz" },
    {
      type: "tabela",
      head: ["Célula", "De onde vem", "O que faz", "Detalhe que cai"],
      rows: [
        [
          "**Osteoprogenitora**",
          "mesênquima; fica na camada interna do periósteo, no endósteo e nos canais de Havers",
          "divide-se e vira osteoblasto",
          "com pouco oxigênio, vira célula que forma **cartilagem** (o calo do reparo)",
        ],
        [
          "**Osteoblasto**",
          "célula osteoprogenitora",
          "secreta a matriz orgânica (**osteoide**: colágeno I e glicoproteínas) e ajuda a mineralizá-la",
          "fica na superfície, lado a lado; tem os **receptores do PTH**",
        ],
        [
          "**Osteócito**",
          "osteoblasto preso na matriz que fez",
          "mantém a matriz; pelos **canalículos** e junções comunicantes, percebe a carga",
          "quando morre, aquela matriz é **reabsorvida**",
        ],
        [
          "**Osteoclasto**",
          "**fusão** de precursores da medula óssea (linhagem granulócito-macrófago)",
          "**reabsorve** osso: veda a área (zona clara) e solta **ácido** (dissolve o mineral) e **enzimas** (digerem o colágeno)",
          "gigante, **multinucleado**, nas **lacunas de Howship**; tem os **receptores da calcitonina**",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "osso-remodelacao" },
      caption:
        "O ciclo de remodelação e os hormônios que o regulam (no Gartner, pp. 113–115, 123 e 125–126).",
    },
    {
      type: "texto",
      text: "Na criança, a formação **supera** a reabsorção; no adulto jovem, as duas se **equilibram** (o osso adulto se remodela cerca de 200 vezes mais devagar que o de uma criança pequena). No osso compacto, osteoclastos abrem **túneis de reabsorção**, vasos entram, e osteoblastos depositam lamelas novas — um **ósteon novo** no lugar do antigo. Formação e reabsorção andam **acopladas**.",
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "Lei de Wolff: o osso obedece à carga",
      text: "O osso se **adapta às forças** que recebe: **pressão** estimula a **reabsorção**, **tração** estimula a **formação**. Com mais peso, o osso se espessa; no **desuso** (imobilização, acamado), atrofia. É o mesmo princípio que move os dentes no **aparelho ortodôntico** e que reabsorve o osso da mandíbula depois de uma extração.",
    },
    {
      type: "tabela",
      caption: "Os hormônios que mexem no osso",
      head: ["Hormônio", "Onde age", "Efeito"],
      rows: [
        [
          "**PTH** (paratireoide)",
          "receptores nos **osteoblastos**, que passam a liberar sinais (o **OPGL** e um fator estimulante) que ativam os osteoclastos; no rim, aumenta a excreção de fosfato",
          "↑ **reabsorção** → **sobe** o cálcio do sangue",
        ],
        [
          "**Calcitonina** (células parafoliculares da tireoide)",
          "receptores nos **osteoclastos**",
          "inibe a reabsorção → **baixa** o cálcio do sangue",
        ],
        [
          "**Vitamina D**",
          "intestino (e síntese de proteínas da matriz)",
          "necessária para **absorver cálcio e fosfato**; sem ela, a matriz não mineraliza",
        ],
        [
          "**Estrógeno** e hormônios sexuais",
          "ativam os osteoblastos",
          "estimulam a formação; a **queda** do estrógeno na menopausa deixa a reabsorção vencer",
        ],
        [
          "**GH** (via somatomedinas do fígado)",
          "lâmina epifisial",
          "crescimento: a falta causa nanismo hipofisário; o excesso, gigantismo (na criança) ou acromegalia (no adulto)",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "osso-calcio" },
      caption:
        "Cálcio do sangue: o PTH sobe, a calcitonina desce (no Gartner, p. 125; no Junqueira, pp. 192–193).",
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "O PTH não age direto no osteoclasto",
      text: "O osteoclasto **não tem** receptor de PTH. O hormônio age no **osteoblasto**, que então sinaliza para os osteoclastos se formarem e reabsorverem. Quem age direto no osteoclasto é a **calcitonina** — para inibi-lo.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Puberdade precoce encurta a estatura",
      text: "Os hormônios sexuais aceleram o fechamento das lâminas epifisiais. Na puberdade **precoce**, a cartilagem é substituída cedo e o crescimento para antes; no **hipogonadismo**, as lâminas persistem e a pessoa pode ficar mais alta.",
    },
    fontes(
      S.gFuncoes,
      S.gOsteoblastos,
      S.gOsteocitos,
      S.gOsteoclastos,
      S.gReabsorcao,
      S.gRemodelacao,
      S.gCalcio,
      S.gOsteoporose,
      S.jCelulas,
      S.jOsteoclastos,
      S.jCrescimento,
      S.jMetabolico,
      S.jHormonios,
      S.alteracoes,
    ),

    // ------------------------------------------------------------ 8. clínica
    { type: "secao", title: "8. Clínica dos ossos" },
    {
      type: "esquema",
      spec: { kind: "osso-consolidacao" },
      caption:
        "A consolidação de uma fratura, do hematoma à remodelação (no Gartner, pp. 124–125; no Moore, Figura B1.3, p. 62).",
    },
    {
      type: "etapas",
      items: [
        {
          title: "Hematoma",
          text: "vasos rompidos sangram e formam um **coágulo**; osteócitos perto da linha de fratura morrem (lacunas vazias).",
        },
        {
          title: "Tecido de granulação",
          text: "macrófagos removem o coágulo; chegam vasos e fibroblastos.",
        },
        {
          title: "Calo mole",
          text: "células do periósteo e do endósteo proliferam; longe dos vasos, com pouco oxigênio, formam **cartilagem** — o calo que une os fragmentos.",
        },
        {
          title: "Calo duro",
          text: "a cartilagem vira osso por **ossificação endocondral** e, perto dos vasos, há ossificação intramembranosa: um calo de **osso primário** une as pontas.",
        },
        {
          title: "Remodelação",
          text: "as forças sobre o osso guiam a troca do osso primário por **lamelar** e a reabsorção do excesso: o osso se repara **sem cicatriz**.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Por que imobilizar e alinhar",
      text: "Para consolidar bem, as pontas precisam estar **alinhadas** (redução) e **paradas**. Na criança, a consolidação é **mais rápida**; e uma fratura de **epífise** pode atrasar o crescimento do osso.",
    },
    {
      type: "tabela",
      caption: "As doenças que caem, pelo mecanismo",
      head: ["Condição", "O que está errado", "Quem / onde"],
      rows: [
        [
          "**Fratura em galho verde**",
          "fratura **incompleta**, causada pela curvatura do osso em crescimento",
          "crianças; nelas as fraturas também acontecem nas epífises",
        ],
        [
          "**Deslocamento da epífise**",
          "a lâmina epifisial é o ponto fraco: a lesão que fratura o osso do adulto **separa a epífise** na criança",
          "na radiografia, a lâmina tem margens lisas e curvas; a fratura, margens afiadas e irregulares",
        ],
        [
          "**Osteoporose**",
          "matriz **normal**, mas **pouco osso**: a reabsorção supera a formação",
          "idosos, **mulheres após a menopausa** (sem estrógeno), imobilizados; vértebras e colo do fêmur",
        ],
        [
          "**Raquitismo**",
          "falta de **vitamina D** na criança: a matriz **não calcifica**, e a lâmina epifisial se deforma",
          "criança — ossos deformados e crescimento alterado",
        ],
        [
          "**Osteomalácia**",
          "falta de vitamina D no adulto: **mineralização deficiente** da matriz nova",
          "adulto — sem deformar ossos longos nem atrasar crescimento; pode piorar na gravidez",
        ],
        [
          "**Osteomielite**",
          "**infecção** do osso, quase sempre por bactérias",
          "risco maior na **fratura exposta**; também na agulha de infusão intraóssea deixada por tempo demais",
        ],
        [
          "**Necrose avascular**",
          "o osso perde o suprimento e morre (seção 5)",
          "colo do fêmur, escafoide; nas crianças, as osteocondroses",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Osteoporose × osteomalácia",
      text: "Na **osteoporose**, o osso que existe é **normal**, só que há **menos** dele. Na **osteomalácia** (e no raquitismo), há matriz, mas ela **não mineraliza**. Uma é problema de quantidade; a outra, de calcificação.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Nem toda linha é fratura",
      text: "**Ossos acessórios** (centros de ossificação que não se fundiram, comuns no pé e nas suturas do crânio) e as **lâminas epifisiais** da criança podem parecer fratura na radiografia. Doença ou desnutrição na infância também deixam **linhas de interrupção do crescimento**, faixas densas visíveis na radiografia.",
    },
    fontes(
      S.alteracoes,
      S.puncao,
      S.epifises,
      S.acessorios,
      S.intraossea,
      S.gReparo,
      S.gCalcio,
      S.gOsteoporose,
      S.gOsteomalacia,
      S.jCrescimento,
      S.jMetabolico,
      S.lPatologias,
    ),

    // ------------------------------------------------------------ 9. correlações
    { type: "secao", title: "9. Correlações" },
    {
      type: "tabela",
      head: ["Área", "A ligação", "Para seguir"],
      rows: [
        [
          "**Histologia**",
          "ósteons, lamelas, células e a cartilagem do molde e da lâmina epifisial",
          "[cartilagem](topico:histologia-cartilagem)",
        ],
        [
          "**Fisiologia**",
          "cálcio do sangue entre osso, intestino e rim: PTH, calcitonina, vitamina D",
          "seção 7",
        ],
        [
          "**Ortopedia**",
          "fraturas, consolidação, necrose avascular do colo do fêmur e do escafoide",
          "[esqueleto do membro inferior](topico:anatomia-esqueleto-mi), [articulações do membro inferior](topico:anatomia-articulacoes-mi)",
        ],
        [
          "**Pediatria e medicina legal**",
          "idade óssea na radiografia da mão; lesões das epífises",
          "seção 6",
        ],
        [
          "**Ginecologia e geriatria**",
          "a menopausa tira o estrógeno, e a reabsorção supera a formação",
          "seção 8",
        ],
        [
          "**Anatomia**",
          "os termos de posição descrevem os acidentes; o osso é a base das articulações",
          "[referenciais](topico:anatomia-referenciais), [artrologia](topico:anatomia-artrologia-geral), [coluna](topico:anatomia-coluna)",
        ],
      ],
    },
    fontes(S.gCalcio, S.puncao, S.coloFemur, S.escafoide, S.gOsteoporose),

    // ------------------------------------------------------------ 10. armadilhas
    { type: "secao", title: "10. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        "**Ossos curtos são só os do carpo e do tarso.** Falanges e metacarpais são pequenos, mas **longos**.",
        "**O PTH age no osteoblasto**, não no osteoclasto; a **calcitonina** é que age direto no osteoclasto (e o inibe).",
        "**Osteoporose não é falta de cálcio na matriz**: a matriz é normal, há menos osso. Falta de mineralização é **osteomalácia** (adulto) ou **raquitismo** (criança).",
        "**Compacto × esponjoso** é diferença de arquitetura, não de tecido; **primário × secundário** é que separa osso imaturo de lamelar.",
        "**A cartilagem articular não tem periósteo**, e um osso descolado do periósteo morre: quem nutre a maior parte do compacto são os ramos **periosteais**, não a artéria nutrícia.",
      ],
    },
    fontes(S.classificacao, S.gCalcio, S.jMetabolico, S.jPeriosteo, S.fusao),

    // ------------------------------------------------------------ o caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "FUNÇÕES: sustentação | proteção | alavanca | reserva Ca/PO4 (99%) | sangue",
        "MATRIZ: orgânica (colágeno I) = elasticidade | mineral (hidroxiapatita) = rigidez",
        "",
        "FORMA: longo (úmero) | curto = SÓ carpo e tarso | plano (calvária, esterno)",
        "  irregular (vértebras, face) | sesamoide = dentro do tendão (patela)",
        "",
        "OSSO LONGO: epífise | lâmina epifisial | metáfise | diáfise (compacto + cavidade)",
        "  periósteo (nervos, Sharpey, osteogênico) | endósteo | cartilagem articular s/ periósteo",
        "  compacto = ósteons (Havers + Volkmann) | esponjoso = trabéculas, sem Havers",
        "  medula vermelha (RN toda; adulto: planos) | amarela (gordura, longos)",
        "",
        "VASOS: nutrícia (medula) | PERIOSTEAIS (maior parte do compacto) | epi/metafisárias",
        "  necrose avascular: colo do fêmur (circunflexa femoral medial) | escafoide proximal",
        "",
        "FORMAÇÃO: intramembranosa (calvária, sem molde) | endocondral (molde de cartilagem)",
        "  centro primário (diáfise) -> secundários (epífises) -> lâmina -> sinostose ~20 a",
        "  zonas: reserva > proliferação > hipertrofia > calcificação > ossificação",
        "  comprimento = lâmina | espessura = periósteo (+ reabsorção por dentro)",
        "",
        "CÉLULAS: osteoblasto forma | osteócito mantém/sente | osteoclasto reabsorve",
        "  PTH -> osteoblasto -> osteoclasto -> Ca SOBE | calcitonina -> osteoclasto -> Ca DESCE",
        "  vit D -> absorção de Ca/PO4 | estrógeno -> forma | GH -> lâmina",
        "  Wolff: pressão reabsorve, tração forma, desuso atrofia",
        "",
        "REPARO: hematoma > granulação > calo mole (cartilagem) > calo duro > remodelação",
        "DOENÇAS: osteoporose (pouco osso normal) x osteomalácia/raquitismo (não mineraliza)",
      ],
    },

    // ------------------------------------------------------------ teste-se
    { type: "secao", title: "Teste-se, sem consultar" },
    {
      type: "perguntas",
      items: [
        {
          q: "Por que um osso descalcificado dobra e um osso incinerado se esfarela?",
          a: "Porque a **rigidez** vem da parte **mineral** (hidroxiapatita) e a **elasticidade**, da **orgânica** (colágeno I). Tirar uma deixa só a propriedade da outra.",
          sources: toSourceRefs([S.jPeriosteo, S.lFuncoes]),
        },
        {
          q: "As falanges são pequenas. Por que são ossos **longos**, e quais são os únicos ossos curtos?",
          a: "A classificação é pela **forma**: as falanges têm diáfise e epífises. Ossos curtos são **só** os do **carpo** e do **tarso**.",
          sources: toSourceRefs([S.classificacao, S.lTipos]),
        },
        {
          q: "O que é um osso **sesamoide** e para que serve?",
          a: "Um osso formado **dentro de um tendão** onde ele cruza a extremidade de um osso longo, como a **patela**: protege o tendão do desgaste e muda o ângulo de tração.",
          sources: toSourceRefs([S.classificacao, S.lTipos]),
        },
        {
          q: "Qual a diferença entre **epicôndilo** e **côndilo**?",
          a: "O **côndilo** é uma projeção arredondada que **se articula**; o **epicôndilo** é uma eminência **acima** do côndilo, para inserções — não se articula.",
          sources: toSourceRefs([S.acidentesTermos, S.lAcidentes]),
        },
        {
          q: "Que artérias nutrem a maior parte do osso compacto, e o que acontece com um segmento descolado do periósteo?",
          a: "Os ramos **periosteais**. Sem periósteo, aquele osso fica sem sangue e **morre**.",
          sources: toSourceRefs([S.fusao]),
        },
        {
          q: "Por que a fratura intracapsular do colo do fêmur no idoso pode levar à necrose da cabeça?",
          a: "A cabeça recebe quase todo o sangue de ramos da **artéria circunflexa femoral medial** que sobem pelo colo e se rompem na fratura; a artéria do ligamento da cabeça costuma ser insuficiente.",
          sources: toSourceRefs([S.coloFemur]),
        },
        {
          q: "Que ossos se formam por ossificação **intramembranosa** e qual a diferença para a **endocondral**?",
          a: "Os ossos **planos do crânio** (calvária). A intramembranosa forma osso direto no mesênquima; a endocondral substitui um **molde de cartilagem** — é a da maioria dos ossos longos e curtos.",
          sources: toSourceRefs([S.desenvolvimento, S.gIntramembranosa, S.gEndocondral]),
        },
        {
          q: "Como um osso longo cresce em **comprimento** e em **espessura**?",
          a: "Em comprimento, pela **lâmina epifisial** (ossificação endocondral). Em espessura, por **aposição sob o periósteo**, com reabsorção por dentro que alarga a cavidade medular.",
          sources: toSourceRefs([S.jCrescimento, S.gPlaca]),
        },
        {
          q: "Por que o PTH aumenta a reabsorção se o osteoclasto não tem receptor para ele?",
          a: "Porque age nos **osteoblastos**, que liberam sinais (OPGL e um fator estimulante) que formam e ativam os osteoclastos.",
          sources: toSourceRefs([S.gOsteocitos, S.gCalcio]),
        },
        {
          q: "Osteoporose e osteomalácia: qual é o problema de cada uma?",
          a: "Na **osteoporose**, a matriz é normal, mas há **menos osso** (reabsorção > formação). Na **osteomalácia**, falta **vitamina D** e a matriz **não mineraliza**.",
          sources: toSourceRefs([S.jMetabolico, S.gOsteoporose]),
        },
        {
          q: "Quais são as etapas da consolidação de uma fratura?",
          a: "**Hematoma** → **tecido de granulação** → **calo mole** (cartilagem) → **calo duro** (osso primário) → **remodelação** em osso lamelar, sem cicatriz.",
          sources: toSourceRefs([S.gReparo, S.gCalcio, S.jCrescimento]),
        },
        {
          q: "Por que a dor na tabaqueira anatômica com radiografia normal ainda preocupa?",
          a: "A fratura do **escafoide** pode só aparecer 10 a 14 dias depois; e a parte **proximal**, irrigada de forma retrógrada, corre risco de **necrose avascular**.",
          sources: toSourceRefs([S.escafoide, S.escafoideIrrigacao]),
        },
      ],
    },
  ],
};
