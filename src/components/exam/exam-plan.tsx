"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpenText, CalendarCheck, CalendarPlus, Flag, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dayKey } from "@/lib/domain/study-stats";
import { examPlan, type PlanTaskKind } from "@/lib/domain/study-plan";
import { addToPlan, loadPlan, type PlanItem, type PlanKind } from "@/lib/home-storage";
import { cn } from "@/lib/utils";

/**
 * "Plano até a prova": o que cai, dia a dia, até a véspera — e um botão que
 * põe tudo nas revisões programadas da página inicial. Depende de hoje,
 * então só aparece depois de montar.
 */

const ICONS: Record<PlanTaskKind, typeof BookOpenText> = {
  estudo: BookOpenText,
  revisao: Repeat,
  vespera: Flag,
};

const KINDS: Record<PlanTaskKind, PlanKind> = {
  estudo: "roteiro",
  revisao: "revisao",
  vespera: "questoes",
};

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

function label(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
  return `${WEEKDAYS[date.getDay()]}, ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
}

export function ExamPlan({
  examId,
  examLabel,
  examDate,
  topics,
  lineTopics = [],
}: {
  examId: string;
  examLabel: string;
  examDate: string;
  topics: readonly string[];
  /** Os tópicos de estudo de cada linha do que cai, na mesma ordem. */
  lineTopics?: readonly (readonly string[])[];
}) {
  const [today, setToday] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const days = today ? examPlan({ examId, examLabel, examDate, topics, today }) : [];
  const ids = days.flatMap((day) => day.tasks.map((t) => t.id));

  useEffect(() => {
    setToday(dayKey(new Date()));
  }, []);

  useEffect(() => {
    if (ids.length === 0) return;
    const saved = new Set(loadPlan().map((p) => p.id));
    setAdded(ids.every((id) => saved.has(id)));
    // `ids` muda junto com `today`; comparar a lista inteira a cada desenho
    // seria refazer a leitura do armazenamento à toa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today]);

  if (!today || days.length === 0) return null;

  function schedule() {
    const items: PlanItem[] = days.flatMap((day) =>
      day.tasks.map((task) => {
        // "prova-<id>-<linha>-estudo": a linha diz que tópicos a tarefa percorre.
        const line = Number(/-(\d+)-(?:estudo|revisao)$/.exec(task.id)?.[1]);
        const slugs = Number.isFinite(line) ? (lineTopics[line] ?? []) : [];
        return {
          id: task.id,
          date: day.date,
          time: "19:00",
          title: task.title.slice(0, 120),
          kind: KINDS[task.kind],
          done: false,
          ...(slugs.length ? { topics: slugs } : {}),
        };
      }),
    );
    addToPlan(items);
    setAdded(true);
  }

  const studyDays = days.length;

  return (
    <section aria-labelledby="plano-titulo" className="glass rounded-hero p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="plano-titulo" className="text-lg font-semibold">
            Plano até a prova
          </h2>
          <p className="text-ink-muted mt-0.5 text-sm leading-relaxed text-pretty">
            {topics.length} {topics.length === 1 ? "assunto" : "assuntos"} em {studyDays}{" "}
            {studyDays === 1 ? "dia" : "dias"}: cada um estudado uma vez e revisto no meio do
            caminho, e a véspera só de revisão.
          </p>
        </div>
        {added ? (
          <Link
            href="/"
            className="bg-sage-soft text-sage inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium"
          >
            <CalendarCheck className="size-4" aria-hidden="true" />
            Na sua agenda da home
          </Link>
        ) : (
          <Button size="sm" onClick={schedule}>
            <CalendarPlus className="size-4" aria-hidden="true" />
            Pôr nas revisões programadas
          </Button>
        )}
      </div>

      <ol className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {days.map((day) => (
          <li key={day.date}>
            <p
              className={cn(
                "text-ink-faint font-mono text-xs",
                day.date === today && "text-ink font-medium",
              )}
            >
              {day.date === today ? "hoje" : label(day.date)}
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {day.tasks.map((task) => {
                const Icon = ICONS[task.kind];
                return (
                  <li key={task.id} className="flex gap-2 text-sm leading-snug">
                    <Icon
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        task.kind === "vespera" ? "text-accent" : "text-ink-faint",
                      )}
                      aria-hidden="true"
                    />
                    <span className={cn(task.kind === "revisao" && "text-ink-muted")}>
                      {task.title}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
