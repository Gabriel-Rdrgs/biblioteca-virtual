import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { IND_SRC as I } from "@/lib/data/topicos/aulas/sus-aps-saude-indigena";

/**
 * Questões da aula de saúde indígena (IESCG I, tema 5): 10 objetivas e 2
 * discursivas, na escala de 5 níveis pela rubrica A–E. Tudo pendente de
 * revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "saude-indigena",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "saude-indigena",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-ind-o01",
    topic: "Base do subsistema",
    difficulty: 1,
    stem: "A professora pergunta qual é a unidade de organização do Subsistema de Atenção à Saúde Indígena.",
    command: "A resposta correta é:",
    options: {
      a: "As regiões de saúde dos estados.",
      b: "Os consórcios intermunicipais.",
      c: "Os Distritos Sanitários Especiais Indígenas (DSEI).",
      d: "As secretarias municipais de saúde.",
    },
    answer: "c",
    explanation:
      "O art. 19-G, § 1º, da Lei 8.080 diz que o subsistema tem como base os DSEI. Regiões de saúde (a), consórcios (b) e secretarias municipais (d) organizam o restante do SUS.",
    provenance: [I.l19g],
  },
  {
    ...obj,
    id: "iescg-ind-o02",
    topic: "Financiamento",
    difficulty: 2,
    stem: "Um prefeito afirma que o município é o responsável por pagar a saúde das aldeias do seu território.",
    command: "Segundo a Lei 8.080, quem financia o subsistema?",
    options: {
      a: "A União, com recursos próprios; estados e municípios podem atuar de forma complementar.",
      b: "Exclusivamente os municípios onde ficam as aldeias.",
      c: "Os próprios povos indígenas, por contribuição.",
      d: "Os estados, com repasse obrigatório do ICMS.",
    },
    answer: "a",
    explanation:
      "O art. 19-C atribui à União o financiamento com recursos próprios, e o art. 19-E permite atuação complementar de estados, municípios e outras instituições. As demais opções contrariam a lei.",
    provenance: [I.l19ce],
  },
  {
    ...obj,
    id: "iescg-ind-o03",
    topic: "Sesai",
    difficulty: 3,
    stem: "Ao ler um texto antigo, a turma encontra a Funasa como gestora da saúde indígena.",
    command: "A atualização correta é:",
    options: {
      a: "A saúde indígena passou à Funai, fora do Ministério da Saúde.",
      b: "Desde 2010, a Secretaria de Saúde Indígena (Sesai), no Ministério da Saúde, coordena e executa a política e gere o subsistema.",
      c: "A saúde indígena foi municipalizada em 2010.",
      d: "A Funasa continua gerindo os serviços até hoje.",
    },
    answer: "b",
    explanation:
      "A Sesai, criada em 2010, assumiu a coordenação antes feita pela Funasa e gere o SasiSUS dentro do Ministério da Saúde. Não passou à Funai (a), não foi municipalizada (c) e a Funasa deixou de gerir os serviços (d).",
    provenance: [I.sesai],
  },
  {
    ...obj,
    id: "iescg-ind-o04",
    topic: "DSEI",
    difficulty: 3,
    stem: "Um mapa mostra um DSEI que atravessa a divisa entre dois estados.",
    command: "Isso é possível porque os DSEI:",
    options: {
      a: "são delimitados por critérios territoriais, populacionais e socioculturais, e não pelas fronteiras de estados e municípios.",
      b: "seguem obrigatoriamente os limites dos estados; o mapa está errado.",
      c: "são regiões de saúde instituídas pelos estados.",
      d: "correspondem às microáreas dos agentes comunitários de saúde.",
    },
    answer: "a",
    explanation:
      "Segundo o Ministério, os 34 DSEI consideram critérios territoriais, populacionais e socioculturais. Não seguem fronteiras estaduais (b), não são regiões de saúde (c) nem microáreas de ACS (d).",
    provenance: [I.sesai],
  },
  {
    ...obj,
    id: "iescg-ind-o05",
    topic: "Abordagem diferenciada",
    difficulty: 3,
    stem: "Numa aldeia, a equipe propõe tratar apenas as diarreias com soro e antibiótico, sem discutir água nem terra.",
    command: "A Lei 8.080 indica que a abordagem deve ser:",
    options: {
      a: "estritamente biomédica, para garantir eficiência.",
      b: "igual à de qualquer UBS urbana, por igualdade.",
      c: "definida apenas pelo médico da equipe.",
      d: "diferenciada e global, incluindo saneamento, nutrição, habitação, meio ambiente, demarcação de terras e educação sanitária.",
    },
    answer: "d",
    explanation:
      "O art. 19-F manda considerar realidade local e cultura, com abordagem diferenciada e global que inclui saneamento, nutrição, habitação, meio ambiente e demarcação de terras. Abordagem só biomédica (a), idêntica à urbana (b) ou decidida por um só profissional (c) contraria a lei.",
    provenance: [I.l19f],
  },
  {
    ...obj,
    id: "iescg-ind-o06",
    topic: "Retaguarda do SUS",
    difficulty: 3,
    stem: "Uma indígena com suspeita de apendicite precisa de cirurgia, que não existe no território.",
    command: "O caminho previsto é:",
    options: {
      a: "esperar a equipe do DSEI operar na aldeia.",
      b: "encaminhá-la à rede de referência do SUS, que é retaguarda do subsistema, com apoio da Casai durante a permanência fora da aldeia.",
      c: "negar a cirurgia, porque indígenas só são atendidos no subsistema.",
      d: "transferi-la para um hospital particular pago pela família.",
    },
    answer: "b",
    explanation:
      "O SUS é retaguarda e referência em todos os níveis, sem discriminação (19-G, § 2º), e as Casai acolhem quem está em tratamento fora da aldeia. Não se opera na aldeia sem estrutura (a), o acesso não é restrito ao subsistema (c) nem depende de pagamento (d).",
    provenance: [I.l19g, I.sesai],
  },
  {
    ...obj,
    id: "iescg-ind-o07",
    topic: "Agentes indígenas",
    difficulty: 2,
    stem: "Na equipe de um DSEI, há agentes da própria comunidade que falam a língua do povo.",
    command: "Esses profissionais são:",
    options: {
      a: "Agentes de combate às endemias contratados pelo estado.",
      b: "Técnicos de enfermagem com curso superior.",
      c: "Agentes Indígenas de Saúde (AIS) e de Saneamento (Aisan), que aproximam serviço e comunidade.",
      d: "Conselheiros do Condisi, que fazem só controle social.",
    },
    answer: "c",
    explanation:
      "AIS e Aisan aproximam os serviços das comunidades e facilitam a comunicação, considerando idiomas e costumes. ACE (a) atuam em endemias; técnicos (b) são outra categoria; o Condisi (d) é instância de controle social.",
    provenance: [I.sesai],
  },
  {
    ...obj,
    id: "iescg-ind-o08",
    topic: "Alterações de 2020",
    difficulty: 4,
    stem: "Considere as afirmações sobre as alterações da Lei 14.021/2020 na Lei 8.080:",
    statements: [
      "A rede do SUS deve registrar a declaração de raça ou cor, identificando os indígenas atendidos.",
      "A União deve integrar os sistemas de informação do SUS com os do subsistema.",
      "Em emergências e calamidades, a União deve garantir recursos adicionais ao subsistema.",
      "O financiamento do subsistema passou integralmente aos municípios.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I, II e III, apenas.",
      b: "I e IV, apenas.",
      c: "II e IV, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "a",
    explanation:
      "I e II estão nos §§ 1º-A e 1º-B do art. 19-G; III no § 2º do art. 19-E, todos incluídos pela Lei 14.021/2020. IV está errada: o financiamento continua da União (art. 19-C).",
    provenance: [I.l19g, I.l19ce],
  },
  {
    ...obj,
    id: "iescg-ind-o09",
    topic: "Participação",
    difficulty: 4,
    stem: "Lideranças de um povo querem discutir a falta de médicos no polo do seu território e também a política estadual de saúde.",
    command: "Segundo a lei e o Ministério, elas podem participar:",
    options: {
      a: "apenas do Condisi, porque indígenas não têm assento em outros conselhos.",
      b: "apenas do Conselho Nacional de Saúde.",
      c: "de nenhum conselho, porque a saúde indígena é decidida só pela Sesai.",
      d: "dos Conselhos Distritais de Saúde Indígena e dos conselhos de saúde nacional, estaduais e municipais.",
    },
    answer: "d",
    explanation:
      "O art. 19-H garante participação nos organismos colegiados como o Conselho Nacional e os conselhos estaduais e municipais; o Condisi é o controle social no distrito. Restringir a um só conselho (a, b) ou a nenhum (c) contraria a lei.",
    provenance: [I.l19h, I.sesai],
  },
  {
    ...obj,
    id: "iescg-ind-o10",
    topic: "Caso integrado",
    difficulty: 5,
    stem: "Numa aldeia ribeirinha, as crianças têm diarreia de repetição na seca, quando o rio baixa e a água do poço fica turva. A equipe só chega de barco, a cada 15 dias. Uma criança desidratada precisa de internação na cidade, a 300 km.",
    command:
      "Que conjunto de ações é mais coerente com a Lei 8.080 e com a organização do subsistema?",
    options: {
      a: "Tratar cada episódio na aldeia e esperar a próxima cheia, sem envolver outros setores.",
      b: "Mandar a criança à cidade sem acompanhamento e encerrar o caso.",
      c: "Internar a criança na rede de referência do SUS com apoio da Casai, acionar a Sesai para saneamento e água segura, e envolver AIS e Aisan no cuidado contínuo, respeitando as práticas do povo.",
      d: "Transferir a responsabilidade ao município ribeirinho, que deve financiar tudo.",
    },
    answer: "c",
    explanation:
      "O SUS é retaguarda (19-G) e a Casai apoia fora da aldeia; a abordagem é global, incluindo saneamento (19-F), e a Sesai faz ações de água segura; os agentes indígenas sustentam o cuidado e o diálogo intercultural. A opção (a) ignora a causa e a gravidade; (b) rompe o cuidado; (d) contraria o financiamento pela União (19-C).",
    provenance: [I.l19g, I.l19f, I.l19ce, I.sesai],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-ind-d01",
    topic: "O subsistema",
    difficulty: 3,
    stem: "Um colega pergunta por que existe um subsistema só para indígenas, se o SUS é universal.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o SasiSUS: norma de criação, relação com o SUS, financiamento e organização.",
        expected: [
          "Lei 9.836/1999 incluiu os arts. 19-A a 19-H na Lei 8.080; o subsistema é componente do SUS.",
          "Financiado pela União; estados e municípios complementam.",
          "Descentralizado, hierarquizado e regionalizado, com base em 34 DSEI; Sesai coordena.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Justifique a existência do subsistema com o princípio da equidade e a abordagem diferenciada.",
        expected: [
          "Barreiras geográficas, culturais e linguísticas exigem atenção diferenciada (equidade).",
          "Abordagem global: saneamento, nutrição, habitação, meio ambiente, terras (art. 19-F).",
          "O SUS continua como retaguarda e referência, sem discriminação.",
        ],
      },
    ],
    provenance: [I.lei9836, I.l19ab, I.l19ce, I.l19g, I.l19f, I.sesai],
  },
  {
    ...disc,
    id: "iescg-ind-d02",
    topic: "Diálogo intercultural",
    difficulty: 4,
    stem: "Uma mãe indígena aceita o soro oral para o filho, mas pede que o pajé também faça seu ritual antes de a criança ser levada à cidade.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique como a equipe deve conduzir a situação segundo a política de saúde indígena.",
        expected: [
          "Considerar as práticas próprias de saúde e promover o diálogo intercultural.",
          "Combinar o cuidado tradicional com o biomédico, sem atrasar o que é urgente.",
          "Usar AIS para a comunicação na língua do povo.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Descreva o percurso da criança se precisar de internação fora do território.",
        expected: [
          "Encaminhamento à rede de referência do SUS (retaguarda, art. 19-G).",
          "Acolhimento e apoio na Casai durante a permanência fora da aldeia.",
        ],
      },
    ],
    provenance: [I.sesai, I.l19g, I.l19f],
  },
];

export const iescgIndigenaObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgIndigenaDiscursivas: DiscursiveQuestion[] = discursivas;
