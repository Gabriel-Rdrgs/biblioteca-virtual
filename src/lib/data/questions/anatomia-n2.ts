import type { BankQuestion } from "@/lib/domain/exam-types";
import type { Provenance } from "@/lib/domain/provenance";

/**
 * Questões da N2 de MAC I (anatomia): artrologia, membro superior, membro
 * inferior e prática articular.
 *
 * Escritas a partir dos mesmos trechos dos pontos-chave dos tópicos
 * (anatomia-pontos.json) — nenhuma afirmação aqui que não esteja na fonte
 * citada. Revisadas pelo Gabriel em 05/12/2026: a correção mostra a fonte, com
 * link para a página do livro.
 */

const moore = (chapter: string, section: string, page: number, locator?: string): Provenance => ({
  book: "moore-anatomia-clinica",
  chapter,
  section,
  page,
  ...(locator ? { locator } : {}),
});

const lippert = (
  chapter: string,
  section: string,
  page: number,
  printedPage: string,
  locator?: string,
): Provenance => ({
  book: "cinesiologia-clinica-e-anatomia",
  chapter,
  section,
  page,
  printedPage,
  ...(locator ? { locator } : {}),
});

const base = { areaId: "anatomia", reviewStatus: "ok" } as const;

export const anatomiaN2Objetivas: BankQuestion[] = [
  // ------------------------------------------------------- artrologia geral
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o1",
    difficulty: 2,
    axisId: "artrologia-geral",
    topic: "Artrologia geral",
    points: 1,
    stem: "Na radiografia do joelho de um adolescente de 13 anos, o residente aponta a faixa entre a epífise e a diáfise do fêmur e explica que ela permite o crescimento do osso em comprimento e se ossifica quando o crescimento termina.",
    command: "Essa união é classificada como articulação:",
    options: {
      a: "cartilagínea secundária (sínfise), de fibrocartilagem.",
      b: "cartilagínea primária (sincondrose), de cartilagem hialina.",
      c: "fibrosa do tipo sindesmose, por uma membrana de tecido fibroso.",
      d: "sinovial plana, com cavidade articular e líquido sinovial.",
    },
    answer: "b",
    explanation:
      "A lâmina epifisial é uma sincondrose: articulação cartilagínea primária, de cartilagem hialina, em geral temporária. A sínfise (secundária) é de fibrocartilagem, como os discos intervertebrais.",
    provenance: [moore("1", "Articulações — Classificação das articulações", 65, "Figura 1.16C")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o2",
    difficulty: 3,
    axisId: "artrologia-geral",
    topic: "Artrologia geral",
    points: 1,
    stem: "No exame da mão, a articulação metacarpofalângica do indicador faz flexão e extensão e também abdução e adução, com movimento mais livre em um plano do que no outro.",
    command: "Quanto ao formato e ao número de eixos, essa articulação sinovial é:",
    options: {
      a: "gínglimo, uniaxial.",
      b: "selar, biaxial, com faces reciprocamente côncavas e convexas.",
      c: "elipsóidea, biaxial.",
      d: "trocóidea, uniaxial.",
    },
    answer: "c",
    explanation:
      "As metacarpofalângicas são elipsóideas: biaxiais, com um plano mais livre que o outro. A selar, também biaxial, é a carpometacarpal do polegar.",
    provenance: [moore("1", "Articulações — tipos de articulação sinovial", 66, "Figura 1.17")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o3",
    difficulty: 3,
    axisId: "artrologia-geral",
    topic: "Artrologia geral",
    points: 1,
    stem: "Em uma aula sobre articulações, o professor pede que a turma avalie as afirmações a seguir.",
    statements: [
      "Na articulação sinovial, o líquido sinovial é secretado pela membrana sinovial.",
      "A sindesmose une os ossos por cartilagem hialina.",
      "A articulação do quadril é sinovial esferóidea, multiaxial.",
      "A membrana sinovial é a principal fonte da dor intensa de uma lesão articular.",
    ],
    command: "Estão corretas apenas:",
    options: { a: "I, III e IV.", b: "I, II e III.", c: "II e IV.", d: "I e III." },
    answer: "d",
    explanation:
      "A sindesmose é fibrosa (lâmina de tecido fibroso). A membrana sinovial é relativamente insensível; as fibras de dor estão na membrana fibrosa da cápsula e nos ligamentos.",
    provenance: [
      moore("1", "Articulações — Classificação das articulações", 64, "Figura 1.16"),
      moore("1", "Articulações — tipos de articulação sinovial", 66, "Figura 1.17"),
      moore("1", "Vascularização e inervação das articulações", 67),
    ],
  },

  // ---------------------------------------------- esqueleto do membro superior
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o4",
    difficulty: 3,
    axisId: "esqueleto-ms",
    topic: "Esqueleto do membro superior",
    points: 1,
    stem: "Um ciclista cai sobre o ombro. Há uma saliência visível sobre a clavícula, na junção dos terços médio e lateral, e a radiografia mostra fratura com o fragmento medial desviado para cima.",
    command: "O músculo que eleva o fragmento medial é o:",
    options: {
      a: "trapézio.",
      b: "deltoide.",
      c: "esternocleidomastóideo.",
      d: "peitoral maior.",
    },
    answer: "c",
    explanation:
      "Na fratura da clavícula, o esternocleidomastóideo eleva o fragmento medial, que fica proeminente sob a pele. A parte mais fraca do osso é a junção dos terços médio e lateral.",
    provenance: [
      moore(
        "3",
        "Anatomia clínica: Ossos do membro superior — Fratura da clavícula",
        244,
        "Figura B3.1",
      ),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o5",
    difficulty: 1,
    axisId: "esqueleto-ms",
    topic: "Esqueleto do membro superior",
    points: 1,
    stem: "Um homem de 30 anos sofre fratura da diáfise do úmero, na altura do sulco do nervo radial.",
    command: "O nervo em maior risco nessa fratura é o:",
    options: { a: "axilar.", b: "mediano.", c: "ulnar.", d: "radial." },
    answer: "d",
    explanation:
      "Partes do úmero em contato com nervos: colo cirúrgico — axilar; sulco do nervo radial — radial; extremidade distal — mediano; epicôndilo medial — ulnar.",
    provenance: [
      moore(
        "3",
        "Anatomia clínica: Ossos do membro superior — Fraturas do úmero",
        245,
        "Figura B3.2",
      ),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o6",
    difficulty: 3,
    axisId: "esqueleto-ms",
    topic: "Esqueleto do membro superior",
    points: 1,
    stem: "Uma jovem cai sobre a palma da mão com a mão em abdução. Tem dor à palpação da tabaqueira anatômica, mas a radiografia inicial do punho é normal.",
    command: "A suspeita e a complicação que preocupa são:",
    options: {
      a: "luxação do semilunar; compressão do nervo ulnar.",
      b: "fratura de Colles; deformidade em dorso de garfo.",
      c: "fratura do escafoide; necrose avascular do fragmento proximal.",
      d: "fratura do hamato; lesão do ramo recorrente do mediano.",
    },
    answer: "c",
    explanation:
      "O escafoide é o osso carpal mais fraturado; dói na tabaqueira anatômica e a radiografia inicial pode não mostrar a fratura. A parte proximal é pouco vascularizada: pode haver necrose avascular do fragmento proximal.",
    provenance: [
      moore(
        "3",
        "Anatomia clínica: Ossos do membro superior — Fratura do osso escafoide",
        246,
        "Figura B3.4",
      ),
    ],
  },

  // ---------------------------------------------- articulações do membro superior
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o7",
    difficulty: 3,
    axisId: "articulacoes-ms",
    topic: "Articulações do membro superior",
    points: 1,
    stem: "Uma menina de 3 anos é levantada pelo braço, com o antebraço em pronação, e começa a chorar. Recusa-se a usar o membro e o mantém com o cotovelo fletido e o antebraço em pronação.",
    command: "A lesão mais provável é:",
    options: {
      a: "fratura supracondilar do úmero.",
      b: "subluxação da cabeça do rádio, com laceração da inserção distal do ligamento anular.",
      c: "ruptura do ligamento colateral ulnar.",
      d: "luxação posterior do cotovelo com lesão do nervo ulnar.",
    },
    answer: "b",
    explanation:
      "É o cotovelo da babá: a tração súbita lacera a inserção distal do ligamento anular e a cabeça do rádio desloca-se distalmente, saindo parcialmente do anel.",
    provenance: [
      moore(
        "3",
        "Anatomia clínica: Articulações — Subluxação e luxação da cabeça do rádio",
        412,
        "Figura B3.41",
      ),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o8",
    difficulty: 1,
    axisId: "articulacoes-ms",
    topic: "Articulações do membro superior",
    points: 1,
    stem: "Um jogador de vôlei sofre luxação da articulação do ombro. Após a redução, o médico examina a função de um nervo que pode ter sido lesado pela relação íntima com a parte inferior da cápsula articular.",
    command: "Esse nervo é o:",
    options: { a: "axilar.", b: "musculocutâneo.", c: "supraescapular.", d: "torácico longo." },
    answer: "a",
    explanation:
      "O nervo axilar pode ser lesado na luxação do ombro pela relação íntima com a parte inferior da cápsula. A maioria das luxações é inferior, descrita na clínica como anterior.",
    provenance: [
      moore(
        "3",
        "Anatomia clínica: Articulações — Luxação da articulação do ombro",
        407,
        "Figura B3.35",
      ),
      moore("3", "Anatomia clínica: Articulações — Lesão do nervo axilar", 409, "Figura B3.36"),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o9",
    difficulty: 2,
    axisId: "articulacoes-ms",
    topic: "Articulações do membro superior",
    points: 1,
    stem: "Na aula prática de articulações do membro superior, o monitor pede a correspondência entre articulação e tipo.",
    command: "Está correta a correspondência:",
    options: {
      a: "ombro (glenoumeral) — gínglimo.",
      b: "cotovelo — gínglimo.",
      c: "radiulnar proximal — selar.",
      d: "radiocarpal — trocóidea.",
    },
    answer: "b",
    explanation:
      "O cotovelo é gínglimo. O ombro é esferóideo; a radiulnar proximal, trocóidea; a radiocarpal, elipsóidea.",
    provenance: [
      moore("3", "Articulação do cotovelo", 388, "Figura 3.99"),
      moore("3", "Articulações do membro superior — Articulação do ombro (glenoumeral)", 382),
      moore("3", "Articulação radiulnar proximal", 392),
      moore("3", "Articulação radiocarpal (do punho)", 400),
    ],
  },

  // ---------------------------------------------- miologia do membro superior
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o10",
    difficulty: 1,
    axisId: "miologia-ms",
    topic: "Miologia do membro superior",
    points: 1,
    stem: "Bíceps braquial, braquial e coracobraquial ocupam o compartimento anterior do braço.",
    command: "O nervo desse compartimento é o:",
    options: { a: "radial.", b: "axilar.", c: "mediano.", d: "musculocutâneo." },
    answer: "d",
    explanation:
      "Os três flexores do compartimento anterior do braço são supridos pelo musculocutâneo; o tríceps, no compartimento posterior, pelo radial.",
    provenance: [moore("3", "Braço — Músculos do braço", 302, "Quadro 3.9")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o11",
    difficulty: 2,
    axisId: "miologia-ms",
    topic: "Miologia do membro superior",
    points: 1,
    stem: "Um músculo flete o antebraço, mas fica no compartimento posterior e é suprido pelo nervo radial — a exceção à regra de que o radial só supre extensores.",
    command: "Esse músculo é o:",
    options: {
      a: "braquiorradial.",
      b: "pronador redondo.",
      c: "flexor ulnar do carpo.",
      d: "braquial.",
    },
    answer: "a",
    explanation:
      "O braquiorradial é flexor do antebraço, mas está no compartimento posterior e é suprido pelo nervo radial.",
    provenance: [moore("3", "Antebraço — Músculos flexores–pronadores", 327, "Quadro 3.10")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o12",
    difficulty: 2,
    axisId: "miologia-ms",
    topic: "Miologia do membro superior",
    points: 1,
    stem: "No exame da mão, pede-se ao paciente que afaste os dedos (abdução) contra resistência.",
    command: "Esse teste avalia principalmente os:",
    options: {
      a: "interósseos dorsais.",
      b: "interósseos palmares.",
      c: "lumbricais.",
      d: "músculos tenares.",
    },
    answer: "a",
    explanation: "Interósseos dorsais abduzem os dedos (DAB); os palmares aduzem (PAD).",
    provenance: [moore("3", "Mão — Músculos da mão", 364, "Quadro 3.14; Figura 3.80")],
  },

  // ---------------------------------------------- plexo braquial e nervos
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o13",
    difficulty: 3,
    axisId: "plexo-braquial-nervos-ms",
    topic: "Plexo braquial e nervos do membro superior",
    points: 1,
    stem: "Um motociclista é arremessado e cai sobre o ombro, com grande afastamento entre cabeça e ombro. O membro fica aduzido no ombro, com o braço em rotação medial e o cotovelo estendido.",
    command: "As raízes do plexo braquial lesadas são:",
    options: { a: "C5 e C6.", b: "C8 e T1.", c: "C7 apenas.", d: "T1 apenas." },
    answer: "a",
    explanation:
      "É a paralisia de Erb-Duchenne: lesão das partes superiores do plexo (C5 e C6), com paralisia de deltoide, bíceps braquial e braquial. C8 e T1 são a de Klumpke, com mão em garra.",
    provenance: [
      moore("3", "Anatomia clínica: Axila — Lesões do plexo braquial", 300, "Figura B3.13"),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o14",
    difficulty: 2,
    axisId: "plexo-braquial-nervos-ms",
    topic: "Plexo braquial e nervos do membro superior",
    points: 1,
    stem: "Depois de uma fratura do úmero, o paciente não consegue estender o punho nem os dedos nas articulações metacarpofalângicas; o punho fica pendente em flexão parcial.",
    command: "O nervo lesado é o:",
    options: { a: "ulnar.", b: "mediano.", c: "radial.", d: "musculocutâneo." },
    answer: "c",
    explanation:
      "Queda do punho é o sinal da lesão do nervo radial, que supre todo o compartimento posterior (extensor) do antebraço.",
    provenance: [
      moore("3", "Anatomia clínica: Braço — Lesão do nervo radial", 316, "Figura B3.18"),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o15",
    difficulty: 4,
    axisId: "plexo-braquial-nervos-ms",
    topic: "Plexo braquial e nervos do membro superior",
    points: 1,
    stem: "Uma digitadora tem formigamento na mão e perda de força para opor o polegar. O diagnóstico é síndrome do túnel do carpo.",
    statements: [
      "A parestesia ocorre nos três dedos e meio laterais.",
      "A sensibilidade da região central da palma também se perde.",
      "A fraqueza da oposição decorre do ramo recorrente, que supre os tenares.",
      "A mão em garra resulta da atrofia dos interósseos supridos pelo mediano.",
    ],
    command: "Estão corretas apenas:",
    options: { a: "I e II.", b: "I e III.", c: "II e IV.", d: "I, III e IV." },
    answer: "b",
    explanation:
      "A palma central é poupada: o ramo cutâneo palmar do mediano não passa pelo túnel. A mão em garra é da lesão do ulnar, cujos interósseos atrofiam.",
    provenance: [
      moore("3", "Anatomia clínica: Mão — Síndrome do túnel do carpo", 377, "Figura B3.32"),
      moore("3", "Anatomia clínica: Antebraço — Lesão do nervo ulnar", 354, "Figura B3.28"),
    ],
  },

  // ---------------------------------------------- esqueleto do membro inferior
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o16",
    difficulty: 1,
    axisId: "esqueleto-mi",
    topic: "Esqueleto do membro inferior",
    points: 1,
    stem: "Na região talocrural, o peso sustentado pela tíbia passa para o pé por um único osso do tarso, preso entre os dois maléolos.",
    command: "Esse osso é o:",
    options: { a: "calcâneo.", b: "cuboide.", c: "navicular.", d: "tálus." },
    answer: "d",
    explanation:
      "O tarso tem sete ossos, e só o tálus se articula com os ossos da perna: sua tróclea fica entre os maléolos e recebe o peso pela tíbia.",
    provenance: [moore("7", "Ossos do pé — Tarso", 931, "Figura 7.12")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o17",
    difficulty: 1,
    axisId: "esqueleto-mi",
    topic: "Esqueleto do membro inferior",
    points: 1,
    stem: "Na aula de esqueleto do membro inferior, discute-se a função da fíbula.",
    command: "É correto afirmar que a fíbula:",
    options: {
      a: "sustenta a maior parte do peso transmitido do joelho ao pé.",
      b: "articula-se diretamente com o fêmur.",
      c: "não sustenta peso; serve à inserção muscular e ajuda a formar o encaixe da articulação talocrural.",
      d: "é o local mais comum de fratura exposta do membro inferior.",
    },
    answer: "c",
    explanation:
      "A fíbula não se articula com o fêmur e não sustenta peso. A tíbia sustenta o peso e, por ter a face anterior subcutânea, é o local mais comum de fratura exposta.",
    provenance: [
      moore("7", "Disposição dos ossos do membro inferior", 920, "Figura 7.4"),
      moore(
        "7",
        "Anatomia clínica: Ossos do membro inferior — Fraturas da tíbia",
        937,
        "Figura B7.4",
      ),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o18",
    difficulty: 2,
    axisId: "esqueleto-mi",
    topic: "Esqueleto do membro inferior",
    points: 1,
    stem: "O ângulo entre o eixo do colo e o do corpo do fêmur (ângulo de inclinação) muda do nascimento à vida adulta.",
    command: "No adulto, esse ângulo mede:",
    options: {
      a: "cerca de 90°.",
      b: "115 a 140°, média de 126°.",
      c: "160 a 180°.",
      d: "cerca de 45°.",
    },
    answer: "b",
    explanation:
      "É maior ao nascimento e diminui até o valor do adulto, 115 a 140° (média de 126°); é menor nas mulheres, pela pelve mais larga.",
    provenance: [moore("7", "Ossos do membro inferior — Fêmur", 925, "Figura 7.7")],
  },

  // ---------------------------------------------- articulações do membro inferior
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o19",
    difficulty: 2,
    axisId: "articulacoes-mi",
    topic: "Articulações do membro inferior",
    points: 1,
    stem: "Um jogador de basquete aterrissa de um salto com o pé invertido, em flexão plantar e sustentando o peso. Tem dor na face lateral do tornozelo.",
    command: "O ligamento lesado com maior frequência nessa entorse é o:",
    options: {
      a: "talofibular anterior.",
      b: "colateral medial (deltóideo).",
      c: "cruzado posterior.",
      d: "iliofemoral.",
    },
    answer: "a",
    explanation:
      "A entorse do tornozelo é quase sempre por inversão e lesa o ligamento colateral lateral, mais fraco que o medial; o talofibular anterior é a parte mais vulnerável.",
    provenance: [moore("7", "Anatomia clínica: Articulações — Lesões do tornozelo", 1103)],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o20",
    difficulty: 1,
    axisId: "articulacoes-mi",
    topic: "Articulações do membro inferior",
    points: 1,
    stem: "Com o joelho fletido e o paciente deitado, o examinador consegue tracionar a tíbia para a frente sob o fêmur (sinal da gaveta anterior).",
    command: "O ligamento rompido é o:",
    options: {
      a: "patelar.",
      b: "cruzado posterior (LCP).",
      c: "colateral fibular.",
      d: "cruzado anterior (LCA).",
    },
    answer: "d",
    explanation:
      "Com o joelho fletido em ângulo reto, o LCA impede a tração anterior da tíbia; rompido, a gaveta anterior fica positiva. Na lesão do LCP, a tíbia desliza para trás (gaveta posterior).",
    provenance: [
      moore("7", "Articulação do joelho — ligamentos cruzados", 1072, "Figura 7.93"),
      moore("7", "Estudo de caso — gaveta anterior", 1110),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o21",
    difficulty: 3,
    axisId: "articulacoes-mi",
    topic: "Articulações do membro inferior",
    points: 1,
    stem: "Uma idosa com osteoporose tropeça e sofre fratura intracapsular do colo do fêmur.",
    command: "A posição esperada do membro e a ameaça à cabeça do fêmur são:",
    options: {
      a: "rotação medial; lesão da artéria obturatória.",
      b: "sem desvio; a artéria do ligamento da cabeça basta para nutrir a cabeça.",
      c: "rotação medial; ruptura das artérias retinaculares, sem risco de necrose.",
      d: "rotação lateral; ruptura das artérias retinaculares, ramos da circunflexa femoral medial, com risco de necrose.",
    },
    answer: "d",
    explanation:
      "A fratura do colo causa rotação lateral do membro. Rompe as artérias retinaculares da circunflexa femoral medial, principal fonte de sangue da cabeça; a do ligamento da cabeça costuma ser insuficiente, e o fragmento proximal pode necrosar.",
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Articulações — Fraturas do colo do fêmur",
        1093,
        "Figura B7.30",
      ),
    ],
  },

  // ---------------------------------------------- miologia do membro inferior
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o22",
    difficulty: 3,
    axisId: "miologia-mi",
    topic: "Miologia do membro inferior",
    points: 1,
    stem: "Ao ficar em pé apoiado só no membro inferior direito, o paciente apresenta queda da pelve para o lado esquerdo (sem apoio).",
    command: "O achado indica fraqueza:",
    options: {
      a: "do glúteo máximo esquerdo, por lesão do nervo glúteo inferior.",
      b: "dos glúteos médio e mínimo direitos, por lesão do nervo glúteo superior.",
      c: "dos glúteos médio e mínimo esquerdos, por lesão do nervo glúteo superior.",
      d: "dos adutores direitos, por lesão do nervo obturatório.",
    },
    answer: "b",
    explanation:
      "Teste de Trendelenburg positivo: a pelve cai para o lado sem apoio por fraqueza dos glúteos médio e mínimo do lado apoiado, supridos pelo nervo glúteo superior.",
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Regiões glútea e femoral posterior — Lesão do nervo glúteo superior",
        1007,
        "Figura B7.19",
      ),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o23",
    difficulty: 1,
    axisId: "miologia-mi",
    topic: "Miologia do membro inferior",
    points: 1,
    stem: "O reto femoral e os vastos lateral, intermédio e medial formam o maior músculo do corpo.",
    command: "Sua ação principal e sua inervação são:",
    options: {
      a: "flexão do joelho; nervo isquiático.",
      b: "adução da coxa; nervo obturatório.",
      c: "extensão do joelho; nervo femoral (L2–L4).",
      d: "extensão do quadril; nervo glúteo inferior.",
    },
    answer: "c",
    explanation:
      "O quadríceps femoral é o grande extensor do joelho (o reto femoral também flete o quadril) e é suprido pelo nervo femoral (L2–L4).",
    provenance: [moore("7", "Músculos anteriores da coxa", 966, "Quadro 7.3.II")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o24",
    difficulty: 2,
    axisId: "miologia-mi",
    topic: "Miologia do membro inferior",
    points: 1,
    stem: "O compartimento mais estreito da perna contém os músculos fibulares longo e curto.",
    command: "A ação desses músculos e o nervo do compartimento são:",
    options: {
      a: "eversão do pé; nervo fibular superficial.",
      b: "dorsiflexão; nervo fibular profundo.",
      c: "flexão plantar; nervo tibial.",
      d: "inversão do pé; nervo safeno.",
    },
    answer: "a",
    explanation:
      "O compartimento lateral (eversor) contém os fibulares longo e curto, eversores do pé, supridos pelo nervo fibular superficial.",
    provenance: [
      moore("7", "Compartimento lateral da perna", 1019, "Quadro 7.10"),
      moore("7", "Nervos periféricos do membro inferior", 954),
    ],
  },

  // ---------------------------------------------- plexo lombossacral e nervos
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o25",
    difficulty: 1,
    axisId: "nervos-mi-plexo-lombossacral",
    topic: "Plexo lombossacral e nervos do membro inferior",
    points: 1,
    stem: "Uma técnica de enfermagem vai aplicar uma injeção intramuscular na região glútea.",
    command: "O local seguro e a estrutura que se quer evitar são:",
    options: {
      a: "parte mais proeminente da nádega; nervo femoral.",
      b: "quadrante inferomedial; nervo isquiático.",
      c: "quadrante superolateral; nervo isquiático.",
      d: "quadrante inferolateral; nervo obturatório.",
    },
    answer: "c",
    explanation:
      "Só é seguro no quadrante superolateral (ou acima da linha da EIPS à margem superior do trocanter maior): o nervo isquiático passa profundamente à parte mais proeminente das nádegas.",
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Regiões glútea e femoral posterior — Injeções intraglúteas",
        1008,
      ),
      moore("7", "Área segura para a injeção intraglútea", 1009, "Figura B7.20"),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o26",
    difficulty: 2,
    axisId: "nervos-mi-plexo-lombossacral",
    topic: "Plexo lombossacral e nervos do membro inferior",
    points: 1,
    stem: "Após fratura do colo da fíbula, o paciente arrasta os dedos do pé no balanço da marcha e não consegue dorsifletir o tornozelo.",
    command: "O nervo lesado é o:",
    options: { a: "tibial.", b: "fibular comum.", c: "femoral.", d: "obturatório." },
    answer: "b",
    explanation:
      "O fibular comum espirala-se sob a pele ao redor do colo da fíbula; sua lesão paralisa os compartimentos anterior e lateral da perna — pé em gota.",
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Fossa poplítea e perna — Lesão do nervo fibular comum e pé em gota",
        1035,
        "Figura B7.21",
      ),
    ],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o27",
    difficulty: 3,
    axisId: "nervos-mi-plexo-lombossacral",
    topic: "Plexo lombossacral e nervos do membro inferior",
    points: 1,
    stem: "Sobre o nervo isquiático, avalie as afirmações.",
    statements: [
      "É o maior nervo do corpo.",
      "Supre os músculos da região glútea.",
      "Bifurca-se nos nervos tibial e fibular comum no ápice da fossa poplítea.",
      "Origina-se do plexo lombar, de L2 a L4.",
    ],
    command: "Estão corretas apenas:",
    options: { a: "III e IV.", b: "I, II e III.", c: "II e IV.", d: "I e III." },
    answer: "d",
    explanation:
      "O isquiático é o maior nervo do corpo, continuação do plexo sacral (L4–S3); não supre músculos da região glútea e bifurca-se no ápice da fossa poplítea.",
    provenance: [
      moore(
        "7",
        "Estruturas neurovasculares das regiões glútea e femoral posterior",
        998,
        "Quadro 7.8",
      ),
    ],
  },

  // ---------------------------------------------- prática articular
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o28",
    difficulty: 2,
    axisId: "pratica-articular",
    topic: "Prática articular",
    points: 1,
    stem: "Na aula prática, o aluno flexiona o cotovelo, levando a face anterior do antebraço em direção ao braço.",
    command: "O plano e o eixo desse movimento são:",
    options: {
      a: "sagital; eixo transversal.",
      b: "frontal; eixo sagital.",
      c: "transversal; eixo vertical.",
      d: "sagital; eixo vertical.",
    },
    answer: "a",
    explanation:
      "Flexão e extensão ocorrem no plano sagital, em torno do eixo transversal. O eixo é sempre perpendicular ao plano do movimento.",
    provenance: [lippert("3", "Planos e eixos", 30, "23", "Tabela 3.3")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o29",
    difficulty: 2,
    axisId: "pratica-articular",
    topic: "Prática articular",
    points: 1,
    stem: "O paciente vira a palma da mão para cima (supinação do antebraço).",
    command: "O plano e o eixo desse movimento são:",
    options: {
      a: "frontal; eixo sagital.",
      b: "sagital; eixo transversal.",
      c: "transversal; eixo vertical (longitudinal).",
      d: "transversal; eixo sagital.",
    },
    answer: "c",
    explanation:
      "Supinação e pronação, como as rotações, ocorrem no plano transversal em torno do eixo vertical (longitudinal).",
    provenance: [lippert("3", "Planos e eixos", 30, "23", "Tabela 3.3")],
  },
  {
    ...base,
    kind: "objetiva",
    id: "anat-n2-o30",
    difficulty: 1,
    axisId: "pratica-articular",
    topic: "Prática articular",
    points: 1,
    stem: "Após uma torção, o exame mostra ruptura parcial de um ligamento do tornozelo, com alguma perda funcional.",
    command: "A lesão é classificada como:",
    options: {
      a: "estiramento.",
      b: "entorse moderada.",
      c: "subluxação.",
      d: "luxação.",
    },
    answer: "b",
    explanation:
      "Entorse é a ruptura de fibras de um ligamento; a moderada tem ruptura parcial com alguma perda funcional. Estiramento é muscular; luxação e subluxação são deslocamentos das faces articulares.",
    provenance: [lippert("3", "Termos de doenças comuns", 31, "24")],
  },
];

