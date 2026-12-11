import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1: a célula, as organelas e a membrana plasmática.
 *
 * Escrita com palavras próprias a partir de três livros do acervo, com a
 * página do PDF da biblioteca em cada trecho:
 * - Junqueira & Carneiro, Biologia Celular e Molecular (caps. 1, 4, 5, 7, 8
 *   e 10): a base da aula, no nível do curso;
 * - Lehninger, 6ª ed. (caps. 1 e 11): o aprofundamento de membrana
 *   (assimetria, balsas, por que a bicamada barra o que é polar);
 * - Tortora, Funke & Case, Microbiologia, 12ª ed. (cap. 4): procariotos ×
 *   eucariotos, ribossomos 70S/80S e a teoria endossimbiótica.
 *
 * O Tortora de anatomia e fisiologia (a base de nível do plano de AES 1) não
 * tem PDF na biblioteca: nada aqui vem dele. Quando ele chegar, a aula ganha
 * as páginas de nível e o que divergir vai para as notas de divergência.
 *
 * As páginas são as dos arquivos enviados pelo Gabriel em 11/12/2026; se o
 * PDF da biblioteca for outra cópia, conferir a numeração (ver HANDOFF).
 * As figuras são esquemas próprios (components/topics/esquemas-celula); as
 * figuras dos livros ficam só apontadas, com número e página, nas fontes.
 */

const jc = (chapter: string, section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter,
  section,
  page,
  ...(locator ? { locator } : {}),
});

/** Lehninger: a página impressa é a do PDF menos 30. */
const leh = (chapter: string, section: string, page: number, locator?: string): Provenance => ({
  book: "lehninger-principios-de-bioquimica",
  chapter,
  section,
  page,
  printedPage: String(page - 30),
  ...(locator ? { locator } : {}),
});

/** Microbiologia (Tortora): a página impressa é a do PDF menos 22. */
const mic = (section: string, page: number, locator?: string): Provenance => ({
  book: "microbiologia-tortora",
  chapter: "4",
  section,
  page,
  printedPage: String(page - 22),
  ...(locator ? { locator } : {}),
});

