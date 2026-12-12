import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia I): retículo endoplasmático, Golgi e via
 * secretora, do zero ao nível de quem lê artigo. Escrita com palavras
 * próprias a partir de dois livros do acervo, com a página do PDF da
 * biblioteca em cada trecho:
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 12, Compartimentos
 *   intracelulares e endereçamento de proteínas; cap. 13, Tráfego
 *   intracelular de vesículas): sinal, translócon, topologia, glicosilação,
 *   controle de qualidade, capas, Rab, SNAREs, Golgi e secreção;
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 10, Organelas
 *   envolvidas na síntese e na degradação de macromoléculas): o nível do
 *   curso, a morfologia, o REL e as doenças.
 *
 * Lisossomos, endossomos e autofagia ficam para a aula seguinte
 * (lisossomos e peroxissomos); aqui o lisossomo aparece só como destino da
 * manose-6-fosfato. As fotos são do Wikimedia Commons, com licença livre
 * (data/figuras/commons.json).
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (
  chapter: "12" | "13",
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

const jc = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter: "10",
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const ENDOMEMBRANAS_SRC = {
  // Alberts, cap. 12
  albCompartimentos: alb(
    "12",
    "Todas as células eucarióticas têm o mesmo conjunto básico de organelas",
    677,
    "Tabela 12-2",
  ),
  albVolumes: alb(
    "12",
    "A origem evolutiva pode ajudar a explicar a relação topológica das organelas",
    679,
    "Tabela 12-1",
  ),
  albTopologia: alb(
    "12",
    "A origem evolutiva e a relação topológica (lúmen e exterior)",
    680,
    "Figura 12-4",
  ),
  albSinais: alb(
    "12",
    "As sequências-sinal e os receptores de endereçamento direcionam proteínas aos destinos celulares corretos",
    683,
    "Tabela 12-3",
  ),
  albRe: alb("12", "O retículo endoplasmático", 705),
  albDiverso: alb("12", "O RE é estrutural e funcionalmente diverso", 706),
  albMicrossomos: alb(
    "12",
    "O RE é estrutural e funcionalmente diverso (microssomos)",
    707,
    "Painel 12-1",
  ),
  albDescoberta: alb(
    "12",
    "As sequências-sinal foram descobertas primeiro em proteínas importadas para o RE rugoso",
    708,
    "Figura 12-36",
  ),
  albSrp: alb(
    "12",
    "Uma partícula de reconhecimento de sinal (SRP) direciona a sequência-sinal do RE para um receptor específico na membrana",
    709,
    "Figuras 12-37 e 12-38",
  ),
  albPausa: alb(
    "12",
    "A ligação da SRP ao peptídeo-sinal (pausa na tradução)",
    710,
    "Figura 12-39",
  ),
  albRibossomos: alb(
    "12",
    "A cadeia polipeptídica atravessa um canal aquoso no translocador",
    711,
    "Figura 12-40",
  ),
  albSec61: alb(
    "12",
    "A cadeia polipeptídica atravessa um canal aquoso no translocador (Sec61)",
    712,
    "Figura 12-41",
  ),
  albPosTraducional: alb(
    "12",
    "A translocação através da membrana do RE nem sempre necessita do alongamento da cadeia polipeptídica em andamento",
    713,
    "Figura 12-42",
  ),
  albParada: alb(
    "12",
    "Em proteínas transmembrana de passagem única, somente uma sequência-sinal interna do RE permanece na bicamada lipídica",
    715,
    "Figuras 12-43 e 12-44",
  ),
  albMultipasso: alb(
    "12",
    "As combinações de sinais de início e de parada da transferência determinam a topologia das proteínas transmembrana de passagem múltipla",
    716,
    "Figuras 12-45 e 12-46",
  ),
  albCauda: alb(
    "12",
    "Proteínas ancoradas pela cauda são integradas na membrana do RE por um mecanismo especial",
    718,
  ),
  albPdi: alb(
    "12",
    "As cadeias polipeptídicas transportadas enovelam-se e são montadas no lúmen do RE rugoso",
    718,
  ),
  albGlicosilacao: alb(
    "12",
    "A maioria das proteínas sintetizadas no RE rugoso é glicosilada pela adição de um oligossacarídeo comum ligado ao N",
    719,
    "Figuras 12-47 e 12-48",
  ),
  albPoda: alb(
    "12",
    "A maioria das proteínas sintetizadas no RE rugoso é glicosilada (poda no RE)",
    720,
    "Figura 12-49",
  ),
  albCalnexina: alb(
    "12",
    "Os oligossacarídeos são utilizados como “rótulos” para marcar o estado de enovelamento da proteína",
    721,
    "Figura 12-50",
  ),
  albErad: alb(
    "12",
    "As proteínas enoveladas inadequadamente são exportadas do RE e degradadas no citosol",
    722,
    "Figura 12-51",
  ),
  albUpr: alb(
    "12",
    "As proteínas mal enoveladas no RE ativam uma resposta à proteína desenovelada",
    723,
    "Figura 12-52",
  ),
  albGpi: alb(
    "12",
    "Algumas proteínas de membrana adquirem uma âncora de glicosilfosfatidilinositol (GPI) ligada covalentemente",
    724,
    "Figura 12-52",
  ),
  albLipideos: alb("12", "A maioria das bicamadas lipídicas é montada no RE", 725, "Figura 12-53"),
  albCeramida: alb(
    "12",
    "A maioria das bicamadas lipídicas é montada no RE (colesterol e ceramida)",
    726,
    "Figura 12-54",
  ),
  albTrocaLipideos: alb(
    "12",
    "A maioria das bicamadas lipídicas é montada no RE (distribuição)",
    727,
  ),
  // Alberts, cap. 13
  albCapas: alb("13", "Existem vários tipos de vesículas revestidas", 733, "Figuras 13-3 e 13-4"),
  albClatrina: alb(
    "13",
    "A montagem do revestimento de clatrina direciona a formação de vesículas",
    734,
    "Figura 13-5",
  ),
  albAdaptadoras: alb(
    "13",
    "Proteínas adaptadoras selecionam a carga para as vesículas revestidas por clatrina",
    735,
    "Figura 13-6",
  ),
  albDinamina: alb(
    "13",
    "Proteínas citoplasmáticas regulam a liberação e a remoção do revestimento das vesículas",
    738,
    "Figura 13-10",
  ),
  albGtpases: alb(
    "13",
    "GTPases monoméricas controlam a montagem do revestimento",
    739,
    "Figura 13-12",
  ),
  albProcolageno: alb(
    "13",
    "Nem todas as vesículas de transporte são esféricas",
    740,
    "Figura 13-15",
  ),
  albRab: alb(
    "13",
    "As proteínas Rab guiam as vesículas de transporte para suas membranas-alvo",
    741,
    "Tabela 13-1",
  ),
  albSnare: alb("13", "SNAREs são mediadoras da fusão de membranas", 744, "Figuras 13-18 e 13-19"),
  albNsf: alb(
    "13",
    "SNAREs atuantes precisam ser afastadas antes que possam funcionar novamente",
    745,
    "Figura 13-20",
  ),
  albCopii: alb(
    "13",
    "Proteínas deixam o RE em vesículas de transporte revestidas por COPII",
    747,
    "Figura 13-21",
  ),
  albSaida: alb(
    "13",
    "Apenas as proteínas que são enoveladas e montadas adequadamente podem deixar o RE",
    748,
  ),
  albErgic: alb(
    "13",
    "Agrupamentos tubulares de vesículas são mediadores do transporte do RE para o aparelho de Golgi",
    749,
    "Figura 13-22",
  ),
  albKdel: alb(
    "13",
    "A via de recuperação para o RE utiliza sinais de seleção",
    749,
    "Figura 13-23",
  ),
  albRetencao: alb(
    "13",
    "Muitas proteínas são seletivamente retidas nos compartimentos onde atuam",
    750,
  ),
  albGolgi: alb(
    "13",
    "O aparelho de Golgi consiste em uma série ordenada de compartimentos",
    751,
    "Figuras 13-24 e 13-25",
  ),
  albCisTrans: alb(
    "13",
    "O aparelho de Golgi consiste em uma série ordenada de compartimentos (cis e trans)",
    752,
    "Figura 13-26",
  ),
  albComplexos: alb(
    "13",
    "Cadeias de oligossacarídeos são processadas no aparelho de Golgi",
    753,
    "Figuras 13-28 e 13-29",
  ),
  albEndoH: alb(
    "13",
    "Cadeias de oligossacarídeos são processadas no aparelho de Golgi (Endo H)",
    754,
    "Figura 13-30",
  ),
  albProteoglicanos: alb(
    "13",
    "Os proteoglicanos são montados no aparelho de Golgi",
    755,
    "Figuras 13-32 e 13-33",
  ),
  albProposito: alb("13", "Qual é o propósito da glicosilação?", 756),
  albMaturacao: alb(
    "13",
    "O transporte através do aparelho de Golgi pode ocorrer pela maturação das cisternas",
    756,
    "Figura 13-34",
  ),
  albM6p: alb(
    "13",
    "Um receptor de manose-6-fosfato seleciona hidrolases lisossômicas na rede trans de Golgi",
    763,
    "Figura 13-43",
  ),
  albCelulaI: alb(
    "13",
    "Defeitos na GlcNAc-fosfotransferase causam uma doença de depósito lisossômico em humanos",
    764,
    "Figura 13-44",
  ),
  albHepatocito: alb("13", "Defeitos na GlcNAc-fosfotransferase (via independente de M6P)", 765),
  albConstitutiva: alb(
    "13",
    "Muitas proteínas e lipídeos são automaticamente carregados da rede trans de Golgi (TGN) para a superfície celular",
    777,
    "Figura 13-63",
  ),
  albGranulos: alb("13", "Vesículas secretoras brotam da rede trans de Golgi", 778, "Figura 13-64"),
  albConcentracao: alb(
    "13",
    "Precursores de proteínas secretoras são proteoliticamente processados durante a formação das vesículas secretoras",
    779,
    "Figura 13-65",
  ),
  albProteolise: alb(
    "13",
    "Precursores de proteínas secretoras são proteoliticamente processados (pré-pró-proteínas)",
    780,
    "Figura 13-66",
  ),
  albSinalCa: alb(
    "13",
    "As vesículas secretoras esperam próximo à membrana plasmática até que sejam sinalizadas para liberar os seus conteúdos",
    780,
  ),
  albSinapticas: alb(
    "13",
    "Para a exocitose rápida, as vesículas sinápticas são aprontadas na membrana plasmática pré-sináptica",
    781,
    "Figura 13-67",
  ),
  albAcinar: alb(
    "13",
    "Alguns eventos de exocitose regulada servem para aumentar a membrana plasmática",
    784,
  ),
  albPolarizadas: alb(
    "13",
    "Células polarizadas direcionam proteínas da rede trans de Golgi para o domínio apropriado da membrana plasmática",
    785,
    "Figura 13-70",
  ),
  // Junqueira & Carneiro, cap. 10
  jcPolirribossomos: jc("Retículo endoplasmático: polirribossomos livres e aderidos", 201),
  jcTiposCelulares: jc(
    "Quatro tipos de célula conforme o destino das proteínas",
    202,
    "Figura 10.1",
  ),
  jcMorfologia: jc("Retículo rugoso e liso: morfologia e composição", 204, "Figura 10.4"),
  jcFuncoes: jc("Funções do retículo endoplasmático", 205, "Figura 10.5"),
  jcSinal: jc("Síntese de proteínas no RER: sequência sinal, PRS e translocon", 206, "Figura 10.6"),
  jcTranslocon: jc("Translocação, sequência de parada e chaperonas", 207, "Figura 10.7"),
  jcGlicosilacao: jc(
    "Controle de qualidade e glicosilação no RER; elemento transicional",
    208,
    "Figura 10.8",
  ),
  jcRetencao: jc("Retenção de proteínas no RE; síntese de lipídios no REL", 209, "Figura 10.9"),
  jcEsteroides: jc("REL: colesterol, ceramida, hormônios esteroides e desintoxicação", 210),
  jcDesintoxicacao: jc(
    "REL: desintoxicação, glicogenólise e reserva de cálcio",
    211,
    "Figura 10.10",
  ),
  jcLtp: jc("Distribuição dos lipídios; complexo de Golgi", 212, "Figura 10.11"),
  jcGolgi: jc("Complexo de Golgi: estrutura e polaridade", 213, "Figura 10.12"),
  jcGolgiComposicao: jc("Complexo de Golgi: composição", 214),
  jcGolgiFuncoes: jc(
    "Complexo de Golgi: glicosilação, sulfatação e fosforilação",
    215,
    "Figura 10.13",
  ),
  jcSecrecao: jc("Doenças do processamento; secreção constitutiva e regulada", 216, "Quadro 10.1"),
  jcClatrina: jc("Vesículas revestidas: clatrina e proteínas adaptadoras", 217, "Figura 10.15"),
  jcCop: jc("Vesículas revestidas por COP; SNAREs", 218, "Figura 10.16"),
  jcConcentracao: jc("Concentração e processamento das proteínas de secreção", 219, "Figura 10.17"),
} as const;

const S = ENDOMEMBRANAS_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "via-secretora"
    | "sinal-srp"
    | "topologia-membrana"
    | "glicosilacao-calnexina"
    | "copii-copi"
    | "golgi-compartimentos"
    | "fusao-snare"
    | "secrecao-regulada",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const endomembranas: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "endomembranas",
  lead: "Quase tudo o que a célula exporta, e quase toda a membrana que ela tem, nasce no retículo e passa pelo Golgi. É uma linha de montagem com endereço escrito na própria proteína, controle de qualidade na saída e vesículas que só se fundem no destino certo.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-homeostase-transporte",
      why: "O transporte pela membrana e a endocitose, o caminho de entrada",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-lisossomos-peroxissomos",
      why: "O destino da manose-6-fosfato: lisossomos, endossomos e autofagia",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-celula-organelas-membrana",
      why: "A visão geral da célula: lisossomos, peroxissomos e mitocôndria",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "Toda proteína começa num ribossomo do citosol. Se a cadeia nasce com uma **sequência sinal** para o RE, a **PRS** leva o ribossomo ao **retículo rugoso**, e a cadeia entra na cisterna **enquanto é feita**. Lá ela é dobrada, ganha açúcares e passa por **controle de qualidade**; só sai o que dobrou certo. Vesículas a levam ao **Golgi**, que termina os açúcares e, na **rede trans**, separa a carga para três destinos: **lisossomo** (marca **manose-6-fosfato**), **secreção regulada** (grânulos que esperam um sinal) e **via constitutiva** (sai sempre). O lúmen dessas organelas equivale ao **lado de fora** da célula.",
    },
    {
      type: "numeros",
      items: [
        {
          value: "≈ metade",
          label: "de toda a membrana de uma célula animal típica é do RE (Alberts)",
        },
        { value: "14 açúcares", label: "no bloco que o RE prende de uma vez nas asparaginas" },
        {
          value: "> 90%",
          label: "das subunidades novas do receptor de célula T são destruídas antes de sair do RE",
        },
        {
          value: "200–400×",
          label: "a concentração da carga de secreção, do RE ao grânulo maduro",
        },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** A seção 1 dá o mapa: por que existem compartimentos e o caminho inteiro numa figura. A 2 é a morfologia do retículo. Da 3 à 5, a vida de uma proteína no RE: como ela chega (sinal e PRS), como fica na membrana (topologia) e como é dobrada e conferida (glicosilação, calnexina, degradação, resposta ao estresse). A 6 é o retículo liso. A 7 leva a carga ao Golgi, a 8 abre o Golgi, a 9 explica as vesículas (capas, Rab, SNAREs) e a 10 os destinos na rede trans. No fim, a clínica, as divergências entre os livros e as armadilhas.",
    },

    // ----------------------------------------------- 1. o mapa
    {
      type: "secao",
      title: "1. Do zero: por que a célula tem compartimentos",
      espacial: true,
    },
    {
      type: "texto",
      text: "Uma célula eucariótica tem cerca de mil a dez mil vezes o volume de uma bactéria. Para que milhares de reações não se atrapalhem, ela se divide em **compartimentos** cercados por membrana, cada um com suas enzimas. O **sistema de endomembranas** é o grupo ligado por vesículas: **envelope nuclear**, **retículo endoplasmático (RE)**, **Golgi**, **endossomos**, **lisossomos** e vesículas de secreção. Mitocôndrias e peroxissomos ficam de fora desse tráfego e recebem proteínas por outros caminhos.",
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "O lúmen equivale ao lado de fora",
      text: "O interior do RE, do Golgi, dos endossomos e dos lisossomos é **topologicamente equivalente ao meio extracelular**: o que está dentro de uma vesícula sai da célula quando ela se funde com a membrana plasmática, sem nunca passar pelo citosol. Por isso a face da membrana voltada para o lúmen vira, depois, a **face externa** da membrana plasmática, e os açúcares, que são postos no lúmen, acabam do lado de fora.",
    },
    esquema(
      "via-secretora",
      "O mapa: do RER ao Golgi e, da rede trans do Golgi, a três destinos. Esta aula percorre cada trecho.",
    ),
    {
      type: "tabela",
      head: ["Tipo de célula", "O que faz com as proteínas", "O que predomina"],
      rows: [
        [
          "Eritroblasto (precursor da hemácia)",
          "faz proteína para ficar no citosol (hemoglobina)",
          "polirribossomos livres",
        ],
        ["Fibroblasto, plasmócito", "exporta sem acumular (colágeno, anticorpos)", "RER abundante"],
        ["Leucócitos (eosinófilo)", "acumula em grânulos para usar depois", "RER e grânulos"],
        [
          "Ácino do pâncreas, parótida",
          "acumula e exporta quando estimulada",
          "RER, Golgi e grânulos de secreção",
        ],
      ],
    },
    fontes(
      S.albCompartimentos,
      S.albVolumes,
      S.albTopologia,
      S.jcPolirribossomos,
      S.jcTiposCelulares,
    ),

    // --------------------------------------- 2. o retículo
    {
      type: "secao",
      title: "2. O retículo endoplasmático: rugoso e liso",
      espacial: true,
    },
    {
      type: "texto",
      text: "O RE é uma rede contínua de **cisternas** e **túbulos** que começa no **envelope nuclear** (a membrana externa do núcleo é uma parte do RE). Seu interior é o **lúmen**. Num corte, o **RE rugoso (RER)** aparece como **lâminas achatadas paralelas** cobertas de ribossomos na face citosólica; o **RE liso (REL)** é feito de **túbulos** e vesículas sem ribossomos. É o **único** lugar da célula onde ribossomos ficam presos a uma membrana.",
    },
    figuraCommons(
      "citologia-acinar-pancreas-met",
      "Célula acinosa do pâncreas ao microscópio eletrônico de transmissão: o núcleo, o retículo rugoso em lâminas paralelas que enchem a base da célula, mitocôndrias e, perto do ápice, grânulos de zimogênio escuros. Uma célula feita para exportar enzimas.",
    ),
    {
      type: "lista",
      items: [
        "**Basofilia:** o RNA dos ribossomos se cora com corantes básicos. Em células que secretam muita proteína, a base da célula fica roxa no HE: é o antigo **ergastoplasma** (ácino pancreático, plasmócito) e, no neurônio, os **corpúsculos de Nissl**.",
        "**Quem tem muito RER:** células que exportam proteína (ácino do pâncreas, plasmócito, fibroblasto). Nas secretoras, o RER pode passar da metade de todo o retículo.",
        "**Quem tem muito REL:** células que fazem **hormônios esteroides** (intersticial do testículo, córtex da adrenal), o **hepatócito** e o músculo, onde o REL se chama **retículo sarcoplasmático**.",
        "**Composição:** a membrana do RE é mais fina que a plasmática (cerca de 6 nm) e tem cerca de 30% de lipídio e 70% de proteína. A **glicose-6-fosfatase** é a enzima usada como marcador citoquímico do retículo.",
        "**Microssomos:** quando a célula é rompida no laboratório, o RE se quebra em vesículas fechadas de 100 a 200 nm. As rugosas, com ribossomos, foram a chave dos experimentos que descobriram a sequência sinal.",
      ],
    },
    fontes(
      S.albRe,
      S.albDiverso,
      S.albMicrossomos,
      S.jcPolirribossomos,
      S.jcMorfologia,
      S.jcFuncoes,
    ),

    // ------------------------------- 3. a sequência sinal e a PRS
    {
      type: "secao",
      title: "3. Endereçamento: a sequência sinal, a PRS e o translócon",
      espacial: true,
    },
    {
      type: "texto",
      text: "Ribossomos livres e ribossomos presos ao RE são **idênticos**; o que muda é a proteína que estão fazendo. As proteínas do citosol, do núcleo, das mitocôndrias e dos peroxissomos terminam no citosol e só depois vão ao destino (importação **pós-traducional**). As proteínas do próprio RE, do Golgi, dos lisossomos, da membrana plasmática e as de secreção entram no RE **enquanto são feitas** (**cotraducional**). Quem decide é a **sequência sinal**: um trecho no começo da cadeia com um miolo de aminoácidos **apolares**.",
    },
    esquema(
      "sinal-srp",
      "A hipótese do sinal: a PRS prende o sinal, pausa a tradução, leva o ribossomo ao receptor e ao translócon e se solta; a cadeia entra no lúmen e a peptidase corta o sinal.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "O sinal aparece",
          text: "Os primeiros aminoácidos saem do túnel do ribossomo. No sinal do RE há um miolo de aminoácidos **hidrofóbicos** (o Alberts fala em cerca de 5 a 10 num trecho, e em 8 ou mais em outro; o Junqueira, em sinais de cerca de 20 aminoácidos com 8 ou mais apolares).",
        },
        {
          title: "A PRS prende e pausa",
          text: "A **partícula de reconhecimento de sinal (PRS, ou SRP)**, feita de **6 proteínas e um RNA**, liga o sinal num bolsão hidrofóbico forrado de **metioninas**, flexíveis o bastante para aceitar sinais diferentes, e **pausa a tradução**. A pausa dá tempo de chegar ao RE antes que a proteína fique pronta no lugar errado.",
        },
        {
          title: "Receptor e translócon",
          text: "A PRS encontra o seu **receptor** na membrana do RE e entrega o ribossomo ao **translócon**. Com a hidrólise de **GTP** pela PRS e pelo receptor, a PRS se solta e volta ao citosol; a tradução recomeça.",
        },
        {
          title: "A cadeia atravessa",
          text: "O canal é o **Sec61**, de **três subunidades**. Fechado, ele é tampado por uma **hélice-plugue** e vedado por um **anel hidrofóbico**, o que impede o Ca²⁺ do RE de vazar. O sinal se encaixa num ponto do canal e o abre: o sinal é **reconhecido duas vezes** (pela PRS e pelo canal).",
        },
        {
          title: "O sinal é cortado",
          text: "Na face do lúmen, a **peptidase sinal** corta o sinal; a proteína solúvel fica livre no lúmen, onde a **BiP** (uma chaperona da família hsp70) a segura e ajuda a dobrar.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Como o sinal foi descoberto",
      text: "Nos anos 1970, o mRNA de uma proteína de secreção foi traduzido em tubo de ensaio. **Sem microssomos**, a proteína saía **maior** que a natural: tinha um pedaço a mais no começo. **Com microssomos**, saía do tamanho certo e dentro deles. O pedaço extra era o sinal, cortado ao entrar. Transplantar um sinal para uma proteína do citosol basta para mandá-la ao RE: o sinal é **necessário e suficiente**.",
    },
    {
      type: "texto",
      text: "Nem toda entrada é cotraducional. Em leveduras e bactérias, cadeias já prontas podem atravessar o Sec61 depois de feitas; do lado do lúmen, a **BiP** se liga à cadeia que vai entrando e impede que ela volte, como uma catraca.",
    },
    fontes(
      S.albSinais,
      S.albDescoberta,
      S.albSrp,
      S.albPausa,
      S.albRibossomos,
      S.albSec61,
      S.albPosTraducional,
      S.jcSinal,
      S.jcTranslocon,
    ),

    // ----------------------------- 4. proteínas de membrana
    { type: "secao", title: "4. Como uma proteína fica presa na membrana: a topologia" },
    {
      type: "texto",
      text: "Uma proteína de membrana entra pelo mesmo translócon, mas não o atravessa inteira. O Sec61 se abre **de lado**, como uma porta lateral, e deixa um trecho hidrofóbico escapar para a bicamada. Duas marcas decidem o desenho final: o **sinal de início da transferência** (começa a passar a cadeia) e a **sequência de parada da transferência** (uma hélice hidrofóbica que trava e fica na membrana).",
    },
    esquema(
      "topologia-membrana",
      "Solúvel, passagem única e múltipla passagem: a combinação de sinais de início e de parada decide quais trechos ficam no citosol e quais no lúmen.",
    ),
    {
      type: "lista",
      items: [
        "**Passagem única com sinal no começo:** o sinal N-terminal inicia, é cortado, e uma **sequência de parada** mais adiante trava na membrana. Resultado: ponta **N no lúmen** e ponta **C no citosol**.",
        "**Sinal interno:** um trecho hidrofóbico no meio da cadeia serve de sinal e **não é cortado**; fica como a própria hélice da membrana. Para que lado ele se vira depende das **cargas positivas** ao seu redor, que preferem o citosol.",
        "**Múltipla passagem:** sinais de início e de parada se alternam, e a cadeia costura a membrana várias vezes, como os transportadores da aula anterior.",
        "**Ancoradas pela cauda:** proteínas com um único trecho hidrofóbico no fim da cadeia (como muitas SNAREs) só ficam prontas depois que saem do ribossomo; outra maquinaria do citosol as insere no RE.",
        "**Âncora de GPI:** algumas proteínas trocam, no lúmen, o trecho da membrana por um lipídeo, o **glicosilfosfatidilinositol**. Ficam presas só pela face externa, vão para as **balsas lipídicas** e, nas células polarizadas, para o **ápice**. Como ficam presas só pelo lipídeo, podem ser soltas por uma fosfolipase: certos parasitas, atacados pelo sistema imune, soltam assim sua capa de proteínas com GPI.",
      ],
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "O lado é decidido no RE",
      text: "A orientação que a proteína ganha no RE **não muda mais**: as vesículas só fazem brotar e fundir, e o lúmen continua sempre do mesmo lado. Por isso, tudo o que fica voltado para o lúmen do RE (a ponta N das proteínas de passagem única, os açúcares, a GPI) acaba na **face externa** da membrana plasmática.",
    },
    fontes(S.albParada, S.albMultipasso, S.albCauda, S.albGpi, S.albPolarizadas, S.jcTranslocon),

    // -------------------- 5. dobramento e controle de qualidade
    { type: "secao", title: "5. Dobramento, glicosilação e controle de qualidade" },
    {
      type: "texto",
      text: "O lúmen do RE é uma oficina de dobrar proteínas. A **BiP** segura trechos expostos para que a cadeia não grude em outras. A **dissulfeto-isomerase (PDI)** forma e refaz **pontes dissulfeto**, que só existem fora do citosol, porque o citosol é um ambiente redutor. E quase metade das proteínas que passam pelo RE ganham açúcares: são **glicoproteínas**.",
    },
    {
      type: "texto",
      text: "A glicosilação do RE é **ligada ao nitrogênio (N-ligada)**: um bloco já pronto de **14 açúcares** (2 N-acetilglicosaminas, 9 manoses e 3 glicoses) espera preso a um lipídeo da membrana, o **dolicol**, e a **oligossacaril transferase**, colada ao translócon, passa o bloco inteiro de uma vez para uma **asparagina** da cadeia que está entrando, na sequência **Asn-X-Ser** ou **Asn-X-Thr** (X pode ser qualquer aminoácido, menos prolina). É o tipo mais comum: aparece em cerca de 90% das glicoproteínas.",
    },
    esquema(
      "glicosilacao-calnexina",
      'O bloco de 14 açúcares e o ciclo da calnexina: a glicose que sobra é a etiqueta de "ainda não dobrou"; a manosidase lenta é o cronômetro que manda para a destruição.',
    ),
    {
      type: "lista",
      ordered: true,
      items: [
        "Logo depois da transferência, duas glicoses são retiradas e sobra **uma**.",
        "A **calnexina** (presa à membrana) e a **calreticulina** (solúvel), duas **lectinas** do RE, reconhecem essa glicose e seguram a proteína, impedindo que ela saia antes de dobrar e que se agregue.",
        "A glicosidase tira a última glicose e a proteína é solta.",
        "Uma **glicosiltransferase** confere: se a proteína ainda está mal dobrada, devolve uma glicose, e o ciclo recomeça. Se dobrou, ela segue para o Golgi.",
        "Se a proteína fica tempo demais no ciclo, uma **manosidase lenta** corta manoses: é o **cronômetro**. A cadeia marcada volta ao citosol pelo translócon (**retrotranslocação**), uma ubiquitina-ligase a marca, uma ATPase a puxa, uma N-glicanase tira os açúcares e o **proteassomo** a destrói.",
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Fibrose cística: uma proteína boa demais para jogar fora",
      text: "Na mutação mais comum da fibrose cística, o canal de cloreto **CFTR** dobra só um pouco errado. O controle de qualidade do RE o retém e destrói, embora ele ainda funcionasse se chegasse à membrana. A doença vem de o canal **não sair** do RE. O controle é rigoroso mesmo no normal: mais de 90% das subunidades recém-feitas do receptor de célula T e do receptor de acetilcolina são destruídas sem nunca sair.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "A resposta à proteína desenovelada (UPR)",
      text: "Quando sobra proteína mal dobrada, três sensores na membrana do RE avisam o núcleo. O **IRE1** corta e emenda um mRNA **no citosol** (a única emenda conhecida fora do núcleo), e esse mRNA faz um ativador de genes. O **PERK** fosforila um fator de início da tradução e **freia a síntese** de proteínas. O **ATF6** vai ao Golgi, é cortado ali e o pedaço solto entra no núcleo. Juntos, aumentam as chaperonas e a capacidade de degradar, e diminuem a carga que chega.",
    },
    fontes(
      S.albPdi,
      S.albGlicosilacao,
      S.albPoda,
      S.albCalnexina,
      S.albErad,
      S.albSaida,
      S.albUpr,
      S.jcGlicosilacao,
    ),

    // ----------------------------------------------- 6. REL
    { type: "secao", title: "6. O retículo liso: lipídeos, desintoxicação, glicogênio e cálcio" },
    {
      type: "tabela",
      head: ["Função", "Como funciona", "Onde importa"],
      rows: [
        [
          "Síntese de lipídeos de membrana",
          "as enzimas ficam na face citosólica do RE e fazem os fosfolipídeos no folheto voltado para o citosol; uma **escramblase** os distribui entre os dois folhetos em minutos",
          "toda célula; o RE faz quase todos os lipídeos de membrana",
        ],
        [
          "Colesterol e ceramida",
          "feitos no RE; a ceramida vai ao Golgi e vira glicolipídeos e esfingomielina, no folheto que dá para o lúmen",
          "membrana plasmática",
        ],
        [
          "Hormônios esteroides",
          "REL junto com a mitocôndria, a partir do colesterol",
          "intersticial do testículo, córtex da adrenal",
        ],
        [
          "Desintoxicação",
          "o **citocromo P450** põe uma hidroxila na droga, que fica mais solúvel em água e mais fácil de eliminar",
          "hepatócito; barbitúricos fazem o REL crescer (tolerância)",
        ],
        [
          "Conjugação da bilirrubina",
          "a **glicuronil-transferase** liga ácido glicurônico à bilirrubina, tornando-a solúvel",
          "falta na síndrome de **Crigler-Najjar**: icterícia",
        ],
        [
          "Glicogenólise",
          "a **glicose-6-fosfatase**, no lúmen, tira o fosfato e a glicose livre pode ir ao sangue",
          "hepatócito (o glicogênio chega a 10% do peso do fígado)",
        ],
        [
          "Reserva de Ca²⁺",
          "bombas guardam o Ca²⁺; a **calsequestrina** e a calreticulina o seguram; um estímulo o solta",
          "músculo (retículo sarcoplasmático) e quase toda célula",
        ],
      ],
    },
    {
      type: "texto",
      text: "Os lipídeos saem do RE para as outras membranas de três jeitos: dentro da própria membrana das vesículas; por **proteínas de transferência de lipídeos** que os carregam pelo citosol, um a um, até mitocôndrias e peroxissomos (que não recebem vesículas); e em pontos onde o RE encosta na mitocôndria. A **StAR** é a proteína que leva colesterol para dentro da mitocôndria nas células de esteroides; sua falta causa uma forma de **hiperplasia congênita da adrenal**.",
    },
    fontes(
      S.albLipideos,
      S.albCeramida,
      S.albTrocaLipideos,
      S.albDiverso,
      S.jcRetencao,
      S.jcEsteroides,
      S.jcDesintoxicacao,
      S.jcLtp,
    ),

    // ------------------------------------- 7. do RE ao Golgi
    { type: "secao", title: "7. Do RE ao Golgi: saída por COPII e volta por COPI" },
    {
      type: "texto",
      text: "A carga pronta sai do RE por **sítios de saída** sem ribossomos (o **RE transicional**), em vesículas com capa de **COPII**. Receptores de carga ajudam a escolher o que entra: uma lectina, por exemplo, empacota os **fatores V e VIII** da coagulação, e quem não tem essa lectina sangra com facilidade. Cargas grandes demais, como os bastões de **procolágeno** (300 nm, contra vesículas de 60 a 80 nm), saem em tubos de COPII maiores.",
    },
    esquema(
      "copii-copi",
      "A ida por COPII e a volta por COPI. O receptor de KDEL recolhe no Golgi as proteínas do RE que saíram por engano e as devolve.",
    ),
    {
      type: "texto",
      text: "Logo depois de sair, as vesículas se fundem entre si e formam o **compartimento intermediário RE-Golgi** (agrupamentos tubulares), que viaja ao Golgi sobre **microtúbulos**. Ali já começa a **volta**: vesículas com capa de **COPI** trazem de volta ao RE o que escapou. As proteínas solúveis do RE, como a BiP, terminam com quatro aminoácidos, **KDEL** (lisina, aspartato, glutamato, leucina); o **receptor de KDEL** as prende no ambiente mais ácido do Golgi e as solta no pH neutro do RE. As proteínas de membrana do RE voltam pela marca **KKXX** na cauda citosólica. Sem a marca, a proteína do RE é lentamente secretada.",
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "COPII vai, COPI volta",
      text: "**COPII**: do RE para o Golgi (**anterógrado**), capa montada pela GTPase **Sar1**. **COPI**: do Golgi para o RE e entre as cisternas do Golgi (**retrógrado**), capa montada pela **ARF**. **Clatrina**: da membrana plasmática para dentro (endocitose) e da rede trans para os endossomos.",
    },
    fontes(
      S.albCopii,
      S.albProcolageno,
      S.albSaida,
      S.albErgic,
      S.albKdel,
      S.albRetencao,
      S.jcGlicosilacao,
      S.jcRetencao,
      S.jcCop,
    ),

    // ------------------------------------------------- 8. Golgi
    {
      type: "secao",
      title: "8. O Golgi: uma pilha com sentido",
      espacial: true,
    },
    {
      type: "texto",
      text: "Descrito em 1898 por **Camillo Golgi**, que o viu impregnando neurônios com prata, o Golgi é uma **pilha de cisternas achatadas** (o Alberts fala em 4 a 6; o Junqueira, em 3 a 8), cercada de vesículas, geralmente perto do núcleo e do centrossomo. Ele depende dos microtúbulos para ficar reunido. Tem **polaridade**: a face **cis** (convexa, voltada para o RE e o núcleo) recebe, e a face **trans** (côncava, voltada para a membrana) expede. Em cada ponta há uma rede de túbulos: a **rede cis (CGN)** e a **rede trans (TGN)**.",
    },
    figuraCommons(
      "citologia-leucocito-golgi-met",
      "Golgi de um leucócito humano ao microscópio eletrônico de transmissão: as cisternas achatadas e curvas, empilhadas, e as vesículas em volta (barra de 50 nm). A curvatura mostra as faces da pilha.",
    ),
    esquema(
      "golgi-compartimentos",
      "Da rede cis à rede trans: cada cisterna tem suas enzimas, e a carga é processada em ordem, como numa linha de montagem.",
    ),
    {
      type: "texto",
      text: "No Golgi, os 14 açúcares viram duas famílias de cadeias. As **ricas em manose** quase não mudam, porque as enzimas não as alcançam. As **complexas** perdem manoses e ganham N-acetilglicosamina, **galactose** e **ácido siálico**, que dá carga negativa. As duas mantêm o mesmo núcleo de 2 N-acetilglicosaminas e 3 manoses. O Golgi também estende a glicosilação **O-ligada** (açúcares presos à hidroxila de **serina** ou **treonina**; o primeiro açúcar pode ser posto ainda no RE), monta os **proteoglicanos** (longas cadeias de glicosaminoglicanos presas a serinas) e os **sulfata**, usando o doador de sulfato **PAPS**.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Para que tanto açúcar?",
      text: "As cadeias de açúcar deixam a proteína mais **solúvel** e a ajudam a dobrar; protegem contra **proteases**; formam o **muco** (as mucinas são cobertas de cadeias O-ligadas); e servem de **sinal de reconhecimento**: as **selectinas** dos vasos reconhecem açúcares dos leucócitos na inflamação, e a glicosilação do receptor **Notch** muda o que ele responde. Uma enzima de laboratório, a **Endo H**, só corta as cadeias ricas em manose: é assim que se descobre se uma proteína já passou pelo Golgi.",
    },
    {
      type: "texto",
      text: "Como a carga avança na pilha? Há dois modelos. No do **transporte vesicular**, as cisternas ficam paradas e vesículas levam a carga de uma para a seguinte. No da **maturação das cisternas**, a própria cisterna se forma na face cis e amadurece até virar trans, enquanto vesículas COPI devolvem as enzimas para trás. Bastões de procolágeno grandes demais para vesículas atravessam a pilha, o que favorece a maturação; o Alberts considera provável que os dois aconteçam.",
    },
    fontes(
      S.albGolgi,
      S.albCisTrans,
      S.albComplexos,
      S.albEndoH,
      S.albProteoglicanos,
      S.albProposito,
      S.albMaturacao,
      S.jcLtp,
      S.jcGolgi,
      S.jcGolgiComposicao,
      S.jcGolgiFuncoes,
    ),

    // ------------------------------------------- 9. vesículas
    { type: "secao", title: "9. As vesículas: capa, ancoragem e fusão" },
    {
      type: "texto",
      text: "Toda vesícula de transporte nasce **revestida**. A capa faz duas coisas: **curva** a membrana em botão e **escolhe a carga**, por meio de proteínas adaptadoras que reconhecem os receptores. A capa de **clatrina** é feita de **trísceles** (três cadeias pesadas e três leves) que se encaixam numa gaiola de pentágonos e hexágonos; as **adaptadoras (AP)** ligam a clatrina à carga, e a AP2 da membrana plasmática só se prende onde há o fosfoinositídeo PI(4,5)P₂. No fim, a **dinamina**, uma GTPase, se enrola no pescoço do botão e o estrangula. Assim que a vesícula se solta, a capa cai, para que a membrana possa se fundir.",
    },
    {
      type: "texto",
      text: "Quem liga e desliga as capas são **GTPases monoméricas**: a **Sar1** (COPII) e a **ARF** (COPI e clatrina no Golgi). Ligadas a GTP, prendem-se à membrana e recrutam a capa; ao hidrolisar o GTP, soltam-na. O endereço é dado pelas **Rab**, a maior família dessas GTPases (mais de 60 nos humanos): cada organela tem as suas, e as proteínas que elas recrutam prendem a vesícula certa ao alvo certo.",
    },
    esquema(
      "fusao-snare",
      "A Rab ancora, as SNAREs se enrolam e fundem as membranas, e a NSF gasta ATP para separá-las e reaproveitá-las.",
    ),
    {
      type: "texto",
      text: "A fusão é obra das **SNAREs**, mais de 35 nas células humanas. A **v-SNARE** da vesícula se enrola com as **t-SNAREs** do alvo num **feixe de quatro hélices**; o enrolamento libera energia e espreme a água entre as membranas até elas se fundirem. Depois, a **NSF**, uma ATPase, desenrola o feixe para que as SNAREs voltem a servir. Na sinapse, a **sinaptobrevina** (v-SNARE), a **sintaxina** e a **SNAP25** (t-SNAREs) fazem a fusão, e a **sinaptotagmina** é o sensor de Ca²⁺ que a dispara. Vírus envelopados usam o mesmo princípio para fundir seu envelope: o HIV na membrana plasmática, o influenza no endossomo ácido.",
    },
    fontes(
      S.albCapas,
      S.albClatrina,
      S.albAdaptadoras,
      S.albDinamina,
      S.albGtpases,
      S.albRab,
      S.albSnare,
      S.albNsf,
      S.albSinapticas,
      S.jcClatrina,
      S.jcCop,
    ),

    // ------------------------------------- 10. destinos da TGN
    { type: "secao", title: "10. A rede trans: lisossomo, secreção regulada e via constitutiva" },
    {
      type: "destaque",
      tone: "memorize",
      title: "Manose-6-fosfato: o endereço do lisossomo",
      text: "As enzimas do lisossomo (**hidrolases ácidas**) recebem, na **rede cis**, um fosfato numa manose: a **manose-6-fosfato (M6P)**. A enzima que começa a marca, a **GlcNAc-fosfotransferase**, reconhece um trecho na superfície da hidrolase dobrada. Na **rede trans**, o **receptor de M6P** prende a enzima (em pH 6,5 a 6,7) e a leva em vesículas de clatrina ao **endossomo**, onde o pH mais ácido (cerca de 6) a solta; o receptor volta à rede trans. Hidrolases que escapam são secretadas e recapturadas por receptores de M6P na membrana plasmática.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Doença de inclusão celular (mucolipidose II)",
      text: "Sem a GlcNAc-fosfotransferase, **nenhuma** hidrolase ganha M6P. Elas são secretadas em vez de ir ao lisossomo e aparecem no **sangue**; em muitos tipos de célula, os lisossomos se enchem de material não digerido e formam grandes **inclusões**. É **recessiva** e grave, afetando o esqueleto e o desenvolvimento mental. Os **hepatócitos** são poupados, porque usam outro caminho, independente de M6P, para mandar hidrolases aos lisossomos. Outras doenças de depósito, como a de **Hurler**, vêm da falta de uma única hidrolase.",
    },
    esquema(
      "secrecao-regulada",
      "Duas vias de saída: a constitutiva, que toda célula tem e que não espera sinal, e a regulada, de grânulos concentrados que esperam o Ca²⁺.",
    ),
    {
      type: "colunas",
      columns: [
        [
          {
            type: "destaque",
            tone: "conceito",
            title: "Via constitutiva",
            text: "Existe em **todas** as células e é o caminho **padrão**: o que não tem outra marca segue da rede trans para a membrana **continuamente**. Leva proteínas e lipídeos novos para a membrana plasmática e secreta, por exemplo, o **colágeno** do fibroblasto e as **proteínas do soro** feitas pelo hepatócito.",
          },
        ],
        [
          {
            type: "destaque",
            tone: "conceito",
            title: "Via regulada",
            text: "Só em células **especializadas em secretar**: **hormônios**, **neurotransmissores**, **enzimas digestivas**, muco das células caliciformes. As proteínas se **agregam** na rede trans, brotam em grânulos imaturos que se **acidificam** (bomba de H⁺ tipo V) e se **concentram**, e esperam junto à membrana até um **sinal**, em geral a subida de **Ca²⁺** no citosol.",
          },
        ],
      ],
    },
    {
      type: "texto",
      text: 'No caminho, muitas proteínas de secreção são **ativadas por corte**. Elas nascem como **pré-pró-proteínas**: o "pré" é o sinal, cortado no RE; o "pró" é cortado tarde, nos grânulos, em pares de aminoácidos básicos (como lisina-arginina). A **pró-insulina** vira insulina nas células beta. Uma **poliproteína** pode dar hormônios diferentes conforme o tecido: a **pró-opiomelanocortina** dá **ACTH** no lobo anterior da hipófise e sobretudo **MSH** no lobo intermediário. Ativar tarde protege a célula de suas próprias enzimas e hormônios.',
    },
    {
      type: "lista",
      items: [
        "**Quanto concentra:** do RE ao grânulo maduro, a carga fica cerca de 200 a 400 vezes mais concentrada (o Junqueira fala em cerca de 200).",
        "**Quanta membrana:** numa célula acinosa do pâncreas estimulada, a membrana dos grânulos que se fundem no ápice soma cerca de 900 µm², contra cerca de 30 µm² de membrana apical: a membrana extra tem de voltar por endocitose.",
        "**Neurônios:** os grânulos são feitos no corpo celular e viajam por microtúbulos até o terminal, a até um metro de distância. As vesículas sinápticas (cerca de 50 nm) são recicladas ali mesmo, sem voltar ao Golgi.",
        "**Células polarizadas:** a rede trans manda proteínas diferentes para o ápice e para a base; as proteínas com âncora de GPI vão ao **ápice**, levadas por balsas lipídicas, e sinais na cauda citosólica levam outras à base.",
      ],
    },
    fontes(
      S.albM6p,
      S.albCelulaI,
      S.albHepatocito,
      S.albConstitutiva,
      S.albGranulos,
      S.albConcentracao,
      S.albProteolise,
      S.albSinalCa,
      S.albAcinar,
      S.albPolarizadas,
      S.jcGolgiFuncoes,
      S.jcSecrecao,
      S.jcConcentracao,
    ),

    // ----------------------------------------------- 11. clínica
    { type: "secao", title: "11. Endomembranas na clínica" },
    {
      type: "lista",
      items: [
        "**Pneumologia e gastro:** fibrose cística, o CFTR mal dobrado retido no RE (seção 5).",
        "**Hematologia:** falta da lectina que empacota os fatores V e VIII na saída do RE leva a sangramento (seção 7).",
        "**Genética e pediatria:** doença de inclusão celular e outras doenças de depósito lisossômico, como a de Hurler (seção 10).",
        "**Hepatologia e farmacologia:** tolerância a barbitúricos pelo REL que cresce; Crigler-Najjar, a bilirrubina sem conjugar (seção 6).",
        "**Endocrinologia:** hiperplasia congênita da adrenal por falta de StAR (seção 6); o Junqueira cita casos de diabetes por falha na conversão de pró-insulina em insulina (seção 10).",
        "**Reumatologia e dermatologia:** o Junqueira cita a síndrome de **Ehlers-Danlos**, em que falha o processamento do colágeno depois da tradução: pele e articulações frouxas.",
        "**Infectologia:** certos parasitas soltam a capa de proteínas com GPI quando atacados pelo sistema imune (seção 4); vírus usam fusão de membranas parecida com a das SNAREs (seção 9).",
      ],
    },
    fontes(
      S.albSaida,
      S.albCopii,
      S.albCelulaI,
      S.albGpi,
      S.albSnare,
      S.jcDesintoxicacao,
      S.jcLtp,
      S.jcSecrecao,
    ),

    // ------------------------------------------ 12. divergências
    { type: "secao", title: "12. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        '**KDEL.** O Junqueira chama o D de "asparagina". O D é **aspartato** (ácido aspártico): KDEL é lisina, aspartato, glutamato, leucina. A asparagina é N.',
        '**COPI "anterógrado".** O Junqueira escreve que as vesículas COPI são anterógradas e que as que vão à membrana plasmática são COPI. Pelo Alberts, a COPI faz o transporte **retrógrado** (Golgi → RE e entre cisternas); a ida RE → Golgi é COPII, e a saída para a membrana não usa capa de COPI. Fique com o Alberts.',
        "**Quantas glicoses saem no RE.** Junqueira: duas glicoses e uma manose. Alberts: as três glicoses e uma manose. Os dois estão descrevendo etapas diferentes do mesmo processo: duas glicoses saem logo, a calnexina segura a terceira, e ela sai quando a proteína é solta.",
        "**Quando a calnexina se liga.** Junqueira: depois que a primeira glicose sai. Alberts: quando sobra uma só glicose, depois de saírem duas. Use o Alberts, que descreve o ciclo inteiro.",
        "**Número de cisternas.** Junqueira: 3 a 8 (algas, até 20). Alberts: 4 a 6 (alguns flagelados, mais de 20). A faixa varia com o tipo de célula.",
        "**Fosfatase ácida e sulfatação.** O Junqueira põe a fosfatase ácida na face cis e as sulfotransferases nas cisternas médias; o Alberts põe a fosfatase ácida na rede trans e a sulfatação na rede trans. Na dúvida, cite o livro.",
        "**Tamanho do sinal.** O Alberts fala de 5 a 10 aminoácidos hidrofóbicos num trecho e de 8 ou mais em outro; o Junqueira, de cerca de 20 aminoácidos com 8 ou mais apolares. O ponto comum é o miolo hidrofóbico.",
        "**Concentração da carga.** Junqueira: cerca de 200 vezes. Alberts: 200 a 400 vezes, do RE ao grânulo maduro.",
      ],
    },
    fontes(
      S.jcRetencao,
      S.jcCop,
      S.jcGlicosilacao,
      S.jcGolgi,
      S.jcGolgiFuncoes,
      S.jcConcentracao,
      S.jcSinal,
      S.albKdel,
      S.albCapas,
      S.albPoda,
      S.albCalnexina,
      S.albGolgi,
      S.albCisTrans,
      S.albProteoglicanos,
      S.albSinais,
      S.albSrp,
      S.albConcentracao,
    ),

    // ------------------------------------------- 13. armadilhas
    { type: "secao", title: "13. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"Os ribossomos do RER são diferentes dos livres"**: são idênticos; quem decide se o ribossomo vai ao RE é a sequência sinal da proteína que ele está fazendo.',
        '**"Proteínas mitocondriais e nucleares são feitas no RER"**: não; são feitas em ribossomos livres e importadas depois de prontas.',
        '**"A sequência sinal fica na proteína madura"**: o sinal N-terminal é cortado pela peptidase sinal. Só os sinais internos, que viram a hélice da membrana, ficam.',
        '**"A glicosilação toda acontece no Golgi"**: a N-ligada começa no RE, com o bloco de 14 açúcares; o Golgi a modifica e estende a O-ligada.',
        '**"Os açúcares das glicoproteínas ficam voltados para o citosol"**: ficam no lúmen e, depois, na face **externa** da membrana plasmática.',
        '**"Toda proteína de secreção espera um sinal para sair"**: só as da via regulada; a constitutiva sai o tempo todo.',
        '**"COPI leva do RE ao Golgi"**: é COPII. COPI faz o caminho de volta.',
        '**"A M6P é posta na rede trans"**: a marca é posta na rede cis; na rede trans fica o **receptor** de M6P.',
        '**"Proteína mal dobrada fica no RE para sempre"**: ela volta ao citosol pelo translócon e é destruída no proteassomo.',
        '**"O REL é só um RER sem ribossomos"**: tem enzimas próprias (P450, glicose-6-fosfatase, síntese de lipídeos) e cresce sob estímulo, como com os barbitúricos.',
      ],
    },
    fontes(
      S.albRibossomos,
      S.albSinais,
      S.albParada,
      S.albPoda,
      S.albTopologia,
      S.albConstitutiva,
      S.albCopii,
      S.albKdel,
      S.albM6p,
      S.albErad,
      S.jcDesintoxicacao,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Endomembranas: envelope nuclear, RE, Golgi, endossomos, lisossomos, vesículas. Lúmen = lado de fora.",
        "Livres: citosol, núcleo, mitocôndria, peroxissomo (pós-traducional). RER: RE, Golgi, lisossomo, membrana, secreção (cotraducional).",
        "RER: cisternas + ribossomos, basofilia (ergastoplasma, Nissl). REL: túbulos; marcador glicose-6-fosfatase.",
        "Sinal N-terminal apolar → PRS (6 proteínas + RNA) pausa → receptor → Sec61 → GTP solta a PRS → peptidase corta.",
        "Parada da transferência: hélice fica na membrana, N no lúmen, C no citosol. Sinais alternados = multipasso.",
        "BiP (hsp70) segura; PDI faz S–S. GPI: âncora no lúmen → face externa, ápice.",
        "N-ligada: 14 açúcares (2 GlcNAc, 9 Man, 3 Glc) do dolicol → Asn-X-Ser/Thr (X ≠ Pro) pela OST.",
        "Calnexina/calreticulina seguram com 1 glicose; glicosiltransferase devolve se mal dobrada; manosidase = cronômetro → retrotranslocação → ubiquitina → proteassomo.",
        "UPR: IRE1 (emenda no citosol), PERK (freia tradução), ATF6 (cortado no Golgi).",
        "REL: lipídeos, esteroides, P450 (barbitúricos → tolerância), glicuronidação (Crigler-Najjar), glicose-6-fosfatase, Ca²⁺ (calsequestrina).",
        "COPII (Sar1): RE → Golgi. COPI (ARF): volta e entre cisternas. Clatrina + AP + dinamina: membrana e rede trans.",
        "KDEL (solúveis) e KKXX (membrana): voltam ao RE. Receptor de KDEL: prende em pH ácido, solta em neutro.",
        "Golgi: cis recebe, trans expede. Cis/médio: tira Man, põe GlcNAc; trans: Gal + ácido siálico. O-ligada e proteoglicanos no Golgi.",
        "Rab = endereço; v-SNARE + t-SNAREs = feixe de 4 hélices, fusão; NSF + ATP separa.",
        "M6P posta na rede cis (GlcNAc-fosfotransferase); receptor na rede trans; solta no endossomo ácido. Falta = doença de inclusão celular.",
        "Constitutiva: todas as células, sem sinal. Regulada: grânulos concentrados, Ca²⁺. Pró-insulina → insulina; POMC → ACTH (anterior) / MSH (intermediário).",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Em que tipo de ribossomo é feita cada proteína: hemoglobina, insulina, uma enzima do lisossomo, uma proteína da matriz mitocondrial?",
          a: "Hemoglobina e a proteína mitocondrial, em ribossomos livres (a mitocondrial é importada depois de pronta). Insulina e a enzima do lisossomo, em ribossomos presos ao RER, porque têm sequência sinal para o RE.",
          sources: toSourceRefs([S.jcPolirribossomos, S.albDiverso]),
        },
        {
          q: "**Fixação.** Ponha em ordem: peptidase sinal, receptor da PRS, PRS, translócon, sequência sinal.",
          a: "Sequência sinal (aparece no ribossomo) → PRS (prende e pausa) → receptor da PRS (na membrana do RE) → translócon (a cadeia entra) → peptidase sinal (corta o sinal no lúmen).",
          sources: toSourceRefs([S.albSrp, S.albSec61, S.jcSinal]),
        },
        {
          q: "**Fixação.** Qual a diferença entre um sinal de início e uma sequência de parada da transferência?",
          a: "O sinal de início abre o translócon e começa a passar a cadeia para o lúmen. A sequência de parada é uma hélice hidrofóbica que trava no canal, sai de lado para a bicamada e fica como trecho de membrana; o resto da cadeia fica no citosol.",
          sources: toSourceRefs([S.albParada, S.jcTranslocon]),
        },
        {
          q: "**Fixação.** O que são as marcas KDEL e KKXX e para que servem?",
          a: "São sinais de recuperação para o RE. KDEL, no fim das proteínas solúveis do RE (como a BiP), é reconhecido por um receptor no Golgi que as devolve em vesículas COPI; KKXX faz o mesmo para proteínas de membrana do RE.",
          sources: toSourceRefs([S.albKdel, S.albRetencao, S.jcRetencao]),
        },
        {
          q: "**Fixação.** Diga duas diferenças entre a via constitutiva e a regulada.",
          a: "A constitutiva existe em todas as células e sai continuamente, sem sinal; a regulada existe só em células secretoras especializadas, concentra a carga em grânulos e espera um sinal (em geral Ca²⁺) para a exocitose.",
          sources: toSourceRefs([S.albConstitutiva, S.albSinalCa, S.jcSecrecao]),
        },
        {
          q: "**Aplicação.** Um pesquisador cola a sequência sinal de uma proteína de secreção no começo da hemoglobina. Para onde vai a hemoglobina modificada?",
          a: "Para o RE e daí para a secreção: o sinal é necessário e suficiente para levar uma proteína ao RE, e uma proteína solúvel no lúmen sem outra marca segue a via constitutiva para fora da célula.",
          sources: toSourceRefs([S.albSinais, S.albConstitutiva, S.jcSinal]),
        },
        {
          q: "**Aplicação.** Uma proteína de passagem única tem a ponta N no lúmen do RE. De que lado da membrana plasmática estará a ponta N quando ela chegar lá? Por quê?",
          a: "Do lado de fora. O lúmen do RE é topologicamente equivalente ao exterior, e as vesículas só brotam e se fundem, sem inverter a membrana: o que estava no lúmen fica na face externa.",
          sources: toSourceRefs([S.albTopologia, S.albParada]),
        },
        {
          q: "**Aplicação.** Na fibrose cística mais comum, o CFTR ainda funcionaria se chegasse à membrana. Por que não chega?",
          a: "Porque dobra um pouco errado e o controle de qualidade do RE (calnexina, glicosiltransferase, cronômetro da manosidase) o retém e o manda à degradação: ele volta ao citosol pelo translócon, ganha ubiquitina e é destruído no proteassomo.",
          sources: toSourceRefs([S.albSaida, S.albCalnexina, S.albErad]),
        },
        {
          q: "**Aplicação.** Uma criança tem enzimas lisossômicas muito altas no sangue e células cheias de inclusões. Qual enzima falta e por que os hepatócitos funcionam?",
          a: "A GlcNAc-fosfotransferase, que começa a marca de manose-6-fosfato: sem ela as hidrolases são secretadas em vez de ir ao lisossomo (doença de inclusão celular). Os hepatócitos usam outra via, independente de M6P, para endereçar as hidrolases.",
          sources: toSourceRefs([S.albCelulaI, S.albHepatocito]),
        },
        {
          q: "**Aplicação.** Por que o uso contínuo de barbitúricos leva à tolerância?",
          a: "Os barbitúricos fazem o REL do hepatócito crescer, com mais enzimas de desintoxicação (P450); a droga é hidroxilada e eliminada mais depressa, e a mesma dose passa a ter menos efeito.",
          sources: toSourceRefs([S.jcEsteroides, S.jcDesintoxicacao]),
        },
        {
          q: "**Aplicação.** Uma glicoproteína é resistente à Endo H. O que isso diz sobre o caminho que ela já fez?",
          a: "Que suas cadeias N-ligadas foram transformadas em complexas no Golgi (a Endo H só corta as ricas em manose, que não passaram por esse processamento). Logo, ela já passou pelas manosidases e pela N-acetilglicosamina transferase do Golgi (cis e médio).",
          sources: toSourceRefs([S.albComplexos, S.albEndoH]),
        },
        {
          q: "**Análise.** Uma célula tem RER muito desenvolvido na base, Golgi grande acima do núcleo e grânulos escuros no ápice. O que ela faz e de que tipo é a sua secreção?",
          a: "Fabrica muita proteína para exportar e a guarda em grânulos concentrados até um sinal: secreção regulada. É o padrão da célula acinosa do pâncreas (enzimas digestivas) e de outras glândulas exócrinas.",
          sources: toSourceRefs([S.jcTiposCelulares, S.jcMorfologia, S.albGranulos]),
        },
        {
          q: "**Análise.** Por que a pró-opiomelanocortina dá ACTH no lobo anterior da hipófise e MSH no lobo intermediário, se o gene é o mesmo?",
          a: "Porque é uma poliproteína ativada por cortes nos grânulos de secreção, e cada tipo de célula tem um conjunto diferente de proteases. Os cortes, em pares de aminoácidos básicos, liberam peptídeos diferentes da mesma cadeia.",
          sources: toSourceRefs([S.albProteolise, S.jcConcentracao]),
        },
      ],
    },
  ],
};
