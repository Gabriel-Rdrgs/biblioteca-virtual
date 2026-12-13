import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { EDU_SRC as E } from "@/lib/data/topicos/aulas/sus-aps-educacao-em-saude";

/**
 * Questões da aula de educação em saúde (IESCG I, tema 6): 10 objetivas e 2
 * discursivas, na escala de 5 níveis pela rubrica A–E. Tudo pendente de
 * revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "educacao-em-saude",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "educacao-em-saude",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-edu-o01",
    topic: "Sigla",
    difficulty: 1,
    stem: "O plano municipal de saúde cita a PNEPS.",
    command: "PNEPS é a:",
    options: {
      a: "Política Nacional de Ensino Profissional em Saúde.",
      b: "Política Nacional de Educação Permanente em Saúde.",
      c: "Política Nacional de Educação Popular em Saúde.",
      d: "Programa Nacional de Escolas Promotoras de Saúde.",
    },
    answer: "b",
    explanation:
      "PNEPS é a Política Nacional de Educação Permanente em Saúde. A de educação popular (c) é chamada de PNEP-SUS; as demais expansões são inventadas.",
    provenance: [E.pagPneps],
  },
  {
    ...obj,
    id: "iescg-edu-o02",
    topic: "Constituição",
    difficulty: 2,
    stem: "Um colega afirma que formar profissionais de saúde é tarefa só das universidades.",
    command: "A Constituição atribui ao SUS:",
    options: {
      a: "apenas contratar profissionais já formados.",
      b: "nenhuma responsabilidade sobre a formação.",
      c: "ordenar a formação de recursos humanos na área de saúde.",
      d: "fiscalizar o currículo das escolas de Medicina, no lugar do Ministério da Educação.",
    },
    answer: "c",
    explanation:
      "O art. 200, III, dá ao SUS a competência de ordenar a formação de recursos humanos na saúde. Isso não se resume a contratar (a) nem tira o papel do Ministério da Educação (d).",
    provenance: [E.cf200],
  },
  {
    ...obj,
    id: "iescg-edu-o03",
    topic: "Educação permanente",
    difficulty: 3,
    stem: "Muitas gestantes faltam ao pré-natal. A equipe se reúne, analisa a agenda e a forma de busca ativa, conversa com os ACS e muda o fluxo de marcação.",
    command: "Essa atividade é exemplo de:",
    options: {
      a: "educação permanente em saúde.",
      b: "educação continuada.",
      c: "educação popular em saúde.",
      d: "reorientação de currículo da graduação.",
    },
    answer: "a",
    explanation:
      "A equipe aprende no próprio trabalho, a partir de um problema real, problematiza o processo de trabalho e o transforma: é educação permanente. Não há curso de atualização (b) nem diálogo com saberes populares (c).",
    provenance: [E.pnepsConceito],
  },
  {
    ...obj,
    id: "iescg-edu-o04",
    topic: "Educação continuada",
    difficulty: 3,
    stem: "A secretaria oferece aos médicos um curso de oito horas, em auditório, sobre um protocolo novo, com prova no fim.",
    command: "Pelo contraste apresentado na publicação da PNEPS, o curso é típico de:",
    options: {
      a: "educação popular, porque é gratuito.",
      b: "educação permanente, porque trata de tema do serviço.",
      c: "controle social, porque é público.",
      d: "educação continuada: modelo escolar, atualização, por categoria e fora da rotina do serviço.",
    },
    answer: "d",
    explanation:
      "Atualização em aula, para uma categoria, desligada do processo de trabalho, é o padrão da educação continuada. Tratar de tema do serviço não basta para ser permanente (b), que parte dos problemas da equipe no cotidiano.",
    provenance: [E.pnepsContraste],
  },
  {
    ...obj,
    id: "iescg-edu-o05",
    topic: "Educação popular",
    difficulty: 3,
    stem: "No grupo de hipertensos, a enfermeira começa perguntando como cada um cuida da pressão em casa, discute com o grupo os chás que usam e as dificuldades para comprar alimentos, e o grupo decide o tema do próximo encontro.",
    command: "A atividade se aproxima mais de:",
    options: {
      a: "prática prescritiva de educação em saúde.",
      b: "educação popular em saúde, com diálogo e construção compartilhada do conhecimento.",
      c: "educação continuada da equipe.",
      d: "atividade de vigilância sanitária.",
    },
    answer: "b",
    explanation:
      "Partir do que as pessoas sabem, dialogar com os saberes populares e decidir junto são princípios da PNEP-SUS. Prática prescritiva (a) é o contrário; não é formação da equipe (c).",
    provenance: [E.pnepPrincipios],
  },
  {
    ...obj,
    id: "iescg-edu-o06",
    topic: "Datas",
    difficulty: 3,
    stem: "Sobre a história da Política Nacional de Educação Permanente em Saúde:",
    command: "Está correto:",
    options: {
      a: "foi instituída em 2007 e nunca mais foi alterada.",
      b: "foi criada pela Lei 8.080, de 1990.",
      c: "foi instituída em 2004 (Portaria 198/GM) e ganhou novas diretrizes em 2007 (Portaria GM/MS 1.996).",
      d: "foi instituída em 2013, junto com a educação popular.",
    },
    answer: "c",
    explanation:
      "Segundo a página da SGTES, a PNEPS veio em 2004 pela Portaria 198/GM; após pesquisa sobre a implantação, a Portaria 1.996/2007 definiu novas diretrizes. A Lei 8.080 (b) previu as comissões de integração ensino-serviço, não a política; 2013 (d) é a PNEP-SUS.",
    provenance: [E.pagPneps, E.l8080Art14],
  },
  {
    ...obj,
    id: "iescg-edu-o07",
    topic: "Princípios da PNEP-SUS",
    difficulty: 2,
    stem: "A Política Nacional de Educação Popular em Saúde tem seis princípios.",
    command: "Qual item NÃO é princípio da PNEP-SUS?",
    options: {
      a: "Hierarquização.",
      b: "Amorosidade.",
      c: "Problematização.",
      d: "Diálogo.",
    },
    answer: "a",
    explanation:
      "Os princípios são diálogo, amorosidade, problematização, construção compartilhada do conhecimento, emancipação e compromisso com o projeto democrático e popular. Hierarquização é diretriz organizativa do SUS, não princípio da PNEP-SUS.",
    provenance: [E.pnepPrincipios],
  },
  {
    ...obj,
    id: "iescg-edu-o08",
    topic: "Lei 8.080",
    difficulty: 4,
    stem: "Numa discussão, alguém diz que a Lei 8.080 já usa a expressão “educação permanente”.",
    command: "Sobre o art. 14 da Lei 8.080, é correto afirmar que ele:",
    options: {
      a: "institui a Política Nacional de Educação Permanente em Saúde.",
      b: "manda criar comissões permanentes de integração entre serviços e instituições de ensino, para propor prioridades de formação e de educação continuada.",
      c: "atribui ao Ministério da Educação, com exclusividade, a formação dos trabalhadores do SUS.",
      d: "proíbe convênios entre serviços de saúde e universidades.",
    },
    answer: "b",
    explanation:
      "O art. 14 prevê comissões permanentes de integração ensino-serviço, cuja finalidade inclui propor prioridades para a formação e a educação continuada; a palavra usada é “continuada”. A política de educação permanente (a) só viria em 2004. As CIES da Portaria 1.996 se apoiam nesse artigo.",
    provenance: [E.l8080Art14, E.port1996],
  },
  {
    ...obj,
    id: "iescg-edu-o09",
    topic: "Condução regional",
    difficulty: 4,
    stem: "A região de saúde montou seu Plano de Ação Regional de Educação Permanente.",
    command: "Segundo a Portaria 1.996/2007, quem homologa esse plano e quem compõe a CIES?",
    options: {
      a: "O Conselho Nacional de Saúde homologa; a CIES tem só gestores federais.",
      b: "O Ministério da Educação homologa; a CIES tem só universidades.",
      c: "A CIT homologa; a CIES tem só trabalhadores.",
      d: "A CIB homologa; a CIES reúne gestores, trabalhadores do SUS, instituições de ensino e movimentos sociais.",
    },
    answer: "d",
    explanation:
      "O colegiado regional submete o plano à CIB para homologação (art. 4º, II). A CIES tem gestores de saúde e, conforme a região, gestores de educação, trabalhadores do SUS, instituições de ensino e movimentos sociais (art. 5º).",
    provenance: [E.port1996],
  },
  {
    ...obj,
    id: "iescg-edu-o10",
    topic: "Análise de uma proposta",
    difficulty: 5,
    stem: "Um gestor anuncia que vai “fazer educação permanente” comprando um pacote de cursos on-line, escolhido pela empresa fornecedora, só para os médicos da rede, sem consultar as equipes.",
    command: "À luz da PNEPS, a análise mais adequada é:",
    options: {
      a: "a proposta segue a lógica da educação continuada: oferta definida de fora, por categoria; a PNEPS rompe com a compra de cursos pela oferta e parte dos problemas do trabalho das equipes, com planejamento regional.",
      b: "a proposta cumpre a PNEPS, porque qualquer curso para trabalhadores do SUS é educação permanente.",
      c: "a proposta só falha por ser on-line; presencial, seria educação permanente.",
      d: "a proposta é educação popular, porque amplia o acesso ao conhecimento.",
    },
    answer: "a",
    explanation:
      "A PNEPS propõe romper com a compra de produtos educacionais orientada pela oferta, partir da análise dos processos de trabalho e trabalhar com a equipe, com plano regional e apoio da CIES. Nem todo curso é educação permanente (b); o formato (c) não é o problema central; não há diálogo com saberes populares (d).",
    provenance: [E.pnepsConceito, E.pnepsContraste, E.port1996],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-edu-d01",
    topic: "As três educações",
    difficulty: 3,
    stem: "Para o portfólio, explique a diferença entre educação permanente, continuada e popular em saúde.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Defina cada uma.",
        expected: [
          "Permanente: aprendizagem no trabalho, a partir dos problemas reais, para transformar práticas (PNEPS).",
          "Continuada: atualização de conhecimentos em cursos, no modelo escolar, muitas vezes por categoria.",
          "Popular: diálogo entre saberes técnicos e populares, com participação (PNEP-SUS).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Dê um exemplo de cada uma numa UBS.",
        expected: [
          "Permanente: equipe analisa faltas no pré-natal e muda o fluxo.",
          "Continuada: curso de atualização sobre protocolo novo.",
          "Popular: roda de conversa com um grupo da comunidade, partindo do que as pessoas sabem.",
        ],
      },
    ],
    provenance: [E.pnepsConceito, E.pnepsContraste, E.pnepPrincipios],
  },
  {
    ...disc,
    id: "iescg-edu-d02",
    topic: "Plano educativo da UBS",
    difficulty: 4,
    stem: "Na sua UBS, metade dos participantes do grupo de diabéticos deixou de vir. Os profissionais dizem que “os pacientes não aderem às orientações”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Proponha uma ação de educação permanente para a equipe.",
        expected: [
          "Tratar a evasão como problema do processo de trabalho, analisado pela equipe no cotidiano.",
          "Rever horário, formato e forma de convite; mudar a prática a partir da análise.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Proponha uma mudança no grupo à luz da educação popular e diga que princípios da PNEP-SUS ela usa.",
        expected: [
          "Trocar a palestra prescritiva por diálogo: ouvir o que as pessoas sabem e as dificuldades reais.",
          "Decidir temas com o grupo (construção compartilhada), problematizar a realidade (renda, alimentação).",
          "Princípios: diálogo, amorosidade, problematização, construção compartilhada, emancipação.",
        ],
      },
    ],
    provenance: [E.pnepsConceito, E.pnepPrincipios, E.pnepEixos],
  },
];

export const iescgEducacaoObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgEducacaoDiscursivas: DiscursiveQuestion[] = discursivas;
