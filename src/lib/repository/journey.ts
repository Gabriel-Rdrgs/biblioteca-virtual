import { anatomyLessons, getRegion } from "@/lib/data/anatomia";
import { nerveLines } from "@/lib/data/anatomia/nervos-3d";
import { getNerve } from "@/lib/data/anatomia/nervos";
import { matchTopics } from "@/lib/domain/topic-match";
import type { StudyTopic } from "@/lib/domain/topic-types";
import type { ExamPrep } from "@/lib/repository/exam-prep";
import { getTopic, topicSummaries } from "@/lib/repository/topics";
import { resolveLink } from "@/lib/topic-links";

/**
 * A jornada de uma prova: o que cai, em cinco etapas, do zero ao nível da
 * prova — reconhecer (ver e nomear), entender (as aulas e os resumos),
 * conectar (os nervos, os vizinhos), aplicar (questões, cartões, estações)
 * e a prova (o simulado no formato dela).
 *
 * Nada aqui é conteúdo novo: a jornada só põe em ordem o que já existe no
 * Atlas, a partir das linhas de "o que cai" da avaliação. Sem essas linhas,
 * entram todos os tópicos da matéria.
 */

export type JourneyStageId = "reconhecer" | "entender" | "conectar" | "aplicar" | "prova";

export interface JourneyItem {
  readonly title: string;
  readonly hint: string;
  readonly href: string;
  readonly icon: "licao" | "corpo3d" | "lamina" | "imagem" | "nervo" | "topico" | "questoes" | "baralho" | "pratica" | "simulado";
  /** Um nervo abre a ficha no painel (o link é a página, para Ctrl/⌘). */
  readonly entity?: { readonly kind: "nervo"; readonly id: string };
}

export interface JourneyStage {
  readonly id: JourneyStageId;
  readonly title: string;
  readonly hint: string;
  readonly items: readonly JourneyItem[];
  /** Na etapa "entender", os tópicos vão na lista com progresso do aparelho. */
  readonly topics?: readonly { readonly slug: string; readonly title: string; readonly area: string; readonly draft: boolean }[];
}

/** Os tópicos que a prova cobra: os que casam com alguma linha de "o que cai". */
export function examTopics(prep: ExamPrep): StudyTopic[] {
  const all = topicSummaries(prep.discipline.id);
  const slugs = new Set(prep.assessment.content.flatMap((line) => matchTopics(line, all)));
  const chosen = slugs.size ? [...slugs] : all.map((t) => t.slug);
  return chosen.flatMap((slug) => getTopic(slug) ?? []);
}

