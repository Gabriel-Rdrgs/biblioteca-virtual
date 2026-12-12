import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { PRINCIPIOS_SRC as P } from "@/lib/data/topicos/aulas/sus-aps-principios-diretrizes-sus";

/**
 * Questões da aula de princípios e diretrizes do SUS (IESCG I, tema 2): 10
 * objetivas (1:3, 2:4, 3:3) e 3 discursivas, por ser eixo central. Quando uma
 * questão usa a classificação doutrinária e organizativa, ela diz de quem é a
 * classificação; o que é texto de lei é cobrado como texto de lei.
 * Tudo pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "principios-diretrizes-sus",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "principios-diretrizes-sus",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // dificuldade 1
  {
    ...obj,
    id: "iescg-pd-o01",
    topic: "Universalidade",
    difficulty: 1,
    stem: "Um trabalhador informal, sem plano de saúde e sem nunca ter contribuído para a previdência, procura a UBS com tosse há três semanas e é atendido.",
    command: "O atendimento expressa principalmente o princípio da:",
    options: {
      a: "regionalização.",
      b: "hierarquização.",
      c: "complementaridade do setor privado.",
      d: "universalidade de acesso.",
    },
    answer: "d",
    explanation:
      "A universalidade garante acesso aos serviços a todos, em todos os níveis (Lei 8.080, art. 7º, I), sem depender de contribuição. Regionalização (a) e hierarquização (b) organizam a rede; a complementaridade (c) trata da entrada do privado no SUS.",
    provenance: [P.l8080Art7, P.cf196],
  },
  {
    ...obj,
    id: "iescg-pd-o02",
    topic: "Diretrizes da Constituição",
    difficulty: 1,
    stem: "Na aula, a preceptora pede as diretrizes do SUS escritas no art. 198 da Constituição.",
    command: "Qual alternativa traz apenas diretrizes do art. 198?",
    options: {
      a: "Descentralização com direção única; atendimento integral; participação da comunidade.",
      b: "Universalidade; equidade; integralidade.",
      c: "Igualdade; autonomia; direito à informação.",
      d: "Gratuidade; filantropia; contribuição previdenciária.",
    },
    answer: "a",
    explanation:
      "O art. 198 lista descentralização com direção única, atendimento integral e participação da comunidade, e desde a EC 140/2026 também a atuação obrigatória de ACS e ACE. A trinca (b) é a classificação de princípios do Ministério da Saúde; (c) são incisos da Lei 8.080; (d) não são diretrizes constitucionais.",
    provenance: [P.cf198, P.ec140, P.msPrincipios, P.l8080Art7],
  },
  {
    ...obj,
    id: "iescg-pd-o03",
    topic: "Igualdade",
    difficulty: 1,
    stem: "Na fila da UBS, a recepcionista passa à frente uma vizinha conhecida, sem nenhuma razão clínica.",
    command: "Qual princípio da Lei 8.080 é desrespeitado?",
    options: {
      a: "Descentralização político-administrativa.",
      b: "Igualdade da assistência, sem preconceitos ou privilégios de qualquer espécie.",
      c: "Utilização da epidemiologia para estabelecer prioridades.",
      d: "Integração das ações de saúde, meio ambiente e saneamento.",
    },
    answer: "b",
    explanation:
      "Passar alguém à frente por conhecimento pessoal é privilégio, vedado pelo art. 7º, IV. Descentralização (a) é sobre esferas de governo; epidemiologia (c) é critério de prioridade baseado em dados; o inciso X (d) trata de integração intersetorial.",
    provenance: [P.l8080Art7],
  },
  // dificuldade 2
  {
    ...obj,
    id: "iescg-pd-o04",
    topic: "Equidade",
    difficulty: 2,
    stem: "Um estudante afirma, no seminário, que “a equidade é o inciso IV do art. 7º da Lei 8.080”.",
    command: "A correção adequada é:",
    options: {
      a: "O inciso IV trata da igualdade da assistência; a equidade não está no art. 7º e aparece, por exemplo, no Decreto 7.508 (art. 13, I).",
      b: "A afirmação está correta: igualdade e equidade são sinônimos na lei.",
      c: "A equidade é o inciso I do art. 7º, que trata da universalidade.",
      d: "A equidade está no art. 198 da Constituição, como diretriz.",
    },
    answer: "a",
    explanation:
      "O inciso IV fala em igualdade (sem preconceitos ou privilégios); equidade não aparece no art. 7º, mas no Decreto 7.508, art. 13, I, e na classificação do Ministério. Não são sinônimos (b); o inciso I é universalidade (c); o art. 198 não lista equidade (d).",
    provenance: [P.l8080Art7, P.d7508Art11, P.cf198, P.msPrincipios],
  },
  {
    ...obj,
    id: "iescg-pd-o05",
    topic: "Integralidade",
    difficulty: 2,
    stem: "Uma usuária diabética é atendida na UBS, mas o encaminhamento para o oftalmologista nunca é agendado e ninguém da equipe volta a acompanhá-la.",
    command: "Qual princípio é mais diretamente prejudicado?",
    options: {
      a: "Universalidade, porque ela não foi atendida na UBS.",
      b: "Participação da comunidade, porque ela não foi ao conselho.",
      c: "Integralidade, entendida como conjunto articulado e contínuo de ações em todos os níveis de complexidade.",
      d: "Descentralização, porque o município não tem secretaria de saúde.",
    },
    answer: "c",
    explanation:
      "A integralidade (art. 7º, II) exige continuidade e articulação entre níveis; o cuidado parou na passagem para a especialidade. Ela foi atendida, então o acesso inicial existiu (a); participação (b) e descentralização (d) não explicam a falha descrita.",
    provenance: [P.l8080Art7II],
  },
  {
    ...obj,
    id: "iescg-pd-o06",
    topic: "Classificação do Ministério",
    difficulty: 2,
    stem: "Um material do curso apresenta a classificação dos princípios do SUS usada na página do Ministério da Saúde.",
    command: "Segundo essa classificação, são princípios organizativos:",
    options: {
      a: "universalização, equidade e integralidade.",
      b: "regionalização e hierarquização; descentralização e comando único; participação popular.",
      c: "autonomia, direito à informação e divulgação de informações.",
      d: "atenção humanizada, proteção de crianças e atendimento a vítimas de violência.",
    },
    answer: "b",
    explanation:
      "Na página do SUS, os organizativos são regionalização e hierarquização, descentralização e comando único e participação popular; universalização, equidade e integralidade (a) são chamados de princípios. As opções (c) e (d) são incisos do art. 7º, fora dessa classificação didática.",
    provenance: [P.msOrganizativos, P.msPrincipios, P.l8080Art7],
  },
  {
    ...obj,
    id: "iescg-pd-o07",
    topic: "Epidemiologia",
    difficulty: 2,
    stem: "A equipe de Saúde da Família analisa o cadastro e vê muitos hipertensos sem acompanhamento no território. Decide reorganizar a agenda e criar um grupo para eles.",
    command: "A decisão aplica sobretudo o princípio de:",
    options: {
      a: "preservação da autonomia das pessoas.",
      b: "organização dos serviços para evitar duplicidade.",
      c: "conjugação dos recursos das três esferas.",
      d: "utilização da epidemiologia para estabelecer prioridades, alocar recursos e orientar programas.",
    },
    answer: "d",
    explanation:
      "Usar o perfil de adoecimento do território para definir prioridade é o art. 7º, VII. Autonomia (a) é sobre a decisão da pessoa; evitar duplicidade (b) e conjugar recursos (c) são princípios de gestão que não descrevem a escolha feita.",
    provenance: [P.l8080Art7],
  },
  // dificuldade 3
  {
    ...obj,
    id: "iescg-pd-o08",
    topic: "Texto atual da lei",
    difficulty: 3,
    stem: "Considere as afirmações sobre o texto vigente das normas do SUS em dezembro de 2026:",
    statements: [
      "O art. 7º da Lei 8.080 tem um inciso sobre atenção humanizada.",
      "O art. 198 da Constituição tem um inciso sobre a atuação obrigatória de agentes comunitários de saúde e de combate às endemias.",
      "O art. 3º da Lei 8.080 inclui a atividade física entre os determinantes e condicionantes da saúde.",
      "O art. 7º da Lei 8.080 lista a equidade como princípio expresso.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I, II e III, apenas.",
      b: "I e IV, apenas.",
      c: "II e III, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "a",
    explanation:
      "I: inciso XVI, incluído em 2025. II: inciso IV do art. 198, pela EC 140/2026. III: redação de 2013. IV está errada: o art. 7º fala em igualdade, não em equidade. Por isso só (a) está certa.",
    provenance: [P.l8080Art7, P.ec140, P.l8080Art3],
  },
  {
    ...obj,
    id: "iescg-pd-o09",
    topic: "Privado no SUS",
    difficulty: 3,
    stem: "Um hospital privado com fins lucrativos é contratado pelo município para fazer cirurgias pelo SUS. Um paciente conta que o médico se recusou a explicar o procedimento, dizendo que “isso é coisa do serviço público”.",
    command: "À luz da Lei 8.080, é correto afirmar que:",
    options: {
      a: "o hospital não está sujeito aos princípios do SUS, por ser privado.",
      b: "o hospital só estaria sujeito aos princípios se fosse filantrópico.",
      c: "os princípios do art. 7º valem também para os serviços privados contratados ou conveniados que integram o SUS, incluindo o direito à informação.",
      d: "o direito à informação só existe na atenção primária.",
    },
    answer: "c",
    explanation:
      "O caput do art. 7º inclui os serviços privados contratados ou conveniados, e o inciso V garante às pessoas assistidas informação sobre sua saúde. Ser privado (a) ou não ser filantrópico (b) não afasta os princípios; o direito à informação vale em qualquer nível (d).",
    provenance: [P.l8080Art7, P.l8080Art24],
  },
  {
    ...obj,
    id: "iescg-pd-o10",
    topic: "Descentralização e regionalização",
    difficulty: 3,
    stem: "Um município pequeno organiza sua atenção primária com secretaria de saúde própria, mas seus moradores fazem partos e cirurgias no hospital da cidade vizinha, pactuado na região.",
    command: "A situação ilustra, respectivamente:",
    options: {
      a: "regionalização e descentralização.",
      b: "descentralização com direção única no município e regionalização e hierarquização da rede.",
      c: "universalidade e equidade.",
      d: "participação da comunidade e integralidade.",
    },
    answer: "b",
    explanation:
      "A secretaria própria é a direção única na esfera municipal (descentralização, arts. 7º, IX, e 9º); usar o hospital vizinho é a rede regionalizada e hierarquizada (art. 7º, IX, b; art. 8º). A ordem invertida (a) troca os conceitos; (c) e (d) não descrevem a organização apresentada.",
    provenance: [P.l8080Art7IX, P.l8080Art9, P.l8080Art8],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-pd-d01",
    topic: "Lei e classificação",
    difficulty: 2,
    stem: "Dois materiais de estudo da turma divergem: um diz que os princípios do SUS são “universalidade, equidade e integralidade”; outro lista os incisos do art. 7º da Lei 8.080.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique de onde vem cada lista e qual delas é texto de lei.",
        expected: [
          "A Constituição (art. 198) fala em diretrizes: descentralização, atendimento integral, participação e, desde 2026, ACS e ACE.",
          "A Lei 8.080 (art. 7º) fala em princípios, em 16 incisos (universalidade, integralidade, igualdade etc.).",
          "Universalidade, equidade e integralidade é a classificação didática do Ministério da Saúde (doutrinários), ao lado dos organizativos.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Mostre a diferença entre igualdade e equidade, citando onde cada uma aparece.",
        expected: [
          "Igualdade: assistência sem preconceitos ou privilégios (Lei 8.080, art. 7º, IV).",
          "Equidade: tratar de forma diferente necessidades diferentes, investindo mais onde a carência é maior (Ministério da Saúde).",
          "A equidade aparece no Decreto 7.508 (art. 13, I), não no art. 7º da Lei 8.080.",
        ],
      },
    ],
    provenance: [P.cf198, P.ec140, P.l8080Art7, P.msPrincipios, P.msOrganizativos, P.d7508Art11],
  },
  {
    ...disc,
    id: "iescg-pd-d02",
    topic: "Princípios na UBS",
    difficulty: 2,
    stem: "Na visita à UBS, a turma observa: (1) um morador em situação de rua é atendido sem documentos; (2) uma idosa com dor torácica é atendida antes de quem chegou primeiro; (3) a equipe faz curativo, orienta a família e agenda retorno com a especialidade.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Relacione cada situação a um princípio, justificando.",
        expected: [
          "(1) Universalidade: acesso de todos, sem condição de contribuição ou documento (Lei 8.080, art. 7º, I).",
          "(2) Equidade no acesso, pela gravidade do risco antes da ordem de chegada (Decreto 7.508, arts. 11 e 13).",
          "(3) Integralidade: ações preventivas e curativas articuladas e contínuas entre níveis (art. 7º, II).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique por que passar a idosa à frente não fere a igualdade.",
        expected: [
          "Igualdade veda preconceito e privilégio, isto é, tratamento diferente sem razão (art. 7º, IV).",
          "A prioridade se baseia na gravidade do risco, critério previsto para ordenar o acesso (Decreto 7.508, art. 11).",
        ],
      },
    ],
    provenance: [P.l8080Art7, P.l8080Art7II, P.d7508Art11],
  },
  {
    ...disc,
    id: "iescg-pd-d03",
    topic: "Diretrizes e organização",
    difficulty: 3,
    stem: "O secretário de um município de 8 mil habitantes diz: “se o SUS é descentralizado, meu município tem que ter hospital, UTI e todas as especialidades”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Corrija a afirmação usando descentralização, regionalização e hierarquização.",
        expected: [
          "Descentralização é direção única em cada esfera, com ênfase nos municípios (CF, art. 198, I; Lei 8.080, arts. 7º, IX, e 9º); não obriga cada município a ter todos os serviços.",
          "Os serviços se organizam em rede regionalizada e hierarquizada, em níveis de complexidade crescente (CF, art. 198; Lei 8.080, art. 8º).",
          "O município garante a atenção primária e acessa os serviços de maior complexidade na região.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique como essa organização se relaciona com a integralidade e com a participação da comunidade.",
        expected: [
          "Integralidade exige que o cuidado continue entre níveis, o que a rede regional deve garantir (art. 7º, II).",
          "A participação da comunidade (CF, art. 198, III; Lei 8.142) permite que conselhos acompanhem e cobrem essa organização.",
        ],
      },
    ],
    provenance: [P.cf198, P.l8080Art7IX, P.l8080Art9, P.l8080Art8, P.l8080Art7II, P.l8142],
  },
];

export const iescgPrincipiosObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgPrincipiosDiscursivas: DiscursiveQuestion[] = discursivas;
