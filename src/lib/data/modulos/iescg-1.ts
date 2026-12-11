import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de IESCG I, guiados pelo plano de ensino (ainda sem material:
 * tópicos previstos). Da história das políticas ao SUS, da equidade à
 * atenção primária e ao trabalho no território.
 */
const p = (slug: string, title: string) => ({ slug: `iescg-${slug}`, title });

export const iescg1Modules: readonly StudyModule[] = [
  {
    id: "iescg-politicas",
    order: 1,
    title: "Políticas públicas de saúde",
    subtitle: "História e Reforma Sanitária",
    goal: "Contar como as políticas de saúde do Brasil chegaram ao SUS.",
    syllabus: [
      "História das Políticas Públicas de Saúde no Brasil",
      "Reforma Sanitária Brasileira",
    ],
    topics: [
      p("historia-politicas", "História das políticas públicas de saúde no Brasil"),
      p("reforma-sanitaria", "Reforma Sanitária Brasileira"),
    ],
  },
  {
    id: "iescg-sus",
    order: 2,
    title: "O SUS",
    subtitle: "Princípios e diretrizes",
    goal: "Explicar os princípios e as diretrizes do SUS com exemplos.",
    syllabus: ["Princípios e Diretrizes do SUS"],
    topics: [p("principios-sus", "Princípios e diretrizes do SUS")],
  },
  {
    id: "iescg-equidade",
    order: 3,
    title: "Equidade e populações",
    subtitle: "Campo, florestas e águas; indígenas; população negra; deficiência",
    goal: "Reconhecer as necessidades de saúde de cada população e as políticas para ela.",
    syllabus: [
      "Atenção à saúde da população do campo, florestas e águas",
      "Saúde indígena, da população negra e da população com deficiência",
    ],
    topics: [
      p("campo-florestas-aguas", "População do campo, das florestas e das águas"),
      p("saude-indigena", "Saúde indígena"),
      p("populacao-negra", "Saúde da população negra"),
      p("pessoa-deficiencia", "Saúde da pessoa com deficiência"),
    ],
  },
  {
    id: "iescg-trabalho-vulnerabilidade",
    order: 4,
    title: "Trabalho, vulnerabilidade e ambiente",
    subtitle: "Saúde do trabalhador e vulnerabilidade social",
    goal: "Ligar trabalho, vulnerabilidade social e ambiente ao adoecer.",
    syllabus: ["Saúde do trabalhador", "Pessoas em vulnerabilidade social e meio ambiente"],
    topics: [
      p("saude-trabalhador", "Saúde do trabalhador"),
      p("vulnerabilidade-ambiente", "Vulnerabilidade social e meio ambiente"),
    ],
  },
  {
    id: "iescg-aps",
    order: 5,
    title: "Atenção primária à saúde",
    subtitle: "História da APS, PNAB e Saúde da Família",
    goal: "Explicar a organização da atenção primária e da Estratégia Saúde da Família.",
    syllabus: [
      "História da APS no Brasil e Política Nacional de Atenção Básica",
      "Estratégia Saúde da Família",
    ],
    topics: [
      p("aps-pnab", "História da APS e Política Nacional de Atenção Básica"),
      p("estrategia-saude-familia", "Estratégia Saúde da Família"),
    ],
  },
  {
    id: "iescg-territorio",
    order: 6,
    title: "Território e promoção da saúde",
    subtitle: "Visita domiciliar, ACS e desigualdades",
    goal: "Planejar uma visita domiciliar e agir sobre as desigualdades do território.",
    syllabus: [
      "Visita domiciliar e o trabalho dos Agentes Comunitários de Saúde (ACS)",
      "Desigualdades em saúde e promoção da saúde",
    ],
    topics: [
      p("visita-domiciliar-acs", "Visita domiciliar e o trabalho do ACS"),
      p("desigualdades-promocao", "Desigualdades e promoção da saúde"),
    ],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "iescg-1",
  area: "IESCG",
  cover: { kind: "arte", motif: "saude-coletiva", seed: 151 + i } as const,
}));
