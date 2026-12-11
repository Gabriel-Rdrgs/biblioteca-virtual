import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de AES 1 (introdução ao estudo da Medicina), um por eixo do
 * plano de ensino, todos ainda previstos. AES é por tutoria: os tópicos
 * definitivos virão dos problemas da turma.
 */
const p = (slug: string, title: string) => ({ slug: `aes1-${slug}`, title });

export const aes1Modules: readonly StudyModule[] = [
  {
    id: "aes1-historia",
    order: 1,
    title: "História da Medicina",
    subtitle: "Da Antiguidade à medicina moderna",
    goal: "Situar as grandes mudanças da medicina no tempo.",
    syllabus: ["História da Medicina"],
    topics: [p("historia-medicina", "História da Medicina")],
  },
  {
    id: "aes1-saude-publica",
    order: 2,
    title: "Saúde pública",
    subtitle: "Bases conceituais",
    goal: "Usar os conceitos básicos de saúde pública.",
    syllabus: ["Saúde pública — bases conceituais"],
    topics: [p("saude-publica", "Saúde pública: bases conceituais")],
  },
  {
    id: "aes1-anatomia-fisiologia",
    order: 3,
    title: "Anatomia e fisiologia",
    subtitle: "Princípios",
    goal: "Relacionar forma e função nos princípios de anatomia e fisiologia.",
    syllabus: ["Princípios de anatomia e fisiologia"],
    topics: [p("anatomia-fisiologia", "Princípios de anatomia e fisiologia")],
  },
  {
    id: "aes1-etica-formacao",
    order: 4,
    title: "Ética e formação médica",
    subtitle: "Código de Ética Médica e a formação do médico",
    goal: "Ligar o Código de Ética Médica à formação do médico.",
    syllabus: ["Código de Ética Médica e a formação do médico"],
    topics: [p("etica-formacao", "Código de Ética Médica e a formação do médico")],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "aes-1",
  area: "AES",
  cover: { kind: "arte", motif: "humanidades", seed: 191 + i } as const,
}));
