import { studyTopics } from "@/lib/data/topicos";
import type { StudyTopic } from "@/lib/domain/topic-types";
import type { DisciplineId } from "@/lib/domain/types";

/** O lado de leitura dos tópicos de estudo. */

export function getTopics(disciplineId?: DisciplineId): readonly StudyTopic[] {
  return studyTopics.filter((t) => !disciplineId || t.disciplineId === disciplineId);
}

export function getTopic(slug: string): StudyTopic | undefined {
  return studyTopics.find((t) => t.slug === slug);
}

export function topicHref(slug: string): string {
  return `/topicos/${slug}`;
}

/** O que a lista e o seletor de revisões precisam, sem o resumo. */
export interface TopicSummary {
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  readonly disciplineId: string;
  readonly draft: boolean;
  readonly keywords: readonly string[];
}

export function topicSummaries(disciplineId?: DisciplineId): TopicSummary[] {
  return getTopics(disciplineId).map((t) => ({
    slug: t.slug,
    title: t.title,
    area: t.area,
    disciplineId: t.disciplineId,
    draft: Boolean(t.draft),
    keywords: t.keywords ?? [],
  }));
}
