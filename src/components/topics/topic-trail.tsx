"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BookOpenText,
  CalendarCheck,
  Check,
  Flag,
  Layers,
  ListChecks,
  Play,
  RotateCcw,
  SkipForward,
  type LucideIcon,
} from "lucide-react";
import { dayKey } from "@/lib/domain/study-stats";
import {
  currentStep,
  trailSteps,
  type TrailScope,
  type TrailStep,
  type TrailStepId,
} from "@/lib/domain/topic-trail";
import { addToPlan, loadPlan, savePlan, spacedReviews, type PlanItem } from "@/lib/home-storage";
import { loadStudyLog } from "@/lib/study-log";
import {
  completeRun,
  loadTopicProgress,
  markStep,
  startRun,
  type TopicProgress,
} from "@/lib/topic-progress";
import { cn } from "@/lib/utils";

/**
 * A trilha de um tópico, no topo da página: quatro passos na ordem em que
 * se aprende — ler o resumo, lembrar com os cartões, aplicar em questões
 * no estilo da prova — e concluir, que agenda as revisões D+1, D+7 e D+30
 * (cada uma volta para esta mesma trilha). Aberta por uma revisão da
 * agenda (`?revisao=<id>`), a volta conta como aquela revisão.
 */

export const TOPIC_READ_EVENT = "atlas:topico-lido";

export interface TrailDeck {
  readonly id: string;
  readonly title: string;
  readonly href: string;
}

const STEPS: Record<TrailStepId, { label: string; icon: LucideIcon }> = {
  resumo: { label: "Resumo", icon: BookOpenText },
  cartoes: { label: "Cartões", icon: Layers },
  questoes: { label: "Questões", icon: ListChecks },
  concluir: { label: "Concluir", icon: Flag },
};

function shortDate(key: string): string {
  const [, m, d] = key.split("-");
  return `${d}/${m}`;
}

