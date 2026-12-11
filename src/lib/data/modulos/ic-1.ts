import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de Iniciação Científica I: do que é ciência à evidência, de
 * como buscar e avaliar à ética e à comunicação científica. Os itens do
 * plano de ensino que ainda não têm tópico entram como previstos.
 */
export const ic1Modules: readonly StudyModule[] = [
  {
    id: "ic-ciencia",
    order: 1,
    title: "Ciência e método",
    subtitle: "Conhecimento científico e metodologia",
    goal: "Distinguir o conhecimento científico e aplicar os princípios do método.",
    syllabus: ["Princípios da metodologia científica"],
    topics: [
      "iniciacao-cientifica-ciencia-conhecimento",
      { slug: "iniciacao-cientifica-metodologia", title: "Princípios da metodologia científica" },
    ],
  },
  {
    id: "ic-evidencia",
    order: 2,
    title: "Evidência",
    subtitle: "Tipos de pesquisa e medicina baseada em evidências",
    goal: "Classificar um estudo e situá-lo na pirâmide de evidências.",
    syllabus: [
      "Conceito de medicina baseada em evidências",
      "Tipos de pesquisa científica e pirâmide de evidências",
    ],
    topics: ["iniciacao-cientifica-tipos-pesquisa", "iniciacao-cientifica-mbe"],
  },
  {
    id: "ic-busca-avaliacao",
    order: 3,
    title: "Buscar e avaliar",
    subtitle: "Bases de dados, IA e vieses",
    goal: "Buscar estudos com método e reconhecer os vieses que os enfraquecem.",
    syllabus: [
      "Busca de dados na internet e uso da IA",
      "Viés de pesquisa e ferramentas de avaliação de artigos",
    ],
    topics: ["iniciacao-cientifica-busca-ia", "iniciacao-cientifica-vieses"],
  },
  {
    id: "ic-etica",
    order: 4,
    title: "Ética em pesquisa",
    subtitle: "Seres humanos, animais e o sistema CEP/CONEP",
    goal: "Aplicar as regras de ética à pesquisa com pessoas e com animais.",
    syllabus: [
      "Princípios éticos da pesquisa com humanos e com animais",
      "O sistema CONEP, CEPs e CEUAs",
    ],
    topics: [
      "iniciacao-cientifica-etica-humanos",
      "iniciacao-cientifica-animais",
      { slug: "iniciacao-cientifica-cep-conep", title: "O sistema CONEP, CEPs e CEUAs" },
    ],
  },
  {
    id: "ic-integridade",
    order: 5,
    title: "Integridade e divulgação",
    subtitle: "Má conduta, divulgação e plataformas",
    goal: "Reconhecer má conduta científica e usar as plataformas de vínculo.",
    syllabus: [
      "Ética da divulgação científica",
      "Plataformas de vínculo científico — ORCID, Lattes, Plataforma Brasil",
    ],
    topics: ["iniciacao-cientifica-integridade"],
  },
  {
    id: "ic-comunicacao",
    order: 6,
    title: "Comunicação científica",
    subtitle: "Redação, ABNT, resumos, banners e apresentação",
    goal: "Escrever um trabalho nas normas e apresentá-lo em resumo, banner ou fala.",
    syllabus: [
      "Redação do trabalho científico e normas ABNT",
      "Resumos para congressos, banners e apresentação oral",
    ],
    topics: [
      { slug: "iniciacao-cientifica-redacao-abnt", title: "Redação científica e normas ABNT" },
      {
        slug: "iniciacao-cientifica-resumos-banners",
        title: "Resumos, banners e apresentação oral",
      },
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "ic-1",
  area: "IC",
  cover: { kind: "arte", motif: "metodologia", seed: 91 + i } as const,
}));
