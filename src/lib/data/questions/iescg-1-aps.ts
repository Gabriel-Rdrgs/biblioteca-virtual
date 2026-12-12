import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { APS_SRC as A } from "@/lib/data/topicos/aulas/sus-aps-aps-historia-pnab";

/**
 * Questões da aula de história da APS e PNAB (IESCG I, tema 3): 10 objetivas
 * (1:3, 2:4, 3:3) e 3 discursivas, por ser eixo central. A avaliação crítica
 * da PNAB 2017 aparece atribuída aos autores. Tudo pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "aps-historia-pnab",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "aps-historia-pnab",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // dificuldade 1
  {
    ...obj,
    id: "iescg-aps-o01",
    topic: "Cronologia da APS",
    difficulty: 1,
    stem: "Na linha do tempo que a turma monta para o portfólio, falta ordenar os programas que antecederam a ESF.",
    command: "Qual é a ordem correta?",
    options: {
      a: "PSF (1991), PACS (1994), PNAB (2006).",
      b: "PNAB (1991), PACS (1994), PSF (2006).",
      c: "PACS (1994), PNAB (1996), PSF (2006).",
      d: "PACS (1991), PSF (1994), primeira PNAB (2006).",
    },
    answer: "d",
    explanation:
      "O PACS foi proposto em 1991 e o PSF em 1994; a primeira PNAB é de 2006, revista em 2011 e 2017. As demais opções trocam a ordem ou as datas.",
    provenance: [A.filgPacs, A.meloHistoria],
  },
  {
    ...obj,
    id: "iescg-aps-o02",
    topic: "Alma-Ata",
    difficulty: 1,
    stem: "A professora cita a Conferência de Alma-Ata como marco internacional da atenção primária.",
    command: "Sobre essa conferência, é correto afirmar:",
    options: {
      a: "Foi convocada pela OMS e pelo UNICEF em 1978 e pôs a atenção primária no centro da meta de saúde para todos no ano 2000.",
      b: "Foi organizada pelo Ministério da Saúde do Brasil em 1986 e criou o SUS.",
      c: "Definiu a atenção primária como serviço hospitalar especializado de alto custo.",
      d: "Recomendou que a população não participasse do planejamento da saúde.",
    },
    answer: "a",
    explanation:
      "Alma-Ata (1978) foi convocada pela OMS e pelo UNICEF, e a declaração tratou a atenção primária como chave para a meta de saúde para todos no ano 2000. A conferência brasileira de 1986 é a 8ª CNS (b); a declaração fala em cuidados essenciais e de custo sustentável (c) e em direito e dever de participar (d).",
    provenance: [A.alma],
  },
  {
    ...obj,
    id: "iescg-aps-o03",
    topic: "AB e APS",
    difficulty: 1,
    stem: "Um colega pergunta se “atenção básica” e “atenção primária à saúde” são níveis diferentes do SUS.",
    command: "A resposta correta é:",
    options: {
      a: "São níveis diferentes: a básica é feita pelo ACS e a primária pelo médico.",
      b: "No Brasil, os termos são usados como equivalentes, e a PNAB 2017 manteve essa equivalência.",
      c: "Atenção básica é a hospitalar; atenção primária é a ambulatorial.",
      d: "Atenção primária só existe nos países que assinaram Alma-Ata; no Brasil não se usa o termo.",
    },
    answer: "b",
    explanation:
      "No Brasil, AB e APS são usadas como equivalentes, e a PNAB 2017 manteve a equivalência. As demais opções inventam divisões entre os termos.",
    provenance: [A.meloHistoria, A.meloComparacao],
  },
  // dificuldade 2
  {
    ...obj,
    id: "iescg-aps-o04",
    topic: "NOB 96",
    difficulty: 2,
    stem: "Um gestor municipal relembra que, a partir de 1996, passou a receber recursos regulares e automáticos para manter as equipes de Saúde da Família e os agentes comunitários.",
    command: "Que norma criou essa forma de repasse e mudou o papel do PSF?",
    options: {
      a: "A Constituição de 1988, que criou o PSF.",
      b: "A PNAB de 2017, que criou o PAB.",
      c: "A NOB 96, que tornou o PSF estratégia de reorientação da atenção primária e criou o PAB fixo e variável.",
      d: "A Lei 8.142, que criou o PSF e o PACS.",
    },
    answer: "c",
    explanation:
      "A NOB 96 tornou o PSF estratégia, instituiu o Piso da Atenção Básica fixo e variável e os incentivos para PACS e PSF. A Constituição (a) não criou o PSF, que é de 1994; a PNAB de 2017 (b) é bem posterior; a Lei 8.142 (d) trata de participação e transferências, não de PSF.",
    provenance: [A.morPsf],
  },
  {
    ...obj,
    id: "iescg-aps-o05",
    topic: "Atributos",
    difficulty: 2,
    stem: "Dona Maria é acompanhada há oito anos pela mesma equipe, que conhece sua família e sua história de hipertensão e depressão.",
    command: "Que atributo da atenção primária a situação ilustra melhor?",
    options: {
      a: "Longitudinalidade.",
      b: "Primeiro contato.",
      c: "Regionalização.",
      d: "Hierarquização.",
    },
    answer: "a",
    explanation:
      "Acompanhar a mesma pessoa ao longo do tempo, com vínculo, é a longitudinalidade. Primeiro contato (b) é ser o lugar procurado primeiro; regionalização (c) e hierarquização (d) são princípios de organização da rede, não atributos do cuidado.",
    provenance: [A.meloAtributos],
  },
  {
    ...obj,
    id: "iescg-aps-o06",
    topic: "PNAB 2017 e ACS",
    difficulty: 2,
    stem: "Um município decide manter apenas um ACS por equipe de Saúde da Família numa área sem risco ou vulnerabilidade especial.",
    command:
      "À luz da PNAB 2017, segundo a comparação de Melo et al. (2018) e Morosini et al. (2018):",
    options: {
      a: "é proibido: a PNAB 2017 exige pelo menos quatro ACS por equipe.",
      b: "é proibido: a PNAB 2017 exige 12 ACS por equipe.",
      c: "é obrigatório: a PNAB 2017 proíbe mais de um ACS por equipe.",
      d: "é permitido: a PNAB 2017 fixou o mínimo de um ACS; a cobertura de 100% com até 750 pessoas por ACS ficou exigida para áreas de risco e vulnerabilidade.",
    },
    answer: "d",
    explanation:
      "A PNAB 2017 deixou de exigir quatro ACS e passou a um mínimo de um, restringindo a cobertura de 100% (até 750 por ACS) às áreas de risco e vulnerabilidade. Quatro (a) era a regra anterior; 12 (b) era o teto nas PNAB 2006 e 2011; não há proibição de ter mais ACS (c).",
    provenance: [A.morAcs, A.meloComparacao],
  },
  {
    ...obj,
    id: "iescg-aps-o07",
    topic: "PNAB 2011",
    difficulty: 2,
    stem: "Ao comparar as PNAB, o grupo precisa indicar iniciativas associadas ao período da PNAB de 2011.",
    command: "Qual alternativa reúne iniciativas desse período?",
    options: {
      a: "Lei Eloy Chaves, INPS e INAMPS.",
      b: "PMAQ, Mais Médicos, Requalifica UBS e e-SUS AB.",
      c: "PACS, NOB 96 e SIAB.",
      d: "Portaria 3.493 e eMulti.",
    },
    answer: "b",
    explanation:
      "Melo et al. (2018) associam à PNAB 2011 o PMAQ, o Mais Médicos, o Requalifica UBS e o e-SUS AB, além de novas modalidades de equipe. As outras opções reúnem marcos da previdência (a), dos anos 1990 (c) ou de 2023 e 2024 (d).",
    provenance: [A.meloHistoria],
  },
  // dificuldade 3
  {
    ...obj,
    id: "iescg-aps-o08",
    topic: "PNAB 2011 × 2017",
    difficulty: 3,
    stem: "Considere as afirmações sobre as mudanças da PNAB 2017 em relação à de 2011:",
    statements: [
      "Recomendou de 2.000 a 3.500 pessoas por equipe de Saúde da Família.",
      "Passou a exigir 40 horas de todos os médicos da equipe de Saúde da Família.",
      "Previu a figura do gerente de UBS.",
      "Tornou obrigatórias oito horas semanais para formação e educação permanente.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e IV, apenas.",
      b: "II e IV, apenas.",
      c: "I, II e III, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "c",
    explanation:
      "I, II e III estão no texto de 2017, segundo Melo et al. (2018). IV está errada: as até 8 horas para formação, apoio matricial e plantão eram da PNAB 2011 e não aparecem na de 2017. Por isso só (c).",
    provenance: [A.meloComparacao],
  },
  {
    ...obj,
    id: "iescg-aps-o09",
    topic: "Alma-Ata e a UBS",
    difficulty: 3,
    stem: "A equipe de uma UBS decide planejar as ações do ano com o conselho local, ouvindo os moradores sobre suas prioridades, e articular com a escola e a assistência social.",
    command: "Que ideias da Declaração de Alma-Ata essa conduta expressa?",
    options: {
      a: "A atenção primária como serviço hospitalar e a decisão exclusiva dos técnicos.",
      b: "O direito e o dever das pessoas de participar do planejamento do seu cuidado e a necessidade de ação de outros setores além da saúde.",
      c: "A substituição do Estado pela comunidade e o fim do financiamento público.",
      d: "A limitação da atenção primária às doenças transmissíveis.",
    },
    answer: "b",
    explanation:
      "A declaração afirma que as pessoas têm direito e dever de participar do planejamento do seu cuidado e que a saúde exige ação de outros setores sociais e econômicos. Ela não fala em hospital nem em decisão só técnica (a), não propõe tirar o Estado (c) nem limitar a APS a doenças transmissíveis (d).",
    provenance: [A.alma],
  },
  {
    ...obj,
    id: "iescg-aps-o10",
    topic: "Regras atuais",
    difficulty: 3,
    stem: "Em 2026, uma estudante lê num manual antigo que “o financiamento federal da atenção básica é feito pelo PAB fixo per capita e pelo PAB variável”.",
    command: "A atualização mais adequada é:",
    options: {
      a: "O texto continua atual; nada mudou desde a NOB 96.",
      b: "O financiamento federal da APS deixou de existir; só os municípios pagam.",
      c: "A Portaria GM/MS 3.493/2024 instituiu nova metodologia de cofinanciamento federal, com componentes fixo, de vínculo e acompanhamento territorial e de qualidade.",
      d: "O financiamento passou a ser feito só por produção de procedimentos, como no INAMPS.",
    },
    answer: "c",
    explanation:
      "Desde 2024, a Portaria 3.493 alterou a Portaria de Consolidação nº 6 e criou os componentes fixo, de vínculo e acompanhamento territorial e de qualidade. O PAB da NOB 96 (a) é história; a União continua financiando (b); o novo modelo não é pagamento por procedimento (d).",
    provenance: [A.msCofin, A.msLeg, A.morPsf],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-aps-d01",
    topic: "Da Alma-Ata à ESF",
    difficulty: 2,
    stem: "Para o portfólio, a turma precisa explicar como a atenção primária chegou a ser a porta de entrada do SUS.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique o que a Declaração de Alma-Ata entende por atenção primária.",
        expected: [
          "Cuidados essenciais, com métodos práticos, científicos e socialmente aceitáveis, acessíveis a todos.",
          "Com participação da comunidade e custo que o país possa manter.",
          "Primeiro nível de contato, perto de onde as pessoas vivem e trabalham; função central do sistema.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Descreva a trajetória brasileira do PACS à primeira PNAB.",
        expected: [
          "PACS em 1991; PSF em 1994, com equipe, território e responsabilidade sanitária.",
          "NOB 96: PSF vira estratégia; PAB fixo e variável e incentivos regulares.",
          "2006: Pacto pela Vida e primeira PNAB, com a Saúde da Família como modelo prioritário.",
        ],
      },
    ],
    provenance: [A.alma, A.filgPacs, A.morPsf, A.meloHistoria],
  },
  {
    ...disc,
    id: "iescg-aps-d02",
    topic: "PNAB 2017",
    difficulty: 3,
    stem: "No conselho municipal, um conselheiro diz que “a PNAB de 2017 só mudou o nome das coisas”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Cite e explique três mudanças concretas da PNAB 2017 em relação à de 2011.",
        expected: [
          "ACS: mínimo de um por equipe; 100% de cobertura (até 750 por ACS) só em áreas de risco e vulnerabilidade.",
          "Médicos da eSF com 40 horas; financiamento para equipes de AB tradicionais.",
          "Recomendação de 2.000 a 3.500 pessoas por equipe; gerente de UBS; padrões essencial e ampliado; Nasf-AB.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Apresente as leituras críticas dessas mudanças, dizendo de quem são.",
        expected: [
          "Melo et al. (2018): base conceitual preservada, mas flexibilização da organização das equipes.",
          "Morosini et al. (2018): relativização da cobertura universal e segmentação do acesso.",
          "Identificar como avaliação dos autores, não como texto da norma.",
        ],
      },
    ],
    provenance: [A.meloComparacao, A.morAcs],
  },
  {
    ...disc,
    id: "iescg-aps-d03",
    topic: "Atributos na UBS",
    difficulty: 2,
    stem: "Na visita à UBS, a turma acompanha um senhor diabético que vem há anos à mesma equipe e foi encaminhado ao oftalmologista; a enfermeira liga para saber se a consulta foi marcada.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Identifique os atributos da atenção primária presentes na situação.",
        expected: [
          "Longitudinalidade: a mesma equipe acompanha há anos.",
          "Coordenação: a equipe acompanha o encaminhamento e o fluxo na rede.",
          "Primeiro contato e abordagem integral: a UBS é a referência do usuário para seus problemas.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Relacione a situação ao papel que as PNAB dão à atenção primária na rede.",
        expected: [
          "Porta de entrada principal do usuário no SUS.",
          "Coordenadora do cuidado e ordenadora da rede de atenção à saúde.",
        ],
      },
    ],
    provenance: [A.meloAtributos, A.morPsf, A.msEquipe],
  },
];

export const iescgApsObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgApsDiscursivas: DiscursiveQuestion[] = discursivas;