export const CELULA_SRC = {
  proEuJc: jc("1", "Há apenas dois tipos básicos de células", 4, "Figura 1.1"),
  proSemCitoesqueleto: jc("1", "Células procariontes são pobres em membranas", 5),
  proEuMic: mic("Comparando as células procarióticas e eucarióticas", 95),
  tabelaMic: mic("Principais diferenças entre as células", 118, "Tabela 4.2"),
  tamanhoLeh: leh(
    "1",
    "As células eucarióticas têm uma grande variedade de organelas",
    36,
    "Figura 1-7",
  ),
  ribossomos70: mic("Ribossomos procarióticos", 113),
  ribossomos80: mic("Ribossomos eucarióticos", 120),
  penicilina: mic("A parede celular e o glicocálice", 119),
  endossimbioseMic: mic("A evolução dos eucariotos", 124),
  endossimbioseJc: jc("1", "Origem e evolução das células", 13, "Figura 1.10"),
  compartimentos: jc("1", "Células eucariontes são compartimentadas", 6),
  reGolgiLis: jc("1", "Retículo endoplasmático, endossomos, aparelho de Golgi e lisossomos", 7),
  lisossomos: jc("1", "Lisossomos", 8, "Figura 1.5"),
  peroxissomos: jc("1", "Peroxissomos", 9, "Figura 1.6"),
  peroxDoencas: jc("1", "Doenças humanas por defeitos nos peroxissomos", 10),
  nucleoJc: jc("1", "O núcleo, cromatina e nucléolo", 11),
  mitoRoteiro: jc("4", "Roteiro do capítulo", 66),
  mitoGenoma: jc("4", "As mitocôndrias apresentam um genoma próprio, embora incompleto", 75),
  mitoDoencas: jc(
    "4",
    "Existem doenças decorrentes de defeitos no DNA mitocondrial",
    77,
    "Figura 4.14",
  ),
  reRoteiro: jc("10", "Roteiro do capítulo", 200),
  rePolirribossomos: jc("10", "Retículo endoplasmático", 201),
  sequenciaSinal: jc("10", "O RER sintetiza e segrega as proteínas", 206, "Figura 10.7"),
  relDetox: jc("10", "O REL participa da desintoxicação", 210),
  relCalcio: jc("10", "Desintoxicação, glicogenólise e reserva de Ca²⁺ no REL", 211),
  golgiM6p: jc(
    "10",
    "No complexo de Golgi, as macromoléculas são processadas",
    215,
    "Figura 10.17",
  ),
  endossomoTardio: jc("10", "Via endocítica", 222, "Figura 10.25"),
  pompe: jc("10", "Via fagocítica e autofágica", 223, "Figura 10.26"),
  poros: jc("8", "A lâmina nuclear confere forma e estabilidade ao envoltório", 148, "Figura 8.8"),
  nucleoRoteiro: jc("8", "Roteiro do capítulo", 142),
  microtubulos: jc("7", "Fármacos que interferem nos microtúbulos", 124),
  queratina: jc("7", "Filamentos intermediários", 126),
  membranaFuncoes: jc("5", "Membrana plasmática — funções e composição", 81),
  mosaicoJc: jc("5", "A membrana é uma estrutura lipoproteica fluida", 84, "Figura 5.3"),
  proteinasJc: jc("5", "Proteínas da membrana plasmática", 85, "Figura 5.4"),
  assimetriaJc: jc("5", "A membrana plasmática é assimétrica", 86),
  unidade: jc("5", "As unidades de membrana têm diferentes funções", 87, "Figura 5.7"),
  glicocalice: jc("5", "Glicocálice", 88, "Figuras 5.8 e 5.9"),
  reconhecimento: jc("5", "As células se reconhecem", 89),
  permeabilidade: jc("5", "Permeabilidade à água e difusão passiva", 90),
  composicaoLeh: leh(
    "11",
    "Cada tipo de membrana tem proteínas e lipídeos característicos",
    416,
    "Figura 11-2",
  ),
  mosaicoLeh: leh(
    "11",
    "Todas as membranas biológicas compartilham algumas propriedades",
    417,
    "Figura 11-3",
  ),
  bicamadaLeh: leh("11", "A bicamada lipídica é o elemento estrutural básico", 418, "Figura 11-5"),
  psExterna: leh("11", "Três tipos de proteínas de membrana", 419, "Figura 11-7"),
  ancoras: leh("11", "Lipídeos ligados covalentemente ancoram proteínas", 424, "Figura 11-15"),
  colesterolLeh: leh("11", "Grupos acil no interior da bicamada estão ordenados", 425),
  flipFlop: leh("11", "O movimento de lipídeos transbicamada requer catálise", 426, "Figura 11-17"),
  flipases: leh("11", "Lipídeos e proteínas difundem-se lateralmente", 427),
  balsas: leh("11", "Esfingolipídeos e colesterol agrupam-se em balsas", 429, "Figura 11-21"),
  difusaoSimples: leh("11", "O transporte passivo é facilitado por proteínas", 433, "Figura 11-26"),
  barreiraPolar: leh("11", "Transportadores e canais iônicos", 434, "Figura 11-28"),
} as const;

