import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { TRAB_SRC as T } from "@/lib/data/topicos/aulas/sus-aps-saude-trabalhador";

/**
 * Questões da aula de saúde do trabalhador (IESCG I, tema 5): 10 objetivas e
 * 2 discursivas, na escala de 5 níveis pela rubrica A–E. Tudo pendente de
 * revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "saude-trabalhador",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "saude-trabalhador",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-trab-o01",
    topic: "Sigla",
    difficulty: 1,
    stem: "Na lista de serviços da região aparece um Cerest.",
    command: "Cerest significa:",
    options: {
      a: "Centro Especializado em Reabilitação e Saúde do Trabalhador.",
      b: "Conselho Estadual de Saúde do Trabalhador.",
      c: "Central de Regulação de Exames de Saúde Trabalhista.",
      d: "Centro de Referência em Saúde do Trabalhador.",
    },
    answer: "d",
    explanation:
      "Cerest é o Centro de Referência em Saúde do Trabalhador, principal componente da Renastt. As outras expansões são inventadas.",
    provenance: [T.msCerest],
  },
  {
    ...obj,
    id: "iescg-trab-o02",
    topic: "Constituição",
    difficulty: 2,
    stem: "Um empresário diz que saúde do trabalhador “é assunto só do Ministério do Trabalho”.",
    command: "A Constituição atribui ao SUS:",
    options: {
      a: "executar as ações de saúde do trabalhador e colaborar na proteção do meio ambiente, inclusive o do trabalho.",
      b: "apenas atender acidentes graves no pronto-socorro.",
      c: "fiscalizar salários e jornadas.",
      d: "nada relacionado ao trabalho.",
    },
    answer: "a",
    explanation:
      "O art. 200, II e VIII, atribui ao SUS executar ações de saúde do trabalhador e colaborar na proteção do meio ambiente, inclusive o do trabalho. Não se limita à urgência (b), não fiscaliza salários (c).",
    provenance: [T.cf200],
  },
  {
    ...obj,
    id: "iescg-trab-o03",
    topic: "Quem é trabalhador",
    difficulty: 3,
    stem: "Um vendedor ambulante, sem carteira assinada, apresenta dor lombar crônica ligada ao carregamento de mercadorias.",
    command: "Para a saúde do trabalhador do SUS, ele:",
    options: {
      a: "não é atendido, porque só trabalhadores formais têm direito.",
      b: "é atendido como trabalhador, porque a política vale para qualquer vínculo, formal ou informal.",
      c: "só pode ser atendido se pagar a previdência.",
      d: "deve procurar o Ministério do Trabalho.",
    },
    answer: "b",
    explanation:
      "O Ministério afirma que a saúde do trabalhador no SUS vale para qualquer forma de inserção, formal ou informal, inclusive desempregados e aposentados. As demais opções confundem o SUS com a previdência ou o trabalho.",
    provenance: [T.msTrab],
  },
  {
    ...obj,
    id: "iescg-trab-o04",
    topic: "O que o Cerest não faz",
    difficulty: 2,
    stem: "Uma empresa pede ao Cerest que faça os exames admissionais dos novos funcionários.",
    command: "A resposta do Cerest deve ser:",
    options: {
      a: "aceitar, porque é sua principal função.",
      b: "aceitar apenas para empresas públicas.",
      c: "recusar: o Cerest não faz exames admissionais, demissionais, periódicos nem de mudança de função.",
      d: "aceitar, desde que a empresa pague.",
    },
    answer: "c",
    explanation:
      "Segundo o Ministério, esses exames não são feitos pelo Cerest, que também não faz emergência. A função do Cerest é assistência especializada e vigilância de agravos relacionados ao trabalho.",
    provenance: [T.msCerest],
  },
  {
    ...obj,
    id: "iescg-trab-o05",
    topic: "Competência",
    difficulty: 3,
    stem: "Numa reunião sobre surtos de intoxicação em oficinas de pintura, discute-se quem deve executar as ações de saúde do trabalhador no município.",
    command: "Pela Lei 8.080, a execução cabe:",
    options: {
      a: "à direção municipal do SUS, que executa os serviços de saúde do trabalhador e participa do controle dos ambientes de trabalho.",
      b: "somente ao Ministério da Saúde.",
      c: "aos sindicatos, por delegação obrigatória.",
      d: "à empresa, sem participação do SUS.",
    },
    answer: "a",
    explanation:
      "O art. 18 dá à direção municipal executar os serviços de saúde do trabalhador (IV, e) e participar do controle das condições e ambientes de trabalho (III). A União não executa sozinha (b); sindicatos têm direitos, não a execução (c); a empresa não substitui o SUS (d).",
    provenance: [T.l8080Art18],
  },
  {
    ...obj,
    id: "iescg-trab-o06",
    topic: "Fluxo",
    difficulty: 3,
    stem: "Uma costureira chega à UBS com dor e formigamento nas mãos. Ela costura 10 horas por dia, em casa, para uma confecção.",
    command: "A conduta mais adequada da equipe é:",
    options: {
      a: "tratar a dor e não perguntar sobre o trabalho, que é assunto privado.",
      b: "orientá-la a procurar o INSS antes de qualquer cuidado.",
      c: "encaminhá-la direto ao pronto-socorro.",
      d: "investigar a relação com o trabalho na anamnese, registrar e, havendo suspeita, encaminhar ao Cerest de referência.",
    },
    answer: "d",
    explanation:
      "A ocupação é parte da anamnese; o Cerest recebe trabalhadores encaminhados pela rede básica e avalia a relação entre doença e trabalho. Ignorar o trabalho (a), condicionar o cuidado ao INSS (b) ou mandar à urgência sem gravidade (c) não são adequados.",
    provenance: [T.msCerest, T.msTrab],
  },
  {
    ...obj,
    id: "iescg-trab-o07",
    topic: "Monocausalidade",
    difficulty: 3,
    stem: "Um relatório atribui o adoecimento mental de motoristas de aplicativo apenas “ao estresse do trânsito”.",
    command: "Segundo o Ministério da Saúde, a análise é incompleta porque:",
    options: {
      a: "o adoecimento do trabalhador não se reduz a um agente único; depende das condições de vida e do modo como o trabalho é vivido.",
      b: "transtorno mental nunca tem relação com o trabalho.",
      c: "motoristas de aplicativo não são trabalhadores para o SUS.",
      d: "o estresse é um fator químico do ambiente.",
    },
    answer: "a",
    explanation:
      "O Ministério rejeita a relação monocausal (doença × agente) e a simples lista de fatores de risco: o processo saúde-doença depende das condições de vida e de trabalho. Trabalhadores autônomos estão incluídos (c).",
    provenance: [T.msTrab],
  },
  {
    ...obj,
    id: "iescg-trab-o08",
    topic: "Lei 8.080, art. 6º, § 3º",
    difficulty: 4,
    stem: "Considere as afirmações sobre a saúde do trabalhador na Lei 8.080:",
    statements: [
      "Inclui assistência ao trabalhador vítima de acidente ou portador de doença do trabalho.",
      "Garante ao sindicato pedir a interdição de máquina ou ambiente diante de risco iminente.",
      "Prevê revisão periódica da lista de doenças do trabalho, com colaboração dos sindicatos.",
      "Exclui a informação ao trabalhador sobre resultados de exames, por sigilo da empresa.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e IV, apenas.",
      b: "I, II e III, apenas.",
      c: "II e IV, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "b",
    explanation:
      "I, II e III estão nos incisos I, VIII e VII do § 3º do art. 6º. IV está errada: o inciso V prevê informar o trabalhador, o sindicato e as empresas sobre riscos e resultados de exames, respeitada a ética profissional.",
    provenance: [T.l8080Art6],
  },
  {
    ...obj,
    id: "iescg-trab-o09",
    topic: "Renastt",
    difficulty: 4,
    stem: "Um gestor quer saber como a rede de saúde do trabalhador está organizada.",
    command: "Segundo o Ministério da Saúde, é correto afirmar:",
    options: {
      a: "A Renastt é um plano de saúde para trabalhadores formais.",
      b: "A Renastt é uma estratégia da PNSTT, com serviços de assistência e vigilância integrados às redes do SUS; seu principal componente é o Cerest, que pode ser estadual, regional ou municipal.",
      c: "Os Cerest substituem a atenção primária no cuidado ao trabalhador.",
      d: "A Renastt atende só acidentes de trabalho graves.",
    },
    answer: "b",
    explanation:
      "A Renastt é estratégia da PNSTT, rede de assistência e vigilância articulada ao SUS, com o Cerest como principal componente (26 estaduais, 1 distrital, 185 regionais ou municipais). Não é plano de saúde (a), não substitui a APS, que encaminha (c), e não se limita a acidentes (d).",
    provenance: [T.msRenastt],
  },
  {
    ...obj,
    id: "iescg-trab-o10",
    topic: "Caso integrado",
    difficulty: 5,
    stem: "No território da UBS há uma fábrica de baterias. Em três meses, a equipe atende quatro trabalhadores com dor abdominal e anemia, dois deles terceirizados e um demitido há um mês. Um deles conta que o filho de 6 anos também está anêmico. O gerente da fábrica diz que “o problema é dieta”.",
    command: "Qual conduta integra melhor o que a lei e a rede preveem?",
    options: {
      a: "Tratar a anemia como carência alimentar e orientar dieta, como sugere a fábrica.",
      b: "Atender só os empregados diretos da fábrica, porque terceirizados e demitidos não são responsabilidade do SUS.",
      c: "Investigar a relação com o trabalho e a possível exposição da família, registrar, encaminhar ao Cerest para avaliação especializada e acionar a vigilância para investigar o ambiente, informando trabalhadores e sindicato.",
      d: "Esperar que o sindicato peça a interdição antes de qualquer ação da UBS.",
    },
    answer: "c",
    explanation:
      "Casos agrupados ligados a um processo produtivo pedem investigação da relação com o trabalho, para todos os vínculos (inclusive terceirizados e desempregados), atenção à exposição familiar, Cerest e vigilância do ambiente, com informação ao trabalhador e ao sindicato (art. 6º, § 3º). Aceitar a explicação da empresa (a) ignora o padrão; excluir vínculos (b) contraria a política; esperar o sindicato (d) transfere uma responsabilidade que é do SUS.",
    provenance: [T.l8080Art6, T.msTrab, T.msCerest, T.msRenastt],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-trab-d01",
    topic: "Saúde do trabalhador no SUS",
    difficulty: 3,
    stem: "Para o portfólio, explique a um colega de outro curso por que a saúde do trabalhador é assunto do SUS.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Cite os fundamentos na Constituição e na Lei 8.080.",
        expected: [
          "CF, art. 200, II e VIII: executar ações de saúde do trabalhador; proteger o ambiente, inclusive o do trabalho.",
          "Lei 8.080, art. 6º, § 3º: vigilâncias para promover, proteger, recuperar e reabilitar.",
          "Art. 18, IV, e: o município executa.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique quem é trabalhador para o SUS e a organização da rede.",
        expected: [
          "Qualquer vínculo: formal, informal, autônomo, doméstico, desempregado, aposentado.",
          "Renastt, estratégia da PNSTT, com o Cerest como principal componente, articulada à atenção primária e às vigilâncias.",
        ],
      },
    ],
    provenance: [T.cf200, T.l8080Art6, T.l8080Art18, T.msTrab, T.msRenastt],
  },
  {
    ...disc,
    id: "iescg-trab-d02",
    topic: "Trabalho como determinante",
    difficulty: 4,
    stem: "Na visita a um território com muitos trabalhadores de frigorífico, a turma encontra lesões por esforço repetitivo, ansiedade e acidentes com faca.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Analise o adoecimento desses trabalhadores com a ideia de trabalho como determinante social.",
        expected: [
          "O processo saúde-doença tem relação direta com o trabalho e não se reduz a um agente único.",
          "Condições de vida e de trabalho (camada do modelo de Dahlgren e Whitehead) condicionam o adoecimento.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Proponha ações da UBS e da rede.",
        expected: [
          "Perguntar a ocupação na anamnese e registrar a relação com o trabalho.",
          "Encaminhar ao Cerest e acionar a vigilância para investigar o ambiente.",
          "Informar trabalhadores e sindicato; articular ações intersetoriais.",
        ],
      },
    ],
    provenance: [T.msTrab, T.bussModelo, T.msCerest, T.l8080Art6],
  },
];

export const iescgTrabObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgTrabDiscursivas: DiscursiveQuestion[] = discursivas;