export const anatomiaN2Discursivas: BankQuestion[] = [
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d1",
    difficulty: 3,
    axisId: "artrologia-geral",
    topic: "Artrologia geral",
    points: 1,
    stem: "Uma mulher de 68 anos tem dor e rigidez no joelho. O médico explica que é uma doença articular degenerativa de uma articulação sinovial.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva os componentes de uma articulação sinovial e classifique o joelho quanto ao tipo.",
        expected: [
          "Cápsula articular: membrana fibrosa externa revestida pela membrana sinovial.",
          "Cavidade articular com pequeno volume de líquido sinovial, lubrificante, secretado pela membrana sinovial; cartilagem articular cobrindo as faces articulares.",
          "O joelho é basicamente sinovial do tipo gínglimo (flexão e extensão), com deslizamento, rolamento e rotação associados.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "O que é a doença articular degenerativa e por que a dor de uma lesão articular é intensa?",
        expected: [
          "Desgaste da cartilagem articular com o uso e o envelhecimento, que reduz a absorção de choques e a lubrificação; comum nas articulações que sustentam peso (quadril, joelho).",
          "A membrana sinovial é relativamente insensível; a dor vem das muitas fibras de dor da membrana fibrosa da cápsula e dos ligamentos acessórios.",
        ],
      },
    ],
    provenance: [
      moore("1", "Articulações — Classificação das articulações", 64, "Figura 1.16A"),
      moore("1", "Vascularização e inervação das articulações", 67),
      moore("1", "Anatomia clínica: Articulações — Doença articular degenerativa", 67),
      moore("7", "Articulação do joelho", 1064),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d2",
    difficulty: 3,
    axisId: "esqueleto-ms",
    topic: "Esqueleto do membro superior",
    points: 1,
    stem: "Uma senhora de 72 anos cai com a mão estendida. O antebraço fica com uma angulação posterior logo acima do punho, e o processo estiloide do rádio deixa de ser mais distal que o da ulna.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Qual é a fratura e o que acontece com o fragmento distal?",
        expected: [
          "Fratura de Colles: transversal completa dos 2 cm distais do rádio, a mais comum do antebraço.",
          "Deslocamento posterior do fragmento distal, muitas vezes cominutivo — deformidade em dorso de garfo.",
          "Normalmente o processo estiloide do rádio é mais distal que o da ulna; com o encurtamento do rádio, essa relação se inverte.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Se a dor fosse na tabaqueira anatômica com radiografia normal, qual seria a suspeita e por que ela preocupa?",
        expected: [
          "Fratura do escafoide, o osso carpal mais fraturado; a radiografia inicial pode não mostrar a fratura.",
          "A parte proximal do escafoide é pouco vascularizada: risco de necrose avascular do fragmento proximal e de doença degenerativa do punho.",
        ],
      },
    ],
    provenance: [
      moore(
        "3",
        "Anatomia clínica: Ossos do membro superior — Fratura do rádio e da ulna",
        246,
        "Figura B3.3",
      ),
      moore(
        "3",
        "Anatomia clínica: Ossos do membro superior — Fratura do osso escafoide",
        246,
        "Figura B3.4",
      ),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d3",
    difficulty: 2,
    axisId: "articulacoes-ms",
    topic: "Articulações do membro superior",
    points: 1,
    stem: "Um jogador de handebol sofre luxação do ombro durante uma queda. O ortopedista comenta que essa é uma luxação frequente.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Por que a articulação do ombro luxa com facilidade e para onde a cabeça do úmero costuma ir?",
        expected: [
          "É sinovial esferóidea, com grande amplitude de movimento; a mobilidade a torna relativamente instável.",
          "A cabeça do úmero é grande e a cavidade glenoidal, rasa.",
          "Arco coracoacromial e manguito rotador impedem a luxação para cima; a maioria é para baixo, descrita na clínica como anterior.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Qual nervo pode ser lesado e por quê? Quais músculos formam o manguito rotador?",
        expected: [
          "O nervo axilar, pela relação íntima com a parte inferior da cápsula articular.",
          "Manguito rotador (SIRS): supraespinal, infraespinal, redondo menor e subescapular, que mantêm a cabeça do úmero na cavidade glenoidal.",
        ],
      },
    ],
    provenance: [
      moore("3", "Articulações do membro superior — Articulação do ombro (glenoumeral)", 382),
      moore("3", "Articulação do ombro", 384),
      moore(
        "3",
        "Anatomia clínica: Articulações — Luxação da articulação do ombro",
        407,
        "Figura B3.35",
      ),
      moore("3", "Anatomia clínica: Articulações — Lesão do nervo axilar", 409, "Figura B3.36"),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d4",
    difficulty: 2,
    axisId: "miologia-ms",
    topic: "Miologia do membro superior",
    points: 1,
    stem: "Na prova prática, o professor aponta os compartimentos do braço e do antebraço num corte transversal e pede a organização dos músculos e de sua inervação.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Quais músculos ocupam os compartimentos anterior e posterior do braço, e quem os inerva?",
        expected: [
          "Anterior (flexor): bíceps braquial, braquial e coracobraquial — nervo musculocutâneo.",
          "Posterior (extensor): tríceps braquial, com o ancôneo como auxiliar — nervo radial.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Como se distribui a inervação dos compartimentos do antebraço, e qual é a exceção?",
        expected: [
          "Anterior (flexor–pronador): nervos mediano e/ou ulnar, a maioria pelo mediano.",
          "Posterior (extensor–supinador): todos por ramos do nervo radial.",
          "Exceção: o braquiorradial flete o antebraço, mas está no compartimento posterior e é suprido pelo radial.",
        ],
      },
    ],
    provenance: [
      moore("3", "Braço — Músculos do braço", 302, "Quadro 3.9"),
      moore("3", "Antebraço — Músculos flexores–pronadores", 327, "Quadro 3.10"),
      moore("3", "Antebraço — Músculos extensores", 329, "Quadro 3.11"),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d5",
    difficulty: 4,
    axisId: "plexo-braquial-nervos-ms",
    topic: "Plexo braquial e nervos do membro superior",
    points: 1,
    stem: "Após um parto com tração excessiva do pescoço, o recém-nascido mantém o membro superior direito aduzido, com o braço em rotação medial e o cotovelo estendido.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Identifique a lesão, as raízes acometidas, o mecanismo e os músculos paralisados.",
        expected: [
          "Paralisia de Erb-Duchenne: lesão das partes superiores do plexo braquial, raízes C5 e C6.",
          "Mecanismo: aumento excessivo do ângulo entre o pescoço e o ombro.",
          "Paralisia de deltoide, bíceps braquial e braquial; perda parcial da sensibilidade na face lateral do antebraço.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Compare com a lesão das partes inferiores do plexo.",
        expected: [
          "Paralisia de Klumpke: raízes C8 e T1, bem menos comum.",
          "Mecanismo: membro superior puxado subitamente para cima (segurar-se numa queda, tração no parto).",
          "Afeta os músculos curtos da mão: mão em garra.",
        ],
      },
    ],
    provenance: [
      moore("3", "Anatomia clínica: Axila — Lesões do plexo braquial", 300, "Figura B3.13"),
      moore("3", "Anatomia clínica: Axila — Lesões do plexo braquial", 301, "Figura B3.13"),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d6",
    difficulty: 3,
    axisId: "esqueleto-mi",
    topic: "Esqueleto do membro inferior",
    points: 1,
    stem: "Um motociclista sofre fratura exposta da perna após o para-choque de um carro atingi-la diretamente.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Por que a tíbia é o local mais comum de fratura exposta, e onde ela mais fratura?",
        expected: [
          "A face anterior do corpo da tíbia é subcutânea.",
          "O local mais frequente é a junção dos terços médio e inferior, onde o osso é mais estreito e a vascularização é menor.",
          "A fratura através do canal nutrício predispõe à não consolidação, por lesão da artéria nutrícia.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique como o peso passa da perna ao pé e qual o papel da fíbula.",
        expected: [
          "A tíbia sustenta e transfere o peso do joelho ao tálus, o único osso do tarso que se articula com a perna.",
          "A fíbula não se articula com o fêmur e não sustenta peso: serve à inserção muscular e ajuda a formar o encaixe da talocrural.",
        ],
      },
    ],
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Ossos do membro inferior — Fraturas da tíbia",
        937,
        "Figura B7.4",
      ),
      moore("7", "Disposição dos ossos do membro inferior", 920, "Figura 7.4"),
      moore("7", "Ossos do pé — Tarso", 931, "Figura 7.12"),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d7",
    difficulty: 3,
    axisId: "articulacoes-mi",
    topic: "Articulações do membro inferior",
    points: 1,
    stem: "Um jogador de futebol leva um golpe na face lateral do joelho estendido e sofre uma lesão ligamentar.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "O que é a tríade infeliz e por que o menisco medial costuma se romper junto?",
        expected: [
          "Ruptura do ligamento colateral tibial, do menisco medial e do ligamento cruzado anterior.",
          "O menisco medial é firmemente inserido no ligamento colateral tibial: a ruptura do ligamento costuma levar o menisco junto.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Como se testa o LCA e o que ele impede?",
        expected: [
          "Teste da gaveta anterior: com o joelho fletido, a tíbia é tracionada anteriormente sob o fêmur — positivo na ruptura do LCA.",
          "O LCA impede o deslocamento posterior do fêmur sobre a tíbia (a tração anterior da tíbia) e a hiperextensão do joelho; é o mais fraco dos cruzados e pouco vascularizado.",
        ],
      },
    ],
    provenance: [
      moore("7", "Anatomia clínica: Articulações — Lesões do joelho", 1096, "Figura B7.34"),
      moore("7", "Articulação do joelho — ligamentos cruzados", 1072, "Figura 7.93"),
      moore("7", "Estudo de caso — gaveta anterior", 1110),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d8",
    difficulty: 3,
    axisId: "miologia-mi",
    topic: "Miologia do membro inferior",
    points: 1,
    stem: "Um paciente passa a mancar. Ao ficar em pé só sobre o membro afetado, a pelve cai para o outro lado.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Nomeie o sinal e explique quais músculos e qual nervo estão comprometidos.",
        expected: [
          "Teste de Trendelenburg positivo: queda da pelve para o lado sem apoio.",
          "Fraqueza dos glúteos médio e mínimo do lado apoiado, por lesão do nervo glúteo superior.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Como fica a marcha, e que outra causa produz o mesmo sinal?",
        expected: [
          "Claudicação e marcha glútea: inclinação compensatória do corpo para o lado enfraquecido, que põe o centro de gravidade sobre o membro de apoio.",
          "Fratura do trocanter maior (inserção distal do glúteo médio) também causa o sinal.",
        ],
      },
    ],
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Regiões glútea e femoral posterior — Lesão do nervo glúteo superior",
        1007,
        "Figura B7.19",
      ),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d9",
    difficulty: 3,
    axisId: "nervos-mi-plexo-lombossacral",
    topic: "Plexo lombossacral e nervos do membro inferior",
    points: 1,
    stem: "Um paciente sofre fratura do colo da fíbula num acidente de moto. Ao andar, os dedos do pé não saem do chão na fase de balanço.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Qual nervo foi lesado e por que ele é tão vulnerável nesse local?",
        expected: [
          "Nervo fibular comum, o nervo mais lesionado do membro inferior.",
          "Espirala-se sob a pele ao redor do colo da fíbula: vulnerável a trauma direto, à fratura do colo da fíbula e à luxação do joelho.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Quais músculos ficam paralisados e qual é o sinal?",
        expected: [
          "Paralisia dos compartimentos anterior (dorsiflexores — fibular profundo) e lateral (eversores — fibular superficial) da perna.",
          'Pé em gota: sem dorsiflexão, agravado pela inversão sem oposição; o membro fica funcionalmente "longo" e os dedos não saem do solo no balanço.',
        ],
      },
    ],
    provenance: [
      moore(
        "7",
        "Anatomia clínica: Fossa poplítea e perna — Lesão do nervo fibular comum e pé em gota",
        1035,
        "Figura B7.21",
      ),
      moore("7", "Nervos periféricos do membro inferior", 954),
    ],
  },
  {
    ...base,
    kind: "discursiva",
    id: "anat-n2-d10",
    difficulty: 3,
    axisId: "pratica-articular",
    topic: "Prática articular",
    points: 1,
    stem: "Na estação de prática articular, o professor pede que o aluno faça, no colega, flexão do quadril, abdução do ombro e rotação lateral do ombro, e depois classifique algumas lesões.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Dê o plano e o eixo de cada movimento pedido.",
        expected: [
          "Flexão do quadril: plano sagital, eixo transversal.",
          "Abdução do ombro: plano frontal, eixo sagital.",
          "Rotação lateral do ombro: plano transversal, eixo vertical (longitudinal).",
          "O eixo é sempre perpendicular ao plano do movimento.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Defina entorse (com os graus), estiramento, luxação e subluxação.",
        expected: [
          "Entorse: ruptura parcial ou completa de fibras de ligamento — leve (sem perda funcional), moderada (ruptura parcial, alguma perda) ou grave (ruptura total).",
          "Estiramento: tração excessiva das fibras musculares.",
          "Luxação: separação completa das faces articulares; subluxação: deslocamento parcial.",
        ],
      },
    ],
    provenance: [
      lippert("3", "Planos e eixos", 30, "23", "Tabela 3.3"),
      lippert("3", "Termos de doenças comuns", 31, "24"),
    ],
  },
];