const unique = <T,>(items: readonly T[], key: (item: T) => string): T[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

export function examJourney(prep: ExamPrep): JourneyStage[] {
  const topics = examTopics(prep);
  const links = topics.flatMap((t) => t.links);
  const disciplineId = prep.discipline.id;

  // ------------------------------------------------------------ reconhecer
  const regions = unique(
    links.flatMap((l) => (l.kind === "corpo3d" ? [l.regionId] : [])),
    (r) => r,
  ).flatMap((id) => getRegion(id) ?? []);
  const reconhecer: JourneyItem[] = [
    ...regions.map((r) => {
      const lessons = anatomyLessons.filter((l) => l.region === r.id);
      return {
        title: `Lições: ${r.name}`,
        hint: `${lessons.length} lições — ossos, acidentes, músculos e nervos, escrevendo o nome`,
        href: `/anatomia/licoes#${r.id}`,
        icon: "licao" as const,
      };
    }),
    ...regions.map((r) => ({
      title: `${r.name} no corpo 3D`,
      hint: "Girar, aproximar, ler as fichas",
      href: `/anatomia/atlas?regiao=${r.id}`,
      icon: "corpo3d" as const,
    })),
    ...unique(
      links.flatMap((l) => {
        if (l.kind !== "ferramenta") return [];
        const r = resolveLink(l);
        return r?.href ? [{ title: r.title, hint: r.hint, href: r.href, icon: "lamina" as const }] : [];
      }),
      (i) => i.href,
    ),
    ...(prep.imageFigures > 0
      ? [
          {
            title: "Simulado de imagem",
            hint: `${prep.imageFigures} figuras sem legenda, com o relógio correndo`,
            href: `/estudar/imagem?materia=${disciplineId}`,
            icon: "imagem" as const,
          },
        ]
      : []),
  ];

  // ------------------------------------------------------------ conectar
  const nerveIds = unique(
    links.flatMap((l) => (l.kind === "nervo" ? [l.nerveId] : [])),
    (id) => id,
  );
  const conectar: JourneyItem[] = [
    ...nerveIds.flatMap((id) => {
      const n = getNerve(id);
      if (!n) return [];
      return [
        {
          title: n.name,
          hint: [n.roots, n.injuries?.find((i) => i.sign)?.sign].filter(Boolean).join(" · ") || "Os músculos que inerva",
          href: `/anatomia/nervo/${n.id}`,
          icon: "nervo" as const,
          entity: { kind: "nervo" as const, id: n.id },
        },
      ];
    }),
    ...regions.flatMap((r) => {
      const lesson = anatomyLessons.find((l) => l.region === r.id && l.track === "nervos");
      return lesson && lesson.itemIds.some((id) => nerveLines(id.slice("nervo:".length)))
        ? [
            {
              title: `Nervos no corpo: ${r.name}`,
              hint: "O nervo aceso sobre o território; escreva o nome",
              href: `/anatomia/licao/${lesson.id}`,
              icon: "licao" as const,
            },
          ]
        : [];
    }),
    ...unique(
      links.flatMap((l) => {
        if (l.kind !== "topico" || topics.some((t) => t.slug === l.slug)) return [];
        const r = resolveLink(l);
        return r?.href ? [{ title: r.title, hint: r.hint, href: r.href, icon: "topico" as const }] : [];
      }),
      (i) => i.href,
    ),
  ];

  // ------------------------------------------------------------ aplicar
  const axes = unique(topics.flatMap((t) => t.questionAxes), (a) => `${a.areaId}/${a.axisId}`);
  const aplicar: JourneyItem[] = [
    ...(axes.length > 1
      ? [
          {
            title: "Uma rodada com tudo o que cai",
            hint: `20 objetivas dos ${axes.length} assuntos, corrigidas na hora`,
            href: `/estudar/rapido?areas=${unique(axes.map((a) => a.areaId), (x) => x).join(",")}&eixos=${axes.map((a) => a.axisId).join(",")}&n=20`,
            icon: "questoes" as const,
          },
        ]
      : []),
    ...axes.flatMap((a) => {
      const r = resolveLink({ kind: "questoes", areaId: a.areaId, axisId: a.axisId });
      return r?.href ? [{ title: r.title, hint: r.hint, href: r.href, icon: "questoes" as const }] : [];
    }),
    ...unique(
      topics.flatMap((t) => t.decks.slice(0, 1)),
      (d) => d,
    ).flatMap((deckId) => {
      const r = resolveLink({ kind: "baralho", deckId });
      return r?.href ? [{ title: r.title, hint: r.hint, href: r.href, icon: "baralho" as const }] : [];
    }),
    ...unique(
      topics.flatMap((t) => (t.practiceTopic ? [t] : [])),
      (t) => t.practiceTopic!,
    ).map((t) => ({
      title: `Estação: ${t.title}`,
      hint: "No formato da prova prática, com o relógio",
      href: `/estudar/pratica/tema/${t.practiceTopic}`,
      icon: "pratica" as const,
    })),
  ];

  // ------------------------------------------------------------ prova
  const prova: JourneyItem[] = prep.simulados.map((exam) => ({
    title: exam.title,
    hint: `${exam.questionIds.length} questões${prep.linkedSimuladoIds.includes(exam.id) ? " · feito para esta prova" : ""}`,
    href: `/simulados/${exam.slug}`,
    icon: "simulado" as const,
  }));

  const stages: JourneyStage[] = [
    {
      id: "reconhecer",
      title: "Reconhecer",
      hint: "Ver e nomear: as estruturas no corpo, as lâminas, as figuras.",
      items: reconhecer,
    },
    {
      id: "entender",
      title: "Entender",
      hint: "As aulas e os resumos de cada assunto que cai, com a fonte.",
      items: [],
      topics: topics.map((t) => ({ slug: t.slug, title: t.title, area: t.area, draft: Boolean(t.draft) })),
    },
    {
      id: "conectar",
      title: "Conectar",
      hint: "O que liga um assunto ao outro: os nervos, as lesões, os vizinhos.",
      items: conectar,
    },
    {
      id: "aplicar",
      title: "Aplicar",
      hint: "Questões no estilo da prova, cartões e estações.",
      items: aplicar,
    },
    {
      id: "prova",
      title: "Prova",
      hint: "O simulado no formato da avaliação, corrigido por assunto.",
      items: prova,
    },
  ];
  return stages.filter((s) => s.items.length > 0 || (s.topics?.length ?? 0) > 0);
}
