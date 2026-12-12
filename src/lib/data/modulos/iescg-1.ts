import type { StudyModule } from "@/lib/domain/module-types";

/**
 * Os módulos de IESCG I, pelos sete temas do plano de ensino 2026.2, na ordem
 * de aprendizado: do passado ao SUS, o SUS por dentro, a atenção primária, o
 * território e a família, a equidade, a promoção e a educação em saúde e a
 * saúde planetária.
 *
 * Os slugs são os dos tópicos que nascem da área `sus-aps`
 * (`sus-aps-<eixo>`, ver questions/iescg-1.ts): enquanto o eixo não tem aula,
 * aparece como previsto; quando a aula entra, o módulo passa a abri-la.
 *
 * O módulo de apoio ao PIC e ao portfólio (N2) entra junto com o material
 * dele: o plano de ensino cadastrado não tem item de conteúdo para a N2, e um
 * módulo só de previstos precisa citar o plano.
 *
 * Os ids mudaram (`iescg-politicas` → `iescg-passado-ao-sus`…), sem
 * redirecionamento: o módulo não tem rota própria (é a âncora #m-<id> em
 * /topicos) e os tópicos `iescg-*` provisórios nunca tiveram página.
 */
const p = (axis: string, title: string) => ({ slug: `sus-aps-${axis}`, title });

export const iescg1Modules: readonly StudyModule[] = [
  {
    id: "iescg-passado-ao-sus",
    order: 1,
    title: "Do passado ao SUS",
    subtitle: "História das políticas de saúde e Reforma Sanitária",
    goal: "Contar como as políticas de saúde do Brasil chegaram ao SUS, com datas e normas.",
    syllabus: [
      "História das Políticas Públicas de Saúde no Brasil",
      "Reforma Sanitária Brasileira",
    ],
    topics: [
      p("historia-politicas-saude", "História das políticas públicas de saúde"),
      p("reforma-sanitaria", "Reforma Sanitária Brasileira"),
    ],
  },
  {
    id: "iescg-sus-por-dentro",
    order: 2,
    title: "O SUS por dentro",
    subtitle: "Princípios, diretrizes, gestão, financiamento e controle social",
    goal: "Explicar princípios e diretrizes do SUS e quem faz o quê na gestão.",
    syllabus: ["Princípios e Diretrizes do SUS"],
    topics: [
      p("principios-diretrizes-sus", "Princípios e diretrizes do SUS"),
      p(
        "organizacao-gestao-controle-social",
        "Organização, gestão, financiamento e controle social",
      ),
    ],
  },
  {
    id: "iescg-atencao-primaria",
    order: 3,
    title: "Atenção primária",
    subtitle: "História da APS, PNAB e Estratégia Saúde da Família",
    goal: "Explicar a organização da atenção primária e das equipes de Saúde da Família.",
    syllabus: [
      "História da APS no Brasil e Política Nacional de Atenção Básica",
      "Estratégia Saúde da Família",
    ],
    topics: [
      p("aps-historia-pnab", "História da APS e Política Nacional de Atenção Básica"),
      p("estrategia-saude-familia", "Estratégia Saúde da Família e equipes multiprofissionais"),
    ],
  },
  {
    id: "iescg-territorio-familia",
    order: 4,
    title: "Território e família",
    subtitle: "Visita domiciliar, trabalho do ACS e abordagem familiar",
    goal: "Planejar uma visita domiciliar e usar as ferramentas de abordagem familiar.",
    syllabus: ["Visita domiciliar e o trabalho dos Agentes Comunitários de Saúde (ACS)"],
    topics: [
      p("visita-domiciliar-acs", "Visita domiciliar e o trabalho do ACS"),
      p("abordagem-familiar-comunitaria", "Abordagem familiar e comunitária"),
    ],
  },
  {
    id: "iescg-equidade-populacoes",
    order: 5,
    title: "Equidade e populações",
    subtitle: "Campo, floresta e águas; indígenas; população negra; deficiência; trabalho",
    goal: "Reconhecer as necessidades de cada população e a política de saúde feita para ela.",
    syllabus: [
      "Atenção à saúde da população do campo, florestas e águas",
      "Saúde indígena, da população negra e da população com deficiência",
      "Saúde do trabalhador",
      "Pessoas em vulnerabilidade social e meio ambiente",
      "Desigualdades em saúde e promoção da saúde",
    ],
    topics: [
      p("desigualdades-determinantes", "Desigualdades e determinantes sociais da saúde"),
      p("populacoes-campo-floresta-aguas", "Populações do campo, da floresta e das águas"),
      p("saude-indigena", "Saúde indígena"),
      p("saude-populacao-negra", "Saúde da população negra"),
      p("pessoa-com-deficiencia", "Saúde da pessoa com deficiência"),
      p("saude-trabalhador", "Saúde do trabalhador"),
    ],
  },
  {
    id: "iescg-promocao-educacao",
    order: 6,
    title: "Promoção e educação em saúde",
    subtitle: "Promoção da saúde; educação continuada, permanente e popular",
    goal: "Diferenciar promoção de prevenção e escolher a forma de educação em saúde.",
    syllabus: ["Desigualdades em saúde e promoção da saúde"],
    topics: [
      p("promocao-da-saude", "Promoção da saúde"),
      p("educacao-em-saude", "Educação em saúde: continuada, permanente e popular"),
    ],
  },
  {
    id: "iescg-saude-planetaria",
    order: 7,
    title: "Saúde planetária",
    subtitle: "Meio ambiente, clima e saúde no território",
    goal: "Ligar mudanças ambientais aos agravos do território e ao que a equipe pode fazer.",
    syllabus: ["Pessoas em vulnerabilidade social e meio ambiente"],
    topics: [p("saude-planetaria", "Saúde planetária e meio ambiente")],
  },
].map((m, i) => ({
  ...m,
  disciplineId: "iescg-1",
  area: "IESCG",
  cover: { kind: "arte", motif: "saude-coletiva", seed: 151 + i } as const,
}));
