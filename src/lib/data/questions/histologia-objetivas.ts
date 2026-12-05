import type { BankQuestion } from "@/lib/domain/exam-types";
import { GARTNER as G } from "./histologia-fontes";

/**
 * As objetivas de histologia, por tema (um eixo por lâmina do microscópio).
 *
 * Escritas a partir do Gartner (Tratado de Histologia em Cores), com
 * palavras próprias; cada uma traz a página. `difficulty`: 1 reconhecer,
 * 2 entender, 3 aplicar/integrar. O comentário (`explanation`) só aparece
 * depois de responder.
 */

const base = { kind: "objetiva" as const, areaId: "histologia", points: 1 };

const nervo = { ...base, axisId: "nervo-periferico", topic: "Nervo periférico" };

export const histologiaObjetivas: BankQuestion[] = [
  {
    ...nervo,
    id: "histo-nervo-01",
    difficulty: 1,
    stem: "No corte transversal de um nervo tibial, o monitor aponta a bainha fina e bem delimitada que contorna cada feixe de fibras nervosas, separando-o dos feixes vizinhos.",
    command: "Essa bainha é o:",
    options: { a: "epineuro.", b: "perineuro.", c: "endoneuro.", d: "neurilema." },
    answer: "b",
    explanation:
      "O perineuro é a camada média dos envoltórios e cobre cada fascículo individualmente. O epineuro envolve o nervo inteiro; o endoneuro envolve cada fibra, dentro do fascículo.",
    provenance: [G.nervosPerifericos],
  },
  {
    ...nervo,
    id: "histo-nervo-02",
    difficulty: 1,
    stem: "A camada mais externa de um nervo periférico é feita de tecido conjuntivo colagenoso denso não modelado, com algumas fibras elásticas grossas, e embainha o nervo por completo.",
    command: "Essa camada é o:",
    options: { a: "perineuro.", b: "endoneuro.", c: "epineuro.", d: "mesaxônio externo." },
    answer: "c",
    explanation:
      "O epineuro é o envoltório mais externo: conjuntivo denso não modelado com fibras elásticas grossas, cujas fibras colágenas se orientam de modo a proteger o nervo contra o estiramento excessivo.",
    provenance: [G.nervosPerifericos],
  },
  {
    ...nervo,
    id: "histo-nervo-03",
    difficulty: 1,
    stem: "Em um nervo periférico, cada axônio mielínico é envolvido por uma bainha formada pela membrana plasmática de uma célula enrolada várias vezes em torno dele.",
    command: "No sistema nervoso periférico, essa célula é o(a):",
    options: {
      a: "célula de Schwann.",
      b: "oligodendrócito.",
      c: "astrócito fibroso.",
      d: "fibroblasto do endoneuro.",
    },
    answer: "a",
    explanation:
      "No SNP, a mielina é produzida pela célula de Schwann: é o plasmalema dela, enrolado em várias voltas em torno do axônio. No SNC, quem faz a mielina é o oligodendrócito.",
    provenance: [G.schwann],
  },
  {
    ...nervo,
    id: "histo-nervo-04",
    difficulty: 2,
    stem: "Dentro do fascículo, entre as fibras nervosas, há um tecido delicado em contato com a lâmina basal das células de Schwann.",
    statements: [
      "É um conjuntivo frouxo, com uma camada fina de fibras reticulares.",
      "Contém fibroblastos dispersos, macrófagos fixos, capilares e mastócitos perivasculares.",
      "É o tecido mais denso dos três envoltórios do nervo.",
    ],
    command: "Sobre esse tecido, o endoneuro, está correto o que se afirma em:",
    options: { a: "I apenas.", b: "III apenas.", c: "I e III.", d: "I e II." },
    answer: "d",
    explanation:
      "O endoneuro é o envoltório mais interno e o mais frouxo: fibras reticulares (produzidas pelas células de Schwann), fibroblastos, macrófagos, capilares e mastócitos. O mais denso é o epineuro (III é falsa).",
    provenance: [G.endoneuro],
  },
  {
    ...nervo,
    id: "histo-nervo-05",
    difficulty: 2,
    stem: "A face interna do perineuro é revestida por várias camadas de células epitelioides achatadas, unidas por zônulas de oclusão e envolvidas por lâmina basal.",
    command: "Essa organização permite ao perineuro:",
    options: {
      a: "produzir a mielina das fibras de maior calibre.",
      b: "isolar o ambiente neural, separando o compartimento das fibras do restante do nervo.",
      c: "conduzir o impulso de um fascículo para o outro.",
      d: "proteger o nervo do estiramento, como as fibras elásticas grossas do epineuro.",
    },
    answer: "b",
    explanation:
      "As zônulas de oclusão entre as células epitelioides do perineuro isolam o meio ambiente neural: as fibras e o endoneuro ficam num compartimento separado, o que ajuda a regular o microambiente da fibra.",
    provenance: [G.nervosPerifericos, G.endoneuro],
  },
  {
    ...nervo,
    id: "histo-nervo-06",
    difficulty: 2,
    stem: "Na prova prática, a lâmina em HE, a 4×, mostra vários compartimentos arredondados, cada um com a sua bainha, separados por um conjuntivo rosa intenso. A 40×, cada compartimento está cheio de pequenos círculos claros com um ponto rosado no centro.",
    command: "A lâmina é de:",
    options: {
      a: "músculo liso em corte transversal.",
      b: "tendão (conjuntivo denso modelado).",
      c: "nervo periférico em corte transversal.",
      d: "tecido adiposo unilocular.",
    },
    answer: "c",
    explanation:
      "Fascículos, cada um com o seu perineuro, dentro do epineuro; e, dentro deles, fibras mielínicas cortadas de través (a mielina pálida com o axônio no centro). Músculo liso não tem fascículos com perineuro nem esses perfis; no tendão, os feixes de colágeno são paralelos, com fibroblastos achatados, sem axônios.",
    provenance: [G.nervosPerifericos],
  },
  {
    ...nervo,
    id: "histo-nervo-07",
    difficulty: 2,
    stem: "Ao longo de um axônio mielínico, a bainha de mielina é interrompida em intervalos regulares, deixando o axônio exposto.",
    command: "Sobre essas interrupções, os nódulos de Ranvier, é correto afirmar:",
    options: {
      a: "cada nódulo marca o limite entre as bainhas de duas células de Schwann diferentes.",
      b: "são os pontos em que a lâmina basal da célula de Schwann se interrompe.",
      c: "ocorrem apenas nas fibras amielínicas.",
      d: "o trecho entre dois nódulos mede cerca de 1 a 5 µm.",
    },
    answer: "a",
    explanation:
      "Cada nódulo de Ranvier é a interface entre a mielina de duas células de Schwann. A lâmina basal não se interrompe: ela mergulha no nódulo e cobre o axônio ali. O segmento internodal mede de 200 a 1.000 µm.",
    provenance: [G.schwann, G.ranvier],
  },
  {
    ...nervo,
    id: "histo-nervo-08",
    difficulty: 3,
    stem: "Uma fibra mielínica conduz o impulso muito mais depressa que uma amielínica de calibre semelhante.",
    command: "A explicação histológica é que, na fibra mielínica:",
    options: {
      a: "os canais de Na⁺ sensíveis à voltagem se distribuem por toda a membrana do axônio.",
      b: "a mielina conduz a corrente elétrica ao longo do internódulo.",
      c: "a despolarização ocorre nos nódulos, onde se agrupam os canais de Na⁺, e o potencial salta de um nódulo para o seguinte.",
      d: "o axônio é coberto por uma única camada de membrana da célula de Schwann.",
    },
    answer: "c",
    explanation:
      "Condução saltatória: os canais de Na⁺ ficam agrupados nos nódulos de Ranvier e a mielina impede a saída de íons nos internódulos, então a despolarização só acontece de nódulo em nódulo. Canais espalhados por todo o axônio e uma camada só de membrana da célula de Schwann descrevem a fibra amielínica, que conduz de forma contínua.",
    provenance: [G.conducao],
  },
  {
    ...nervo,
    id: "histo-nervo-09",
    difficulty: 3,
    stem: "O professor compara a velocidade de condução de fibras finas amielínicas com a de fibras fortemente mielinizadas.",
    statements: [
      "Nas fibras finas amielínicas, a velocidade fica por volta de 0,5 a 2 m/s.",
      "Nas fibras fortemente mielinizadas, chega a 15–120 m/s.",
      "A condução contínua das amielínicas é mais lenta e gasta mais energia.",
    ],
    command: "Está correto o que se afirma em:",
    options: { a: "I apenas.", b: "II apenas.", c: "I e III.", d: "I, II e III." },
    answer: "d",
    explanation:
      "As três estão corretas: as amielínicas finas conduzem a 0,5–2 m/s, de forma contínua (mais lenta e mais cara em energia); as fortemente mielinizadas, a 15–120 m/s, por condução saltatória.",
    provenance: [G.conducao],
  },
  {
    ...nervo,
    id: "histo-nervo-10",
    difficulty: 3,
    stem: "No HE de rotina, a bainha de mielina aparece pálida, quase vazia, em volta do axônio — como os adipócitos, que aparecem como bolhas vazias.",
    command: "As duas imagens se explicam pelo mesmo motivo:",
    options: {
      a: "a mielina e a gordura são proteínas que não se coram pela eosina.",
      b: "a mielina é muito rica em lipídio, e o processamento de rotina extrai o lipídio do tecido.",
      c: "a hematoxilina descora as estruturas ricas em membrana.",
      d: "os dois tecidos sofrem retração durante o corte.",
    },
    answer: "b",
    explanation:
      "Na mielina, o lipídio pesa cerca de 4 vezes mais que a proteína; e o processamento de rotina extrai lipídio — é o mesmo motivo de o adipócito aparecer vazio no HE.",
    provenance: [G.membranaLipidios, G.adiposoExtraido],
  },
];