export function TopicTrail({
  slug,
  title,
  scope,
  decks,
  questionsHref,
  practiceHref,
}: {
  slug: string;
  title: string;
  scope: TrailScope;
  decks: readonly TrailDeck[];
  /** As questões do banco no estilo da prova, quando o tópico tem. */
  questionsHref: string | null;
  /** O tema da prova prática, quando as questões são de lá. */
  practiceHref: string | null;
}) {
  const [progress, setProgress] = useState<TopicProgress | null>(null);
  const [steps, setSteps] = useState<TrailStep[]>([]);
  const [scheduled, setScheduled] = useState<PlanItem[]>([]);

  const refresh = useCallback(() => {
    const p = loadTopicProgress(slug);
    setProgress(p);
    setSteps(p.run ? trailSteps(scope, p.run, loadStudyLog().events) : []);
    const today = dayKey(new Date());
    setScheduled(loadPlan().filter((i) => i.topic === slug && !i.done && i.date >= today));
  }, [slug, scope]);

  useEffect(() => {
    // Aberta por uma revisão da agenda: esta volta é aquela revisão.
    const reviewOf = new URLSearchParams(window.location.search).get("revisao");
    const current = loadTopicProgress(slug);
    if (reviewOf && current.run?.reviewOf !== reviewOf) startRun(slug, reviewOf);
    refresh();
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    window.addEventListener(TOPIC_READ_EVENT, refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener(TOPIC_READ_EVENT, refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [slug, refresh]);

  if (!progress) return <div className="min-h-40 print:hidden" aria-hidden="true" />;

  const run = progress.run;
  const reviewing = Boolean(run?.reviewOf);

  function begin() {
    startRun(slug);
    refresh();
  }

  function mark(step: TrailStepId) {
    markStep(slug, step);
    refresh();
  }

  function finish() {
    if (!run) return;
    if (run.reviewOf) {
      const id = run.reviewOf;
      savePlan(loadPlan().map((p) => (p.id === id ? { ...p, done: true } : p)));
    } else {
      addToPlan(spacedReviews(title, dayKey(new Date()), "19:00", slug));
    }
    completeRun(slug);
    refresh();
  }

  // ---------- sem volta em curso: o convite, e o histórico
  if (!run) {
    return (
      <section
        aria-label="Trilha de estudo"
        className="bg-night rounded-panel flex flex-wrap items-center gap-5 p-5 text-white print:hidden"
      >
        <div className="min-w-0 flex-1">
          <p className="text-gold text-sm font-medium">Trilha de estudo</p>
          <p className="mt-1 text-lg">
            Resumo → cartões → questões no estilo da prova → revisões agendadas.
          </p>
          <p className="mt-1 text-sm text-white/60">
            {progress.completedAt
              ? `Concluída ${progress.completions === 1 ? "uma vez" : `${progress.completions} vezes`}, a última em ${shortDate(dayKey(progress.completedAt))}.`
              : "Leva de 20 a 40 minutos."}
            {scheduled[0] ? ` Próxima revisão: ${shortDate(scheduled[0].date)}.` : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={begin}
          className="btn-gold inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium"
        >
          {progress.completedAt ? (
            <RotateCcw className="size-4" aria-hidden="true" />
          ) : (
            <Play className="size-4" aria-hidden="true" />
          )}
          {progress.completedAt ? "Estudar de novo" : "Começar a trilha"}
        </button>
      </section>
    );
  }

  const now = currentStep(steps);

  return (
    <section aria-label="Trilha de estudo" className="glass rounded-panel p-4 sm:p-5 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium">
          {reviewing ? "Revisão agendada" : "Trilha de estudo"}
          <span className="text-ink-faint font-normal">
            {" "}
            · {steps.filter((s) => s.done).length} de {steps.length}
          </span>
        </p>
      </div>

      <ol className="mt-3 grid grid-cols-4 gap-1.5" aria-label="Passos">
        {steps.map((step, i) => {
          const meta = STEPS[step.id];
          const Icon = step.done ? Check : meta.icon;
          const on = step.id === now;
          return (
            <li
              key={step.id}
              aria-current={on ? "step" : undefined}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl px-1 py-2.5 text-center",
                on && "bg-night text-white",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-8 place-items-center rounded-full",
                  step.done
                    ? "bg-sage-soft text-sage"
                    : on
                      ? "bg-gold text-[#241703]"
                      : "bg-surface-sunken text-ink-faint",
                )}
              >
                <Icon className="size-4" />
              </span>
              <span className="text-xs font-medium">
                {i + 1}. {meta.label}
              </span>
              {step.target ? (
                <span className={cn("font-mono text-[0.7rem]", on ? "text-white/60" : "text-ink-faint")}>
                  {step.count}/{step.target}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="border-line mt-4 border-t pt-4">
        {now === "resumo" ? (
          <StepBody
            text="Leia o resumo abaixo até o fim — o passo se marca sozinho quando você chega lá."
            actions={
              <>
                <a href="#resumo" className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium">
                  Ler o resumo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <SkipButton onClick={() => mark("resumo")} label="Já li" />
              </>
            }
          />
        ) : now === "cartoes" ? (
          decks.length > 0 ? (
            <StepBody
              text={`Revise ${scope.cardTarget} cartões: vire, diga se sabia. Ao voltar, o passo já aparece feito.`}
              actions={
                <>
                  {decks.slice(0, 3).map((deck, i) => (
                    <Link
                      key={deck.id}
                      href={deck.href}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium",
                        i === 0 ? "btn-gold" : "bg-surface-sunken hover:bg-surface-sunken-2",
                      )}
                    >
                      <Layers className="size-4" aria-hidden="true" />
                      {deck.title}
                    </Link>
                  ))}
                  <SkipButton onClick={() => mark("cartoes")} label="Pular" />
                </>
              }
            />
          ) : (
            <StepBody
              text="Este tópico ainda não tem baralho: responda de cabeça as perguntas de revisão do resumo, abrindo cada uma só depois."
              actions={
                <>
                  <a href="#perguntas" className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium">
                    Ir às perguntas
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <SkipButton onClick={() => mark("cartoes")} label="Fiz" done />
                </>
              }
            />
          )
        ) : now === "questoes" ? (
          <StepBody
            text={
              questionsHref
                ? `Responda ${scope.questionTarget} questões no estilo da prova, corrigidas na hora.`
                : "Treine no formato da prova prática: a estação, as perguntas e as pegadinhas do tema."
            }
            actions={
              <>
                {questionsHref ? (
                  <Link href={questionsHref} className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium">
                    <ListChecks className="size-4" aria-hidden="true" />
                    Fazer as questões
                  </Link>
                ) : null}
                {practiceHref ? (
                  <Link
                    href={practiceHref}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium",
                      questionsHref ? "bg-surface-sunken hover:bg-surface-sunken-2" : "btn-gold",
                    )}
                  >
                    Prova prática do tema
                  </Link>
                ) : null}
                <SkipButton
                  onClick={() => mark("questoes")}
                  label={questionsHref ? "Pular" : "Fiz"}
                  done={!questionsHref}
                />
              </>
            }
          />
        ) : now === "concluir" ? (
          <StepBody
            text={
              reviewing
                ? "Fechar esta revisão. As próximas continuam na sua agenda."
                : "Concluir agenda as revisões de amanhã, daqui a uma semana e daqui a um mês — cada uma abre esta trilha."
            }
            actions={
              <button
                type="button"
                onClick={finish}
                className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
              >
                <CalendarCheck className="size-4" aria-hidden="true" />
                {reviewing ? "Concluir a revisão" : "Concluir e agendar revisões"}
              </button>
            }
          />
        ) : null}
      </div>
    </section>
  );
}

function StepBody({ text, actions }: { text: string; actions: ReactNode }) {
  return (
    <div>
      <p className="text-ink-muted text-sm leading-relaxed">{text}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">{actions}</div>
    </div>
  );
}

function SkipButton({ onClick, label, done = false }: { onClick: () => void; label: string; done?: boolean }) {
  const Icon = done ? Check : SkipForward;
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-ink-muted hover:text-ink inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm"
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </button>
  );
}
