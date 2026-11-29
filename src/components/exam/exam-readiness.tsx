"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Gauge } from "lucide-react";
import { cardStatus } from "@/lib/domain/flashcard-review";
import { examReadiness, type Advice, type Level, type Readiness } from "@/lib/domain/readiness";
import { loadAllReviews } from "@/lib/flashcard-storage";
import { loadFocus, totalsByDiscipline } from "@/lib/focus";
import { loadPlan } from "@/lib/home-storage";
import { loadStudyLog } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * "Como estou para esta prova": lê do aparelho o que você respondeu, os
 * cartões, o plano e as horas de foco da matéria, e devolve um semáforo
 * com o próximo passo (domain/readiness).
 */

export interface ReadinessScope {
  readonly examId: string;
  readonly disciplineId: string;
  readonly daysLeft: number;
  readonly areaIds: readonly string[];
  /** Objetivas no banco para essas áreas. */
  readonly totalQuestions: number;
  readonly axisLabels: Readonly<Record<string, string>>;
  readonly decks: readonly { readonly id: string; readonly cardIds: readonly string[] }[];
}

const LEVEL_STYLE: Record<Level, { ring: string; chip: string; label: string }> = {
  verde: { ring: "var(--sage)", chip: "bg-sage-soft text-sage", label: "No caminho" },
  amarelo: { ring: "var(--gold-deep)", chip: "bg-accent-soft text-accent", label: "Atenção" },
  vermelho: { ring: "var(--danger)", chip: "bg-danger-soft text-danger", label: "Corra" },
};

function compute(scope: ReadinessScope): Readiness {
  const now = new Date();
  const areas = new Set(scope.areaIds);

  let answered = 0;
  let correct = 0;
  const distinct = new Set<string>();
  const axes = new Map<string, { answered: number; correct: number; label: string }>();
  for (const e of loadStudyLog().events) {
    if ((e.mode !== "rapido" && e.mode !== "simulado") || !e.group || !areas.has(e.group)) continue;
    answered++;
    if (e.ok) correct++;
    distinct.add(e.ref);
    if (e.axis) {
      const a = axes.get(e.axis) ?? {
        answered: 0,
        correct: 0,
        label: scope.axisLabels[e.axis] ?? e.axisLabel ?? e.axis,
      };
      a.answered++;
      if (e.ok) a.correct++;
      axes.set(e.axis, a);
    }
  }

  const reviews = loadAllReviews();
  let total = 0;
  let mastered = 0;
  let due = 0;
  for (const deck of scope.decks) {
    const states = reviews[deck.id] ?? {};
    for (const id of deck.cardIds) {
      total++;
      const status = cardStatus(states[id], now);
      if (status === "dominado") mastered++;
      else if (status === "revisar") due++;
    }
  }

  const prefix = `prova-${scope.examId}-`;
  const planItems = loadPlan().filter((p) => p.id.startsWith(prefix));

  return examReadiness({
    daysLeft: scope.daysLeft,
    questions: { answered, correct, distinct: distinct.size, total: scope.totalQuestions },
    axes: [...axes.entries()].map(([id, a]) => ({ id, ...a })),
    cards: { total, mastered, due },
    plan: { total: planItems.length, done: planItems.filter((p) => p.done).length },
    focusSeconds: totalsByDiscipline(loadFocus(), now.getTime(), 14)[scope.disciplineId] ?? 0,
  });
}

function adviceHref(advice: Advice, scope: ReadinessScope): string | null {
  switch (advice.kind) {
    case "eixo":
      return advice.axisId ? `/estudar/rapido?eixos=${advice.axisId}&n=10` : null;
    case "cartoes":
      return "/estudar/agora";
    case "questoes":
      return scope.areaIds.length ? `/estudar/rapido?areas=${scope.areaIds.join(",")}&n=20` : null;
    case "plano":
      return "#plano";
    case "foco":
      return "/#foco";
    default:
      return null;
  }
}

export function ExamReadiness({ scope }: { scope: ReadinessScope }) {
  const [result, setResult] = useState<Readiness | null>(null);

  useEffect(() => {
    setResult(compute(scope));
    // Volta de um treino em outra aba: lê de novo.
    const onVisible = () => {
      if (document.visibilityState === "visible") setResult(compute(scope));
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [scope]);

  if (!result) return <div className="min-h-48" aria-hidden="true" />;

  const style = LEVEL_STYLE[result.level];
  const ring = 2 * Math.PI * 42;

  return (
    <section aria-labelledby="prontidao" className="glass rounded-hero p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-5">
        <div className="relative size-24 shrink-0">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" stroke="var(--surface-sunken-2)" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
              stroke={style.ring}
              strokeDasharray={ring}
              strokeDashoffset={ring * (1 - result.score / 100)}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-2xl font-light tabular-nums">
            {result.score}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="prontidao" className="flex flex-wrap items-center gap-2 text-lg font-semibold">
            <Gauge className="size-5" aria-hidden="true" />
            Como estou para a prova
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", style.chip)}>
              {style.label}
            </span>
          </h2>
          <p className="text-ink-muted mt-1 text-sm">{result.headline}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <ul className="space-y-3" aria-label="Os sinais">
          {result.signals.map((signal) => (
            <li key={signal.key}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span>{signal.label}</span>
                <span className="text-ink-muted text-xs">{signal.detail}</span>
              </div>
              <span className="bg-surface-sunken mt-1 block h-2 overflow-hidden rounded-full">
                {signal.value !== null ? (
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${Math.max(signal.value * 100, 2)}%`,
                      background:
                        signal.value >= 0.7
                          ? "var(--sage)"
                          : signal.value >= 0.45
                            ? "var(--gold-deep)"
                            : "var(--danger)",
                    }}
                  />
                ) : null}
              </span>
            </li>
          ))}
        </ul>

        <div>
          <h3 className="text-sm font-semibold">O que fazer agora</h3>
          <ul className="mt-2 space-y-2">
            {result.advice.map((advice, i) => {
              const href = adviceHref(advice, scope);
              const body = (
                <>
                  <span className="min-w-0 flex-1">{advice.text}</span>
                  {href ? (
                    <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                  ) : null}
                </>
              );
              const cls =
                "bg-surface-sunken flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm";
              return (
                <li key={`${advice.kind}-${i}`}>
                  {href?.startsWith("#") ? (
                    // Âncora comum: troca de aba na mesma página (as abas ouvem o #).
                    <a href={href} className={cn(cls, "hover:bg-surface-sunken-2")}>
                      {body}
                    </a>
                  ) : href ? (
                    <Link href={href} className={cn(cls, "hover:bg-surface-sunken-2")}>
                      {body}
                    </Link>
                  ) : (
                    <p className={cls}>{body}</p>
                  )}
                </li>
              );
            })}
          </ul>
          {result.weakAxes.length > 2 ? (
            <p className="text-ink-faint mt-3 text-xs">
              Outros pontos fracos:{" "}
              {result.weakAxes
                .slice(2, 6)
                .map((a) => a.label)
                .join(", ")}
              .
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
