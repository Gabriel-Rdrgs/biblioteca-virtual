import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de Humanidades Médicas I, guiados pelo plano de ensino (ainda
 * sem material: tópicos previstos). Da identidade do médico à ética e daí
 * ao cuidado centrado na pessoa.
 */
const p = (slug: string, title: string) => ({ slug: `hm-${slug}`, title });

export const hm1Modules: readonly StudyModule[] = [
  {
    id: "hm-identidade",
    order: 1,
    title: "Identidade médica",
    subtitle: "Ser médico, história e arte",
    goal: "Refletir sobre a identidade do médico à luz da história e da arte.",
    syllabus: ["SER Médico — identidade profissional", "História, arte e medicina"],
    topics: [
      p("ser-medico", "SER Médico: identidade profissional"),
      p("historia-arte", "História, arte e medicina"),
    ],
  },
  {
    id: "hm-profissionalismo",
    order: 2,
    title: "Profissionalismo",
    subtitle: "Competências essenciais",
    goal: "Reconhecer as competências que definem o profissionalismo médico.",
    syllabus: ["Profissionalismo e competências essenciais"],
    topics: [p("profissionalismo", "Profissionalismo e competências essenciais")],
  },
  {
    id: "hm-etica",
    order: 3,
    title: "Ética",
    subtitle: "Moral, dilemas e Código de Ética Médica",
    goal: "Analisar um dilema com os conceitos de ética e o Código de Ética Médica.",
    syllabus: ["Ética, moral e dilemas contemporâneos", "Código de Ética Médica"],
    topics: [
      p("etica-moral", "Ética, moral e dilemas contemporâneos"),
      p("codigo-etica", "Código de Ética Médica"),
    ],
  },
  {
    id: "hm-saude-doenca-morte",
    order: 4,
    title: "Saúde, doença e morte",
    subtitle: "Finitude e espiritualidade",
    goal: "Discutir saúde, doença, morte e espiritualidade no cuidado.",
    syllabus: ["Saúde, doença, morte e espiritualidade"],
    topics: [p("saude-doenca-morte", "Saúde, doença, morte e espiritualidade")],
  },
  {
    id: "hm-humanizacao",
    order: 5,
    title: "Humanização",
    subtitle: "Políticas do SUS, segurança e grupos vulneráveis",
    goal: "Aplicar a humanização ao atendimento, sobretudo a grupos vulneráveis.",
    syllabus: [
      "Humanização, políticas do SUS e atendimento médico",
      "Segurança do paciente e grupos vulneráveis",
    ],
    topics: [
      p("humanizacao", "Humanização e políticas do SUS"),
      p("seguranca-vulneraveis", "Segurança do paciente e grupos vulneráveis"),
    ],
  },
  {
    id: "hm-narrativas-equipe",
    order: 6,
    title: "Narrativas e equipe",
    subtitle: "Narrativas, evidências e trabalho multiprofissional",
    goal: "Unir narrativa e evidência no cuidado e trabalhar em equipe.",
    syllabus: [
      "Medicina Baseada em Narrativas e em Evidências",
      "Atuação multiprofissional e interdisciplinar",
    ],
    topics: [
      p("narrativas-evidencias", "Medicina baseada em narrativas e em evidências"),
      p("multiprofissional", "Atuação multiprofissional e interdisciplinar"),
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "hm-1",
  area: "HM",
  cover: { kind: "arte", motif: "humanidades", seed: 171 + i } as const,
}));
