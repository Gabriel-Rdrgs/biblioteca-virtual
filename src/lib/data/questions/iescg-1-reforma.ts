import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { REFORMA_SRC as R } from "@/lib/data/topicos/aulas/sus-aps-reforma-sanitaria";

/**
 * Questões da aula de Reforma Sanitária (IESCG I, tema 1): 10 objetivas
 * (dificuldade 1:3, 2:4, 3:3) e 2 discursivas, no estilo da N1. As leituras
 * historiográficas aparecem como “segundo fulano”, nunca como verdade única.
 * Tudo pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "reforma-sanitaria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "reforma-sanitaria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // dificuldade 1
  {
    ...obj,
    id: "iescg-rs-o01",
    topic: "8ª Conferência",
    difficulty: 1,
    stem: "No debate da turma, um colega afirma que “o SUS foi criado pela 8ª Conferência Nacional de Saúde, em 1986”.",
    command: "A afirmação está:",
    options: {
      a: "correta, porque a conferência aprovou o texto da Lei 8.080.",
      b: "correta, porque a conferência tinha poder de lei na época.",
      c: "incorreta, porque a conferência propôs o sistema único, que foi criado pela Constituição de 1988 e organizado pelas leis de 1990.",
      d: "incorreta, porque o SUS foi criado pelo SUDS, em 1987.",
    },
    answer: "c",
    explanation:
      "A 8ª Conferência aprovou propostas (setor público forte, cobertura para todos, sistema único); quem criou o SUS foi a Constituição (art. 198), e as Leis 8.080 e 8.142 o organizaram. A conferência não aprovou texto de lei (a) nem tinha força de lei (b); o SUDS (d) foi um programa de 1987, ainda no sistema antigo.",
    provenance: [R.ptOitava, R.cf198, R.suds],
  },
  {
    ...obj,
    id: "iescg-rs-o02",
    topic: "Origens do movimento",
    difficulty: 1,
    stem: "Ao montar a linha do tempo da Reforma Sanitária, o grupo precisa indicar a entidade criada em 1976 por sanitaristas da USP para editar a revista Saúde em Debate.",
    command: "Que entidade é essa?",
    options: {
      a: "O Cebes, Centro Brasileiro de Estudos de Saúde.",
      b: "O Conasp, conselho da previdência.",
      c: "O Conass, conselho dos secretários estaduais.",
      d: "O INAMPS, instituto de assistência médica.",
    },
    answer: "a",
    explanation:
      "O Cebes foi criado em julho de 1976 para editar a Saúde em Debate e virou referência do movimento. O Conasp (b) foi um conselho da previdência dos anos 1980; o Conass (c) reúne secretários estaduais; o INAMPS (d) era o instituto de assistência médica da previdência.",
    provenance: [R.ptOrigem, R.ptCrise],
  },
  {
    ...obj,
    id: "iescg-rs-o03",
    topic: "Temas da 8ª Conferência",
    difficulty: 1,
    stem: "Uma conselheira de saúde, na UBS, conta que esteve na 8ª Conferência em 1986 e que ela discutiu três grandes temas.",
    command: "Quais foram eles?",
    options: {
      a: "Vacinação, saneamento e controle de vetores.",
      b: "Saúde como dever do Estado e direito do cidadão; reformulação do sistema nacional de saúde; financiamento do setor.",
      c: "Atenção primária, saúde da família e agentes comunitários.",
      d: "Privatização dos hospitais, planos de saúde e convênios com empresas.",
    },
    answer: "b",
    explanation:
      "Os três temas da 8ª Conferência foram o direito à saúde e o dever do Estado, a reformulação do sistema e o financiamento. As demais listas trazem assuntos de saúde pública (a), da atenção primária que viria depois (c) ou o contrário do que o movimento defendia (d).",
    provenance: [R.ptOitava],
  },
  // dificuldade 2
  {
    ...obj,
    id: "iescg-rs-o04",
    topic: "O sistema antes da Reforma",
    difficulty: 2,
    stem: "O professor descreve o sistema dos anos 1970 como uma “duplicidade” que a Reforma Sanitária queria superar.",
    command: "A duplicidade era entre:",
    options: {
      a: "o atendimento da capital e o do interior, ambos do Ministério da Saúde.",
      b: "os hospitais públicos e os filantrópicos, ambos financiados pelos municípios.",
      c: "os serviços de urgência e os de atenção primária, ambos do INAMPS.",
      d: "a medicina previdenciária, voltada aos trabalhadores formais, e a saúde pública do Ministério da Saúde, voltada aos mais pobres e às zonas rurais.",
    },
    answer: "d",
    explanation:
      "O sistema se dividia entre a medicina previdenciária (saúde individual dos trabalhadores formais, sobretudo urbanos) e a saúde pública do Ministério da Saúde (rural, mais pobres, ações preventivas). As outras opções inventam divisões que não definiam o modelo.",
    provenance: [R.ptSistema],
  },
  {
    ...obj,
    id: "iescg-rs-o05",
    topic: "Simpósio de 1979",
    difficulty: 2,
    stem: "O documento aprovado no 1º Simpósio sobre Política Nacional de Saúde da Câmara dos Deputados (1979) reuniu as propostas centrais da Reforma.",
    command: "Qual proposta NÃO fazia parte desse documento?",
    options: {
      a: "Direito universal à saúde.",
      b: "Descentralização, regionalização e hierarquização do sistema.",
      c: "Manter separadas a saúde previdenciária e a saúde pública, cada uma com seu público.",
      d: "Participação popular e controle democrático.",
    },
    answer: "c",
    explanation:
      "O documento defendia, ao contrário, integrar a saúde previdenciária à saúde pública. Direito universal (a), descentralização com regionalização e hierarquização (b) e participação popular (d) estavam entre os princípios aprovados.",
    provenance: [R.ptSimposio],
  },
  {
    ...obj,
    id: "iescg-rs-o06",
    topic: "Ações Integradas de Saúde",
    difficulty: 2,
    stem: "Na crise financeira da previdência, no começo dos anos 1980, técnicos do INAMPS criaram as Ações Integradas de Saúde (AIS).",
    command: "O que as AIS buscavam?",
    options: {
      a: "Diminuir as despesas com contratos privados e ampliar o setor público, interligando as redes federal, estadual e municipal.",
      b: "Transferir toda a assistência para planos privados, fechando os serviços públicos.",
      c: "Extinguir o INAMPS e criar o SUS por portaria.",
      d: "Separar definitivamente a assistência médica dos municípios.",
    },
    answer: "a",
    explanation:
      "As AIS reduziam gastos com o privado e ampliavam o público, interligando redes das três esferas com regionalização e hierarquização. Não privatizaram tudo (b), não extinguiram o INAMPS, o que só ocorreu em 1993 (c), e aproximaram, não separaram, os municípios (d).",
    provenance: [R.ptCrise],
  },
  {
    ...obj,
    id: "iescg-rs-o07",
    topic: "Da proposta à norma",
    difficulty: 2,
    stem: "Uma das propostas do movimento sanitário era que o Estado regulasse o mercado de saúde, inclusive o privado.",
    command: "Qual dispositivo da Constituição acolhe essa ideia?",
    options: {
      a: "Art. 194, que define a seguridade social.",
      b: "Art. 198, III, que trata da participação da comunidade.",
      c: "Art. 199, § 1º, que prefere as entidades filantrópicas.",
      d: "Art. 197, que torna as ações e serviços de saúde de relevância pública e dá ao poder público sua regulamentação, fiscalização e controle.",
    },
    answer: "d",
    explanation:
      "O art. 197 diz que as ações e serviços de saúde são de relevância pública e cabe ao poder público regulamentá-los, fiscalizá-los e controlá-los, sejam executados pelo Estado ou por terceiros. O art. 194 (a) define a seguridade; o 198, III (b), a participação; o 199, § 1º (c), a forma de o privado entrar no SUS.",
    provenance: [R.cf197],
  },
  // dificuldade 3
  {
    ...obj,
    id: "iescg-rs-o08",
    topic: "Atores e cronologia",
    difficulty: 3,
    stem: "Considere as afirmações sobre a Reforma Sanitária:",
    statements: [
      "O Piass, de 1976, levava atenção primária ao interior com pessoal auxiliar recrutado no local.",
      "A Abrasco foi criada em 1979 como associação de pós-graduação em saúde coletiva.",
      "A 7ª Conferência (1980) teve como tema a privatização dos serviços básicos.",
      "A 8ª Conferência foi convocada em 1985 e reuniu quase cinco mil participantes.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e III, apenas.",
      b: "II e III, apenas.",
      c: "I, II e IV, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "c",
    explanation:
      "I, II e IV estão corretas. III está errada: o tema da 7ª Conferência foi a extensão das ações de saúde por meio dos serviços básicos, em sintonia com a OMS e a Opas, não a privatização. Por isso as opções com III (a, b, d) caem.",
    provenance: [R.ptOrigem, R.ptCrise, R.ptOitava],
  },
  {
    ...obj,
    id: "iescg-rs-o09",
    topic: "Leituras da Reforma",
    difficulty: 3,
    stem: "Num seminário, um estudante diz que a Reforma Sanitária foi feita por uma elite técnica que ocupou o Estado e mudou políticas sem alterar a estrutura do modelo de serviços.",
    command: "Essa leitura corresponde, segundo Paiva e Teixeira (2014), à interpretação de:",
    options: {
      a: "Oliveira (1988), que via ruptura e um projeto contra-hegemônico.",
      b: "Paim (2008), que lê a Reforma como ideia, proposta, projeto, movimento e processo.",
      c: "Fleury (2009), que fala em reforma inconclusa.",
      d: "Campos (1988), que enfatiza a continuidade do modelo de produção de serviços.",
    },
    answer: "d",
    explanation:
      "É a leitura de continuidade de Campos: um movimento de elite intelectual que, ocupando o Estado, mudou políticas sem mudar a estrutura. Oliveira (a) via ruptura; Paim (b) propõe os cinco níveis; Fleury (c) fala em processo inconcluso, que não fez da saúde um bem público.",
    provenance: [R.ptLeituras],
  },
  {
    ...obj,
    id: "iescg-rs-o10",
    topic: "Participação",
    difficulty: 3,
    stem: "Um gestor afirma que os conselhos de saúde “surgiram do nada com a Lei 8.142” e que antes dela não havia participação comunitária no sistema.",
    command: "A melhor resposta, com base na história da Reforma, é:",
    options: {
      a: "Está certo: nenhuma política anterior a 1990 previa participação.",
      b: "Está errado: as AIS já exigiam conselhos com participação comunitária nos municípios como condição de adesão, e isso ajudou a levar usuários à 8ª Conferência.",
      c: "Está errado: os conselhos de saúde foram criados junto com o INPS, em 1966.",
      d: "Está certo: a Constituição de 1988 proibiu conselhos até a Lei 8.142.",
    },
    answer: "b",
    explanation:
      "Segundo Carvalho (2013), as AIS pediam conselhos de saúde com participação comunitária em cada município, e essa presença ajudou a levar usuários à 8ª Conferência; a Lei 8.142 deu forma legal ao que já se exercitava. O INPS de 1966 não criou conselhos de saúde (c); a Constituição previu a participação (art. 198, III), não a proibiu (d).",
    provenance: [R.carvOitava, R.l8142, R.cf198],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-rs-d01",
    topic: "Da Reforma ao SUS",
    difficulty: 2,
    stem: "Na roda de conversa da UBS, um conselheiro local diz: “o SUS não caiu do céu; foi a gente que lutou por ele”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique quem foram os atores da Reforma Sanitária e quais eram suas principais propostas.",
        expected: [
          "Movimento popular (periferias, Igreja), movimento médico, academia (Cebes, Abrasco), sanitaristas dentro do Estado e prefeituras municipalistas.",
          "Propostas: direito universal, sistema único (integrar previdência e saúde pública), descentralização com regionalização e hierarquização.",
          "Participação popular e controle democrático; determinantes intersetoriais; Estado regulador.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Mostre em que dispositivos da Constituição e das leis de 1990 essas propostas foram acolhidas.",
        expected: [
          "Direito de todos e dever do Estado: CF, art. 196.",
          "Sistema único em rede regionalizada e hierarquizada, com descentralização: CF, art. 198, e Lei 8.080, art. 7º, IX.",
          "Participação: CF, art. 198, III, e Lei 8.142 (conferências e conselhos).",
          "Regulação pública: CF, art. 197; determinantes: Lei 8.080, art. 3º.",
        ],
      },
    ],
    provenance: [
      R.ptOrigem,
      R.ptMovimentos,
      R.ptSimposio,
      R.cf196,
      R.cf197,
      R.cf198,
      R.l8080Art7,
      R.l8142,
      R.l8080Art3,
    ],
  },
  {
    ...disc,
    id: "iescg-rs-d02",
    topic: "A 8ª Conferência",
    difficulty: 3,
    stem: "Para o portfólio, a turma precisa explicar por que a 8ª Conferência Nacional de Saúde é considerada um marco.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Descreva a 8ª Conferência: contexto, participação e temas.",
        expected: [
          "Contexto: fim do regime militar (1985) e redemocratização; convocada em julho de 1985, realizada a partir de março de 1986.",
          "Quase cinco mil participantes e cerca de mil delegados indicados por instituições e organizações da sociedade.",
          "Temas: saúde como dever do Estado e direito do cidadão; reformulação do sistema; financiamento.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique o que ela aprovou e por que nem tudo se tornou norma na Constituinte.",
        expected: [
          "Aprovou fortalecer o setor público, estender a cobertura a todos e integrar previdência e saúde pública num sistema único.",
          "A Constituição acolheu o direito universal e o sistema único (arts. 196 e 198).",
          "O financiamento ficou mal definido e o SUS resultou de acordo entre conservadores e progressistas; o privado seguiu livre e complementar.",
        ],
      },
    ],
    provenance: [R.ptOitava, R.carvOitava, R.carvAcordo, R.cf196, R.cf198],
  },
];

export const iescgReformaObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgReformaDiscursivas: DiscursiveQuestion[] = discursivas;
