import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia II): o núcleo interfásico. Envoltório nuclear,
 * complexo de poro e transporte com a Ran, lâmina nuclear, cromatina,
 * nucleossomo e compactação, eucromatina e heterocromatina, genes e
 * transcrição, nucléolo, cromossomo metafásico e cariótipo. Escrita com
 * palavras próprias a partir de dois livros do acervo, com a página do PDF da
 * biblioteca em cada trecho:
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 8): o nível do
 *   curso, o envoltório, a cromatina sexual, o nucléolo e o cromossomo;
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 4, cromatina; cap. 6,
 *   nucléolo; cap. 12, poro nuclear e Ran): os números atuais e os mecanismos.
 *
 * Onde os livros dão números diferentes (pares de bases no nucleossomo, limite
 * da passagem livre pelo poro), a aula mostra os dois e diz de onde vem cada
 * um. As fotos são do Wikimedia Commons, com licença livre
 * (data/figuras/commons.json).
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (
  chapter: "4" | "6" | "12",
  section: string,
  page: number,
  locator?: string,
): Provenance => ({
  book: "biologia-molecular-da-celula",
  chapter,
  section,
  page,
  printedPage: String(page - 36),
  ...(locator ? { locator } : {}),
});

/** Junqueira & Carneiro: só a página do PDF. */
const jc = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter: "8",
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const NUCLEO_SRC = {
  // Junqueira & Carneiro, cap. 8
  jcRoteiro: jc("Roteiro do capítulo", 142),
  jcNucleo: jc("O núcleo: forma, posição e componentes; o envoltório nuclear", 143, "Figura 8.1"),
  jcPoros: jc("O envoltório nuclear é perfurado: complexos de poro", 145),
  jcTransporte: jc("Trânsito pelos complexos de poro: importinas e exportinas", 147),
  jcRan: jc("A Ran controla o sentido da translocação", 148, "Figura 8.8"),
  jcLamina: jc("A lâmina nuclear; envelopatias", 149),
  jcCromatina: jc("Cromatina: DNA, valor C e histonas", 149),
  jcHistonas: jc("Histonas", 151),
  jcNucleossomo: jc("Proteínas não histônicas e estrutura molecular da cromatina", 152),
  jcFibras: jc("Fibras de 30 nm, alças e genes", 153),
  jcRepetitivo: jc("Transcrição e classes de DNA repetitivo", 155),
  jcHetero: jc("Heterocromatina constitutiva e facultativa; nucléolo", 156),
  jcNucleolo: jc("Nucléolo: componentes, regiões organizadoras e rRNA", 157),
  jcSubunidades: jc("Montagem e exportação das subunidades ribossômicas", 158),
  jcMatriz: jc("Nucleoplasma, matriz nuclear e territórios cromossômicos", 159),
  jcCromossomo: jc("Cromossomo metafásico", 160),
  jcCinetocoro: jc("Níveis de compactação e cinetócoro", 161, "Figura 8.20"),
  jcTelomeros: jc("Constrições secundárias, telômeros, bandas e cariótipo", 162),
  jcCariotipo: jc("Cariótipo e número de cromossomos", 163),

  // Alberts, cap. 4: cromatina
  albEnvelope: alb("4", "O DNA eucariótico é empacotado em um conjunto de cromossomos", 215),
  albCariotipo: alb("4", "O DNA eucariótico é empacotado em um conjunto de cromossomos", 218),
  albCondensado: alb(
    "4",
    "As moléculas de DNA estão extremamente condensadas nos cromossomos",
    223,
  ),
  albNucleossomo: alb(
    "4",
    "A estrutura da partícula do cerne do nucleossomo revela como o DNA é compactado",
    224,
  ),
  albRemodelagem: alb(
    "4",
    "Os nucleossomos têm estrutura dinâmica e frequentemente estão sujeitos a alterações catalisadas pelos complexos de remodelagem da cromatina dependentes de ATP",
    226,
  ),
  albFibra30: alb(
    "4",
    "Normalmente, os nucleossomos são condensados para formar uma fibra de cromatina compacta",
    228,
  ),
  albGenoma: alb("4", "A estrutura e a função da cromatina", 229),
  albHetero: alb(
    "4",
    "A heterocromatina é altamente organizada e restringe a expressão gênica",
    230,
  ),
  albHeteroX: alb("4", "O estado da heterocromatina é autopropagável", 231),
  albModificacoes: alb(
    "4",
    "As histonas do cerne são modificadas covalentemente em vários sítios diferentes",
    232,
  ),

  // Alberts, cap. 6: nucléolo
  albNucleolo: alb("6", "O nucléolo é uma fábrica produtora de ribossomos", 365),
  albNucleoloCiclo: alb("6", "O nucléolo é uma fábrica produtora de ribossomos", 366),

  // Alberts, cap. 12: poro nuclear
  albNpc: alb("12", "Os complexos do poro nuclear perfuram o envelope nuclear", 685),
  albNpcTrafego: alb(
    "12",
    "Sinais de localização nuclear direcionam as proteínas nucleares ao núcleo",
    686,
  ),
  albImportinas: alb(
    "12",
    "Os receptores de importação nuclear ligam-se tanto a sinais de localização nuclear quanto a proteínas do NPC",
    688,
  ),
  albRan: alb("12", "A GTPase Ran impõe a direcionalidade no transporte através dos NPCs", 689),
  albMitose: alb("12", "Durante a mitose, o envelope nuclear é desmontado", 692),
} as const;

