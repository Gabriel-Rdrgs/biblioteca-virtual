import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { PL_SRC as P } from "@/lib/data/topicos/aulas/sus-aps-saude-planetaria";

/**
 * Questões da aula de saúde planetária (IESCG I, tema 7): 10 objetivas e 2
 * discursivas, na escala de 5 níveis pela rubrica A–E. Tudo pendente de
 * revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "saude-planetaria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "saude-planetaria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-pl-o01",
    topic: "Constituição",
    difficulty: 1,
    stem: "Um morador pergunta se a lei brasileira trata do meio ambiente como direito.",
    command: "O art. 225 da Constituição diz que todos têm direito:",
    options: {
      a: "a um terreno próprio.",
      b: "ao meio ambiente ecologicamente equilibrado.",
      c: "a explorar livremente os recursos naturais.",
      d: "a água mineral gratuita.",
    },
    answer: "b",
    explanation:
      "O art. 225 garante a todos o meio ambiente ecologicamente equilibrado, bem de uso comum e essencial à qualidade de vida, e impõe ao poder público e à coletividade o dever de defendê-lo.",
    provenance: [P.cf225],
  },
  {
    ...obj,
    id: "iescg-pl-o02",
    topic: "Uma Só Saúde",
    difficulty: 2,
    stem: "Um texto da OMS fala em “One Health”.",
    command: "Uma Só Saúde é a abordagem que:",
    options: {
      a: "cuida só da saúde dos animais domésticos.",
      b: "substitui a atenção primária.",
      c: "integra a saúde de pessoas, animais, plantas e ecossistemas.",
      d: "trata só de doenças crônicas.",
    },
    answer: "c",
    explanation:
      "Para a OMS, Uma Só Saúde integra a saúde de pessoas, animais, plantas e ecossistemas, usando as ligações entre esses campos para vigilância e controle de doenças. Não se limita a animais (a).",
    provenance: [P.whoOne],
  },
  {
    ...obj,
    id: "iescg-pl-o03",
    topic: "Clima e saúde",
    difficulty: 3,
    stem: "Um colega diz que a mudança do clima só afeta a saúde quando há desastre.",
    command: "Para a OMS:",
    options: {
      a: "a mudança do clima afeta a saúde de forma direta e indireta, por água, alimento, vetores, renda e serviços, e funciona como multiplicador de ameaças.",
      b: "o colega está certo: só os desastres contam.",
      c: "o clima não tem relação com doenças infecciosas.",
      d: "os efeitos são iguais para todos os grupos.",
    },
    answer: "a",
    explanation:
      "A OMS descreve efeitos diretos (calor, enchentes, tempestades) e indiretos (sistemas alimentares, zoonoses, doenças por água, alimento e vetores, saúde mental, determinantes sociais e serviços) e chama o clima de multiplicador de ameaças. Os mais vulneráveis sofrem mais (d).",
    provenance: [P.whoClima],
  },
  {
    ...obj,
    id: "iescg-pl-o04",
    topic: "Vigilância ambiental",
    difficulty: 3,
    stem: "A secretaria municipal precisa saber se a água distribuída na cidade oferece risco à saúde.",
    command: "Entre as vigilâncias em saúde ambiental, a responsável por isso é:",
    options: {
      a: "Vigiar.",
      b: "Vigipeq.",
      c: "ARSH.",
      d: "Vigiagua.",
    },
    answer: "d",
    explanation:
      "O Vigiagua verifica a qualidade da água para consumo humano. O Vigiar (a) cuida do ar; o Vigipeq (b), de populações expostas a substâncias químicas; a ARSH (c) avalia o risco de populações expostas a contaminantes.",
    provenance: [P.msSa],
  },
  {
    ...obj,
    id: "iescg-pl-o05",
    topic: "Lei 8.080",
    difficulty: 3,
    stem: "Um gestor diz que saneamento “é obra, não é saúde”.",
    command: "A Lei 8.080 afirma que:",
    options: {
      a: "o SUS não pode participar de saneamento.",
      b: "saneamento básico e meio ambiente são determinantes da saúde, e o SUS participa da política e das ações de saneamento.",
      c: "saneamento é tarefa exclusiva da iniciativa privada.",
      d: "meio ambiente só importa na saúde do trabalhador.",
    },
    answer: "b",
    explanation:
      "O art. 3º lista saneamento básico e meio ambiente entre os determinantes; o art. 6º, II, inclui no campo do SUS a participação na política e na execução de ações de saneamento básico, e o V, a colaboração na proteção do ambiente, não só o do trabalho (d).",
    provenance: [P.l8080Art3, P.l8080Amb],
  },
  {
    ...obj,
    id: "iescg-pl-o06",
    topic: "Conceitos",
    difficulty: 3,
    stem: "Considere a definição: “a saúde da civilização humana e o estado dos sistemas naturais de que ela depende”.",
    command: "Ela corresponde a:",
    options: {
      a: "saúde planetária, conceito consolidado pelo relatório da Comissão Rockefeller Foundation–Lancet, de 2015.",
      b: "vigilância sanitária, na Lei 8.080.",
      c: "atenção domiciliar.",
      d: "educação permanente em saúde.",
    },
    answer: "a",
    explanation:
      "É a definição de saúde planetária do relatório de 2015 (Whitmee e colaboradores), citada por Veiga (2020) e por Moraes Filho e Tavares (2024).",
    provenance: [P.veigaConceito, P.moraesAps],
  },
  {
    ...obj,
    id: "iescg-pl-o07",
    topic: "Zoonoses",
    difficulty: 2,
    stem: "Segundo a OMS, muitas doenças infecciosas emergentes têm origem nos animais.",
    command: "A proporção citada pela OMS é de:",
    options: {
      a: "menos de 5%.",
      b: "cerca de 20%.",
      c: "mais de 60%.",
      d: "100%.",
    },
    answer: "c",
    explanation:
      "A OMS informa que mais de 60% das doenças infecciosas emergentes relatadas no mundo vêm de animais, selvagens ou domésticos, e cita como fatores o comércio de animais, a agropecuária, a urbanização e a mudança do clima.",
    provenance: [P.whoOne],
  },
  {
    ...obj,
    id: "iescg-pl-o08",
    topic: "Equidade",
    difficulty: 4,
    stem: "Numa onda de calor, o bairro mais pobre da cidade, com casas de telhado de amianto e muitos idosos sozinhos, tem mais atendimentos que o bairro rico vizinho.",
    command: "A leitura mais coerente com a OMS e com o AdaptaSUS é:",
    options: {
      a: "a diferença é acaso, porque o calor é o mesmo para todos.",
      b: "a diferença mostra que o bairro rico emite menos gases.",
      c: "a equidade não se aplica a riscos ambientais.",
      d: "os efeitos do clima recaem mais sobre os vulneráveis, e a resposta deve priorizá-los, como pede o princípio da equidade no AdaptaSUS.",
    },
    answer: "d",
    explanation:
      "A OMS afirma que pobres, idosos e pessoas com doenças prévias sofrem primeiro e mais; o AdaptaSUS tem a equidade como princípio central. O calor é o mesmo, mas a vulnerabilidade não (a).",
    provenance: [P.whoClima, P.msAdapta],
  },
  {
    ...obj,
    id: "iescg-pl-o09",
    topic: "AdaptaSUS",
    difficulty: 4,
    stem: "Sobre o Plano Setorial de Adaptação à Mudança do Clima na Área da Saúde (AdaptaSUS):",
    command: "Está correto:",
    options: {
      a: "trata só de vacinas contra doenças tropicais.",
      b: "foi lançado em novembro de 2025, tem a equidade como princípio central e eixos de vigilância, atenção, promoção e ciência e produção, com metas até 2035.",
      c: "substituiu a Lei 8.080.",
      d: "só vale para a União; estados e municípios ficam de fora.",
    },
    answer: "b",
    explanation:
      "Segundo o Ministério, o AdaptaSUS foi lançado em novembro de 2025, tem a equidade como princípio central, quatro eixos temáticos e cinco transversais, 27 objetivos e 93 metas até 2035, e orienta também estados e municípios (contra d).",
    provenance: [P.msAdapta],
  },
  {
    ...obj,
    id: "iescg-pl-o10",
    topic: "Do ambiente ao agravo",
    difficulty: 5,
    stem: "Após uma enchente, a UBS recebe muitas crianças com diarreia. O ACS relata casas alagadas, caixas d'água abertas e lixo acumulado; a área já teve surto de dengue.",
    command: "A resposta mais completa da equipe é:",
    options: {
      a: "tratar as crianças e esperar a água baixar.",
      b: "fazer só uma palestra sobre lavar as mãos.",
      c: "tratar e notificar os casos, acionar a vigilância ambiental (qualidade da água) e os agentes de endemias, fazer busca ativa com os ACS e articular com defesa civil, saneamento e assistência social.",
      d: "encaminhar todas as crianças ao hospital e encerrar a ação da UBS.",
    },
    answer: "c",
    explanation:
      "A mudança ambiental (enchente) leva à exposição (água contaminada, criadouros) e ao agravo (diarreia, risco de dengue); a resposta age em cada elo: cuidado e notificação, vigilância da água, ACE contra vetores, busca ativa e ação intersetorial, como pede a Lei 8.080. As outras opções agem em um elo só ou em nenhum.",
    provenance: [P.whoClima, P.msSa, P.diasAps, P.l8080Amb],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-pl-d01",
    topic: "Três conceitos",
    difficulty: 3,
    stem: "Para o portfólio, compare saúde ambiental, Uma Só Saúde e saúde planetária.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Defina cada um.",
        expected: [
          "Saúde ambiental: impactos de fatores ambientais, naturais ou humanos, na saúde (Ministério).",
          "Uma Só Saúde: integra saúde de pessoas, animais, plantas e ecossistemas (OMS).",
          "Saúde planetária: saúde da civilização humana e dos sistemas naturais de que depende (relatório de 2015).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Mostre como o SUS já trata do ambiente na lei.",
        expected: [
          "CF, art. 200, VIII, e art. 225.",
          "Lei 8.080: ambiente e saneamento como determinantes (art. 3º); saneamento e proteção do ambiente no campo do SUS (art. 6º, II e V).",
        ],
      },
    ],
    provenance: [P.msSa, P.whoOne, P.veigaConceito, P.cf200, P.cf225, P.l8080Art3],
  },
  {
    ...disc,
    id: "iescg-pl-d02",
    topic: "Do ambiente à UBS",
    difficulty: 4,
    stem: "Escolha uma mudança ambiental do seu território (onda de calor, queimada ou contaminação por agrotóxico).",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Trace o caminho da mudança até um agravo atendido na UBS.",
        expected: [
          "Mudança → exposição (água, ar, alimento, vetores, substância química) → agravo.",
          "Quem é mais vulnerável no caminho (idosos, crianças, pobres, doentes crônicos).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Diga o que a equipe pode fazer em cada elo.",
        expected: [
          "Territorialização para identificar o risco; ACS em busca ativa.",
          "Vigilância ambiental (Vigiar, Vigiagua ou Vigipeq) e notificação.",
          "Cuidado e acompanhamento; educação em saúde; ação com outros setores.",
        ],
      },
    ],
    provenance: [P.whoClima, P.diasAps, P.msSa, P.moraesAps],
  },
];

export const iescgPlanetariaObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgPlanetariaDiscursivas: DiscursiveQuestion[] = discursivas;
