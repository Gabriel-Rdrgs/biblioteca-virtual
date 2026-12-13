import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { ACS_SRC as A } from "@/lib/data/topicos/aulas/sus-aps-visita-domiciliar-acs";

/**
 * Questões da aula de visita domiciliar e ACS (IESCG I, eixo central): 10
 * objetivas e 3 discursivas, na escala de 5 níveis pela rubrica A–E. Tudo
 * pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "visita-domiciliar-acs",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "visita-domiciliar-acs",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-acs-o01",
    topic: "Requisitos",
    difficulty: 1,
    stem: "Uma moradora do bairro vizinho quer se candidatar a ACS da sua UBS.",
    command: "Pela Lei 11.350, um dos requisitos para ser ACS é:",
    options: {
      a: "ter curso superior na área da saúde.",
      b: "ter mais de 30 anos.",
      c: "residir na área da comunidade em que vai atuar, desde o edital do processo seletivo.",
      d: "ter trabalhado antes em hospital.",
    },
    answer: "c",
    explanation:
      "O art. 6º exige morar na área desde a publicação do edital, curso de formação inicial de pelo menos 40 horas e ensino médio. Não se exige curso superior (a), idade mínima de 30 anos (b) nem experiência hospitalar (d).",
    provenance: [A.leiReq],
  },
  {
    ...obj,
    id: "iescg-acs-o02",
    topic: "Atividade precípua",
    difficulty: 2,
    stem: "Na reunião de equipe, discute-se qual é a atividade principal do ACS.",
    command: "A Lei 11.350 considera atividade precípua do ACS:",
    options: {
      a: "a visita domiciliar rotineira, casa a casa, para buscar pessoas com sinais ou sintomas e encaminhá-las à unidade.",
      b: "a recepção e o agendamento na UBS.",
      c: "a dispensação de medicamentos na farmácia da unidade.",
      d: "a vacinação nas casas.",
    },
    answer: "a",
    explanation:
      "O art. 3º, § 2º, define como precípua a visita casa a casa para encontrar sinais ou sintomas de doença ou agravo e encaminhar à unidade de referência. Recepção (b), farmácia (c) e vacinação (d) não estão entre as atividades do ACS na lei; ele verifica o estado vacinal, não vacina.",
    provenance: [A.leiPrecipua, A.leiTipicas],
  },
  {
    ...obj,
    id: "iescg-acs-o03",
    topic: "Procedimentos na visita",
    difficulty: 3,
    stem: "A coordenação pede que todos os ACS, inclusive os que não fizeram curso técnico, meçam a pressão de todos os moradores em cada visita.",
    command: "À luz da Lei 11.350, a orientação:",
    options: {
      a: "está correta: aferir pressão é atividade típica de todo ACS.",
      b: "está correta, desde que o ACS anote o valor no caderno.",
      c: "está errada só porque o ACS não pode entrar nas casas sem o médico.",
      d: "está errada: só o ACS com curso técnico e equipamento pode aferir a pressão, em caráter excepcional, assistido por profissional de nível superior e encaminhando à unidade.",
    },
    answer: "d",
    explanation:
      "O art. 3º, § 4º, permite aferir pressão, glicemia e temperatura apenas ao ACS com curso técnico, com equipamento, em caráter excepcional, assistido e com encaminhamento. Não é atividade típica de todos (a), anotar não resolve (b), e a visita do ACS não depende do médico (c).",
    provenance: [A.leiTecnico],
  },
  {
    ...obj,
    id: "iescg-acs-o04",
    topic: "Visita à criança",
    difficulty: 3,
    stem: "O ACS visita uma família com uma criança de dois anos.",
    command: "Na visita à criança, a Lei 11.350 destaca que o ACS deve:",
    options: {
      a: "prescrever vitaminas conforme o peso.",
      b: "verificar o estado vacinal e acompanhar a evolução do peso e da altura.",
      c: "aplicar as vacinas atrasadas no domicílio.",
      d: "diagnosticar desnutrição e iniciar o tratamento.",
    },
    answer: "b",
    explanation:
      "O art. 3º, § 3º, IV, c, prevê visitas à criança verificando o estado vacinal e a evolução do peso e da altura. Prescrever (a), vacinar (c) ou diagnosticar e tratar (d) não são atribuições do ACS.",
    provenance: [A.leiTipicas],
  },
  {
    ...obj,
    id: "iescg-acs-o05",
    topic: "Atenção domiciliar",
    difficulty: 3,
    stem: "Um senhor com sequela estável de AVC não consegue sair de casa e precisa de acompanhamento regular, sem procedimentos complexos.",
    command: "Segundo o Caderno de Atenção Domiciliar, esse cuidado se enquadra como:",
    options: {
      a: "atenção domiciliar AD1, de responsabilidade da atenção básica.",
      b: "internação hospitalar obrigatória.",
      c: "simples cadastramento domiciliar.",
      d: "AD3, que só o hospital pode fazer.",
    },
    answer: "a",
    explanation:
      "Problema controlado, dependência para ir à UBS e visitas mais espaçadas caracterizam a AD1, feita pela atenção básica. Não exige internação (b); cadastramento (c) é ação no domicílio, não cuidado contínuo; a AD3 (d) é de maior complexidade e envolve o Serviço de Atenção Domiciliar.",
    provenance: [A.cadAd],
  },
  {
    ...obj,
    id: "iescg-acs-o06",
    topic: "ACS e ACE",
    difficulty: 3,
    stem: "Aumentam os casos de dengue no território.",
    command: "Pela Lei 11.350, ACS e ACE devem:",
    options: {
      a: "trabalhar separados, porque dengue é assunto só do ACE.",
      b: "esperar a vigilância estadual agir.",
      c: "atuar de forma integrada, orientando a comunidade sobre manejo ambiental para controle de vetores e planejando a vigilância com a equipe.",
      d: "aplicar inseticida dentro das casas, tarefa exclusiva do ACS.",
    },
    answer: "c",
    explanation:
      "O art. 4º-A manda ACS e ACE atuarem de forma integrada, com mobilização pela educação popular, orientação sobre manejo ambiental e controle de vetores e planejamento da vigilância com as equipes de saúde da família. Separá-los (a) ou esperar (b) contraria a lei.",
    provenance: [A.leiAce],
  },
  {
    ...obj,
    id: "iescg-acs-o07",
    topic: "Registro",
    difficulty: 2,
    stem: "Um morador pergunta para que o ACS anota os dados da família.",
    command: "A Lei 11.350 diz que esses dados servem:",
    options: {
      a: "para fins exclusivos de controle e planejamento das ações de saúde.",
      b: "para venda a planos de saúde.",
      c: "para cálculo de impostos municipais.",
      d: "para qualquer órgão que os solicitar.",
    },
    answer: "a",
    explanation:
      "O art. 3º, § 3º, II, prevê coleta e registro de dados das visitas para fim exclusivo de controle e planejamento das ações de saúde.",
    provenance: [A.leiTipicas],
  },
  {
    ...obj,
    id: "iescg-acs-o08",
    topic: "Parâmetros das PNAB",
    difficulty: 4,
    stem: "Comparando as edições da PNAB quanto aos ACS:",
    command: "Está correto afirmar que:",
    options: {
      a: "todas as edições fixam exatamente seis ACS por equipe.",
      b: "a PNAB 2017 estendeu a cobertura de 100% por ACS a todos os territórios.",
      c: "as PNAB de 2006 e 2011 pediam ACS para 100% da população, até 750 pessoas por ACS e até 12 ACS por equipe; a de 2017 restringiu os 100% às áreas de risco e vulnerabilidade.",
      d: "a PNAB 2017 proibiu equipes com menos de 12 ACS.",
    },
    answer: "c",
    explanation:
      "Segundo Morosini e colaboradores, as PNAB 2006 e 2011 traziam 100% de cobertura, 750 pessoas por ACS e 12 ACS por equipe; a de 2017 manteve 100% e 750 só em áreas de risco e vulnerabilidade e definiu o número de ACS pela base populacional, o que permite equipes com um só ACS (contra d).",
    provenance: [A.morAcs],
  },
  {
    ...obj,
    id: "iescg-acs-o09",
    topic: "Constituição",
    difficulty: 4,
    stem: "Um município quer contratar ACS por meio de uma empresa terceirizada, sem processo seletivo, “para ganhar agilidade”.",
    command: "Pela Constituição, com a redação da EC 140/2026:",
    options: {
      a: "é permitido, porque a lei municipal prevalece.",
      b: "os ACS devem ser admitidos por processo seletivo público, e a contratação temporária ou terceirizada é vedada, salvo emergência em saúde pública.",
      c: "é permitido se o contrato durar menos de um ano.",
      d: "só é vedado contratar ACE; o ACS pode ser terceirizado.",
    },
    answer: "b",
    explanation:
      "O art. 198, § 4º, prevê admissão por processo seletivo público, e o § 4º-A, incluído pela EC 140/2026, veda contratação temporária ou terceirizada de ACS e ACE, salvo emergência em saúde pública. A vedação vale para os dois agentes (d).",
    provenance: [A.cf198, A.leiContrat],
  },
  {
    ...obj,
    id: "iescg-acs-o10",
    topic: "Conduta após a visita",
    difficulty: 5,
    stem: "Na visita, o ACS encontra uma senhora de 82 anos que mora só, quase não sai da cama há duas semanas, não sabe se está tomando os remédios da pressão e diz que o neto, que a ajudava, brigou com ela e sumiu.",
    command: "A conduta mais adequada à Lei 11.350 e ao Caderno de Atenção Domiciliar é:",
    options: {
      a: "o ACS mede a pressão, ajusta a dose dos remédios e volta no mês seguinte.",
      b: "o ACS pede diretamente ao Serviço de Atenção Domiciliar que interne a senhora em casa, sem passar pela equipe.",
      c: "o ACS não interfere, porque a briga familiar não é assunto de saúde.",
      d: "o ACS registra e leva o caso à equipe, que discute, avalia a senhora em casa, define se é atenção domiciliar AD1, faz o plano com profissional de referência e busca cuidador e pactuação com a família.",
    },
    answer: "d",
    explanation:
      "A lei liga o registro ao planejamento e prevê a identificação de situações de risco à família e a análise dos dados com a equipe; o caderno manda discutir cada caso, classificar a complexidade, fazer o plano com profissional de referência e buscar a família e um cuidador. Ajustar dose (a) não é atribuição do ACS; acionar o SAD sem a equipe (b) pula a avaliação; conflitos familiares interferem na saúde (c).",
    provenance: [A.leiTipicas, A.leiCompart, A.cadProcesso, A.cadAd],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-acs-d01",
    topic: "Atribuições do ACS",
    difficulty: 3,
    stem: "Para o portfólio, explique o que o ACS faz segundo a Lei 11.350.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Diga qual é a atividade precípua e cite três atividades típicas.",
        expected: [
          "Precípua: visita casa a casa para buscar sinais e sintomas e encaminhar à unidade (art. 3º, § 2º).",
          "Típicas: diagnóstico demográfico e sociocultural; registro para planejamento; mobilização; visitas a gestante, criança, idoso e outros grupos; situações de risco; condicionalidades com o Cras.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique em que condições o ACS afere pressão ou glicemia.",
        expected: [
          "Só com curso técnico e equipamento, em caráter excepcional.",
          "Assistido por profissional de nível superior da equipe, encaminhando à unidade (§ 4º).",
        ],
      },
    ],
    provenance: [A.leiPrecipua, A.leiTipicas, A.leiTecnico],
  },
  {
    ...disc,
    id: "iescg-acs-d02",
    topic: "Visita e atenção domiciliar",
    difficulty: 4,
    stem: "Um colega diz que “toda visita da equipe é atenção domiciliar”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Diferencie ações no domicílio de atenção domiciliar AD1.",
        expected: [
          "Ações no domicílio: cadastramento, busca ativa, vigilância, educação em saúde.",
          "AD1: cuidado regular a quem não consegue ir à UBS, problema controlado, pela atenção básica; AD2 e AD3 com o Serviço de Atenção Domiciliar.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Descreva como a equipe organiza a visita e o cuidado domiciliar.",
        expected: [
          "Planejar quem visitar; visitar; registrar; analisar com a equipe e replanejar.",
          "Identificar elegíveis na territorialização, classificar a complexidade, plano de cuidados com periodicidade e profissional de referência.",
          "Consentimento da família, cuidador e pactuação.",
        ],
      },
    ],
    provenance: [A.cadAd, A.cadProcesso, A.leiCompart],
  },
  {
    ...disc,
    id: "iescg-acs-d03",
    topic: "Análise de uma proposta de gestão",
    difficulty: 5,
    stem: "Um município propõe: contratar ACS por empresa terceirizada, sem exigir que morem na área, e deixar cada equipe com um só ACS para todo o território, inclusive nas áreas de maior vulnerabilidade.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Analise a proposta à luz da Constituição e da Lei 11.350.",
        expected: [
          "CF, art. 198, § 4º: processo seletivo público; § 4º-A (EC 140/2026): vedada contratação temporária ou terceirizada, salvo emergência em saúde pública.",
          "Lei 11.350, art. 6º, I e § 2º: residir na área e não atuar fora dela.",
          "Art. 6º, § 3º: flexibilizar o número de famílias pela vulnerabilidade e pelo acesso.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Analise o efeito sobre a cobertura com base nas PNAB e no papel do ACS.",
        expected: [
          "PNAB 2017: 100% de cobertura e até 750 pessoas por ACS nas áreas de risco e vulnerabilidade.",
          "Um só ACS para todo o território fere esse parâmetro nas áreas vulneráveis e reduz a visita casa a casa, atividade precípua.",
          "O ACS morador da área é o elo entre serviço e comunidade.",
        ],
      },
    ],
    provenance: [A.cf198, A.leiReq, A.morAcs, A.leiPrecipua],
  },
];

export const iescgAcsObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgAcsDiscursivas: DiscursiveQuestion[] = discursivas;
