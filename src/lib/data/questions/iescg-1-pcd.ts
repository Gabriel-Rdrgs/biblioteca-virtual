import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { PCD_SRC as P } from "@/lib/data/topicos/aulas/sus-aps-pessoa-com-deficiencia";

/**
 * Questões da aula de saúde da pessoa com deficiência (IESCG I, tema 5): 10
 * objetivas e 2 discursivas, na escala de 5 níveis pela rubrica A–E. Tudo
 * pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "pessoa-com-deficiencia",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "pessoa-com-deficiencia",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-pcd-o01",
    topic: "LBI",
    difficulty: 1,
    stem: "A professora pede o número da Lei Brasileira de Inclusão da Pessoa com Deficiência.",
    command: "É a:",
    options: {
      a: "Lei 8.142/1990.",
      b: "Lei 12.288/2010.",
      c: "Lei 13.146/2015.",
      d: "Lei 9.836/1999.",
    },
    answer: "c",
    explanation:
      "A LBI (Estatuto da Pessoa com Deficiência) é a Lei 13.146/2015. A 8.142 trata de participação; a 12.288 é o Estatuto da Igualdade Racial; a 9.836 criou o subsistema indígena.",
    provenance: [P.lbiArt2],
  },
  {
    ...obj,
    id: "iescg-pcd-o02",
    topic: "Conceito",
    difficulty: 2,
    stem: "Um colega afirma que, para a lei, “deficiência é a doença que a pessoa tem”.",
    command: "Para a LBI, deficiência resulta de:",
    options: {
      a: "impedimento de longo prazo em interação com barreiras, que pode obstruir a participação plena.",
      b: "qualquer doença crônica, mesmo sem impedimento.",
      c: "limitação temporária de até seis meses.",
      d: "laudo médico de incapacidade para o trabalho.",
    },
    answer: "a",
    explanation:
      "O art. 2º define pessoa com deficiência pelo impedimento de longo prazo (físico, mental, intelectual ou sensorial) em interação com barreiras. Doença sem impedimento (b), limitação temporária (c) ou laudo trabalhista (d) não definem deficiência para a LBI.",
    provenance: [P.lbiArt2],
  },
  {
    ...obj,
    id: "iescg-pcd-o03",
    topic: "Barreira atitudinal",
    difficulty: 3,
    stem: "Na consulta, o médico se dirige apenas à mãe de uma jovem com deficiência intelectual, que responde por ela mesmo quando a jovem tenta falar.",
    command: "Que tipo de barreira da LBI ocorre?",
    options: {
      a: "Arquitetônica.",
      b: "Atitudinal.",
      c: "Urbanística.",
      d: "Nos transportes.",
    },
    answer: "b",
    explanation:
      "Atitudes ou comportamentos que impedem a participação em igualdade são barreiras atitudinais. As outras se referem a edifícios (a), vias públicas (c) e transportes (d).",
    provenance: [P.lbiArt3],
  },
  {
    ...obj,
    id: "iescg-pcd-o04",
    topic: "Barreira comunicacional",
    difficulty: 3,
    stem: "Um homem surdo usuário de Libras vai à UBS; não há intérprete nem outra forma de comunicação, e a consulta é feita por bilhetes improvisados.",
    command: "A principal barreira, segundo a LBI, é:",
    options: {
      a: "nas comunicações e na informação.",
      b: "tecnológica, porque falta computador.",
      c: "arquitetônica, porque a sala é pequena.",
      d: "nenhuma, porque bilhetes resolvem.",
    },
    answer: "a",
    explanation:
      "Barreira nas comunicações e na informação é o que dificulta expressar ou receber mensagens; a LBI inclui Libras como forma de comunicação. Não se trata de equipamento (b) nem de espaço (c), e o improviso não garante comunicação (d).",
    provenance: [P.lbiArt3],
  },
  {
    ...obj,
    id: "iescg-pcd-o05",
    topic: "Avaliação",
    difficulty: 3,
    stem: "Um município quer avaliar quem é pessoa com deficiência para um programa de saúde.",
    command: "Segundo a LBI, a avaliação deve ser:",
    options: {
      a: "feita só por médico perito, com base no CID.",
      b: "dispensada, bastando a autodeclaração em todos os casos.",
      c: "baseada apenas na renda familiar.",
      d: "biopsicossocial, por equipe multiprofissional e interdisciplinar, considerando corpo, fatores socioambientais e pessoais, atividades e participação.",
    },
    answer: "d",
    explanation:
      "O § 1º do art. 2º prevê avaliação biopsicossocial por equipe multiprofissional e interdisciplinar, com quatro dimensões. Só médico e CID (a) é a visão biomédica que a lei supera; autodeclaração (b) e renda (c) não são o critério.",
    provenance: [P.lbiArt2],
  },
  {
    ...obj,
    id: "iescg-pcd-o06",
    topic: "Direito à saúde",
    difficulty: 2,
    stem: "Uma pessoa com paraplegia pergunta se pode fazer o preventivo e vacinar-se na UBS ou se precisa ir a um centro especializado.",
    command: "Pela LBI e pelo SUS:",
    options: {
      a: "Só pode ser atendida no centro especializado em reabilitação.",
      b: "Tem direito à atenção integral em todos os níveis, a começar pela atenção primária, com acesso universal e igualitário.",
      c: "Precisa de autorização judicial para usar a UBS.",
      d: "Só pode ser vacinada em campanha específica.",
    },
    answer: "b",
    explanation:
      "O art. 18 assegura atenção integral em todos os níveis de complexidade, com acesso universal e igualitário; o Ministério lembra que isso inclui serviços básicos como vacinação. As demais opções criam restrições inexistentes.",
    provenance: [P.lbiArt18, P.msPcd],
  },
  {
    ...obj,
    id: "iescg-pcd-o07",
    topic: "CER e oficina",
    difficulty: 3,
    stem: "Um paciente amputado precisa de prótese e de reabilitação para voltar a andar.",
    command: "Na rede de cuidados, os serviços mais adequados são:",
    options: {
      a: "o Cerest e o CAPS.",
      b: "a UPA e o pronto-socorro.",
      c: "o CER, para reabilitação com projeto terapêutico singular, e a oficina ortopédica, para a prótese.",
      d: "o consultório na rua.",
    },
    answer: "c",
    explanation:
      "O CER faz reabilitação interdisciplinar com projeto terapêutico singular e tecnologia assistiva; a oficina ortopédica fornece e adapta órteses e próteses. Cerest e CAPS (a), urgência (b) e consultório na rua (d) têm outras funções.",
    provenance: [P.msCer, P.msPcd],
  },
  {
    ...obj,
    id: "iescg-pcd-o08",
    topic: "Barreiras múltiplas",
    difficulty: 4,
    stem: "Considere as situações numa UBS:",
    statements: [
      "A entrada tem degraus e não há rampa.",
      "A calçada da rua da UBS é esburacada e sem rebaixamento.",
      "O ônibus que para em frente à UBS não tem elevador para cadeira de rodas.",
      "A recepcionista fala com o acompanhante e ignora a pessoa cega.",
    ],
    command: "As barreiras são, respectivamente:",
    options: {
      a: "urbanística, arquitetônica, atitudinal, nos transportes.",
      b: "arquitetônica, urbanística, nos transportes, atitudinal.",
      c: "arquitetônica, arquitetônica, nos transportes, comunicacional.",
      d: "atitudinal, urbanística, comunicacional, arquitetônica.",
    },
    answer: "b",
    explanation:
      "Degraus no prédio: arquitetônica; calçada da via pública: urbanística; ônibus sem elevador: barreira nos transportes; ignorar a pessoa: atitudinal. As outras sequências trocam as categorias do art. 3º, IV.",
    provenance: [P.lbiArt3],
  },
  {
    ...obj,
    id: "iescg-pcd-o09",
    topic: "PNAISPD",
    difficulty: 4,
    stem: "Um gestor afirma que a política nacional de saúde da pessoa com deficiência “é só reabilitação”.",
    command: "Segundo o Ministério da Saúde, a PNAISPD (Portaria 1.526/2023):",
    options: {
      a: "trata apenas da concessão de próteses.",
      b: "substituiu a LBI.",
      c: "vale só para crianças.",
      d: "organiza ações em eixos que vão da promoção e prevenção em todos os ciclos de vida às redes de atenção, formação biopsicossocial, articulação intersetorial e participação social.",
    },
    answer: "d",
    explanation:
      "A PNAISPD tem oito eixos, que incluem promoção e prevenção, redes de atenção, formação na perspectiva biopsicossocial, articulação intersetorial, pesquisa, informação, dados e participação. Não se limita a próteses (a), não substitui a lei (b) e abrange todos os ciclos de vida (c).",
    provenance: [P.msPcd],
  },
  {
    ...obj,
    id: "iescg-pcd-o10",
    topic: "Caso integrado",
    difficulty: 5,
    stem: "Uma mulher de 45 anos, cadeirante e com baixa visão, não faz preventivo há oito anos. Diz que a maca da UBS é alta, que o cartaz de agendamento tem letras pequenas e que, da última vez, a enfermeira perguntou ao marido “se ela entende o exame”. O município planeja só “encaminhá-la ao CER”.",
    command: "Qual análise e conduta são mais coerentes com a LBI?",
    options: {
      a: "Encaminhar ao CER resolve, porque pessoa com deficiência deve ser atendida em serviço especializado.",
      b: "A culpa é da paciente, que não procurou o serviço.",
      c: "Basta trocar a maca, porque a barreira é só arquitetônica.",
      d: "Há barreiras arquitetônica (maca), comunicacional (cartaz) e atitudinal (falar com o marido); a UBS deve removê-las e garantir o preventivo na atenção primária, com o CER só se houver necessidade de reabilitação.",
    },
    answer: "d",
    explanation:
      "A LBI garante atenção integral em todos os níveis (art. 18) e define as barreiras do art. 3º; aqui há três tipos, todos removíveis na própria UBS. Encaminhar ao CER (a) desloca um cuidado que é da atenção primária; culpar a paciente (b) ignora as barreiras; trocar só a maca (c) deixa duas barreiras.",
    provenance: [P.lbiArt3, P.lbiArt18, P.msPcd],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-pcd-d01",
    topic: "Modelo biopsicossocial",
    difficulty: 3,
    stem: "Num debate, um estudante diz que “deficiência é um problema do corpo, que a medicina deve corrigir”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique o conceito de deficiência da LBI e a mudança de paradigma que ele representa.",
        expected: [
          "Impedimento de longo prazo em interação com barreiras que pode obstruir a participação plena (art. 2º).",
          "Passagem da visão só médica para a visão biopsicossocial e de direitos.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Descreva como deve ser a avaliação da deficiência.",
        expected: [
          "Biopsicossocial, por equipe multiprofissional e interdisciplinar.",
          "Considera impedimentos do corpo, fatores socioambientais, psicológicos e pessoais, limitação de atividades e restrição de participação.",
        ],
      },
    ],
    provenance: [P.lbiArt2],
  },
  {
    ...disc,
    id: "iescg-pcd-d02",
    topic: "Inclusão na UBS",
    difficulty: 4,
    stem: "No diagnóstico do território para o PIC, a turma descobre que nenhuma pessoa com deficiência auditiva do bairro está cadastrada na UBS.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Levante hipóteses de barreiras que explicam a invisibilidade desse grupo, classificando-as pela LBI.",
        expected: [
          "Barreiras nas comunicações e na informação (sem Libras, sem material acessível).",
          "Barreiras atitudinais (equipe que não reconhece a necessidade).",
          "Possíveis barreiras tecnológicas (agendamento inacessível).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Proponha ações da equipe de atenção primária para a inclusão.",
        expected: [
          "Busca ativa com ACS e cadastro qualificado.",
          "Comunicação acessível (Libras, linguagem simples) e acolhimento sem barreira atitudinal.",
          "Participação das pessoas com deficiência no planejamento (art. 18, § 1º) e articulação com a rede de reabilitação quando necessário.",
        ],
      },
    ],
    provenance: [P.lbiArt3, P.lbiArt18, P.msPcd],
  },
];

export const iescgPcdObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgPcdDiscursivas: DiscursiveQuestion[] = discursivas;
