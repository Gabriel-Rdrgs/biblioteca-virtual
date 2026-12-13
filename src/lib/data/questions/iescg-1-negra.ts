import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { PN_SRC as P } from "@/lib/data/topicos/aulas/sus-aps-saude-populacao-negra";

/**
 * Questões da aula de saúde da população negra (IESCG I, tema 5): 10
 * objetivas e 2 discursivas, na escala de 5 níveis pela rubrica A–E. Tudo
 * pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "saude-populacao-negra",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "saude-populacao-negra",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-pn-o01",
    topic: "Norma da PNSIPN",
    difficulty: 1,
    stem: "Para o seminário, o grupo precisa citar a norma que instituiu a Política Nacional de Saúde Integral da População Negra.",
    command: "Qual é essa norma?",
    options: {
      a: "Lei 8.080/1990.",
      b: "Portaria GM/MS 992/2009.",
      c: "Lei 13.146/2015.",
      d: "Decreto 7.053/2009.",
    },
    answer: "b",
    explanation:
      "A PNSIPN foi instituída pela Portaria GM/MS 992, de 13/05/2009. A Lei 8.080 (a) organiza o SUS; a Lei 13.146 (c) é a Lei Brasileira de Inclusão; o Decreto 7.053 (d) trata da população em situação de rua.",
    provenance: [P.pnPrincipios],
  },
  {
    ...obj,
    id: "iescg-pn-o02",
    topic: "Quesito raça/cor",
    difficulty: 2,
    stem: "Na recepção da UBS, a técnica de enfermagem preenche o campo raça/cor do cadastro olhando para a usuária, sem perguntar.",
    command: "Segundo a Portaria 344/2017, o correto é:",
    options: {
      a: "Manter a conduta, porque o profissional classifica pela aparência.",
      b: "Deixar o campo em branco, porque é opcional.",
      c: "Perguntar à usuária, que declara a própria cor nas categorias do IBGE.",
      d: "Copiar a cor registrada na certidão de nascimento.",
    },
    answer: "c",
    explanation:
      "A coleta é obrigatória e respeita a autodeclaração do usuário, nas categorias do IBGE; só sem condição de declarar e sem responsável o profissional preenche. Classificar pela aparência (a), deixar em branco (b) ou copiar documento (d) contrariam a regra.",
    provenance: [P.pnQuesito],
  },
  {
    ...obj,
    id: "iescg-pn-o03",
    topic: "Marca da política",
    difficulty: 3,
    stem: "Num debate, alguém afirma que a PNSIPN “existe porque negros têm doenças genéticas diferentes”.",
    command: "A resposta mais fiel à marca da política é:",
    options: {
      a: "A política reconhece o racismo, as desigualdades étnico-raciais e o racismo institucional como determinantes sociais das condições de saúde, com vistas à equidade.",
      b: "A política existe só por causa da anemia falciforme.",
      c: "A política existe para criar hospitais exclusivos para a população negra.",
      d: "A política foi criada para substituir a atenção primária nos bairros periféricos.",
    },
    answer: "a",
    explanation:
      "A marca da PNSIPN é o reconhecimento do racismo, das desigualdades étnico-raciais e do racismo institucional como determinantes sociais. Doenças com componente genético são destacadas, mas não explicam a política (b); ela é transversal dentro do SUS, sem serviços exclusivos (c) nem substituição da APS (d).",
    provenance: [P.pnMarca, P.pnDoencas],
  },
  {
    ...obj,
    id: "iescg-pn-o04",
    topic: "Racismo institucional",
    difficulty: 3,
    stem: "Uma auditoria interna mostra que, na mesma UPA, pacientes negros com dor abdominal esperam em média mais tempo e recebem menos analgesia que pacientes brancos com a mesma classificação de risco. Ninguém da equipe se declara racista.",
    command: "O fenômeno é melhor descrito como:",
    options: {
      a: "coincidência estatística, sem relação com a política de saúde.",
      b: "diferença genética na percepção da dor.",
      c: "problema individual de um profissional, a ser resolvido por demissão.",
      d: "racismo institucional, que se expressa nas práticas e nos resultados da instituição, mesmo sem intenção declarada.",
    },
    answer: "d",
    explanation:
      "A PNSIPN define racismo institucional como o que ocorre dentro das instituições, por discriminação, estereótipos, omissão e desvalorização; não depende de alguém se declarar racista. Não é coincidência (a), não há base genética apresentada (b) e não se reduz a um indivíduo (c).",
    provenance: [P.pnRacismo, P.pnMarca],
  },
  {
    ...obj,
    id: "iescg-pn-o05",
    topic: "Estatuto da Igualdade Racial",
    difficulty: 3,
    stem: "Um estudante diz que o Estatuto da Igualdade Racial “não trata de saúde”.",
    command: "A correção adequada é:",
    options: {
      a: "O Estatuto trata de saúde: garante o direito por políticas universais, sociais e econômicas e diz que o conjunto dessas ações constitui a PNSIPN.",
      b: "Está certo: o Estatuto trata só de educação e trabalho.",
      c: "O Estatuto revogou a PNSIPN e criou outra política.",
      d: "O Estatuto proíbe políticas específicas para a população negra.",
    },
    answer: "a",
    explanation:
      "A Lei 12.288/2010 tem um capítulo de saúde: o art. 6º garante o direito por políticas universais, sociais e econômicas, e o art. 7º diz que o conjunto das ações constitui a PNSIPN. Não a revogou (c) nem proibiu políticas específicas (d).",
    provenance: [P.estatuto],
  },
  {
    ...obj,
    id: "iescg-pn-o06",
    topic: "Quilombolas",
    difficulty: 3,
    stem: "Um município tem duas comunidades quilombolas, com esgoto a céu aberto e insegurança alimentar.",
    command: "O que a legislação e a PNSIPN preveem para essas comunidades?",
    options: {
      a: "Nada específico: são atendidas apenas como qualquer bairro.",
      b: "Que sejam atendidas apenas pela saúde indígena.",
      c: "Incentivos específicos que incluem condições ambientais, saneamento, segurança alimentar e atenção integral, e a ampliação do acesso da população negra do campo e da floresta, em especial quilombola.",
      d: "Que o atendimento seja feito apenas por organizações não governamentais.",
    },
    answer: "c",
    explanation:
      "O Estatuto (art. 8º, parágrafo único) prevê incentivos específicos para quilombolas, incluindo saneamento, segurança alimentar e atenção integral; a PNSIPN tem como objetivo ampliar o acesso da população negra do campo e da floresta, em especial quilombola. Quilombolas não são atendidos pela saúde indígena (b) nem só por ONGs (d).",
    provenance: [P.estatuto, P.pnDiretrizes],
  },
  {
    ...obj,
    id: "iescg-pn-o07",
    topic: "Condições de saúde",
    difficulty: 2,
    stem: "No estudo dirigido, a turma precisa listar condições que a publicação de 2017 da PNSIPN destaca.",
    command: "Qual alternativa reúne essas condições?",
    options: {
      a: "Doença de Chagas, malária e leishmaniose.",
      b: "Anemia falciforme, diabetes tipo 2, hipertensão arterial e deficiência de G6PD.",
      c: "Tuberculose, hanseníase e esquistossomose.",
      d: "Fibrose cística, hemofilia e doença celíaca.",
    },
    answer: "b",
    explanation:
      "A publicação destaca anemia falciforme, diabetes tipo 2, hipertensão arterial e deficiência de G6PD. As outras listas trazem doenças que a publicação não destaca nesse contexto.",
    provenance: [P.pnDoencas],
  },
  {
    ...obj,
    id: "iescg-pn-o08",
    topic: "Quesito raça/cor: exceções",
    difficulty: 4,
    stem: "Um recém-nascido é atendido na maternidade; noutra sala, um idoso inconsciente chega sozinho, sem família, depois de um acidente.",
    command: "Segundo a Portaria 344/2017, quem declara a raça/cor em cada caso?",
    options: {
      a: "No recém-nascido, a família ou o responsável; no idoso sem responsável, o profissional que atende.",
      b: "Nos dois casos, o profissional, pela aparência.",
      c: "Nos dois casos, o campo fica em branco até a pessoa poder declarar.",
      d: "No recém-nascido, o profissional; no idoso, a polícia.",
    },
    answer: "a",
    explanation:
      "Quando a pessoa não pode se autodeclarar (recém-nascido, óbito, impossibilidade), declaram familiares ou responsáveis; não havendo responsável, o profissional que atende preenche. O campo é obrigatório (c) e a regra não prevê polícia (d) nem preenchimento pela aparência quando há família (b).",
    provenance: [P.pnQuesito],
  },
  {
    ...obj,
    id: "iescg-pn-o09",
    topic: "Diretrizes e objetivos",
    difficulty: 4,
    stem: "Considere as afirmações sobre a PNSIPN:",
    statements: [
      "Prevê incluir racismo e saúde da população negra na formação dos trabalhadores da saúde.",
      "Reconhece saberes e práticas populares, inclusive das religiões de matriz africana.",
      "Tem como objetivo melhorar os dados do SUS desagregados por raça, cor, etnia e gênero.",
      "Proíbe que a população negra seja atendida pelos serviços universais do SUS.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e IV, apenas.",
      b: "II e IV, apenas.",
      c: "I, II, III e IV.",
      d: "I, II e III, apenas.",
    },
    answer: "d",
    explanation:
      "I e II são diretrizes; III é objetivo específico da PNSIPN. IV está errada: a política é transversal e reforça o acesso aos serviços universais do SUS.",
    provenance: [P.pnDiretrizes],
  },
  {
    ...obj,
    id: "iescg-pn-o10",
    topic: "Caso integrado",
    difficulty: 5,
    stem: "Uma secretária municipal quer avaliar se o pré-natal da cidade é desigual entre mulheres negras e brancas, mas o relatório do sistema mostra 40% dos registros com raça/cor “ignorada”. Ela propõe pedir às recepcionistas que completem o campo “de cabeça”, pela lembrança da aparência das gestantes.",
    command: "A conduta mais adequada é:",
    options: {
      a: "Aceitar a proposta, porque dados aproximados são melhores que dados ausentes.",
      b: "Desistir da avaliação, porque a PNSIPN não trata de pré-natal.",
      c: "Treinar as equipes para coletar a raça/cor por autodeclaração nas próximas consultas e qualificar os dados desagregados, monitorando o pré-natal por raça/cor, como prevê a PNSIPN.",
      d: "Retirar o campo raça/cor do sistema municipal, para evitar constrangimento.",
    },
    answer: "c",
    explanation:
      "A Portaria 344/2017 exige coleta por autodeclaração, e a PNSIPN tem como objetivo qualificar os dados desagregados por raça/cor e monitorar ações contra as desigualdades. Preencher pela lembrança da aparência viola a regra e enviesa os dados (a); a política cobre o acesso e a qualidade do cuidado (b); retirar o campo é proibido e torna a iniquidade invisível (d).",
    provenance: [P.pnQuesito, P.pnDiretrizes, P.msVulneraveis],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-pn-d01",
    topic: "A PNSIPN",
    difficulty: 3,
    stem: "Para a roda de conversa com o conselho local, a turma precisa apresentar a PNSIPN em linguagem simples.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Apresente a norma, a marca e o objetivo geral da política.",
        expected: [
          "Portaria GM/MS 992/2009; incorporada em lei pelo Estatuto da Igualdade Racial (Lei 12.288/2010).",
          "Marca: racismo, desigualdades étnico-raciais e racismo institucional como determinantes sociais.",
          "Objetivo: saúde integral, reduzir desigualdades étnico-raciais e combater racismo nos serviços.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique o que é racismo institucional e dê um exemplo plausível num serviço de saúde.",
        expected: [
          "Racismo nas práticas das instituições: discriminação, estereótipos, omissão, desvalorização.",
          "Não depende de intenção declarada; aparece nos resultados (ex.: tempo de espera ou analgesia diferentes para a mesma queixa).",
        ],
      },
    ],
    provenance: [P.pnPrincipios, P.estatuto, P.pnMarca, P.pnDiretrizes, P.pnRacismo],
  },
  {
    ...disc,
    id: "iescg-pn-d02",
    topic: "Dados e equidade",
    difficulty: 4,
    stem: "Na reunião de equipe, o gerente da UBS diz que “perguntar a cor do paciente é constrangedor e não serve para nada”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique a regra de coleta do quesito raça/cor e suas exceções.",
        expected: [
          "Obrigatória, por autodeclaração, nas categorias do IBGE (branca, preta, amarela, parda, indígena) — Portaria 344/2017.",
          "Sem condição de declarar: família ou responsável; sem responsável: o profissional.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Argumente por que o dado é necessário para a equidade.",
        expected: [
          "Sem o dado, a iniquidade racial fica invisível nos indicadores.",
          "A PNSIPN tem como objetivo qualificar dados desagregados por raça/cor para monitorar e corrigir desigualdades.",
          "Equidade exige conhecer quem tem maior necessidade para priorizar.",
        ],
      },
    ],
    provenance: [P.pnQuesito, P.pnDiretrizes, P.msVulneraveis],
  },
];

export const iescgNegraObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgNegraDiscursivas: DiscursiveQuestion[] = discursivas;
