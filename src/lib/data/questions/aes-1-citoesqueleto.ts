import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { CITOESQUELETO_SRC as S } from "@/lib/data/topicos/aulas/citoesqueleto";

/**
 * Questões da aula de citoesqueleto (AES 1, Citologia II), no estilo da prova
 * de AES: caso curto e comando claro. `explanation` diz por que a certa é
 * certa e por que cada outra está errada. Onde os livros dão números
 * diferentes (diâmetros), a questão evita cobrar o número exato.
 * Tudo pendente de revisão da turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "citoesqueleto",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "citoesqueleto",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // ------------------------------------------------ bloco 1 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-cit-o01",
    topic: "Os três filamentos",
    difficulty: 1,
    stem: "O citoesqueleto tem três tipos de filamento, que diferem no diâmetro e na proteína que os forma.",
    command: "Qual filamento é um tubo oco formado por dímeros de tubulina α e β?",
    options: {
      a: "O microtúbulo.",
      b: "O filamento de actina.",
      c: "O filamento intermediário.",
      d: "O filamento grosso de miosina.",
    },
    answer: "a",
    explanation:
      "O microtúbulo é o tubo oco de cerca de 25 nm, com 13 protofilamentos de dímeros αβ. A actina (b) é um filamento fino de actina globular; o intermediário (c) é um cabo de proteínas fibrosas; o filamento grosso (d) é feito de miosina II, no músculo.",
    provenance: [S.jcIntro, S.albPainel, S.albMicrotubulo],
  },
  {
    ...obj,
    id: "aes1-cit-o02",
    topic: "Proteínas motoras",
    difficulty: 1,
    stem: "As proteínas motoras andam sobre os filamentos do citoesqueleto gastando ATP.",
    command: "Qual proteína anda sobre o microtúbulo em direção à extremidade menos?",
    options: {
      a: "A cinesina.",
      b: "A dineína.",
      c: "A miosina II.",
      d: "A tropomiosina.",
    },
    answer: "b",
    explanation:
      "A dineína anda para a ponta −, em geral rumo ao centro da célula. A cinesina (a) anda para a ponta +; a miosina II (c) anda sobre a actina; a tropomiosina (d) não é motora: cobre os sítios da actina no músculo.",
    provenance: [S.jcMotoras, S.albMotores],
  },
  {
    ...obj,
    id: "aes1-cit-o03",
    topic: "Filamentos intermediários",
    difficulty: 2,
    stem: "Cada tipo de célula tem um tipo predominante de filamento intermediário.",
    command: "Qual associação está correta?",
    options: {
      a: "Queratina: fibroblastos.",
      b: "Vimentina: células epiteliais.",
      c: "GFAP: neurônios motores.",
      d: "Laminas: lâmina nuclear.",
    },
    answer: "d",
    explanation:
      "As laminas A, B e C formam a lâmina nuclear, dentro do núcleo. A queratina (a) é das epiteliais; a vimentina (b) das mesenquimais, como os fibroblastos; a GFAP (c) é dos astrócitos e das células de Schwann; os neurônios têm neurofilamentos.",
    provenance: [S.jcIntermediarios, S.albQueratinas],
  },
  {
    ...obj,
    id: "aes1-cit-o04",
    topic: "Axonema",
    difficulty: 1,
    stem: "Em corte transversal, o eixo de um cílio móvel mostra um arranjo característico de microtúbulos.",
    command: "Qual é esse arranjo?",
    options: {
      a: "Nove trincas em anel, sem par central.",
      b: "Treze protofilamentos em anel, sem microtúbulos centrais.",
      c: "Nove pares em anel em torno de dois microtúbulos centrais.",
      d: "Um feixe de filamentos de actina paralelos, sem microtúbulos.",
    },
    answer: "c",
    explanation:
      "O axonema é 9 + 2: nove pares periféricos e um par central, com braços de dineína. Nove trincas sem par central (a) são o centríolo e o corpúsculo basal; 13 protofilamentos (b) são a parede de um único microtúbulo; o feixe de actina (d) é o eixo do microvilo.",
    provenance: [S.jcCilios, S.jcBatimento, S.albCilios],
  },
  {
    ...obj,
    id: "aes1-cit-o05",
    topic: "Sarcômero",
    difficulty: 1,
    stem: "No músculo estriado, a unidade que se repete ao longo da miofibrila é o sarcômero.",
    command: "O sarcômero é o trecho da miofibrila entre:",
    options: {
      a: "duas bandas A.",
      b: "duas linhas Z.",
      c: "dois corpos densos.",
      d: "duas zonas de oclusão.",
    },
    answer: "b",
    explanation:
      "O sarcômero vai de uma linha Z à seguinte e contém uma banda A e duas metades de banda I. A banda A (a) fica no meio do sarcômero; os corpos densos (c) são do músculo liso, que não tem sarcômeros alinhados; zonas de oclusão (d) são junções entre células epiteliais.",
    provenance: [S.jcSarcomero, S.albSarcomero],
  },

  // ------------------------------------------------ bloco 2 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-cit-o06",
    topic: "Polaridade",
    difficulty: 3,
    stem: "Microtúbulos e filamentos de actina têm extremidades + e −; os filamentos intermediários não.",
    command: "O que explica a falta de polaridade do filamento intermediário?",
    options: {
      a: "Na montagem, dois dímeros se juntam em sentidos opostos no tetrâmero.",
      b: "Os monômeros são globulares e simétricos, como a actina G.",
      c: "A hidrólise de GTP remove a polaridade das subunidades.",
      d: "Os motores que andam sobre ele desfazem a orientação.",
    },
    answer: "a",
    explanation:
      "O tetrâmero junta dois dímeros antiparalelos: as duas pontas ficam iguais e o filamento não tem + nem −. Os monômeros são fibrosos, em bastão, e não globulares (b); a montagem não usa nucleotídeo (c); e nenhum motor anda sobre filamentos intermediários (d).",
    provenance: [S.albIfEstrutura, S.albSubunidades],
  },
  {
    ...obj,
    id: "aes1-cit-o07",
    topic: "Instabilidade dinâmica",
    difficulty: 2,
    stem: "Um microtúbulo que crescia passa, de repente, a encolher depressa.",
    command: "Qual mudança na ponta explica essa catástrofe?",
    options: {
      a: "A ponta ganhou uma capa de tubulina com GTP.",
      b: "A γ-tubulina se ligou à extremidade mais.",
      c: "A ponta perdeu a capa de GTP, e os protofilamentos com GDP se curvaram e se soltaram.",
      d: "O taxol se ligou ao microtúbulo.",
    },
    answer: "c",
    explanation:
      "Com GDP, os protofilamentos se curvam para fora e se soltam: o tubo encolhe. A capa de GTP (a) faz o oposto, mantém o crescimento; a γ-tubulina (b) nucleia na ponta −, no centrossomo; o taxol (d) estabiliza o microtúbulo e impede que ele encolha.",
    provenance: [S.albInstabilidade, S.albFarmacos],
  },
  {
    ...obj,
    id: "aes1-cit-o08",
    topic: "Fármacos e mitose",
    difficulty: 2,
    stem: "A colchicina impede a adição de tubulina na ponta + dos microtúbulos.",
    command: "Em células em divisão tratadas com colchicina, espera-se que:",
    options: {
      a: "a mitose acelere, com fuso maior.",
      b: "os filamentos de actina se desmontem e a citocinese pare.",
      c: "os cílios e flagelos sejam os primeiros a se desfazer.",
      d: "o fuso desapareça e a mitose pare na metáfase.",
    },
    answer: "d",
    explanation:
      "Sem adição na ponta +, os microtúbulos se desfazem, o fuso some e a mitose para na metáfase. Não há fuso maior (a); a colchicina age sobre a tubulina, não sobre a actina (b); e os cílios e flagelos, estabilizados por MAPs, resistem à colchicina (c).",
    provenance: [S.jcColchicina, S.jcCentriolos],
  },
  {
    ...obj,
    id: "aes1-cit-o09",
    topic: "Centrossomo",
    difficulty: 2,
    stem: "Na célula animal, a maior parte dos microtúbulos sai de uma região perto do núcleo.",
    command: "Sobre o centrossomo, é correto afirmar:",
    options: {
      a: "Tem dois centríolos em ângulo reto envoltos por material com anéis de γ-tubulina, que nucleiam microtúbulos com a ponta − presa a ele.",
      b: "É formado por nove pares de microtúbulos em torno de um par central.",
      c: "Prende as extremidades + dos microtúbulos, enquanto as − crescem para a periferia.",
      d: "É indispensável: sem centríolos não há microtúbulos.",
    },
    answer: "a",
    explanation:
      "O material pericentriolar tem os anéis de γ-tubulina; a ponta − fica no centrossomo e a + cresce para fora. O 9 + 2 (b) é o axonema; a orientação está invertida em (c); e o Junqueira lembra que há centros organizadores sem centríolos (d).",
    provenance: [S.jcCentriolos, S.albCentrossomo],
  },
  {
    ...obj,
    id: "aes1-cit-o10",
    topic: "Transporte axonal",
    difficulty: 3,
    stem: "Num neurônio motor, vesículas com neurotransmissor são feitas no corpo celular e levadas até o terminal do axônio.",
    command: "Que motor faz esse transporte e por quê?",
    options: {
      a: "A dineína, porque o terminal fica na ponta − dos microtúbulos.",
      b: "A miosina II, porque o axônio é cheio de actina.",
      c: "A cinesina, porque no axônio a ponta + dos microtúbulos fica no terminal.",
      d: "Nenhum: as vesículas chegam por difusão.",
    },
    answer: "c",
    explanation:
      "No axônio, as pontas + ficam no terminal: a cinesina, que anda para +, faz o transporte anterógrado. A dineína (a) faz o retrógrado, de volta ao corpo celular; a miosina II (b) é do músculo e anda na actina; num axônio longo, a difusão (d) seria lenta demais.",
    provenance: [S.albMotores, S.albTransporte, S.albCilios],
  },
  {
    ...obj,
    id: "aes1-cit-o11",
    topic: "Contração",
    difficulty: 2,
    stem: "Comparando um sarcômero relaxado com o mesmo sarcômero contraído ao microscópio eletrônico.",
    command: "O que se observa na contração?",
    options: {
      a: "A banda A encurta, porque a miosina se dobra ao meio.",
      b: "As linhas Z se aproximam e a banda I encurta, mas a banda A não muda.",
      c: "Os filamentos de actina encurtam, perdendo monômeros.",
      d: "O sarcômero se alonga, porque a miosina empurra as linhas Z.",
    },
    answer: "b",
    explanation:
      "Na contração os filamentos deslizam: as linhas Z se aproximam e a banda I encurta, mas a banda A, que mede o comprimento da miosina, fica igual. A miosina não se dobra (a); nenhum filamento encurta (c); e as cabeças puxam a actina para o centro, encurtando o sarcômero (d).",
    provenance: [S.jcSarcomero, S.albSarcomero],
  },
  {
    ...obj,
    id: "aes1-cit-o12",
    topic: "Toxinas da actina",
    difficulty: 2,
    stem: "Um laboratório quer ver os filamentos de actina de células fixadas ao microscópio de fluorescência.",
    command: "Que composto, ligado a um corante, é usado para isso e por quê?",
    options: {
      a: "Colchicina, porque se liga à tubulina livre.",
      b: "Citocalasina, porque bloqueia a ponta + da actina.",
      c: "Taxol, porque estabiliza os filamentos.",
      d: "Faloidina, porque se liga aos filamentos de actina e os estabiliza.",
    },
    answer: "d",
    explanation:
      "A faloidina, do cogumelo Amanita, liga-se ao longo dos filamentos de actina; ligada a um corante, marca a actina. A colchicina (a) e o taxol (c) agem nos microtúbulos; a citocalasina (b) impede a polimerização e desmonta os filamentos, não serve para marcá-los.",
    provenance: [S.jcFaloidina, S.albInibidores],
  },

  // ------------------------------------------------ bloco 3 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-cit-o13",
    topic: "Síndrome de Kartagener",
    difficulty: 3,
    stem: "Um homem de 28 anos procura o serviço por infertilidade. Tem sinusite crônica e pneumonias de repetição desde a infância, e a radiografia mostra o coração à direita.",
    command: "Qual alteração explica todo o quadro?",
    options: {
      a: "Mutação na queratina das células basais da epiderme.",
      b: "Ausência dos braços de dineína do axonema.",
      c: "Excesso de colchicina, que desmonta os microtúbulos do fuso.",
      d: "Mutação na cadeia pesada da miosina β cardíaca.",
    },
    answer: "b",
    explanation:
      "Sem os braços de dineína, os cílios e o flagelo ficam imóveis: o muco não é varrido (infecções), o espermatozoide não nada (infertilidade) e, no embrião, a falta do fluxo ciliar inverte os órgãos. A queratina (a) causa epidermólise bolhosa; a colchicina (c) não explica um quadro desde a infância; a miosina cardíaca (d) causa miocardiopatia hipertrófica.",
    provenance: [S.jcKartagener, S.albKartagener],
  },
  {
    ...obj,
    id: "aes1-cit-o14",
    topic: "Ciclo da miosina",
    difficulty: 2,
    stem: "Horas depois da morte, os músculos do corpo ficam rígidos (rigor mortis).",
    command: "Qual etapa do ciclo da miosina explica a rigidez?",
    options: {
      a: "Sem ATP, a cabeça da miosina não se solta da actina e fica presa no estado de rigor.",
      b: "O excesso de ATP mantém as cabeças engatilhadas e afastadas da actina.",
      c: "O Ca²⁺ é bombeado de volta ao retículo e a tropomiosina cobre a actina.",
      d: "A hidrólise do ATP fica acelerada e as cabeças dão golpes de força sem parar.",
    },
    answer: "a",
    explanation:
      "É o ATP que solta a cabeça da miosina da actina; sem ele, as cabeças ficam presas no estado de rigor, que o Alberts associa ao rigor mortis. Não há excesso de ATP (b) nem hidrólise acelerada (d); e a tropomiosina cobrindo a actina (c) seria relaxamento, não rigidez.",
    provenance: [S.albCicloMiosina],
  },
  {
    ...obj,
    id: "aes1-cit-o15",
    topic: "Músculo liso",
    difficulty: 3,
    stem: "Um fármaco hipotético bloqueia a cinase da cadeia leve da miosina sem afetar a troponina.",
    command: "Que efeito se espera?",
    options: {
      a: "O músculo esquelético deixa de contrair; o liso não muda.",
      b: "Os dois tipos de músculo param de contrair por igual.",
      c: "O músculo liso deixa de contrair; o esquelético continua contraindo.",
      d: "Nenhum, porque essa cinase só age na citocinese.",
    },
    answer: "c",
    explanation:
      "No músculo liso, o Ca²⁺ age pela calmodulina, que ativa a cinase da cadeia leve; sem ela, a miosina não é liberada para agir. O esquelético usa a troponina, que o fármaco não afeta: por isso (a) e (b) estão errados. A cinase da cadeia leve é o gatilho do músculo liso (d).",
    provenance: [S.jcLiso, S.jcCalcio],
  },
  {
    ...obj,
    id: "aes1-cit-o16",
    topic: "Quimioterapia",
    difficulty: 3,
    stem: "Uma paciente com câncer de mama recebe paclitaxel (taxol).",
    command: "Qual afirmação sobre o mecanismo e os efeitos colaterais está correta?",
    options: {
      a: "O paclitaxel despolimeriza a actina e afeta só as células tumorais.",
      b: "O paclitaxel desmonta os microtúbulos, como a colchicina, e não age nas células normais.",
      c: "O paclitaxel bloqueia a dineína dos cílios, causando infecções respiratórias.",
      d: "O paclitaxel estabiliza os microtúbulos e o fuso não funciona; também sofrem as células de divisão rápida da medula óssea, do intestino e do folículo piloso.",
    },
    answer: "d",
    explanation:
      "O paclitaxel estabiliza os microtúbulos e acaba com a tubulina livre; o fuso, que precisa crescer e encolher, falha. Por isso atinge as células que se dividem muito, tumorais ou normais. Ele não age na actina (a), não desmonta microtúbulos (b) e não é bloqueador de dineína (c).",
    provenance: [S.albFarmacos, S.jcCentriolos],
  },
  {
    ...obj,
    id: "aes1-cit-o17",
    topic: "Diagnóstico de tumores",
    difficulty: 3,
    stem: "Um tumor pouco diferenciado é marcado com anticorpos contra vários filamentos intermediários. Ele se marca com antiqueratina e não com antivimentina, antidesmina ou anti-GFAP.",
    command: "Qual é a origem mais provável do tumor?",
    options: {
      a: "Glial, como um tumor de astrócitos.",
      b: "Muscular, como um tumor de músculo liso.",
      c: "Epitelial, um carcinoma.",
      d: "Mesenquimal, como um tumor de fibroblastos.",
    },
    answer: "c",
    explanation:
      "A queratina é o filamento das células epiteliais, e o tumor costuma manter o filamento do tecido de origem: é um carcinoma. A glia (a) teria GFAP; o músculo (b), desmina; o fibroblasto (d), vimentina.",
    provenance: [S.jcIntermediarios, S.jcMovimentos, S.albQueratinas],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-cit-d01",
    topic: "Microtúbulos e fármacos",
    difficulty: 3,
    stem: "Os microtúbulos crescem e encolhem o tempo todo, e vários fármacos usados na clínica agem sobre isso.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique a instabilidade dinâmica dos microtúbulos.",
        expected: [
          "A tubulina entra com GTP na β, que logo é hidrolisado a GDP.",
          "Enquanto a ponta cresce depressa, há uma capa de GTP, que mantém os protofilamentos retos e presos.",
          "Se a capa some, os protofilamentos com GDP se curvam e se soltam: catástrofe, o tubo encolhe.",
          "Se a capa volta, o tubo cresce de novo: resgate.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "A colchicina desmonta os microtúbulos e o taxol os estabiliza. Explique por que os dois param a mitose e cite um uso clínico de cada.",
        expected: [
          "O fuso depende de microtúbulos que crescem e encolhem para capturar e separar os cromossomos.",
          "Sem microtúbulos (colchicina) ou com microtúbulos congelados e sem tubulina livre (taxol), o fuso não funciona e a mitose para na metáfase.",
          "Colchicina: gota. Taxol (paclitaxel): tumores, como o câncer de mama e de pulmão.",
        ],
      },
    ],
    provenance: [S.jcColchicina, S.jcCentriolos, S.albInstabilidade, S.albFarmacos],
  },
  {
    ...disc,
    id: "aes1-cit-d02",
    topic: "Contração muscular",
    difficulty: 3,
    stem: "A contração do músculo esquelético depende do deslizamento da actina sobre a miosina, disparado pelo cálcio.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o sarcômero e o que acontece com as bandas e as linhas Z durante a contração.",
        expected: [
          "O sarcômero vai de uma linha Z à outra; os filamentos finos de actina saem das linhas Z e os grossos de miosina ficam no meio (banda A).",
          "Na contração, as cabeças de miosina puxam a actina para o centro: as linhas Z se aproximam e a banda I encurta.",
          "A banda A não muda, e nenhum filamento encurta: eles deslizam.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique o papel do Ca²⁺, da troponina, da tropomiosina e do ATP no ciclo de contração.",
        expected: [
          "Em repouso, a tropomiosina cobre os sítios da actina onde a miosina se liga.",
          "O estímulo libera Ca²⁺ do retículo sarcoplasmático; o Ca²⁺ se liga à troponina C, a troponina I solta a actina e a tropomiosina se desloca.",
          "A cabeça de miosina se liga à actina e dá o golpe de força ao liberar o fosfato.",
          "O ATP solta a cabeça da actina e sua hidrólise a engatilha para o próximo ciclo; sem ATP ela fica presa (rigor).",
        ],
      },
    ],
    provenance: [S.jcSarcomero, S.jcCalcio, S.albSarcomero, S.albTroponina, S.albCicloMiosina],
  },
  {
    ...disc,
    id: "aes1-cit-d03",
    topic: "Cílios e filamentos intermediários na clínica",
    difficulty: 3,
    stem: "Algumas doenças hereditárias revelam a função de partes do citoesqueleto.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o axonema e explique por que a falta dos braços de dineína causa infecções respiratórias e infertilidade masculina.",
        expected: [
          "O axonema tem nove pares de microtúbulos em torno de um par central (9 + 2), com braços de dineína, nexina e raios.",
          "A dineína faz um par deslizar sobre o outro; presos pela nexina, os pares dobram e o cílio bate.",
          "Sem dineína (síndrome de Kartagener), os cílios respiratórios não varrem o muco e as bactérias, e o flagelo do espermatozoide não se move.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique a função dos filamentos intermediários usando a epidermólise bolhosa simples como exemplo.",
        expected: [
          "Os filamentos intermediários são cabos de proteínas fibrosas que dão resistência mecânica às células.",
          "Nas células epiteliais eles são de queratina e se ancoram nos desmossomos e hemidesmossomos.",
          "Na epidermólise bolhosa simples, a queratina das células basais da epiderme é defeituosa: as células se rompem com o atrito e surgem bolhas.",
        ],
      },
    ],
    provenance: [
      S.jcCilios,
      S.jcBatimento,
      S.jcKartagener,
      S.albKartagener,
      S.albQueratinas,
      S.albEbs,
    ],
  },
];

export const aes1CitoesqueletoObjetivas: BankQuestion[] = objetivas;
export const aes1CitoesqueletoDiscursivas: BankQuestion[] = discursivas;
