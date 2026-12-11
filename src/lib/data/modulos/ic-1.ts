import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de Iniciação Científica I: do que é ciência à evidência, de
 * como buscar e avaliar à ética e à integridade da pesquisa.
 */
export const ic1Modules: readonly StudyModule[] = [
  {
    id: "ic-ciencia",
    order: 1,
    title: "Ciência e conhecimento",
    subtitle: "O que distingue o conhecimento científico",
    goal: "Distinguir o conhecimento científico dos outros tipos de conhecimento.",
    topics: ["iniciacao-cientifica-ciencia-conhecimento"],
  },
  {
    id: "ic-evidencia",
    order: 2,
    title: "Evidência",
    subtitle: "Tipos de pesquisa e medicina baseada em evidências",
    goal: "Classificar um estudo e situá-lo na pirâmide de evidências.",
    topics: ["iniciacao-cientifica-tipos-pesquisa", "iniciacao-cientifica-mbe"],
  },
  {
    id: "ic-busca-avaliacao",
    order: 3,
    title: "Buscar e avaliar",
    subtitle: "Bases de dados, IA e vieses",
    goal: "Buscar estudos com método e reconhecer os vieses que os enfraquecem.",
    topics: ["iniciacao-cientifica-busca-ia", "iniciacao-cientifica-vieses"],
  },
  {
    id: "ic-etica",
    order: 4,
    title: "Ética em pesquisa",
    subtitle: "Seres humanos e animais",
    goal: "Aplicar as regras de ética à pesquisa com pessoas e com animais.",
    topics: ["iniciacao-cientifica-etica-humanos", "iniciacao-cientifica-animais"],
  },
  {
    id: "ic-integridade",
    order: 5,
    title: "Integridade e divulgação",
    subtitle: "Má conduta, publicação e plataformas",
    goal: "Reconhecer má conduta científica e os caminhos da divulgação.",
    topics: ["iniciacao-cientifica-integridade"],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "ic-1",
  area: "IC",
  cover: { kind: "arte", motif: "metodologia", seed: 91 + i } as const,
}));