const S = CELULA_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    "celula" | "procarioto-eucarioto" | "membrana" | "via-secretora" | "mitocondria" | "difusao",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const celulaOrganelasMembrana: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "celula-organelas-membrana",
  lead: "A célula eucariótica é uma fábrica dividida em seções por membranas: cada organela tem um trabalho, uma doença quando falha e uma membrana feita do mesmo mosaico fluido que envolve a célula.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "biologia-celular-transcricao-traducao",
      why: "O núcleo e os ribossomos em ação: do gene à proteína (AES 2)",
    },
    {
      kind: "topico",
      slug: "histologia-musculo-esqueletico",
      why: "Uma célula especializada: retículo, mitocôndrias e citoesqueleto no músculo",
    },
    {
      kind: "topico",
      slug: "biologia-celular-senescencia-apoptose",
      why: "Quando a célula envelhece ou morre (AES 2)",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "Todas as células têm **membrana plasmática, citoplasma com ribossomos e DNA**. A eucariótica acrescenta um **sistema de membranas internas** que separa o citoplasma em compartimentos, cada um com suas enzimas; por isso ela pode ser maior e fazer muitas coisas ao mesmo tempo sem misturar processos. Quem entende a membrana entende as organelas: todas são feitas da mesma bicamada.",
    },
    {
      type: "numeros",
      items: [
        { value: "2", label: "tipos básicos de célula: procariótica e eucariótica" },
        { value: "7–10 nm", label: "espessura da unidade de membrana ao microscópio eletrônico" },
        { value: "37", label: "genes no DNA mitocondrial humano" },
        { value: "≈ 5", label: "pH do interior do lisossomo, onde as hidrolases funcionam" },
      ],
    },

    // ------------------------------------------------------- 1. pro × eu
    { type: "secao", title: "1. Procariotos e eucariotos", espacial: true },
    {
      type: "texto",
      text: "A microscopia eletrônica mostrou que só existem **duas classes de células**. Na **procariótica** (bactérias) o DNA fica numa região do citoplasma, o **nucleoide**, sem envoltório; em geral a única membrana é a plasmática, não há organelas membranosas nem citoesqueleto como o eucariótico, e a forma é mantida por uma **parede** rígida externa. Na **eucariótica** o DNA está num **núcleo** separado do citoplasma por um envoltório de duas membranas, associado a **histonas**, e o citoplasma é dividido em compartimentos.",
    },
    esquema(
      "procarioto-eucarioto",
      "Procariótica × eucariótica: o que falta em uma e sobra na outra. Sem escala: a eucariótica é muito maior.",
    ),
    {
      type: "tabela",
      caption: "As diferenças que a prova cobra",
      head: ["", "Procariótica", "Eucariótica"],
      rows: [
        ["Tamanho típico", "0,2 a 2 µm", "10 a 100 µm (5 a 100 µm no Lehninger)"],
        [
          "DNA",
          "geralmente um cromossomo circular, sem histonas",
          "vários cromossomos lineares, com histonas, dentro do núcleo",
        ],
        [
          "Organelas de membrana",
          "relativamente poucas",
          "núcleo, mitocôndria, RE, Golgi, lisossomo, peroxissomo",
        ],
        [
          "Ribossomos",
          "70S (subunidades 30S + 50S)",
          "80S (40S + 60S); 70S dentro das mitocôndrias",
        ],
        ["Parede", "geralmente presente, com peptideoglicano", "ausente na célula animal"],
        ["Esteróis na membrana", "geralmente ausentes", "presentes (colesterol na célula animal)"],
        ["Divisão", "fissão binária", "mitose"],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Correlação com a farmacologia: a toxicidade seletiva",
      text: "O antibiótico funciona porque mira o que só a bactéria tem. Penicilinas e cefalosporinas atacam o **peptideoglicano** da parede, que a célula humana não possui. Estreptomicina e gentamicina se prendem à subunidade **30S**; eritromicina e cloranfenicol, à **50S**: o ribossomo 80S humano escapa. A exceção mostra a regra: o ribossomo da **mitocôndria** é 70S, e o cloranfenicol, em células humanas cultivadas, reduziu as cristas mitocondriais.",
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Divergência entre as fontes: o tamanho da célula eucariótica",
      text: "A Microbiologia dá **10 a 100 µm**; o Lehninger, **5 a 100 µm**. As duas são faixas típicas, não limites. Na prova, basta saber que a eucariótica é muito maior que a procariótica (0,2 a 2 µm).",
    },
    fontes(
      S.proEuJc,
      S.proSemCitoesqueleto,
      S.proEuMic,
      S.tabelaMic,
      S.tamanhoLeh,
      S.ribossomos70,
      S.ribossomos80,
      S.penicilina,
      S.mitoDoencas,
    ),

    // ---------------------------------------------- 2. compartimentos
    { type: "secao", title: "2. A célula eucariótica, uma fábrica com seções", espacial: true },
    {
      type: "texto",
      text: "O citoplasma tem três componentes: as **organelas**, os **depósitos** (grânulos de glicogênio, gotículas de lipídio, pigmentos) e o **citosol**, a matriz entre eles, com água, íons, enzimas (inclusive as da glicólise) e os filamentos do citoesqueleto. Separar as atividades em compartimentos aumenta a eficiência e permite à célula crescer sem perder o controle; o Junqueira compara a célula a uma fábrica com seções de montagem, pintura e embalagem.",
    },
    esquema(
      "celula",
      "A célula eucariótica animal: o núcleo contínuo com o RER, o Golgi ao lado do núcleo, as organelas de uma e de duas membranas e o citoesqueleto. Esquema didático, sem escala.",
    ),
    {
      type: "texto",
      text: "Há dois modos de contar as organelas: só as envoltas por membrana (mitocôndria, lisossomo…) ou todas as estruturas com função definida, mesmo sem membrana (centrossomo, ribossomo). Uma forma útil de organizar: **duas membranas** (núcleo, mitocôndria), **uma membrana** (RE, Golgi, endossomos, lisossomos, peroxissomos) e **nenhuma** (ribossomos, citoesqueleto).",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Por que as membranas internas se parecem com a plasmática",
      text: "A hipótese mais aceita é que os compartimentos surgiram por **invaginação da membrana plasmática**. Por isso a face de uma membrana interna voltada para o citosol lembra a face citoplasmática da membrana plasmática, e a face voltada para dentro do compartimento lembra a face externa. Já mitocôndrias e cloroplastos teriam outra origem: bactérias englobadas (seção 5).",
    },
    fontes(S.compartimentos, S.endossimbioseJc, S.tamanhoLeh),

    // ------------------------------------- 3. síntese e endereçamento
    {
      type: "secao",
      title: "3. Retículo e Golgi: síntese e endereçamento de proteínas",
      espacial: true,
    },
    {
      type: "texto",
      text: "Toda proteína começa num ribossomo do citosol; o que decide o destino é um **endereço escrito na própria cadeia**. Os **polirribossomos livres** fazem as proteínas que ficam no citosol ou vão para núcleo, mitocôndrias e peroxissomos. Se a cadeia começa com uma **sequência sinal** (cerca de 20 aminoácidos, oito ou mais apolares), a partícula de reconhecimento de sinal pausa a tradução e leva o ribossomo ao **retículo endoplasmático rugoso (RER)**; a cadeia entra na cisterna por um canal, o translocon.",
    },
    esquema(
      "via-secretora",
      "A via secretora: do RER ao Golgi, e da rede trans do Golgi a três destinos. A manose-6-fosfato é o endereço das enzimas do lisossomo.",
    ),
    {
      type: "lista",
      items: [
        "**RER**: ribossomos na face citosólica; faz as proteínas do próprio retículo, da membrana plasmática, dos lisossomos e as de secreção. Na cisterna começa a **glicosilação**.",
        "**REL**: túbulos sem ribossomos; síntese de **lipídios** (muito desenvolvido em células que fazem hormônios esteroides, no fígado e na adrenal), **desintoxicação**, glicogenólise no fígado e **reserva de Ca²⁺**, liberado ou recaptado conforme o estímulo.",
        "**Golgi**: pilha de cisternas com **polaridade** (face **cis**, que recebe do RER, e **trans**, que expede); acrescenta açúcares, sulfata e fosforila, e **separa** as moléculas para vesículas de secreção, membrana plasmática ou lisossomos.",
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Farmacologia: por que o mesmo remédio passa a fazer menos efeito",
      text: "No REL do fígado, o **citocromo P450** hidroxila substâncias estranhas, deixando-as mais solúveis em água e fáceis de eliminar. Barbitúricos fazem o REL do hepatócito **crescer** e aumentam essas enzimas: parte maior do fármaco é destruída e a dose precisa subir (tolerância). O mesmo efeito é usado a favor: na **doença de Crigler-Najjar** falta a glicuronil-transferase que torna a bilirrubina solúvel; o paciente fica **ictérico**, e barbitúricos estimulam o REL a compensar.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Semiologia: a icterícia começa numa organela",
      text: "A pele amarelada do paciente com Crigler-Najjar é bilirrubina insolúvel acumulada no sangue e nos tecidos porque uma enzima da membrana do **REL** não faz a conjugação. Um sinal que se vê na ectoscopia, explicado por uma organela.",
    },
    fontes(
      S.rePolirribossomos,
      S.sequenciaSinal,
      S.reRoteiro,
      S.reGolgiLis,
      S.relDetox,
      S.relCalcio,
      S.golgiM6p,
    ),

    // ------------------------------------------------ 4. digestão
    { type: "secao", title: "4. Lisossomos e peroxissomos: digerir e oxidar" },
    {
      type: "texto",
      text: "**Lisossomos** são vesículas de uma membrana com interior **ácido** e diversas **hidrolases**, que funcionam melhor em pH ácido. Digerem o que entra por pinocitose e fagocitose e também organelas da própria célula (**autofagia**), o que mantém os componentes renovados. As enzimas são feitas no RER e recebem no Golgi o endereço **manose-6-fosfato**; receptores na rede trans as enviam ao endossomo tardio, onde o pH cai, a enzima se solta do receptor e o receptor volta ao Golgi. O compartimento final, com pH perto de 5 e sem receptores, é o lisossomo.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Doenças de depósito lisossômico",
      text: "Quando falta uma enzima lisossômica, o substrato dela se acumula dentro dos lisossomos. Na **doença de Pompe**, que aparece nos primeiros anos de vida, falta a glicosidase que degrada o glicogênio: as células, sobretudo do fígado e dos músculos, enchem-se de glicogênio. Outras deficiências acumulam glicosaminoglicanas ou lipídios. Restos que o lisossomo não digere viram **corpos residuais**; em células que não se dividem (neurônios, músculo cardíaco) formam a **lipofuscina**, que aumenta com a idade.",
    },
    {
      type: "texto",
      text: "**Peroxissomos** têm uma membrana e enzimas **oxidativas** que produzem peróxido de hidrogênio, um oxidante forte; a **catalase**, a enzima marcadora da organela, o desfaz em água e oxigênio. Fazem parte da **β-oxidação** dos ácidos graxos (cerca de 30% deles, segundo o Junqueira; o Lehninger destaca os de cadeia muito longa), metabolizam ácido úrico e oxidam cerca de metade do **etanol** ingerido, no fígado e no rim. Suas proteínas vêm do citosol, com um sinal de três aminoácidos perto da extremidade carboxila.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Doenças dos peroxissomos",
      text: "Na **síndrome de Zellweger** (cérebro-hepatorrenal) a célula fabrica as enzimas, mas **não consegue importá-las**: os peroxissomos ficam vazios e as enzimas, soltas no citosol, não funcionam; há lesão neurológica, hepática e renal, com morte precoce. Na **adrenoleucodistrofia**, ligada ao X, falta uma enzima só: ácidos graxos saturados de cadeia muito longa se acumulam, com insuficiência adrenal e disfunção neurológica em meninos antes da puberdade.",
    },
    fontes(
      S.lisossomos,
      S.golgiM6p,
      S.endossomoTardio,
      S.pompe,
      S.peroxissomos,
      S.peroxDoencas,
      S.tamanhoLeh,
    ),

    // ---------------------------------------------- 5. mitocôndria
    {
      type: "secao",
      title: "5. Mitocôndria: energia, DNA próprio e herança materna",
      espacial: true,
    },
    {
      type: "texto",
      text: "A mitocôndria tem **duas membranas**: a externa, lisa, e a interna, dobrada em **cristas**, onde ficam a cadeia transportadora de elétrons e a síntese de ATP. Ela libera aos poucos a energia de ácidos graxos e glicose como **ATP** e calor. Tem **DNA próprio**: anéis com 16.569 nucleotídios e 37 genes, várias cópias por organela. A maior parte das proteínas mitocondriais, porém, é codificada no núcleo, feita no citosol e importada.",
    },
    esquema(
      "mitocondria",
      "A mitocôndria: duas membranas, cristas, DNA circular e ribossomos parecidos com os bacterianos. Todas as mitocôndrias do zigoto vêm do óvulo.",
    ),
    {
      type: "lista",
      items: [
        "**Herança materna**: as mitocôndrias do embrião derivam das do óvulo. Homens e mulheres podem ter doença mitocondrial, mas só as mulheres a transmitem.",
        "**Muitas cópias, distribuição ao acaso**: as cópias de DNA podem diferir entre si e se repartem de forma irregular nas divisões. A doença só aparece quando um tecido acumula muitas mitocôndrias defeituosas, e por isso a gravidade varia entre parentes com a mesma mutação.",
        "**Tecidos que mais sofrem**: os que gastam mais ATP, como músculo estriado, túbulo renal e glândulas.",
        "**Endossimbiose**: mitocôndrias lembram bactérias no tamanho, no DNA circular, nos ribossomos 70S e na divisão independente; seriam descendentes de bactérias aeróbias englobadas por uma célula ancestral.",
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Mitocôndria e envelhecimento: o que as fontes lidas sustentam",
      text: "O Junqueira mostra que o DNA mitocondrial **não tem os mecanismos de reparo** do DNA nuclear e por isso acumula mais mutações, e que corpos residuais (lipofuscina) **aumentam com a idade** nas células que não se dividem. A ligação direta entre mutações mitocondriais e envelhecimento **não está nas páginas lidas**: fica pendente até haver fonte. Divergência interna: o roteiro do capítulo fala em taxa de mutação **5 a 10 vezes** maior; o texto, em **pelo menos 10 vezes**.",
    },
    fontes(
      S.compartimentos,
      S.membranaFuncoes,
      S.mitoRoteiro,
      S.mitoGenoma,
      S.mitoDoencas,
      S.endossimbioseMic,
      S.lisossomos,
      S.pompe,
    ),

    // -------------------------------------------- 6. núcleo e citoesqueleto
    { type: "secao", title: "6. Núcleo e citoesqueleto" },
    {
      type: "texto",
      text: "O **núcleo** tem envoltório de **duas membranas** com **poros**; a membrana externa leva ribossomos e é contínua com o RER. Todo RNA do citoplasma é feito no núcleo e toda proteína do núcleo é feita no citoplasma: o tráfego pelos poros é intenso e controlado (importinas e exportinas reconhecem sinais de localização). Por dentro, a **lâmina nuclear**, uma rede de laminas (filamentos intermediários), dá forma ao envoltório. A **cromatina** é DNA com histonas; o **nucléolo** faz o RNA ribossômico e monta as subunidades do ribossomo.",
    },
    {
      type: "texto",
      text: "O **citoesqueleto** mantém a forma da célula e move o que está dentro dela: **microtúbulos** (tubulina), **filamentos de actina** e **filamentos intermediários**, com proteínas motoras. Os microtúbulos formam o fuso da mitose, e por isso são alvo de remédios.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Fármacos que agem no citoesqueleto",
      text: "A **colchicina** se liga à tubulina e impede o crescimento do microtúbulo, que se desmonta; é usada na gota. A **vincristina** e a **vimblastina** agem de modo parecido; o **taxol** faz o contrário, estabiliza os microtúbulos e esgota a tubulina livre. Destruir ou congelar o microtúbulo dá no mesmo: **sem fuso, não há mitose**, e por isso os três servem contra tumores.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Histologia e semiologia: a pele que forma bolhas",
      text: "Mutações nas **queratinas** (filamentos intermediários) da camada basal da [epiderme](topico:histologia-pele) deixam a rede frágil: a camada se rompe ao menor atrito e formam-se **bolhas** cheias de líquido vindo da derme.",
    },
    fontes(S.nucleoJc, S.nucleoRoteiro, S.poros, S.microtubulos, S.queratina),

    // ---------------------------------------------- 7. membrana
    { type: "secao", title: "7. Membrana plasmática: o mosaico fluido", espacial: true },
    {
      type: "texto",
      text: "Todas as membranas da célula têm a mesma organização, o **mosaico fluido**: uma **bicamada de lipídios anfipáticos** (cabeça polar, cauda apolar), com as caudas voltadas para dentro e as cabeças para a água dos dois lados, e **proteínas** mergulhadas nela. As camadas se mantêm por **interação hidrofóbica**, não por ligação covalente; por isso lipídios e proteínas deslizam no plano da membrana. A prova clássica: ao fundir células humanas e de camundongo, as proteínas das duas espécies se misturam em pouco tempo.",
    },
    esquema(
      "membrana",
      "A membrana no modelo do mosaico fluido: bicamada, colesterol, proteína integral e periférica, glicocálice só na face externa e uma balsa lipídica.",
    ),
    {
      type: "cartoes",
      items: [
        {
          title: "Lipídios",
          blocks: [
            {
              type: "texto",
              text: "**Fosfolipídios** (fosfoglicerídios e esfingolipídios), **glicolipídios** e, na célula animal, **colesterol**. A proporção muda com a função: a mielina, isolante, tem cerca de 80% de lipídio; a membrana mitocondrial interna, cheia de enzimas, cerca de 25%.",
            },
          ],
        },
        {
          title: "Colesterol",
          blocks: [
            {
              type: "texto",
              text: "Quanto mais esterol, **menos fluida** a membrana (Junqueira). O Lehninger refina: o colesterol tem efeito **paradoxal**, compacta as caudas insaturadas e impede que as saturadas se ordenem demais; em resumo, **tampona** a fluidez.",
            },
          ],
        },
        {
          title: "Proteínas",
          blocks: [
            {
              type: "texto",
              text: "**Integrais** (cerca de 70%): presas por interação hidrofóbica, só saem com detergente; as **transmembrana** atravessam uma ou várias vezes. **Periféricas**: presas por forças fracas às cabeças polares ou a outras proteínas, saem com solução salina ou mudança de pH. Fazem quase todas as funções: transporte, receptor, enzima, adesão.",
            },
          ],
        },
      ],
    },
    {
      type: "texto",
      text: "A membrana é **assimétrica**. No eritrócito, a lâmina externa é rica em fosfatidilcolina e esfingomielina; a interna, em fosfatidiletanolamina e **fosfatidilserina** (com carga negativa). As **cadeias de açúcar** de glicoproteínas e glicolipídios ficam **sempre na face externa** e formam o **glicocálice**, uma extensão da própria membrana que participa do reconhecimento entre células (os grupos sanguíneos **ABO** são diferenças nesses açúcares). A passagem de um lipídio de uma lâmina para a outra (*flip-flop*) é muito lenta sem catálise, ao contrário do deslizamento lateral, muito rápido; enzimas que gastam ATP (as **flipases**) mantêm a assimetria.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Patologia: a assimetria como sinal",
      text: "Quando a **fosfatidilserina** passa para a face externa, ela sinaliza: na **plaqueta**, é o que permite participar da coagulação; em muitas outras células, marca a célula para a **apoptose** e para ser englobada por macrófagos. Ligação com [senescência e apoptose](topico:biologia-celular-senescencia-apoptose), em AES 2.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Balsas lipídicas",
      text: "Esfingolipídios de caudas longas e saturadas se agrupam com o **colesterol** na lâmina externa e formam **balsas**: regiões um pouco mais espessas e menos fluidas, ricas em proteínas ancoradas por **GPI** (sempre na face externa). Juntam receptores e proteínas de sinalização; tirar o colesterol desfaz as balsas e atrapalha essa sinalização. As **cavéolas** são balsas curvadas para dentro, com caveolina.",
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Divergências e deslizes das fontes",
      text: '**Espessura**: o Junqueira dá 7 a 10 nm para a unidade de membrana; o Lehninger, 3 nm para a bicamada e 5 a 8 nm com as proteínas salientes. **Lecitina**: o Junqueira escreve "fosfatidiletanolamina (lecitina)", mas lecitina é a **fosfatidilcolina**. **Fosfatidilserina**: o Lehninger traduzido diz, num trecho, que é importante mantê-la na lâmina **extracelular**; o próprio parágrafo anterior e a figura a colocam na **citosólica**, que é o correto.',
    },
    fontes(
      S.membranaFuncoes,
      S.mosaicoJc,
      S.proteinasJc,
      S.assimetriaJc,
      S.unidade,
      S.glicocalice,
      S.reconhecimento,
      S.composicaoLeh,
      S.mosaicoLeh,
      S.bicamadaLeh,
      S.psExterna,
      S.ancoras,
      S.colesterolLeh,
      S.flipFlop,
      S.flipases,
      S.balsas,
    ),

    // --------------------------------------------- 8. quem atravessa
    { type: "secao", title: "8. Quem atravessa a bicamada (e o fármaco lipossolúvel)" },
    {
      type: "texto",
      text: "O miolo da bicamada é tão apolar quanto um hidrocarboneto. Para atravessá-lo, uma molécula polar ou um íon teria de largar a camada de água que o envolve e entrar num meio onde quase não se dissolve: a **barreira de energia** é tão alta que a bicamada pura é praticamente impermeável a eles. Já as moléculas **apolares** atravessam por **difusão simples**, a favor do gradiente, sem gastar energia. A água e moléculas polares pequenas (ureia, glicerol) passam por caminhos hidrofílicos formados por proteínas; íons e moléculas polares maiores, só com transportador ou canal.",
    },
    esquema(
      "difusao",
      "Quem atravessa sozinho e quem precisa de proteína: a lipossolubilidade decide.",
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Farmacologia: por que o fármaco lipossolúvel entra na célula",
      text: "Quanto mais solúvel em lipídios, mais facilmente a substância penetra na célula (Junqueira). Um fármaco lipossolúvel se dissolve no miolo apolar da bicamada e a atravessa por **difusão simples**, sem transportador. Um fármaco muito polar ou com carga fica barrado, a menos que exista uma proteína que o carregue. É o mesmo raciocínio do P450 (seção 3): o fígado torna a molécula mais solúvel em água justamente para que ela saia do corpo.",
    },
    {
      type: "texto",
      text: "Difusão facilitada, transporte ativo e o papel da membrana na homeostase são o próximo eixo de AES 1 (homeostase e transporte).",
    },
    fontes(
      S.permeabilidade,
      S.mosaicoLeh,
      S.bicamadaLeh,
      S.difusaoSimples,
      S.barreiraPolar,
      S.relDetox,
    ),

    // ------------------------------------------------ armadilhas
    { type: "secao", title: "9. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"Procarioto não tem ribossomo"**: tem, 70S. O que falta são as organelas de membrana e o núcleo com envoltório.',
        '**"O glicocálice é uma camada separada, fora da célula"**: é sobretudo a parte açucarada da própria membrana (glicolipídios e glicoproteínas), com algumas moléculas adsorvidas, e fica só na face externa.',
        '**"O colesterol só deixa a membrana mais rígida"**: no nível do curso, mais esterol, menos fluidez; aprofundando, ele tampona a fluidez nos dois sentidos.',
        '**"Na síndrome de Zellweger falta a enzima"**: a enzima é feita; o que falha é a importação para o peroxissomo. Falta de uma enzima só é a adrenoleucodistrofia.',
        '**"Doença mitocondrial passa de pai e mãe"**: as mitocôndrias vêm do óvulo; o homem afetado não transmite. E muitas proteínas mitocondriais são codificadas no núcleo, então nem toda doença mitocondrial tem herança materna.',
      ],
    },
    fontes(S.ribossomos70, S.glicocalice, S.colesterolLeh, S.peroxDoencas, S.mitoDoencas),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "2 tipos de célula: procariótica (nucleoide, 70S, parede) × eucariótica (núcleo, 80S, organelas).",
        "2 membranas: núcleo, mitocôndria. 1 membrana: RE, Golgi, endossomo, lisossomo, peroxissomo.",
        "Ribossomo livre → citosol, núcleo, mitocôndria, peroxissomo.",
        "Sequência sinal → RER → Golgi (cis → trans) → secreção, membrana ou lisossomo.",
        "Enzima lisossômica: endereço = manose-6-fosfato. pH do lisossomo ≈ 5.",
        "REL: lipídios, P450 (desintoxicação), Ca²⁺. Barbitúrico → mais REL → tolerância.",
        "Peroxissomo: catalase, β-oxidação, etanol. Zellweger = falha de importação.",
        "Pompe: falta glicosidase lisossômica → glicogênio acumulado.",
        "mtDNA: circular, 37 genes, materno, sem reparo, várias cópias.",
        "Mosaico fluido: bicamada + proteínas; integral (detergente) × periférica (sal).",
        "Assimetria: açúcares só fora; fosfatidilserina dentro (fora = apoptose/coagulação).",
        "Apolar atravessa sozinho; polar e íon precisam de proteína.",
      ],
    },

    // ------------------------------------------------- perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "Cite três diferenças estruturais entre a célula procariótica e a eucariótica.",
          a: "Na procariótica o DNA fica no nucleoide, sem envoltório e sem histonas; não há organelas de membrana; os ribossomos são 70S e há parede com peptideoglicano. A eucariótica tem núcleo com envoltório duplo, DNA com histonas, organelas de membrana e ribossomos 80S.",
          sources: toSourceRefs([S.proEuMic, S.tabelaMic]),
        },
        {
          q: "Por que antibióticos que agem no ribossomo 70S poupam a célula humana, e qual organela é a exceção?",
          a: "O ribossomo do citosol humano é 80S e não é o alvo. A mitocôndria tem ribossomos 70S, parecidos com os bacterianos: o cloranfenicol, por exemplo, reduziu as cristas mitocondriais em células cultivadas.",
          sources: toSourceRefs([S.ribossomos70, S.ribossomos80, S.mitoDoencas]),
        },
        {
          q: "Como uma enzima recém-sintetizada chega ao lisossomo?",
          a: "É feita no RER, recebe no Golgi resíduos de manose-6-fosfato, é reconhecida por receptores na rede trans e vai em vesícula ao endossomo tardio; com a queda do pH, solta-se do receptor, que volta ao Golgi.",
          sources: toSourceRefs([S.golgiM6p, S.endossomoTardio]),
        },
        {
          q: "Na síndrome de Zellweger os peroxissomos estão vazios. A célula deixou de fabricar as enzimas?",
          a: "Não. As enzimas são feitas no citosol, mas mutações em proteínas da maquinaria de importação impedem que entrem no peroxissomo; soltas no citosol, não funcionam.",
          sources: toSourceRefs([S.peroxDoencas]),
        },
        {
          q: "Por que o uso prolongado de barbitúricos pode exigir doses maiores?",
          a: "Eles fazem o REL do hepatócito crescer e aumentam as enzimas que os metabolizam (sistema do citocromo P450): uma parte maior do fármaco é destruída no fígado.",
          sources: toSourceRefs([S.relDetox, S.relCalcio]),
        },
        {
          q: "Por que um homem com doença por mutação no DNA mitocondrial não a transmite aos filhos?",
          a: "As mitocôndrias do zigoto derivam das do óvulo; as do espermatozoide não participam.",
          sources: toSourceRefs([S.mitoGenoma, S.mitoDoencas]),
        },
        {
          q: "Qual a diferença entre proteína integral e periférica de membrana, pelo modo de extrair?",
          a: "A integral está presa por interações hidrofóbicas e só sai com detergente; a periférica está presa por interações fracas e sai com soluções salinas ou mudança de pH.",
          sources: toSourceRefs([S.proteinasJc, S.psExterna]),
        },
        {
          q: "O que significa dizer que a membrana plasmática é assimétrica? Dê um exemplo com consequência clínica.",
          a: "As duas lâminas têm lipídios e proteínas diferentes e os açúcares ficam só na face externa. A fosfatidilserina fica na lâmina interna; exposta por fora, marca a célula para apoptose ou permite à plaqueta participar da coagulação.",
          sources: toSourceRefs([S.assimetriaJc, S.bicamadaLeh, S.psExterna]),
        },
        {
          q: "Por que um fármaco lipossolúvel atravessa a membrana sem transportador?",
          a: "Ele se dissolve no miolo apolar da bicamada e passa por difusão simples, a favor do gradiente. Moléculas polares e íons enfrentam uma barreira de energia alta e precisam de proteínas.",
          sources: toSourceRefs([S.permeabilidade, S.difusaoSimples, S.barreiraPolar]),
        },
        {
          q: "Como colchicina e taxol, de efeitos opostos sobre os microtúbulos, têm o mesmo efeito na mitose?",
          a: "A colchicina desmonta os microtúbulos; o taxol os estabiliza e esgota a tubulina livre. Nos dois casos não se forma o fuso, e a mitose para.",
          sources: toSourceRefs([S.microtubulos]),
        },
      ],
    },
  ],
};
