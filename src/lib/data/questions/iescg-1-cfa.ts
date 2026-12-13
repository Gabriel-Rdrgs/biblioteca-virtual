import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { CFA_SRC as C } from "@/lib/data/topicos/aulas/sus-aps-populacoes-campo-floresta-aguas";

/**
 * Questões da aula de populações do campo, da floresta e das águas (IESCG I,
 * tema 5): 10 objetivas e 2 discursivas, na escala de 5 níveis pela rubrica
 * A–E. Tudo pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "populacoes-campo-floresta-aguas",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "populacoes-campo-floresta-aguas",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-cfa-o01",
    topic: "Sigla",
    difficulty: 1,
    stem: "Num texto da disciplina aparece a sigla PNSIPCFA.",
    command: "Ela significa:",
    options: {
      a: "Programa Nacional de Saúde Indígena e Comunidades Fluviais e Agrícolas.",
      b: "Plano Nacional de Saneamento Integrado para Povos do Campo.",
      c: "Política Nacional de Saúde do Idoso e da Pessoa com Comorbidades.",
      d: "Política Nacional de Saúde Integral das Populações do Campo, da Floresta e das Águas.",
    },
    answer: "d",
    explanation:
      "PNSIPCFA é a Política Nacional de Saúde Integral das Populações do Campo, da Floresta e das Águas. As demais expansões são inventadas.",
    provenance: [C.msPovos],
  },
  {
    ...obj,
    id: "iescg-cfa-o02",
    topic: "As águas",
    difficulty: 2,
    stem: "Um colega diz que a política de 2011 já se chamava “do campo, da floresta e das águas”.",
    command: "A correção é:",
    options: {
      a: "Em 2011 (Portaria 2.866) a política era do campo e da floresta; as águas foram incluídas pela Portaria 2.311/2014.",
      b: "Está certo: o nome nunca mudou.",
      c: "As águas entraram pela Lei 8.080, em 1990.",
      d: "As águas foram retiradas do nome em 2014.",
    },
    answer: "a",
    explanation:
      "Segundo o Ministério, a política foi publicada pela Portaria 2.866/2011 e complementada pela 2.311/2014, que incluiu as águas. As outras opções invertem ou inventam a cronologia.",
    provenance: [C.msPovos],
  },
  {
    ...obj,
    id: "iescg-cfa-o03",
    topic: "Quem são",
    difficulty: 3,
    stem: "Uma pescadora artesanal ribeirinha mudou-se para a cidade e hoje trabalha como diarista, mas mantém a pesca nos fins de semana e se reconhece como ribeirinha.",
    command: "Para o Ministério da Saúde, ela:",
    options: {
      a: "deixou de pertencer às populações das águas por morar na cidade.",
      b: "pertence apenas à categoria de trabalhadora doméstica.",
      c: "continua entre as populações das águas, porque o que define o grupo é a territorialidade e o modo de vida, e não só o endereço ou a ocupação.",
      d: "só é reconhecida se tiver registro em colônia de pescadores.",
    },
    answer: "c",
    explanation:
      "A página do Ministério diz que essas populações vivem no campo e nas cidades e não se reduzem ao espaço físico nem à atividade econômica; o que as define é a territorialidade. As demais opções reduzem a identidade ao endereço (a), à ocupação (b) ou a um registro não previsto (d).",
    provenance: [C.msCfa],
  },
  {
    ...obj,
    id: "iescg-cfa-o04",
    topic: "Povos tradicionais",
    difficulty: 3,
    stem: "Na reunião do conselho, surge a dúvida sobre o que caracteriza povos e comunidades tradicionais.",
    command: "Segundo o Decreto 6.040/2007, citado pelo Ministério, eles são:",
    options: {
      a: "grupos culturalmente diferenciados, que se reconhecem como tais, com organização própria, e que usam território e recursos naturais para sua reprodução cultural, social, religiosa, ancestral e econômica.",
      b: "apenas os povos indígenas.",
      c: "moradores de qualquer área rural, independentemente de cultura.",
      d: "grupos definidos pelo IBGE pela renda familiar.",
    },
    answer: "a",
    explanation:
      "A definição do Decreto 6.040/2007 combina diferença cultural, autorreconhecimento, organização própria e uso do território. Não são só indígenas (b), não basta morar no campo (c) e não se definem pela renda (d).",
    provenance: [C.msPovos],
  },
  {
    ...obj,
    id: "iescg-cfa-o05",
    topic: "Equipes",
    difficulty: 2,
    stem: "Comunidades às margens de um grande rio só são alcançadas de barco.",
    command: "Que equipe da atenção primária é prevista para elas?",
    options: {
      a: "Equipe de consultório na rua.",
      b: "Equipe de Saúde da Família ribeirinha e fluvial (eSFR).",
      c: "Equipe de atenção primária prisional.",
      d: "Centro de Referência em Saúde do Trabalhador.",
    },
    answer: "b",
    explanation:
      "A PNAB prevê equipes de Saúde da Família ribeirinhas e fluviais. As outras atendem população de rua (a), privados de liberdade (c) ou são serviço especializado de saúde do trabalhador (d).",
    provenance: [C.msEsf],
  },
  {
    ...obj,
    id: "iescg-cfa-o06",
    topic: "Barreiras",
    difficulty: 3,
    stem: "A equipe percebe que, de março a junho, as consultas de uma comunidade ribeirinha caem pela metade.",
    command: "A explicação mais provável, considerando as barreiras dessas populações, é:",
    options: {
      a: "desinteresse da população pelo cuidado.",
      b: "falta de doenças nesse período.",
      c: "fechamento obrigatório das UBS por lei.",
      d: "a sazonalidade (cheias ou secas) muda o acesso por rio e estrada, exigindo planejar a oferta pelo calendário das águas.",
    },
    answer: "d",
    explanation:
      "Distância, transporte por barco ou estrada e clima mudam o acesso ao longo do ano. Culpar a população (a), supor ausência de doença (b) ou inventar fechamento legal (c) ignoram as barreiras.",
    provenance: [C.sesai],
  },
  {
    ...obj,
    id: "iescg-cfa-o07",
    topic: "Agrotóxicos",
    difficulty: 3,
    stem: "Agricultores de um assentamento relatam cefaleia e náuseas depois de pulverizar a lavoura.",
    command: "Que estratégia do SUS se aplica a essa situação?",
    options: {
      a: "Nenhuma: exposição no trabalho é assunto do Ministério do Trabalho.",
      b: "A vigilância das populações expostas a agrotóxicos (VSPEA) e a rede de saúde do trabalhador, que incluem o trabalhador rural de qualquer vínculo.",
      c: "Apenas o pronto-socorro, quando houver intoxicação grave.",
      d: "O Programa Saúde na Escola.",
    },
    answer: "b",
    explanation:
      "O Ministério acompanha a exposição a agrotóxicos pela VSPEA, e a saúde do trabalhador do SUS vale para qualquer vínculo, urbano ou rural. A exposição é também assunto do SUS (a), não só da urgência (c); o PSE não é a estratégia (d).",
    provenance: [C.msTrab, C.msTrabTodos],
  },
  {
    ...obj,
    id: "iescg-cfa-o08",
    topic: "Políticas que se cruzam",
    difficulty: 4,
    stem: "Uma comunidade quilombola rural, que também pratica pesca artesanal, pergunta quais políticas nacionais de saúde a abrangem.",
    command: "A resposta mais completa é:",
    options: {
      a: "Apenas a PNSIPN, porque são quilombolas.",
      b: "Apenas a PNSIPCFA, porque vivem no campo.",
      c: "A PNSIPCFA, que atende a maioria dos povos tradicionais, e a PNSIPN, que tem diretrizes para quilombolas e objetivo de ampliar o acesso da população negra do campo e da floresta.",
      d: "Nenhuma política específica, porque o SUS é universal.",
    },
    answer: "c",
    explanation:
      "O Ministério diz que a PNSIPCFA atende a maioria dos povos tradicionais e que a PNSIPN tem diretrizes para quilombolas; a PNSIPN também visa ampliar o acesso da população negra do campo e da floresta, em especial quilombola. As políticas se cruzam (a, b); serem específicas não contradiz a universalidade (d).",
    provenance: [C.msPovos, C.pnObj],
  },
  {
    ...obj,
    id: "iescg-cfa-o09",
    topic: "Respostas do SUS",
    difficulty: 4,
    stem: "Considere as afirmações sobre como o SUS alcança essas populações:",
    statements: [
      "Unidades odontológicas móveis levam saúde bucal a populações rurais, quilombolas, assentadas e isoladas.",
      "A PNAB prevê equipes de Saúde da Família ribeirinhas e fluviais.",
      "A saúde do trabalhador rural no SUS exige carteira assinada.",
      "Saneamento e meio ambiente estão entre os determinantes da saúde na Lei 8.080.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I, II e IV, apenas.",
      b: "II e III, apenas.",
      c: "I e III, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "a",
    explanation:
      "I (página de saúde bucal citada na aula), II (tipos de equipe da PNAB) e IV (Lei 8.080, art. 3º) estão corretas. III está errada: a saúde do trabalhador do SUS vale para qualquer vínculo.",
    provenance: [C.msEsf, C.msTrabTodos, C.l8080Art3],
  },
  {
    ...obj,
    id: "iescg-cfa-o10",
    topic: "Caso integrado",
    difficulty: 5,
    stem: "Um município amazônico tem comunidades extrativistas a 8 horas de barco da sede. Na seca, o acesso só é possível a pé; o cadastro mostra crianças com diarreia e adultos com intoxicações após trabalhar em fazendas vizinhas. O gestor propõe concentrar todo o atendimento na UBS da sede.",
    command: "Qual proposta é mais coerente com a PNSIPCFA e com a organização do SUS?",
    options: {
      a: "Manter tudo na sede, porque a igualdade exige o mesmo serviço para todos no mesmo lugar.",
      b: "Organizar equipe ribeirinha e fluvial com calendário adaptado às cheias e secas, articular saneamento, acionar a vigilância de agrotóxicos e a saúde do trabalhador, e envolver lideranças na programação.",
      c: "Transferir a responsabilidade ao estado, porque o município não alcança as comunidades.",
      d: "Atender apenas emergências com transporte aéreo.",
    },
    answer: "b",
    explanation:
      "A resposta combina equipe que chega ao território (eSFR), planejamento pela sazonalidade, ação sobre determinantes (saneamento), vigilância da exposição ocupacional e participação: equidade aplicada. Concentrar na sede ignora as barreiras (a); transferir ao estado não resolve nem é a regra (c); só emergências abandona o cuidado contínuo (d).",
    provenance: [C.msCfa, C.msEsf, C.msTrab, C.l8080Art3, C.sesai],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-cfa-d01",
    topic: "A PNSIPCFA",
    difficulty: 3,
    stem: "Para o seminário, o grupo deve apresentar as populações do campo, da floresta e das águas.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique quem são essas populações e o que as define.",
        expected: [
          "Agricultores familiares, assentados, extrativistas, ribeirinhos, pescadores artesanais e povos tradicionais.",
          "Modo de vida ligado à natureza e territorialidade (pertença), no campo e nas cidades.",
          "Não se reduzem ao endereço nem à atividade econômica.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Cite as normas da política e explique o que mudou em 2014.",
        expected: [
          "Portaria 2.866/2011 (campo e floresta).",
          "Portaria 2.311/2014 incluiu as águas.",
        ],
      },
    ],
    provenance: [C.msCfa, C.msPovos],
  },
  {
    ...disc,
    id: "iescg-cfa-d02",
    topic: "Barreiras e respostas",
    difficulty: 4,
    stem: "No estágio, a turma visita uma comunidade de pescadores artesanais a duas horas de barco da UBS.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Identifique as barreiras de acesso à saúde dessa comunidade.",
        expected: [
          "Distância e transporte por barco; sazonalidade das águas e do clima.",
          "Saneamento precário e riscos do trabalho.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Proponha respostas do SUS, justificando com a equidade.",
        expected: [
          "Equipe de Saúde da Família ribeirinha e fluvial; odontologia móvel.",
          "Ações sobre saneamento e vigilância da saúde do trabalhador.",
          "Equidade: oferta organizada pela necessidade e pelas barreiras do território.",
        ],
      },
    ],
    provenance: [C.sesai, C.msEsf, C.l8080Art3, C.msTrab],
  },
];

export const iescgCfaObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgCfaDiscursivas: DiscursiveQuestion[] = discursivas;
