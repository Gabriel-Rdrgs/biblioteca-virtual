"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, ChevronRight, CircleDot, PenLine } from "lucide-react";
import { dayKey } from "@/lib/domain/study-stats";
import { loadPlan } from "@/lib/home-storage";
import { loadAllTopicProgress, type TopicProgress } from "@/lib/topic-progress";
import { cn } from "@/lib/utils";

/**
 * A lista de tópicos de uma matéria, com o estado de cada um neste
 * aparelho: não começado, em andamento, concluído (e quando é a próxima
 * revisão). O estado só aparece depois de montar.
 */

export interface TopicRow {
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  readonly draft: boolean;
}

function shortDate(key: string): string {
  const [, m, d] = key.split("-");
  return `${d}/${m}`;
}

export function TopicList({ topics }: { topics: readonly TopicRow[] }) {
  const [progress, setProgress] = useState<Record<string, TopicProgress> | null>(null);
  const [nextReview, setNextReview] = useState<Record<string, string>>({});

  useEffect(() => {
    setProgress(loadAllTopicProgress());
    const today = dayKey(new Date());
    const next: Record<string, string> = {};
    for (const item of loadPlan()) {
      if (!item.topic || item.done || item.date < today) continue;
      if (!next[item.topic] || item.date < next[item.topic]!) next[item.topic] = item.date;
    }
    setNextReview(next);
  }, []);

  return (
    <ul className="divide-line divide-y">
      {topics.map((topic) => {
        const p = progress?.[topic.slug];
        const state = p?.run ? "andamento" : p?.completedAt ? "concluido" : "novo";
        const review = nextReview[topic.slug];
        return (
          <li key={topic.slug}>
            <Link
              href={`/topicos/${topic.slug}`}
              className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-3"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full",
                  state === "concluido"
                    ? "bg-sage-soft text-sage"
                    : state === "andamento"
                      ? "bg-gold text-[#241703]"
                      : "bg-surface-sunken text-ink-faint",
                )}
              >
                {state === "concluido" ? (
                  <Check className="size-4" />
                ) : (
                  <CircleDot className="size-4" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.95rem] font-medium">{topic.title}</span>
                <span className="text-ink-faint block truncate text-xs">
                  {topic.area}
                  {state === "andamento" ? " · em andamento" : ""}
                  {state === "concluido" && p?.completedAt
                    ? ` · concluído em ${shortDate(dayKey(p.completedAt))}`
                    : ""}
                  {review ? ` · revisão ${shortDate(review)}` : ""}
                </span>
              </span>
              {topic.draft ? (
                <PenLine
                  className="text-ink-faint size-3.5 shrink-0"
                  aria-label="Resumo em construção"
                />
              ) : null}
              <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
