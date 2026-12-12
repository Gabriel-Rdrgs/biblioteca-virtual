import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { ORGANIZACAO_SRC as O } from "@/lib/data/topicos/aulas/sus-aps-organizacao-gestao-controle-social";

/**
 * Questões da aula de organização, gestão, financiamento e controle social
 * (IESCG I, tema 2): 10 objetivas (1:3, 2:4, 3:3) e 3 discursivas, por ser
 * eixo central. Situações de gestor, de conselho e de UBS. Tudo pendente de
 * revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "organizacao-gestao-controle-social",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "organizacao-gestao-controle-social",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // dificuldade 1
  {
    ...obj,
    id: "iescg-og-o01",
    topic: "Conferência de saúde",
    difficulty: 1,
    stem: "O município anuncia a conferência municipal de saúde e convida a população a participar.",
    command: "Segundo a Lei 8.142, a conferência de saúde:",
    options: {
      a: "reúne-se a cada quatro anos para avaliar a situação de saúde e propor diretrizes para a política.",
      b: "é permanente e homologa as decisões do prefeito.",
      c: "é composta só por gestores e pactua a divisão de recursos.",
      d: "substitui o conselho de saúde no ano em que acontece.",
    },
    answer: "a",
    explanation:
      "A conferência se reúne a cada quatro anos, com vários segmentos sociais, para avaliar a situação e propor diretrizes (art. 1º, § 1º). Permanência e deliberação são do conselho (b), cujas decisões é o chefe do poder que homologa; gestores pactuando são as comissões intergestores (c); conferência e conselho coexistem (d).",
    provenance: [O.l8142Art1, O.l8080Art14],
  },
  {
    ...obj,
    id: "iescg-og-o02",
    topic: "Portas de entrada",
    difficulty: 1,
    stem: "Um homem em crise psicótica é levado pela família diretamente ao CAPS da cidade, sem passar pela UBS.",
    command: "Pelo Decreto 7.508, a atenção psicossocial é:",
    options: {
      a: "serviço referenciado, que só pode ser acessado com encaminhamento da UBS.",
      b: "serviço de alta complexidade, acessado só pelo hospital.",
      c: "uma das portas de entrada do SUS, ao lado da atenção primária, da urgência e emergência e dos serviços especiais de acesso aberto.",
      d: "serviço privado, fora da rede do SUS.",
    },
    answer: "c",
    explanation:
      "O art. 9º lista quatro portas de entrada: atenção primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto. Os referenciados (a, b) são a atenção hospitalar e ambulatorial especializada (art. 10); a atenção psicossocial integra a rede do SUS (d).",
    provenance: [O.d7508Portas],
  },
  {
    ...obj,
    id: "iescg-og-o03",
    topic: "Direção única",
    difficulty: 1,
    stem: "Na visita à UBS, a turma pergunta quem é o gestor do SUS no município.",
    command: "Segundo a Lei 8.080, a direção do SUS no município é exercida:",
    options: {
      a: "pelo Ministério da Saúde.",
      b: "pela secretaria estadual de saúde.",
      c: "pelo conselho municipal de saúde.",
      d: "pela secretaria municipal de saúde ou órgão equivalente.",
    },
    answer: "d",
    explanation:
      "A direção é única em cada esfera: Ministério da Saúde na União, secretaria estadual nos estados e no DF, secretaria municipal nos municípios (art. 9º). O conselho (c) delibera e fiscaliza, mas não é o gestor.",
    provenance: [O.l8080Art9, O.l8142Art1],
  },
  // dificuldade 2
  {
    ...obj,
    id: "iescg-og-o04",
    topic: "Comissão × conselho",
    difficulty: 2,
    stem: "O secretário estadual e representantes das secretarias municipais se reúnem para decidir a divisão de leitos de UTI entre as regiões do estado.",
    command: "Essa reunião é típica de qual instância?",
    options: {
      a: "Conselho estadual de saúde.",
      b: "Comissão Intergestores Bipartite (CIB).",
      c: "Conferência estadual de saúde.",
      d: "Comissão Intergestores Tripartite (CIT).",
    },
    answer: "b",
    explanation:
      "A CIB é o foro de negociação e pactuação entre o gestor estadual e os municipais sobre aspectos operacionais da gestão compartilhada (Lei 8.080, art. 14-A). O conselho (a) inclui usuários e fiscaliza; a conferência (c) propõe diretrizes a cada quatro anos; a CIT (d) envolve também a União, no âmbito nacional.",
    provenance: [O.l8080Art14, O.d7508Comissoes, O.l8142Art1],
  },
  {
    ...obj,
    id: "iescg-og-o05",
    topic: "Região de saúde",
    difficulty: 2,
    stem: "Cinco municípios vizinhos querem formar uma região de saúde. Juntos, têm UBS, UPA, CAPS e vigilância, mas nenhum ambulatório especializado nem hospital.",
    command: "Pelo Decreto 7.508, a região:",
    options: {
      a: "pode ser instituída pelo Ministério da Saúde, sem participação do estado.",
      b: "pode ser instituída, porque basta haver atenção primária.",
      c: "ainda não cumpre o mínimo, que inclui atenção ambulatorial especializada e hospitalar, e é instituída pelo estado com os municípios.",
      d: "não precisa de serviços mínimos; basta que os municípios sejam vizinhos.",
    },
    answer: "c",
    explanation:
      "Para ser instituída, a região deve ter, no mínimo, atenção primária, urgência e emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar e vigilância em saúde (art. 5º); quem institui é o estado, em articulação com os municípios (art. 4º). Por isso (a), (b) e (d) estão erradas.",
    provenance: [O.d7508Regiao],
  },
  {
    ...obj,
    id: "iescg-og-o06",
    topic: "Requisitos para repasses",
    difficulty: 2,
    stem: "Um município pequeno não tem conselho de saúde funcionando nem plano municipal de saúde, mas quer receber os repasses regulares do Fundo Nacional de Saúde.",
    command: "Segundo a Lei 8.142, se não cumprir os requisitos:",
    options: {
      a: "os recursos do município passam a ser administrados pelo estado.",
      b: "o município recebe os recursos normalmente, pois o repasse é automático.",
      c: "os recursos são devolvidos ao Tesouro e perdidos.",
      d: "o conselho estadual passa a ser o gestor municipal.",
    },
    answer: "a",
    explanation:
      "O art. 4º exige fundo, conselho paritário, plano de saúde, relatórios de gestão, contrapartida e comissão do plano de carreira; se o município não os atende, os recursos são administrados pelo estado (parágrafo único). O repasse é automático para quem cumpre os requisitos (b); a lei não prevê perda nem gestão pelo conselho (c, d).",
    provenance: [O.l8142Art4, O.l8142Art3],
  },
  {
    ...obj,
    id: "iescg-og-o07",
    topic: "Competências",
    difficulty: 2,
    stem: "Um surto de doença diarreica atinge um bairro. A UBS notifica, e equipes investigam a fonte da água e orientam as famílias.",
    command:
      "Pela Lei 8.080, executar a vigilância epidemiológica e sanitária local cabe, em regra:",
    options: {
      a: "exclusivamente à União, por meio do Ministério da Saúde.",
      b: "ao estado, que executa sozinho todas as vigilâncias.",
      c: "ao conselho municipal de saúde.",
      d: "à direção municipal do SUS, com coordenação e apoio do estado e da União.",
    },
    answer: "d",
    explanation:
      "O art. 18, IV, manda a direção municipal executar os serviços de vigilância epidemiológica e sanitária; o estado coordena e executa de forma complementar (art. 17) e a União coordena e participa (art. 16). A União não executa tudo (a), o estado não age sozinho (b) e o conselho fiscaliza, não executa (c).",
    provenance: [O.l8080Art18, O.l8080Art17, O.l8080Art16],
  },
  // dificuldade 3
  {
    ...obj,
    id: "iescg-og-o08",
    topic: "Financiamento",
    difficulty: 3,
    stem: "Considere as afirmações sobre o mínimo aplicado em ações e serviços públicos de saúde, no texto vigente em dezembro de 2026:",
    statements: [
      "A União aplica, no mínimo, 15% da receita corrente líquida do exercício.",
      "Os estados aplicam, no mínimo, 12% dos impostos e transferências definidos na LC 141.",
      "Os municípios aplicam, no mínimo, 15% dos impostos e transferências definidos na LC 141.",
      "O mínimo da União segue o regime do art. 110 do ADCT, criado pela EC 95/2016.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e IV, apenas.",
      b: "II, III e IV, apenas.",
      c: "I, II e III, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "c",
    explanation:
      "I: CF, art. 198, § 2º, I (EC 86/2015). II e III: LC 141, arts. 6º e 7º. IV está errada: o art. 110 do ADCT foi revogado pela EC 126/2022. Por isso só (c).",
    provenance: [O.cf198Fin, O.lc141Art6, O.adct110],
  },
  {
    ...obj,
    id: "iescg-og-o09",
    topic: "Paridade",
    difficulty: 3,
    stem: "Um conselho municipal tem 24 conselheiros. O prefeito propõe a seguinte composição: 6 usuários, 6 trabalhadores de saúde, 6 prestadores e 6 representantes do governo.",
    command: "À luz da Lei 8.142, a proposta:",
    options: {
      a: "está correta, porque todos os segmentos têm o mesmo número de assentos.",
      b: "está errada, porque os usuários devem ser paritários em relação ao conjunto dos demais segmentos, ou seja, 12 dos 24.",
      c: "está errada, porque o conselho deve ter só usuários.",
      d: "está correta, porque a lei deixa a composição livre para o prefeito.",
    },
    answer: "b",
    explanation:
      "O § 4º do art. 1º manda que a representação dos usuários seja paritária em relação ao conjunto dos demais segmentos: metade dos assentos. Dividir igualmente entre quatro segmentos (a) dá só 25% aos usuários. O conselho tem governo, prestadores, profissionais e usuários (c), e a composição segue a lei e o regimento, não a vontade do prefeito (d).",
    provenance: [O.l8142Art1],
  },
  {
    ...obj,
    id: "iescg-og-o10",
    topic: "Incorporação de tecnologias",
    difficulty: 3,
    stem: "Uma associação de pacientes quer que um medicamento novo seja oferecido pelo SUS para uma doença rara.",
    command: "Pela Lei 8.080 (com a Lei 12.401), a decisão de incorporar o medicamento cabe:",
    options: {
      a: "ao conselho municipal de saúde da cidade da associação.",
      b: "ao fabricante, depois do registro sanitário.",
      c: "à Comissão Intergestores Tripartite, por votação.",
      d: "ao Ministério da Saúde, assessorado pela Conitec, que tem representantes do Conselho Nacional de Saúde, do CFM, da AMB e de organização da sociedade civil.",
    },
    answer: "d",
    explanation:
      "O art. 19-Q atribui ao Ministério da Saúde incorporar, excluir ou alterar medicamentos, produtos e procedimentos, assessorado pela Conitec, cuja composição inclui CNS, CFM, AMB e um representante da sociedade civil. Conselho municipal (a), fabricante (b) e CIT (c) não têm essa atribuição.",
    provenance: [O.l8080Art19q, O.lei12401],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-og-d01",
    topic: "Rede e regionalização",
    difficulty: 2,
    stem: "Uma gestante de 32 semanas, com pressão alta, é atendida na UBS de um município pequeno e precisa ir à maternidade de alto risco da cidade-polo da região.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique, com o Decreto 7.508, como o acesso dela é organizado: portas de entrada, referência e critério de ordenação.",
        expected: [
          "Ela entra pela atenção primária, uma das quatro portas de entrada (art. 9º).",
          "A atenção hospitalar e ambulatorial especializada é referenciada a partir das portas (art. 10).",
          "O acesso é ordenado pela atenção primária, pela gravidade do risco e pelo critério cronológico (art. 11).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique por que a maternidade pode ficar em outro município e como os entes se organizam para isso.",
        expected: [
          "Região de saúde: municípios limítrofes que integram serviços; instituída pelo estado com os municípios (arts. 2º e 4º).",
          "A região precisa ter atenção ambulatorial especializada e hospitalar, entre os serviços mínimos (art. 5º).",
          "Os entes pactuam na CIR e na CIB e podem firmar o COAP, com responsabilidades e metas (arts. 30 e 33 a 36).",
        ],
      },
    ],
    provenance: [O.d7508Portas, O.d7508Regiao, O.d7508Comissoes, O.d7508Coap],
  },
  {
    ...disc,
    id: "iescg-og-d02",
    topic: "Financiamento",
    difficulty: 3,
    stem: "Na reunião do conselho municipal, um conselheiro pergunta: “de onde vem o dinheiro da UBS e quem fiscaliza se ele é bem usado?”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique quem financia o SUS e quanto cada ente deve aplicar, no mínimo.",
        expected: [
          "Financiamento tripartite: orçamento da seguridade, União, estados, DF e municípios (CF, art. 198, § 1º).",
          "União: 15% da receita corrente líquida (CF, art. 198, § 2º, I, pela EC 86/2015).",
          "Estados: 12%; municípios: 15% dos impostos e transferências da LC 141 (arts. 6º e 7º).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique como o dinheiro federal chega ao município e quem fiscaliza.",
        expected: [
          "Repasse regular e automático do Fundo Nacional de Saúde aos fundos de estados e municípios, ao menos 70% aos municípios (Lei 8.142, arts. 2º e 3º).",
          "Para receber: fundo, conselho paritário, plano, relatório de gestão, contrapartida e comissão do plano de carreira (art. 4º).",
          "Os recursos ficam em conta especial, movimentada sob fiscalização do conselho de saúde (Lei 8.080, art. 33); o Ministério audita a aplicação (§ 4º).",
        ],
      },
    ],
    provenance: [O.cf198Fin, O.lc141Art6, O.l8142Art3, O.l8142Art4, O.l8080Art33],
  },
  {
    ...disc,
    id: "iescg-og-d03",
    topic: "Controle social",
    difficulty: 2,
    stem: "Os moradores do território reclamam que a UBS fecha às 16h. Um agente comunitário sugere levar o problema ao conselho de saúde.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique o que é o conselho de saúde, quem o compõe e o que ele pode fazer.",
        expected: [
          "Instância colegiada permanente e deliberativa em cada esfera (Lei 8.142, art. 1º, § 2º).",
          "Governo, prestadores, profissionais e usuários; usuários paritários com os demais segmentos somados (§ 4º).",
          "Formula estratégias e controla a execução da política, inclusive financeira; decisões homologadas pelo chefe do poder.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Diferencie o conselho da conferência e da comissão intergestores.",
        expected: [
          "Conferência: a cada quatro anos, avalia a situação e propõe diretrizes (art. 1º, § 1º).",
          "Comissão intergestores: só gestores, negociam e pactuam a gestão compartilhada (Lei 8.080, art. 14-A).",
          "Só conselho e conferência têm participação de usuários; a comissão não é instância de controle social.",
        ],
      },
    ],
    provenance: [O.l8142Art1, O.l8080Art14],
  },
];

export const iescgOrganizacaoObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgOrganizacaoDiscursivas: DiscursiveQuestion[] = discursivas;
