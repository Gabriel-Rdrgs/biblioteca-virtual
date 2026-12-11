import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de Habilidades e Atitudes I, guiados pelo plano de ensino
 * (ainda não há material no Atlas: todos os tópicos são previstos). A ordem
 * é a do atendimento: a relação e a anamnese, a semiotécnica, os sinais
 * vitais, a ectoscopia, o exame da cabeça e do pescoço — e, em volta de
 * tudo, a segurança do paciente e a saúde digital.
 *
 * HA I tem prova prática no formato OSCE, diferente da de MAC I: os módulos
 * não fecham com a estação de MAC.
 */
const p = (slug: string, title: string) => ({ slug: `ha-${slug}`, title });

export const ha1Modules: readonly StudyModule[] = [
  {
    id: "ha-relacao",
    order: 1,
    title: "Relação médico-paciente",
    subtitle: "Comunicação clínica, empatia e humanidades",
    goal: "Conduzir o encontro clínico com comunicação clara e empatia.",
    syllabus: ["Comunicação clínica, empatia e humanidades na prática médica"],
    topics: [p("comunicacao-clinica", "Comunicação clínica e empatia")],
  },
  {
    id: "ha-anamnese",
    order: 2,
    title: "Anamnese",
    subtitle: "HDA, interrogatório sintomático e antecedentes",
    goal: "Colher uma anamnese completa, da queixa aos hábitos de vida.",
    syllabus: [
      "História da Doença Atual (HDA) e caracterização sintomática",
      "Interrogatório sintomático e revisão de sistemas",
      "Antecedentes fisiológicos, patológicos, familiares e hábitos de vida",
    ],
    topics: [
      p("hda", "História da doença atual e caracterização do sintoma"),
      p("interrogatorio-sintomatico", "Interrogatório sintomático e revisão de sistemas"),
      p("antecedentes", "Antecedentes e hábitos de vida"),
    ],
  },
  {
    id: "ha-semiotecnica",
    order: 3,
    title: "Semiotécnica geral",
    subtitle: "Inspeção, palpação, percussão e ausculta",
    goal: "Executar as quatro manobras básicas do exame físico.",
    syllabus: ["Inspeção, palpação, percussão e ausculta"],
    topics: [p("semiotecnica", "Inspeção, palpação, percussão e ausculta")],
  },
  {
    id: "ha-sinais-vitais",
    order: 4,
    title: "Sinais vitais",
    subtitle: "PA, FR, FC e pulso, temperatura",
    goal: "Aferir e interpretar os sinais vitais.",
    syllabus: ["Aferição e interpretação de PA, FR, FC/pulso e temperatura"],
    topics: [
      p("pressao-arterial", "Pressão arterial"),
      p("frequencia-respiratoria", "Frequência respiratória"),
      p("frequencia-cardiaca-pulso", "Frequência cardíaca e pulso"),
      p("temperatura", "Temperatura"),
    ],
  },
  {
    id: "ha-ectoscopia",
    order: 5,
    title: "Ectoscopia",
    subtitle: "Estado geral, consciência, fácies e pele",
    goal: "Descrever o estado geral do paciente e as lesões elementares da pele.",
    syllabus: [
      "Ectoscopia — nível de consciência, estado geral, biotipo, postura e fácies",
      "Lesões elementares da pele",
    ],
    topics: [
      p("ectoscopia", "Consciência, estado geral, biotipo, postura e fácies"),
      p("lesoes-elementares", "Lesões elementares da pele"),
    ],
  },
  {
    id: "ha-cabeca-pescoco",
    order: 6,
    title: "Exame da cabeça e do pescoço",
    subtitle: "Cabeça, face e pescoço",
    goal: "Fazer o exame físico dirigido da cabeça, da face e do pescoço.",
    syllabus: ["Exame físico dirigido de cabeça, face e pescoço"],
    topics: [p("exame-cabeca-pescoco", "Exame da cabeça, da face e do pescoço")],
  },
  {
    id: "ha-seguranca",
    order: 7,
    title: "Segurança do paciente",
    subtitle: "Mãos, identificação e biossegurança",
    goal: "Aplicar as barreiras de segurança em todo atendimento.",
    syllabus: ["Higienização das mãos, identificação do paciente e biossegurança"],
    topics: [
      p("higiene-maos", "Higienização das mãos"),
      p("identificacao-biosseguranca", "Identificação do paciente e biossegurança"),
    ],
  },
  {
    id: "ha-saude-digital",
    order: 8,
    title: "Saúde digital e IA",
    subtitle: "Prontuário, telessaúde, IA e proteção de dados",
    goal: "Usar prontuário, telessaúde e IA protegendo os dados do paciente.",
    syllabus: [
      "Prontuário eletrônico, telessaúde e sistemas de informação em saúde",
      "IA aplicada à semiologia e ao apoio à decisão",
      "Segurança da informação e proteção de dados do paciente",
    ],
    topics: [
      p("prontuario-telessaude", "Prontuário eletrônico e telessaúde"),
      p("ia-semiologia", "IA na semiologia e no apoio à decisão"),
      p("protecao-dados", "Segurança da informação e proteção de dados"),
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "ha-1",
  area: "HA",
  cover: { kind: "arte", motif: "semiologia", seed: 131 + i } as const,
}));