const S = NUCLEO_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "nucleo-interfasico"
    | "complexo-poro"
    | "transporte-nuclear"
    | "nucleossomo"
    | "compactacao-cromatina"
    | "eucromatina-heterocromatina"
    | "nucleolo-ribossomos"
    | "cromossomo-metafasico"
    | "envoltorio-mitose",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const nucleo: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "nucleo",
  lead: "O núcleo guarda quase todo o DNA da célula e decide o que dele será lido. Duas membranas o separam do citoplasma, e milhares de poros controlam o que entra e o que sai. Dentro, o DNA se enrola em proteínas para caber, se abre onde há genes ativos e se fecha onde há genes calados; e o nucléolo fabrica os ribossomos.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-endomembranas",
      why: "A membrana externa do núcleo continua no retículo endoplasmático rugoso",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-citoesqueleto",
      why: "As laminas são filamentos intermediários, e os microtúbulos do fuso puxam os cromossomos pelo cinetócoro",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-mitocondria",
      why: "O outro lugar da célula com DNA próprio, que segue outras regras",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "O núcleo tem quatro partes: o **envoltório nuclear**, a **cromatina**, o **nucléolo** e o **nucleoplasma**. O envoltório tem **duas membranas**: a externa continua no **retículo endoplasmático rugoso**, e a interna se apoia na **lâmina nuclear**, feita de **laminas** (filamentos intermediários). As membranas se fundem nos **poros**, onde os **complexos de poro** deixam passar moléculas pequenas e levam as grandes com **importinas** e **exportinas**, guiadas pela **Ran**. O DNA se enrola em **histonas** formando **nucleossomos**; a cromatina frouxa e ativa é a **eucromatina**, e a compacta e calada, a **heterocromatina**. O **nucléolo** faz o **RNA ribossômico** e monta as **subunidades do ribossomo**.",
    },
    {
      type: "numeros",
      items: [
        { value: "3 a 4 mil", label: "complexos de poro num núcleo típico de mamífero (Alberts)" },
        { value: "≈ 200 pb", label: "de DNA por nucleossomo, com o DNA de ligação" },
        { value: "≈ 7 mil ×", label: "é quanto o DNA encurta no cromossomo mitótico (Alberts)" },
        { value: "2n = 46", label: "cromossomos na célula humana diploide" },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** A seção 1 apresenta o núcleo e suas partes. As seções 2 a 4 tratam do envoltório: as membranas, o poro e o transporte, a lâmina e o que acontece na mitose. As seções 5 a 7 tratam da cromatina: histonas, nucleossomo, compactação, eucromatina e heterocromatina. A 8 mostra o que acontece com um gene dentro do núcleo; a 9, o nucléolo; a 10, o nucleoplasma; a 11, o cromossomo metafásico e o cariótipo. No fim, a clínica, as divergências entre os livros e as armadilhas.",
    },

    // ------------------------------------------- 1. o núcleo
    { type: "secao", title: "1. Do zero: o núcleo e suas partes", espacial: true },
    {
      type: "texto",
      text: "A existência do núcleo é o que separa a célula **eucarionte** da **procarionte**. Ele guarda quase toda a informação genética da célula (um pouco fica nas mitocôndrias) e controla o metabolismo ao decidir quais genes são transcritos em RNA. A célula vive em duas fases: a **intérfase**, entre as divisões, e a **mitose**. Esta aula trata do **núcleo interfásico**, que tem quatro partes: **envoltório nuclear**, **cromatina**, **nucléolo** e **nucleoplasma**.",
    },
    esquema(
      "nucleo-interfasico",
      "O núcleo em intérfase: envoltório de duas membranas com poros e lâmina, heterocromatina na periferia, eucromatina no interior e o nucléolo com suas três regiões.",
    ),
    figuraCommons(
      "citologia-acinar-pancreas-met",
      "Célula acinosa do pâncreas ao microscópio eletrônico. O núcleo ocupa o centro da imagem: a cromatina escura e densa se alterna com áreas claras de cromatina frouxa. Em volta, o citoplasma cheio de cisternas de retículo endoplasmático rugoso e grânulos de secreção, típico de célula que secreta proteína.",
    ),
    {
      type: "lista",
      items: [
        "**Forma.** Costuma acompanhar a da célula: célula prismática tem núcleo alongado; célula esférica ou poligonal, núcleo esférico.",
        "**Posição.** Em geral central, mas **basal** em células que acumulam produto para secretar, como as acinosas do pâncreas e as caliciformes do intestino.",
        "**Número.** Quase sempre um; há hepatócitos com dois, e a fibra muscular esquelética tem dezenas.",
        "**Tamanho.** Maior em células de metabolismo intenso e nas que têm mais DNA.",
      ],
    },
    fontes(S.jcRoteiro, S.jcNucleo, S.albEnvelope),

    // --------------------------------------- 2. o envoltório
    { type: "secao", title: "2. O envoltório nuclear: duas membranas", espacial: true },
    {
      type: "texto",
      text: "O envoltório é feito de **duas membranas** concêntricas que deixam entre si o **espaço perinuclear**, de 30 a 50 nm. A **membrana externa** tem ribossomos na face voltada para o citoplasma e **continua** no retículo endoplasmático rugoso; por isso o espaço perinuclear é contínuo com a luz do retículo. A **membrana interna** tem proteínas próprias, como a **emerina**, o receptor de lamina B e as LAP, que a prendem à **lâmina nuclear** e à cromatina. As **nesprinas**, da membrana externa, ligam o núcleo ao citoesqueleto.",
    },
    figuraCommons(
      "citologia-envoltorio-poros-met",
      "Borda do núcleo de uma célula acinosa do pâncreas ao microscópio eletrônico. O envoltório contorna a cromatina, e a cromatina mais densa se acumula junto a ele; por fora, as cisternas paralelas do retículo endoplasmático rugoso.",
    ),
    {
      type: "destaque",
      tone: "conceito",
      title: "Mais poros onde se faz mais proteína",
      text: "O número de poros acompanha a atividade da célula: é alto em células com muita síntese, como as embrionárias, e baixo em células pouco ativas, como as hemácias nucleadas. Um núcleo típico de mamífero tem de 3 a 4 mil complexos de poro; uma célula da glia, algumas centenas; um neurônio de Purkinje, cerca de 20 mil (Alberts).",
    },
    fontes(S.jcNucleo, S.jcPoros, S.albEnvelope, S.albNpc, S.albNpcTrafego),

    // ------------------------------- 3. poro e transporte
    { type: "secao", title: "3. O complexo de poro e o transporte nuclear", espacial: true },
    {
      type: "texto",
      text: "Nos **poros**, a membrana externa se funde com a interna. Cada poro é ocupado por um **complexo de poro**, uma estrutura enorme (cerca de **125 milhões de dáltons** nos vertebrados) feita de cerca de **30 tipos de nucleoporinas** em muitas cópias. Ele tem **dois anéis** de simetria óctupla, um citoplasmático e um nuclear, um **canal central** e, do lado nuclear, uma estrutura em **cesta**. O canal é preenchido por nucleoporinas com repetições de **fenilalanina e glicina (FG)**, que formam uma malha: deixam passar o que é pequeno e seguram o que é grande.",
    },
    esquema(
      "complexo-poro",
      "O complexo de poro em corte: anéis citoplasmático e nuclear, canal central com nucleoporinas FG, filamentos para o citosol e a cesta nuclear.",
    ),
    figuraCommons(
      "citologia-poros-nucleares-met",
      "Envoltório nuclear de uma célula acinosa do pâncreas em grande aumento (a barra de escala mede 50 nm). À esquerda, as cisternas do retículo endoplasmático rugoso e uma mitocôndria; em seguida, as duas membranas do envoltório, com a cromatina densa encostada nelas por dentro.",
    ),
    {
      type: "tabela",
      head: ["", "Passagem livre", "Transporte ativo"],
      rows: [
        [
          "O que passa",
          "água, íons e moléculas pequenas (Alberts: até cerca de 5 mil dáltons passam sem obstáculo)",
          "proteínas grandes (as polimerases de DNA e de RNA), mRNA, tRNA, subunidades do ribossomo",
        ],
        [
          "Como",
          "difusão pelo canal, nos dois sentidos",
          "ligadas a importinas ou exportinas, que deslizam pelas repetições FG",
        ],
        [
          "Sinal",
          "nenhum",
          "sinal de localização nuclear (curto, rico em lisina e arginina) ou de exportação",
        ],
        ["Energia", "não gasta", "GTP, pela Ran"],
      ],
    },
    esquema(
      "transporte-nuclear",
      "A importação e a exportação com a Ran: RanGTP no núcleo, RanGDP no citoplasma.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "Reconhecimento",
          text: "No citoplasma, a importina reconhece o sinal de localização nuclear da proteína recém-feita.",
        },
        {
          title: "Travessia",
          text: "O complexo importina-proteína se prende às repetições FG e atravessa o canal, sem que a proteína precise se desdobrar.",
        },
        {
          title: "Liberação",
          text: "No núcleo, a RanGTP se liga à importina e a faz soltar a carga.",
        },
        {
          title: "Volta",
          text: "A importina volta ao citoplasma com a RanGTP; lá, a proteína ativadora de GTPase (GAP) faz a Ran hidrolisar o GTP, e a importina fica livre para outra viagem.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Quem decide o sentido",
      text: "A Ran existe com GTP ou com GDP. A **GAP**, que a faz hidrolisar o GTP, fica no **citoplasma**; o **GEF**, que troca GDP por GTP, fica no **núcleo**, preso à cromatina. Por isso o núcleo é rico em **RanGTP** e o citoplasma em **RanGDP**. A importina solta a carga onde há RanGTP; a exportina só segura a carga junto com a RanGTP e a solta quando o GTP é hidrolisado no citoplasma. O sinal de localização nuclear **não é cortado** depois da entrada: a proteína pode voltar ao núcleo quando ele se refaz depois da mitose.",
    },
    fontes(
      S.jcPoros,
      S.jcTransporte,
      S.jcRan,
      S.albNpc,
      S.albNpcTrafego,
      S.albImportinas,
      S.albRan,
    ),

    // ---------------------------------- 4. lâmina e mitose
    { type: "secao", title: "4. A lâmina nuclear e o envoltório na mitose" },
    {
      type: "texto",
      text: "Encostada na membrana interna fica a **lâmina nuclear**, uma rede de 20 a 50 nm de espessura interrompida nos poros. Ela é feita de **laminas**, proteínas da família dos **filamentos intermediários**. Os vertebrados têm laminas do **tipo B**, presentes em todas as células, e dos **tipos A e C**, que vêm de um único gene por processamento alternativo do RNA e aparecem nas células diferenciadas. A lâmina dá **forma** e sustentação ao envoltório e **prende a cromatina** a ele.",
    },
    esquema(
      "envoltorio-mitose",
      "Na mitose, a fosforilação das laminas e das proteínas do poro desmonta a lâmina e fragmenta o envoltório; na telófase, a desfosforilação os refaz.",
    ),
    figuraCommons(
      "citologia-mitose-painel",
      "Células HeLa com o DNA corado por fluorescência, da intérfase à telófase (rótulos em alemão: Interphase, Prophase, frühe e späte Metaphase, Anaphase, Telophase). Na intérfase, a cromatina fica espalhada no núcleo; na prófase, ela se condensa; na metáfase, os cromossomos se alinham; na anáfase, se separam; na telófase, cada conjunto forma um núcleo novo.",
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Envelopatias",
      text: "Mutações em proteínas do envoltório causam as **envelopatias**; as que atingem a lamina A são as **laminopatias**. Na **distrofia muscular de Emery-Dreifuss**, por mutação na **emerina**, há contraturas nos calcanhares, cotovelos e pescoço e, com a evolução, alterações na condução elétrica do coração que podem levar à morte. Outra mutação na lamina A causa uma distrofia mais branda, também com alterações cardíacas.",
    },
    fontes(S.jcLamina, S.albMitose),

    // -------------------------------------- 5. a cromatina
    { type: "secao", title: "5. A cromatina: DNA e proteínas" },
    {
      type: "texto",
      text: "**Cromatina** é toda a parte do núcleo que se cora, menos o nucléolo: o DNA junto com suas proteínas. **Cromatina e cromossomo são a mesma coisa** em momentos diferentes: na intérfase, a cromatina está em vários graus de condensação; na divisão, ela se condensa ao máximo e forma os cromossomos. O grau de condensação varia com o tipo de célula: os neurônios têm cromatina frouxa, os plasmócitos têm grumos densos, e os eritroblastos a condensam aos poucos até expulsar o núcleo.",
    },
    {
      type: "tabela",
      head: ["Componente", "O que é", "O que lembrar"],
      rows: [
        [
          "DNA",
          "dupla-hélice de 2 nm",
          "valor C: quantidade de DNA de uma célula haploide; as somáticas têm 2C",
        ],
        [
          "Histonas",
          "proteínas pequenas e básicas, ricas em lisina e arginina",
          "massa parecida com a do DNA; H1, H2A, H2B, H3 e H4; muito conservadas (H4 de ervilha e de boi diferem em 2 de 102 aminoácidos)",
        ],
        [
          "Proteínas não histônicas",
          "grupo variado, muitas ácidas",
          "estrutura do cromossomo (topoisomerase II, condensina), replicação e reparo (polimerases), ativação de genes (HMG)",
        ],
        ["RNA", "cerca de 3% da cromatina", "a menor parte"],
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Por que o núcleo é basófilo",
      text: "As histonas, de carga positiva, se prendem aos fosfatos do DNA, mas não neutralizam todos. Sobram fosfatos com carga negativa, e a cromatina fica **ácida**: atrai corantes básicos como a hematoxilina. É a **basofilia** que deixa o núcleo roxo na lâmina corada por HE.",
    },
    fontes(S.jcCromatina, S.jcHistonas, S.jcNucleossomo, S.albCondensado, S.albRemodelagem),

    // ---------------------------- 6. nucleossomo e compactação
    { type: "secao", title: "6. O nucleossomo e os níveis de compactação", espacial: true },
    {
      type: "texto",
      text: "A unidade da cromatina é o **nucleossomo**. Seu cerne é um **octâmero de histonas**, duas de cada uma das H2A, H2B, H3 e H4: um tetrâmero de H3 e H4 no centro e um dímero de H2A e H2B de cada lado. Em volta dele, o DNA dá cerca de **1,7 volta** (cerca de 147 pares de bases, pelo Alberts). Entre um cerne e outro fica o **DNA de ligação**, de até cerca de 80 pares de bases. Somando, há um nucleossomo a cada **cerca de 200 pares de bases**. As **caudas** das histonas saem do cerne e recebem acetilação, metilação e fosforilação.",
    },
    esquema(
      "nucleossomo",
      "O octâmero de histonas, a partícula com o DNA enrolado e a H1, e o colar de contas.",
    ),
    figuraCommons(
      "citologia-nucleossomos-met",
      "Cromatina descondensada de hemácia de galinha ao microscópio eletrônico: o colar de contas, com os nucleossomos como contas e o DNA de ligação como fio.",
    ),
    esquema(
      "compactacao-cromatina",
      "Os níveis de compactação, da dupla-hélice ao cromossomo metafásico.",
    ),
    {
      type: "lista",
      ordered: true,
      items: [
        "**Colar de contas (fibra de 10 nm).** Os nucleossomos em fila. Forma cerca de 10% da cromatina da intérfase, a mais ativa.",
        "**Fibra de 30 nm.** A **histona H1** se liga ao DNA na entrada e na saída de cada nucleossomo e, junto com as caudas das histonas, empilha os nucleossomos em zigue-zague. É a forma da maior parte da cromatina na intérfase, pelo Junqueira.",
        "**Alças.** A fibra forma alças de 50 a 200 mil pares de bases, presas à lâmina e à matriz nuclear por trechos de DNA ricos em AT.",
        "**Cromossomo.** Na divisão, as alças se enovelam até o cromossomo metafásico, o grau máximo de condensação.",
      ],
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "O nucleossomo não é fixo",
      text: "**Complexos de remodelagem da cromatina dependentes de ATP** mudam a posição dos nucleossomos no DNA e expõem trechos que precisam ser lidos. O Alberts estima que um nucleossomo típico é substituído a cada 1 ou 2 horas.",
    },
    fontes(
      S.jcNucleossomo,
      S.jcFibras,
      S.jcCinetocoro,
      S.albCondensado,
      S.albNucleossomo,
      S.albRemodelagem,
      S.albFibra30,
    ),

    // --------------------------- 7. eucromatina e heterocromatina
    { type: "secao", title: "7. Eucromatina e heterocromatina" },
    {
      type: "texto",
      text: "Ao microscópio de luz, a cromatina da intérfase tem dois aspectos. A **eucromatina** é frouxa e clara; a **heterocromatina** é compacta e se cora forte. Só a cromatina aberta pode ser **transcrita**: a heterocromatina fica calada. A **acetilação** das caudas das histonas desenrola a fibra de 30 nm em fibra de 10 nm e favorece a transcrição; o Alberts descreve as enzimas que põem (acetiltransferases de histonas) e tiram (desacetilases) o grupo acetil. Na divisão, a condensação total impede a transcrição, que volta na telófase.",
    },
    esquema(
      "eucromatina-heterocromatina",
      "Eucromatina acetilada e aberta, heterocromatina compacta e calada, e os dois tipos de heterocromatina.",
    ),
    {
      type: "tabela",
      head: ["", "Heterocromatina constitutiva", "Heterocromatina facultativa"],
      rows: [
        ["Quando condensa", "sempre, em todas as células", "em umas células sim, em outras não"],
        [
          "DNA",
          "sequências muito repetitivas, que não são transcritas",
          "genes comuns, que poderiam ser lidos mas estão desligados",
        ],
        [
          "Onde",
          "centrômeros, telômeros, constrições secundárias",
          "exemplo clássico: um dos dois X da mulher",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "O X inativo e a cromatina sexual",
      text: "Na mulher, um dos dois cromossomos X é inativado ainda no embrião, **ao acaso**: em algumas células fica calado o X do pai; em outras, o da mãe. As células-filhas herdam a escolha, e o corpo da mulher vira um **mosaico**. O X inativo aparece no núcleo como um grumo escuro, a **cromatina sexual**: no **neutrófilo**, como um apêndice em forma de **raquete**; na mucosa da **boca**, como uma partícula encostada no envoltório. Isso permite o diagnóstico citológico do sexo.",
    },
    {
      type: "texto",
      text: "**A heterocromatina se espalha.** Quando um trecho de eucromatina vai parar perto de heterocromatina, por uma quebra e religação do cromossomo, os genes dele costumam ser desligados: é o **efeito de posição**. Uma vez formada, a heterocromatina tende a gerar mais heterocromatina e a passar para as células-filhas. Pelo Alberts, mais de 10% do genoma está nessa forma.",
    },
    fontes(
      S.jcFibras,
      S.jcRepetitivo,
      S.jcHetero,
      S.jcMatriz,
      S.albHetero,
      S.albHeteroX,
      S.albModificacoes,
    ),

    // ------------------------------------- 8. genes no núcleo
    { type: "secao", title: "8. Do gene ao RNA, dentro do núcleo" },
    {
      type: "texto",
      text: "Um **gene** é um trecho de DNA que dá um produto funcional: um RNA ou uma proteína. Nos eucariontes, a maioria dos genes tem **éxons**, que ficam no RNA final, separados por **íntrons**, que saem. O gene inteiro é transcrito; depois, ainda no núcleo, o **splicing** corta os íntrons e junta os éxons. Quem faz isso é o **spliceossomo**, montado com cinco pequenos RNAs nucleares (snRNA U1, U2, U4, U5 e U6) e proteínas. Os genes das histonas são uma exceção: não têm íntrons.",
    },
    {
      type: "tabela",
      head: ["Enzima", "O que transcreve"],
      rows: [
        ["RNA-polimerase I", "os rRNAs 28S, 18S e 5,8S, no nucléolo"],
        ["RNA-polimerase II", "os mRNAs e alguns snRNAs"],
        ["RNA-polimerase III", "os tRNAs, o rRNA 5S e alguns snRNAs"],
      ],
    },
    {
      type: "lista",
      items: [
        "**DNA de cópia única.** A maior parte dos genes que codificam proteínas; cerca de 58% do genoma dos mamíferos, pelo Junqueira.",
        "**DNA medianamente repetitivo.** De cem a dez mil cópias: os genes do rRNA, os das histonas (30 a 40 cópias no ser humano) e os transposons.",
        "**DNA altamente repetitivo.** Mais de dez mil cópias de sequências curtas, o **DNA satélite**, concentrado nos centrômeros.",
        "**Paradoxo do valor C.** A quantidade de DNA não acompanha a complexidade: certos anfíbios têm cerca de 30 vezes mais DNA que o ser humano. Grande parte do genoma não codifica proteína.",
      ],
    },
    fontes(S.jcFibras, S.jcRepetitivo, S.jcCromatina, S.albGenoma),

    // ------------------------------------------ 9. nucléolo
    { type: "secao", title: "9. O nucléolo: a fábrica de ribossomos", espacial: true },
    {
      type: "texto",
      text: "O **nucléolo** é uma estrutura esférica **sem membrana**, de 1 a 7 µm, bem visível ao microscópio de luz. Seu tamanho acompanha a síntese de proteínas: é grande em células que fazem muita proteína e pequeno, em anel, nos linfócitos. Ele se forma em volta das **regiões organizadoras do nucléolo** (NOR), trechos com centenas de cópias dos genes do rRNA, que no ser humano ficam nas **constrições secundárias** de cinco pares de cromossomos **acrocêntricos** (13, 14, 15, 21 e 22). São 10 NOR, mas em geral só um nucléolo, porque os pequenos se fundem.",
    },
    esquema(
      "nucleolo-ribossomos",
      "As três regiões do nucléolo e o caminho do pré-rRNA 45S até as subunidades 40S e 60S.",
    ),
    figuraCommons(
      "citologia-nucleolo-met",
      "Parte de uma célula HeLa ao microscópio eletrônico (rótulos em inglês: nucleolus, nucleus, cytoplasm). O nucléolo aparece como uma região mais densa, sem membrana em volta, dentro do núcleo.",
    ),
    {
      type: "tabela",
      head: ["Região", "Aspecto", "O que acontece"],
      rows: [
        ["Centro fibrilar", "claro, no centro", "fica o DNA ribossômico com a RNA-polimerase I"],
        [
          "Componente fibrilar denso",
          "fibrilas finas, em volta do centro",
          "o pré-rRNA 45S recém-feito começa a ser cortado pelas snoRNP e a receber proteínas",
        ],
        [
          "Componente granular",
          "grânulos de cerca de 15 nm, por fora",
          "acabamento e montagem das subunidades do ribossomo",
        ],
      ],
    },
    {
      type: "lista",
      items: [
        "**Os cortes.** O pré-rRNA 45S, de cerca de 13 mil nucleotídeos, é cortado nos rRNAs **18S**, **5,8S** e **28S**; os espaçadores são degradados no núcleo.",
        "**O 5S vem de fora.** É feito pela RNA-polimerase III em outro ponto do DNA e levado ao nucléolo.",
        "**As proteínas vêm do citoplasma.** São traduzidas lá e importadas pelos poros: cerca de 33 entram na subunidade menor e 49 na maior.",
        "**A saída.** A subunidade **40S** (com o 18S) e a **60S** (com o 28S, o 5,8S e o 5S) saem **separadas** pelos poros, com exportinas e a Ran, e só se juntam no citoplasma.",
        "**Outros trabalhos.** O nucléolo também monta a partícula de reconhecimento de sinal e a telomerase.",
        "**Na mitose.** O nucléolo se desfaz na prófase e se refaz na telófase.",
      ],
    },
    figuraCommons(
      "citologia-hela-nucleolos",
      "Células HeLa com marcações fluorescentes: os nucléolos (proteína fibrilarina) em vermelho, dentro do núcleo corado em roxo; os microtúbulos em verde e as mitocôndrias em amarelo. Cada núcleo tem alguns nucléolos.",
    ),
    fontes(S.jcHetero, S.jcNucleolo, S.jcSubunidades, S.albNucleolo, S.albNucleoloCiclo),

    // --------------------------------------- 10. nucleoplasma
    { type: "secao", title: "10. O nucleoplasma e a matriz nuclear" },
    {
      type: "texto",
      text: "O **nucleoplasma** é a solução em que ficam a cromatina e os nucléolos: água, íons, nucleotídeos, RNAs e muitas proteínas, como as polimerases, as topoisomerases e as helicases. Quando se digere o DNA e se extrai quase toda a proteína do núcleo, sobra uma armação com a forma original, a **matriz nuclear**: a lâmina, o resto do nucléolo e uma rede interna. Cada cromossomo ocupa uma região própria do núcleo, o seu **território**. A eucromatina, rica em genes, tende a ficar no **centro**; a heterocromatina, na **periferia**, junto ao envoltório. No nucleoplasma também há **proteassomos**, que degradam proteínas, como as que controlam o ciclo celular.",
    },
    fontes(S.jcSubunidades, S.jcMatriz),

    // ------------------------------- 11. cromossomo e cariótipo
    { type: "secao", title: "11. O cromossomo metafásico e o cariótipo", espacial: true },
    {
      type: "texto",
      text: "Antes de se dividir, a célula duplica o DNA. Por isso o **cromossomo metafásico** tem **duas cromátides-irmãs**, cada uma com uma molécula de DNA. Elas ficam unidas pela **coesina**, enquanto a **condensina** compacta cada uma. Quando se tiram as histonas, sobra um **esqueleto** de proteínas não histônicas ácidas, ao qual a fibra de 30 nm se prende em alças. A estreitura principal é o **centrômero** (constrição primária), com DNA satélite; nele, de cada lado, fica o **cinetócoro**, onde se prendem os microtúbulos do fuso. Nas pontas ficam os **telômeros**, com a sequência **TTAGGG** repetida muitas vezes e mantida pela **telomerase**.",
    },
    esquema(
      "cromossomo-metafasico",
      "O cromossomo metafásico com cromátides, centrômero, cinetócoros, telômeros e constrição secundária, e a classificação pela posição do centrômero.",
    ),
    figuraCommons(
      "citologia-cariotipo-bandas",
      "Ideograma do cariótipo humano: os 22 pares de autossomos e os cromossomos sexuais (XX e XY), com o padrão de bandas de cada um e o centrômero marcado como uma cintura. Repare nos acrocêntricos 13, 14, 15, 21 e 22, com o centrômero perto da ponta.",
    ),
    {
      type: "lista",
      items: [
        "**Pela posição do centrômero:** **metacêntrico** (no meio, braços iguais), **submetacêntrico** (braços desiguais), **acrocêntrico** (perto de uma ponta) e **telocêntrico** (na ponta).",
        "**Cariótipo** é o conjunto dos cromossomos da espécie, com número, tamanho e forma. Para estudá-lo, as células são tratadas com **colchicina**, que impede o fuso e para a divisão na **metáfase**, quando os cromossomos estão mais condensados. Ordenados aos pares, formam o **ideograma**.",
        "**Bandas.** O tratamento com tripsina e o corante Giemsa (bandas G) dá a cada cromossomo um padrão próprio de faixas, que permite identificá-lo e achar trocas de pedaços (translocações).",
        "**Números.** As células somáticas são **diploides** (2n); os gametas, **haploides** (n). No ser humano, **2n = 46**: 22 pares de autossomos e um par de cromossomos sexuais.",
      ],
    },
    fontes(
      S.jcCromossomo,
      S.jcCinetocoro,
      S.jcTelomeros,
      S.jcCariotipo,
      S.albCariotipo,
      S.albGenoma,
    ),

    // ------------------------------------------ 12. clínica
    { type: "secao", title: "12. Na clínica" },
    {
      type: "tabela",
      head: ["Situação", "O que está por trás", "Para que serve saber"],
      rows: [
        [
          "Distrofia muscular de Emery-Dreifuss",
          "mutação na emerina, da membrana nuclear interna",
          "contraturas; o risco maior está na condução elétrica do coração",
        ],
        [
          "Laminopatias",
          "mutações no gene da lamina A",
          "distrofias musculares com alterações cardíacas",
        ],
        [
          "Cromatina sexual",
          "um X inativo, condensado, em cada célula da mulher",
          "diagnóstico citológico do sexo em neutrófilos e na mucosa bucal",
        ],
        [
          "Cariótipo com bandas G",
          "colchicina para na metáfase; Giemsa marca as bandas",
          "achar alterações de número e trocas de pedaços entre cromossomos",
        ],
        [
          "Basofilia do núcleo",
          "fosfatos do DNA não neutralizados pelas histonas",
          "o núcleo roxo na hematoxilina; grumos densos de cromatina ajudam a reconhecer tipos celulares, como o plasmócito",
        ],
      ],
    },
    fontes(S.jcLamina, S.jcCromatina, S.jcHistonas, S.jcHetero, S.jcTelomeros, S.albCariotipo),

    // ------------------------------------ 13. divergências
    { type: "secao", title: "13. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        "**DNA no cerne do nucleossomo.** Junqueira: cerca de **146** pares de bases e DNA de ligação de 15 a 80. Alberts: **147** pares de bases e DNA de ligação de poucos até cerca de 80. Os dois chegam a cerca de 200 por nucleossomo.",
        "**O que passa livre pelo poro.** Junqueira: moléculas de até **9 nm** de diâmetro. Alberts: até cerca de **5 mil dáltons** passam livremente, e proteínas acima de **60 mil dáltons** não entram por difusão. Medidas diferentes (tamanho e massa) para a mesma ideia.",
        "**Quantas proteínas no poro.** Junqueira: mais de 100 moléculas, de cerca de 30 tipos. Alberts: cerca de 30 nucleoporinas diferentes, cada uma em várias cópias. Concordam nos 30 tipos.",
        "**A fibra de 30 nm.** O Junqueira a trata como a forma da maior parte da cromatina na intérfase. O Alberts diz que ela aparece em preparações, mas que dentro da célula a cromatina parece menos regular.",
      ],
    },
    fontes(
      S.jcTransporte,
      S.jcNucleossomo,
      S.jcFibras,
      S.jcHetero,
      S.albNpc,
      S.albNpcTrafego,
      S.albNucleossomo,
      S.albFibra30,
      S.albHetero,
    ),

    // ------------------------------------ 14. armadilhas
    { type: "secao", title: "14. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"O nucléolo tem membrana"**: não tem; é uma região densa do núcleo.',
        '**"A membrana interna do envoltório continua no retículo"**: quem continua é a externa, que tem ribossomos.',
        '**"As proteínas nucleares são feitas no núcleo"**: são feitas no citoplasma e importadas pelos poros.',
        '**"Proteínas precisam se desdobrar para entrar no núcleo"**: atravessam o poro já dobradas.',
        '**"A RanGTP fica no citoplasma"**: fica no núcleo; no citoplasma predomina a RanGDP.',
        '**"Cromatina e cromossomo são estruturas diferentes"**: são o mesmo DNA com proteínas, em graus diferentes de condensação.',
        '**"A heterocromatina é transcrita"**: é a parte calada; a ativa é a eucromatina aberta.',
        '**"A acetilação compacta a cromatina"**: a acetilação abre a cromatina e favorece a transcrição.',
        '**"As subunidades do ribossomo saem do núcleo já unidas"**: saem separadas e se juntam no citoplasma.',
        '**"O rRNA 5S é feito no nucléolo"**: é feito fora dele, pela RNA-polimerase III.',
        '**"O centrômero fica sempre no meio"**: sua posição varia, e é ela que classifica o cromossomo.',
      ],
    },
    fontes(
      S.jcNucleo,
      S.jcTransporte,
      S.jcRan,
      S.jcCromatina,
      S.jcHetero,
      S.jcSubunidades,
      S.jcCromossomo,
      S.albImportinas,
      S.albRan,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Núcleo interfásico: envoltório + cromatina + nucléolo + nucleoplasma. Forma acompanha a célula; basal em células secretoras.",
        "Envoltório: 2 membranas; espaço perinuclear 30–50 nm; externa com ribossomos, contínua com o RER; interna com emerina, LBR, LAP; nesprinas ligam ao citoesqueleto.",
        "Poro: ≈ 30 tipos de nucleoporinas; 2 anéis óctuplos; canal com repetições FG; cesta nuclear; 125 MDa; 3–4 mil por núcleo.",
        "Passa livre o pequeno; o grande vai com importina (sinal rico em Lys e Arg) ou exportina; não precisa desdobrar.",
        "Ran: RanGTP no núcleo (GEF preso à cromatina), RanGDP no citoplasma (GAP). RanGTP solta a carga da importina; exportina sai com carga + RanGTP.",
        "Lâmina: laminas (filamento intermediário), 20–50 nm; B em todas as células, A e C nas diferenciadas; Cdk fosforila → desmonta na mitose; desfosforila na telófase.",
        "Emery-Dreifuss: emerina; contraturas + condução cardíaca. Laminopatias: lamina A.",
        "Cromatina = DNA + histonas + não histônicas (+ 3% RNA). Basofilia: fosfatos livres.",
        "Histonas: H1, H2A, H2B, H3, H4; básicas (Lys, Arg); H3 e H4 muito conservadas; H1 = de ligação, menos conservada.",
        "Nucleossomo: octâmero (H3-H4)₂ + 2 (H2A-H2B); ≈ 147 pb, 1,7 volta; ligação até ≈ 80 pb; ≈ 200 pb no total.",
        "Compactação: 2 nm → 10 nm (colar) → 30 nm (H1, zigue-zague) → alças (50–200 kpb) → cromossomo (≈ 7 mil ×).",
        "Acetilação abre (ativa); eucromatina no centro, heterocromatina na periferia.",
        "Heterocromatina constitutiva (repetitiva: centrômero, telômero) × facultativa (X inativo, ao acaso, mosaico; raquete no neutrófilo).",
        "Splicing: spliceossomo (snRNA U1, U2, U4, U5, U6). Pol I: 28S, 18S, 5,8S; Pol II: mRNA; Pol III: tRNA, 5S.",
        "Nucléolo: sem membrana; CF (rDNA, pol I), CFD (45S, snoRNP), CG (subunidades). NOR nos acrocêntricos 13, 14, 15, 21, 22.",
        "45S → 18S + 5,8S + 28S; 5S de fora; proteínas importadas; 40S e 60S saem separadas.",
        "Cromossomo metafásico: 2 cromátides (coesina une, condensina compacta); centrômero + cinetócoro; telômeros TTAGGG (telomerase).",
        "Meta, submeta, acro, telocêntrico. Cariótipo com colchicina; bandas G (tripsina + Giemsa); 2n = 46.",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Quais são as partes do núcleo interfásico?",
          a: "Envoltório nuclear, cromatina, nucléolo e nucleoplasma.",
          sources: toSourceRefs([S.jcNucleo]),
        },
        {
          q: "**Fixação.** Descreva o envoltório nuclear.",
          a: "Duas membranas separadas pelo espaço perinuclear. A externa tem ribossomos e continua no retículo endoplasmático rugoso; a interna se apoia na lâmina nuclear. As duas se fundem nos poros, ocupados pelos complexos de poro.",
          sources: toSourceRefs([S.jcNucleo, S.jcPoros, S.albNpc]),
        },
        {
          q: "**Fixação.** Como é formado o nucleossomo?",
          a: "Por um octâmero de histonas, duas de cada uma das H2A, H2B, H3 e H4, com cerca de 147 pares de bases de DNA dando 1,7 volta em torno dele; somado ao DNA de ligação, dá cerca de 200 pares de bases.",
          sources: toSourceRefs([S.jcNucleossomo, S.albNucleossomo]),
        },
        {
          q: "**Fixação.** Quais são as três regiões do nucléolo e o que acontece em cada uma?",
          a: "No centro fibrilar ficam o DNA ribossômico e a RNA-polimerase I; no componente fibrilar denso, o pré-rRNA recém-transcrito começa a ser processado; no componente granular, as subunidades do ribossomo são acabadas.",
          sources: toSourceRefs([S.jcNucleolo]),
        },
        {
          q: "**Compreensão.** Como a Ran dá sentido ao transporte entre núcleo e citoplasma?",
          a: "A proteína que faz a Ran hidrolisar o GTP (GAP) fica no citoplasma, e a que recoloca o GTP (GEF) fica no núcleo. Assim, há RanGTP no núcleo e RanGDP no citoplasma. A RanGTP faz a importina soltar a carga dentro do núcleo; a exportina só leva a carga junto com a RanGTP e a solta quando o GTP é hidrolisado no citoplasma.",
          sources: toSourceRefs([S.jcRan, S.albRan]),
        },
        {
          q: "**Compreensão.** Por que a acetilação das histonas favorece a transcrição?",
          a: "Porque a acetilação desenrola a fibra de 30 nm em fibra de 10 nm. A cromatina fica aberta, e só a cromatina aberta pode ser transcrita.",
          sources: toSourceRefs([S.jcFibras, S.jcHetero, S.albModificacoes]),
        },
        {
          q: "**Compreensão.** Compare heterocromatina constitutiva e facultativa.",
          a: "A constitutiva fica condensada sempre e em todas as células; é feita de DNA muito repetitivo, que não é transcrito, nos centrômeros, telômeros e constrições secundárias. A facultativa fica condensada em umas células e não em outras e contém genes que poderiam ser lidos; o exemplo é um dos X da mulher.",
          sources: toSourceRefs([S.jcHetero]),
        },
        {
          q: "**Compreensão.** O que acontece com o envoltório nuclear na mitose?",
          a: "No início, a cinase dependente de ciclina fosforila as laminas e as proteínas do poro: a lâmina se desfaz e o envoltório se fragmenta. Na telófase, as laminas são desfosforiladas e o envoltório se refaz em volta de cada conjunto de cromossomos.",
          sources: toSourceRefs([S.jcLamina, S.albMitose]),
        },
        {
          q: "**Aplicação.** Uma proteína nuclear perdeu, por mutação, as lisinas e argininas do seu sinal de localização. O que acontece com ela?",
          a: "As importinas deixam de reconhecê-la e ela fica no citoplasma, onde foi feita. Se for grande demais para passar livre pelo poro, não chega ao núcleo e não faz sua função.",
          sources: toSourceRefs([S.jcTransporte, S.albNpcTrafego]),
        },
        {
          q: "**Aplicação.** Num esfregaço de sangue de uma mulher, alguns neutrófilos têm um pequeno apêndice em forma de raquete no núcleo. O que é?",
          a: "A cromatina sexual: o cromossomo X inativo, condensado como heterocromatina facultativa. Ele aparece em células de quem tem dois X e permite o diagnóstico citológico do sexo.",
          sources: toSourceRefs([S.jcHetero]),
        },
        {
          q: "**Aplicação.** Um paciente jovem tem contraturas nos cotovelos e calcanhares e alterações no eletrocardiograma; o exame genético mostra mutação na emerina. Onde fica essa proteína?",
          a: "Na membrana nuclear interna, onde ajuda a prender a lâmina e a cromatina. A doença é a distrofia muscular de Emery-Dreifuss, uma envelopatia; o maior risco vem das alterações da condução cardíaca.",
          sources: toSourceRefs([S.jcLamina]),
        },
        {
          q: "**Aplicação.** Por que o laboratório usa colchicina para fazer o cariótipo?",
          a: "Porque a colchicina impede a montagem dos microtúbulos do fuso e para a divisão na metáfase, quando os cromossomos estão no grau máximo de condensação e podem ser contados e comparados.",
          sources: toSourceRefs([S.jcTelomeros]),
        },
        {
          q: "**Integração.** Siga uma proteína ribossômica e um rRNA até formarem um ribossomo no citoplasma.",
          a: "A proteína é traduzida no citoplasma e entra no núcleo pelo poro, levada por uma importina. No nucléolo, a RNA-polimerase I transcreve o pré-rRNA 45S, que é cortado em 18S, 5,8S e 28S e recebe as proteínas; o 5S chega de fora. As subunidades 40S e 60S saem separadas pelos poros, com exportinas e a Ran, e se juntam no citoplasma.",
          sources: toSourceRefs([S.jcNucleolo, S.jcSubunidades, S.albNucleolo, S.albNpc]),
        },
        {
          q: "**Integração.** Uma célula embrionária e uma hemácia nucleada têm núcleos com números de poros muito diferentes. Qual tem mais e por quê?",
          a: "A embrionária, porque faz muita proteína: as proteínas nucleares precisam entrar e as subunidades do ribossomo e os RNAs precisam sair. O número de poros acompanha a atividade de síntese da célula.",
          sources: toSourceRefs([S.jcPoros, S.albNpcTrafego]),
        },
      ],
    },
  ],
};
