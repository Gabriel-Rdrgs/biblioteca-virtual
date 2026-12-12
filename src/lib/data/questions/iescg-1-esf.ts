import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { ESF_SRC as E } from "@/lib/data/topicos/aulas/sus-aps-estrategia-saude-familia";

/**
 * Questões da aula de Estratégia Saúde da Família (IESCG I, tema 3): 10
 * objetivas (1:3, 2:4, 3:3) e 3 discursivas, por ser eixo central. As regras
 * vêm das páginas oficiais do Ministério da Saúde que resumem as portarias
 * vigentes. Tudo pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "estrategia-saude-familia",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "estrategia-saude-familia",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // dificuldade 1
  {
    ...obj,
    id: "iescg-esf-o01",
    topic: "Composição da eSF",
    difficulty: 1,
    stem: "Um município quer credenciar uma nova equipe de Saúde da Família.",
    command: "Qual é a composição mínima exigida?",
    options: {
      a: "Médico e enfermeiro, apenas.",
      b: "Médico, enfermeiro, dentista e psicólogo.",
      c: "Médico, enfermeiro, auxiliar ou técnico de enfermagem e agentes comunitários de saúde.",
      d: "Enfermeiro e agentes comunitários de saúde, sem médico.",
    },
    answer: "c",
    explanation:
      "A eSF mínima tem médico, enfermeiro, auxiliar ou técnico de enfermagem e ACS. Médico e enfermeiro apenas (a) é o mínimo da eAP; dentista entra pela eSB e psicólogo pela eMulti (b); não há eSF sem médico (d).",
    provenance: [E.msEquipe, E.msEap],
  },
  {
    ...obj,
    id: "iescg-esf-o02",
    topic: "Carga horária",
    difficulty: 1,
    stem: "Uma médica quer trabalhar 20 horas em duas equipes de Saúde da Família diferentes.",
    command: "Pelas regras da eSF:",
    options: {
      a: "não é possível: todos os profissionais da eSF têm 40 horas e só podem estar em uma eSF no SCNES.",
      b: "é possível, desde que as equipes sejam do mesmo município.",
      c: "é possível, porque a eSF admite médicos de 20 horas.",
      d: "é obrigatório dividir a carga entre duas equipes.",
    },
    answer: "a",
    explanation:
      "Na eSF, todos os profissionais cumprem 40 horas e por isso só podem estar vinculados a uma equipe no cadastro nacional. Jornadas de 20 ou 30 horas existem na eAP, não na eSF.",
    provenance: [E.msEquipe, E.msEap],
  },
  {
    ...obj,
    id: "iescg-esf-o03",
    topic: "Tipos de equipe",
    difficulty: 1,
    stem: "Uma comunidade ribeirinha da Amazônia é acompanhada por uma equipe que se desloca de barco.",
    command: "Qual tipo de equipe da atenção primária é previsto para essa realidade?",
    options: {
      a: "Equipe de consultório na rua (eCR).",
      b: "Equipe de atenção primária prisional (eAPP).",
      c: "eMulti estratégica.",
      d: "Equipe de Saúde da Família ribeirinha e fluvial (eSFR).",
    },
    answer: "d",
    explanation:
      "A eSFR é a equipe de Saúde da Família ribeirinha e fluvial prevista na PNAB. O consultório na rua (a) e a equipe prisional (b) atendem outras populações; a eMulti (c) apoia equipes, não as substitui.",
    provenance: [E.msEsf],
  },
  // dificuldade 2
  {
    ...obj,
    id: "iescg-esf-o04",
    topic: "eAP",
    difficulty: 2,
    stem: "Um município pequeno não consegue formar eSF completas e organiza equipes com médico e enfermeiro de 30 horas semanais.",
    command: "Esse arranjo corresponde a:",
    options: {
      a: "eSF incompleta, que não pode ser financiada.",
      b: "equipe de Atenção Primária (eAP) modalidade II, com população correspondente a 75% da de uma eSF.",
      c: "equipe de Atenção Primária modalidade I, com população igual à de uma eSF.",
      d: "eMulti ampliada.",
    },
    answer: "b",
    explanation:
      "A eAP tem médico e enfermeiro como mínimo; a modalidade II é de 30 horas, com 75% da população de uma eSF. A modalidade I (c) é de 20 horas, com 50%. A eMulti (d) é de apoio multiprofissional.",
    provenance: [E.msEap],
  },
  {
    ...obj,
    id: "iescg-esf-o05",
    topic: "eMulti",
    difficulty: 2,
    stem: "Uma eMulti está vinculada a 6 equipes de Saúde da Família e cumpre 220 horas semanais.",
    command: "Em que modalidade ela se enquadra?",
    options: {
      a: "Complementar: 5 a 9 equipes e mínimo de 200 horas semanais.",
      b: "Ampliada: 10 a 12 equipes e mínimo de 300 horas.",
      c: "Estratégica: 1 a 4 equipes e mínimo de 100 horas.",
      d: "Nenhuma: eMulti só pode apoiar uma equipe.",
    },
    answer: "a",
    explanation:
      "Com 6 equipes e mais de 200 horas, é complementar. A ampliada (b) exige 10 a 12 equipes e 300 h; a estratégica (c), 1 a 4 equipes; a eMulti apoia várias equipes (d).",
    provenance: [E.msEmulti],
  },
  {
    ...obj,
    id: "iescg-esf-o06",
    topic: "eMulti × Nasf",
    difficulty: 2,
    stem: "Um preceptor diz que a eMulti “é o antigo Nasf com outro nome”.",
    command: "Segundo o Ministério da Saúde, a afirmação mais precisa é:",
    options: {
      a: "Está certa: nada mudou além do nome.",
      b: "Está errada: a eMulti não tem relação com o Nasf.",
      c: "Está errada: a eMulti substituiu as equipes de Saúde da Família.",
      d: "Em parte: a eMulti dá continuidade ao trabalho do Nasf, com mais financiamento, novas especialidades médicas, atendimento remoto e mais carga horária.",
    },
    answer: "d",
    explanation:
      "A página do Ministério descreve a eMulti (2023) como continuidade do Nasf, com reformulações: mais cofinanciamento, novas especialidades médicas, atendimento remoto e carga horária ampliada. Não é só nome (a), há relação (b), e ela apoia as eSF, não as substitui (c).",
    provenance: [E.msEmulti],
  },
  {
    ...obj,
    id: "iescg-esf-o07",
    topic: "Parâmetro populacional",
    difficulty: 2,
    stem: "Um município tem 80 mil habitantes e calcula o parâmetro de pessoas vinculadas por eSF para o financiamento federal.",
    command: "Pela Portaria GM/MS 3.493/2024, o parâmetro é:",
    options: {
      a: "2.000 pessoas.",
      b: "2.500 pessoas.",
      c: "2.750 pessoas.",
      d: "4.000 pessoas.",
    },
    answer: "c",
    explanation:
      "Para municípios de 50.001 a 100.000 habitantes, o parâmetro é de 2.750 pessoas por eSF. 2.000 (a) vale até 20 mil; 2.500 (b), de 20 a 50 mil; 4.000 (d) era o teto da PNAB 2011.",
    provenance: [E.msParametro, E.meloComparacao],
  },
  // dificuldade 3
  {
    ...obj,
    id: "iescg-esf-o08",
    topic: "Cofinanciamento",
    difficulty: 3,
    stem: "Considere as afirmações sobre o cofinanciamento federal das eSF e eAP desde 2024:",
    statements: [
      "O componente fixo depende da classificação do município pelo Índice de Equidade e Dimensionamento.",
      "O componente de vínculo e acompanhamento territorial considera, entre outros, crianças, idosos, beneficiários do BPC e do Bolsa Família e a satisfação do usuário.",
      "O componente de qualidade considera o alcance dos indicadores pactuados.",
      "O financiamento é pago por procedimento realizado, como na antiga tabela do INAMPS.",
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
      "I, II e III descrevem os três componentes, segundo as perguntas frequentes do Ministério. IV está errada: o modelo não paga por procedimento. Por isso só (b).",
    provenance: [E.msCofin],
  },
  {
    ...obj,
    id: "iescg-esf-o09",
    topic: "ACS na PNAB 2017",
    difficulty: 3,
    stem: "Uma eSF atende uma área de grande dispersão territorial e alta vulnerabilidade social, com 4.500 moradores.",
    command: "Para cumprir a PNAB 2017, o número de ACS deve:",
    options: {
      a: "ser de exatamente um, que é o mínimo.",
      b: "cobrir 100% da população, com no máximo 750 pessoas por agente, ou seja, pelo menos seis ACS.",
      c: "ser de quatro, número fixo para qualquer equipe.",
      d: "ser zero, porque ACS não é obrigatório na eSF.",
    },
    answer: "b",
    explanation:
      "Em áreas de risco e vulnerabilidade, a PNAB 2017 exige cobertura de 100% com até 750 pessoas por ACS: 4.500 ÷ 750 = 6. O mínimo de um (a) vale como piso geral, não nessa situação; o número fixo de quatro (c) era da regra anterior; o ACS integra a composição mínima da eSF (d).",
    provenance: [E.morAcs, E.msEquipe],
  },
  {
    ...obj,
    id: "iescg-esf-o10",
    topic: "eMulti no território",
    difficulty: 3,
    stem: "Uma fisioterapeuta da eMulti propõe abrir agenda própria e atender qualquer pessoa da cidade, sem relação com as equipes da UBS.",
    command: "A proposta contraria o modelo da eMulti porque ela deve:",
    options: {
      a: "atuar de forma complementar e integrada às equipes que apoia, com a mesma população e território, articulando-se com outros setores.",
      b: "atender somente pacientes internados.",
      c: "substituir o médico da eSF nas consultas.",
      d: "trabalhar apenas por atendimento remoto.",
    },
    answer: "a",
    explanation:
      "A eMulti atua junto com as equipes de APS, responsável pela mesma população e território, e se articula com educação, assistência social e outros setores. Não é serviço hospitalar (b), não substitui o médico (c) e usa o atendimento remoto como ferramenta, não como única forma (d).",
    provenance: [E.msEmulti],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-esf-d01",
    topic: "Montar a equipe",
    difficulty: 2,
    stem: "Um município de 18 mil habitantes vai implantar uma equipe de Saúde da Família numa área com 2.000 moradores em situação de vulnerabilidade.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva a composição mínima da equipe, a carga horária e o número de ACS necessário.",
        expected: [
          "Médico, enfermeiro, auxiliar ou técnico de enfermagem e ACS; todos com 40 horas e em uma só eSF.",
          "Área vulnerável: ACS para 100% da população, até 750 por agente; para 2.000 moradores, ao menos três ACS.",
          "Podem se vincular ACE, equipe de saúde bucal e eMulti.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique o parâmetro de pessoas por equipe usado no financiamento e como a União paga a equipe.",
        expected: [
          "Município com até 20 mil habitantes: parâmetro de 2.000 pessoas por eSF (Portaria 3.493/2024).",
          "Componentes fixo (pelo IED), de vínculo e acompanhamento territorial e de qualidade.",
          "Requisitos: equipe credenciada e cadastrada no SCNES.",
        ],
      },
    ],
    provenance: [E.msEquipe, E.morAcs, E.msParametro, E.msCofin],
  },
  {
    ...disc,
    id: "iescg-esf-d02",
    topic: "eSF, eAP e eMulti",
    difficulty: 2,
    stem: "Na reunião de equipe, a gerente explica à turma as diferenças entre as equipes que atuam na UBS.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Diferencie eSF e eAP.",
        expected: [
          "eSF: equipe prioritária, com ACS, todos com 40 horas.",
          "eAP: modalidade secundária, mínimo de médico e enfermeiro; modalidade I com 20 h e 50% da população de uma eSF; II com 30 h e 75%.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique o que é a eMulti e suas modalidades.",
        expected: [
          "Equipe multiprofissional complementar e integrada às equipes da APS, com a mesma população e território (Portaria 635/2023), continuidade do Nasf.",
          "Ampliada: 10 a 12 equipes, 300 h; complementar: 5 a 9, 200 h; estratégica: 1 a 4, 100 h.",
        ],
      },
    ],
    provenance: [E.msEquipe, E.msEap, E.msEmulti],
  },
  {
    ...disc,
    id: "iescg-esf-d03",
    topic: "Por que a ESF",
    difficulty: 3,
    stem: "Um vereador propõe trocar as equipes de Saúde da Família por um pronto-atendimento 24 horas “que resolve mais”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique os objetivos da ESF que seriam perdidos.",
        expected: [
          "Vínculo e acompanhamento da população adscrita, com cadastro e visitas domiciliares.",
          "Cobertura priorizando populações vulneráveis; coordenação do cuidado e apoio à regulação.",
          "Participação da comunidade e atenção integral (promoção, prevenção, recuperação).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Cite os resultados que o Ministério atribui à ESF.",
        expected: [
          "Redução da mortalidade infantil e da mortalidade adulta por condições sensíveis à APS.",
          "Redução de hospitalizações evitáveis e promoção da equidade no acesso.",
        ],
      },
    ],
    provenance: [E.msEsf],
  },
];

export const iescgEsfObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgEsfDiscursivas: DiscursiveQuestion[] = discursivas;
