"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  CalendarCheck,
  Check,
  Flag,
  Home,
  Layers,
  ListChecks,
  Microscope,
  type LucideIcon,
} from "lucide-react";
import { dayKey } from "@/lib/domain/study-stats";
import {
  currentStep,
  trailOrder,
  trailSteps,
  type TrailScope,
  type TrailStep,
  type TrailStepId,
} from "@/lib/domain/topic-trail";
import { addToPlan, loadPlan, savePlan, spacedReviews } from "@/lib/home-storage";
import { loadStudyLog, STUDY_EVENT } from "@/lib/study-log";
import {
  completeRun,
  loadTopicProgress,
  markRead,
  markSequenceDone,
  markStep,
  startRun,
  type TopicProgress,
} from "@/lib/topic-progress";
import { cn } from "@/lib/utils";

/**
 * A trilha de um tópico, conduzida dentro da página: um passo por vez na
 * tela — o resumo, os cartões ali mesmo, as questões ali mesmo — e por fim
 * concluir, que agenda as revisões (ou fecha a revisão que trouxe a pessoa
 * aqui) e, numa sequência de tópicos, leva ao próximo.
 *
 * Os passos se marcam sozinhos lendo o diário de estudo (cada resposta
 * avisa a página); "Próximo passo" também fecha o atual, para quem estudou
 * por outro caminho.
 */

/** Pedidos à trilha vindos de outras peças da página (quiz, leitura, impressão). */
export const TRAIL_EVENT = "atlas:trilha";
export const PRINT_EVENT = "atlas:imprimir-resumo";

export interface TrailContext {
  /** Revisão agendada que trouxe a pessoa (não reagenda nada). */
  readonly reviewOf?: string;
  /** Tarefa de estudo da agenda que trouxe a pessoa. */
  readonly taskOf?: string;
  /** Os tópicos da tarefa, em ordem, quando ela cobre vários. */
  readonly sequence?: readonly { readonly slug: string; readonly title: string }[];
}

const STEPS: Record<TrailStepId, { label: string; icon: LucideIcon }> = {
  resumo: { label: "Resumo", icon: BookOpenText },
  cartoes: { label: "Cartões", icon: Layers },
  questoes: { label: "Questões", icon: ListChecks },
  lamina: { label: "Lâmina", icon: Microscope },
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
  context,
  resumo,
  cards,
  questions,
  slide,
  side,
}: {
  slug: string;
  title: string;
  scope: TrailScope;
  context: TrailContext;
  resumo: ReactNode;
  cards: ReactNode;
  questions: ReactNode;
  /** O passo da lâmina (histologia): o microscópio no modo prova. */
  slide?: ReactNode;
  side: ReactNode;
}) {
  const ORDER = trailOrder(scope);
  const [progress, setProgress] = useState<TopicProgress | null>(null);
  const [steps, setSteps] = useState<TrailStep[]>([]);
  const [view, setView] = useState<TrailStepId>("resumo");
  const [finished, setFinished] = useState<{ reviews: string[]; done: string[] } | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const placed = useRef(false);

  const refresh = useCallback(() => {
    const p = loadTopicProgress(slug);
    setProgress(p);
    const next = p.run ? trailSteps(scope, p.run, loadStudyLog().events) : [];
    setSteps(next);
    return next;
  }, [slug, scope]);

  // Chegando: começa a volta (ou a da revisão/tarefa que trouxe a pessoa).
  useEffect(() => {
    const current = loadTopicProgress(slug);
    const sameContext =
      current.run?.reviewOf === context.reviewOf && current.run?.taskOf === context.taskOf;
    if (!current.run || !sameContext) {
      startRun(slug, {
        ...(context.reviewOf ? { reviewOf: context.reviewOf } : {}),
        ...(context.taskOf ? { taskOf: context.taskOf } : {}),
      });
    }
    const first = refresh();
    if (!placed.current) {
      placed.current = true;
      setView(currentStep(first) ?? "resumo");
    }
    const onPrint = () => {
      setView("resumo");
      window.setTimeout(() => {
        document.querySelectorAll<HTMLDetailsElement>(".summary-print details").forEach((d) => {
          d.open = true;
        });
        window.print();
      }, 350);
    };
    window.addEventListener(STUDY_EVENT, refresh);
    window.addEventListener(TRAIL_EVENT, refresh);
    window.addEventListener(PRINT_EVENT, onPrint);
    return () => {
      window.removeEventListener(STUDY_EVENT, refresh);
      window.removeEventListener(TRAIL_EVENT, refresh);
      window.removeEventListener(PRINT_EVENT, onPrint);
    };
  }, [slug, context.reviewOf, context.taskOf, refresh]);

  function go(step: TrailStepId) {
    setView(step);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /** "Próximo passo": fecha o atual (se ainda não fechou) e avança. */
  function advance() {
    const step = steps.find((s) => s.id === view);
    if (step && !step.done) {
      if (view === "resumo") markRead(slug);
      else markStep(slug, view);
    }
    refresh();
    const next = ORDER[ORDER.indexOf(view) + 1];
    if (next) go(next);
  }

  const sequence = context.sequence ?? [];
  const position = sequence.findIndex((s) => s.slug === slug);
  const nextTopic = position >= 0 ? sequence[position + 1] : undefined;
  const planId = context.reviewOf ?? context.taskOf;
  const param = context.reviewOf ? "revisao" : "tarefa";
  const nextHref =
    nextTopic && planId
      ? `/topicos/${nextTopic.slug}?seq=${sequence.map((s) => s.slug).join(",")}&${param}=${encodeURIComponent(planId)}`
      : null;

  function finish() {
    const today = dayKey(new Date());
    let reviews: string[] = [];
    let done: string[] = [];
    if (!context.reviewOf) {
      const items = spacedReviews(title, today, "19:00", slug);
      addToPlan(items);
      reviews = items.map((i) => i.date);
    }
    if (planId) {
      done = markSequenceDone(planId, slug);
      const all = sequence.length ? sequence.every((s) => done.includes(s.slug)) : true;
      if (all) savePlan(loadPlan().map((p) => (p.id === planId ? { ...p, done: true } : p)));
    }
    completeRun(slug);
    setFinished({ reviews, done });
    refresh();
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (!progress) return <div className="min-h-96 print:hidden" aria-hidden="true" />;

  const doneCount = steps.filter((s) => s.done).length;

  return (
    <div ref={top} className="scroll-mt-20">
      {/* ------------------------------------------------ a barra da trilha */}
      <section aria-label="Trilha de estudo" className="glass rounded-panel p-3 sm:p-4 print:hidden">
        {sequence.length > 1 ? (
          <div className="border-line mb-3 flex flex-wrap items-center gap-2 border-b pb-3 text-sm">
            <span className="text-ink-faint">
              {context.reviewOf ? "Revisão" : "Tarefa"} · tópico {position + 1} de {sequence.length}
            </span>
            <ol className="flex flex-wrap gap-1.5">
              {sequence.map((s, i) => (
                <li key={s.slug}>
                  <Link
                    href={`/topicos/${s.slug}?seq=${sequence.map((x) => x.slug).join(",")}&${param}=${encodeURIComponent(planId ?? "")}`}
                    aria-current={s.slug === slug ? "page" : undefined}
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-1 text-xs",
                      s.slug === slug ? "bg-primary text-on-primary" : "bg-surface-sunken text-ink-muted hover:text-ink",
                    )}
                  >
                    {i + 1}. {s.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        <ol className={cn("grid gap-1.5", ORDER.length === 5 ? "grid-cols-5" : "grid-cols-4")} aria-label="Passos">
          {ORDER.map((id, i) => {
            const meta = STEPS[id];
            const step = steps.find((s) => s.id === id);
            const Icon = step?.done ? Check : meta.icon;
            const on = id === view && !finished;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => {
                    // Depois de concluir, tocar num passo começa outra volta.
                    if (!progress.run) {
                      startRun(slug, {
                        ...(context.reviewOf ? { reviewOf: context.reviewOf } : {}),
                        ...(context.taskOf ? { taskOf: context.taskOf } : {}),
                      });
                      refresh();
                    }
                    setFinished(null);
                    go(id);
                  }}
                  aria-current={on ? "step" : undefined}
                  className={cn(
                    "flex w-full flex-col items-center gap-1.5 rounded-xl px-1 py-2.5 text-center transition-colors",
                    on ? "bg-night text-white" : "hover:bg-surface-sunken",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-8 place-items-center rounded-full",
                      step?.done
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
                  {step?.target ? (
                    <span className={cn("font-mono text-[0.7rem]", on ? "text-white/60" : "text-ink-faint")}>
                      {step.count}/{step.target}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="text-ink-faint mt-2 text-center text-xs">
          {doneCount} de {ORDER.length} passos
          {progress.completions ? ` · tópico concluído ${progress.completions}×` : ""}
        </p>
      </section>

      {/* ------------------------------------------------------ o passo */}
      <div className="mt-6">
        {finished ? (
          <div className="bg-night rounded-panel p-6 text-white sm:p-8">
            <p className="text-gold text-sm font-medium">Tópico concluído</p>
            <p className="mt-1 text-2xl">{title}</p>
            {finished.reviews.length ? (
              <p className="mt-3 flex items-center gap-2 text-sm text-white/75">
                <CalendarCheck className="size-4" aria-hidden="true" />
                Revisões agendadas: {finished.reviews.map(shortDate).join(", ")} — cada uma volta para
                esta trilha.
              </p>
            ) : (
              <p className="mt-3 text-sm text-white/75">Revisão feita. As próximas seguem na sua agenda.</p>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              {nextHref && nextTopic ? (
                <Link href={nextHref} className="btn-gold inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium">
                  Próximo tópico: {nextTopic.title}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : null}
              <Link
                href="/"
                className={cn(
                  "inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium",
                  nextHref ? "bg-white/10 hover:bg-white/15" : "btn-gold",
                )}
              >
                <Home className="size-4" aria-hidden="true" />
                Voltar para a agenda
              </Link>
            </div>
          </div>
        ) : view === "resumo" ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] print:block">
            <div className="min-w-0">{resumo}</div>
            <div className="print:hidden">{side}</div>
          </div>
        ) : view === "cartoes" ? (
          cards
        ) : view === "questoes" ? (
          questions
        ) : view === "lamina" ? (
          slide
        ) : (
          <div className="glass rounded-panel p-6 sm:p-8">
            <p className="text-xl font-medium">Fechar o tópico</p>
            <ul className="text-ink-muted mt-3 space-y-1.5 text-sm">
              {steps
                .filter((s) => s.id !== "concluir")
                .map((s) => (
                  <li key={s.id} className="flex items-center gap-2">
                    {s.done ? (
                      <Check className="text-sage size-4" aria-hidden="true" />
                    ) : (
                      <span className="border-line-strong size-4 rounded-full border-2" aria-hidden="true" />
                    )}
                    {STEPS[s.id].label}
                    {s.target ? ` (${s.count}/${s.target})` : ""}
                  </li>
                ))}
            </ul>
            <p className="text-ink-muted mt-4 text-sm leading-relaxed">
              {context.reviewOf
                ? "Concluir fecha esta revisão na sua agenda."
                : "Concluir agenda as revisões de amanhã, daqui a uma semana e daqui a um mês — cada uma abre esta trilha."}
            </p>
            <button
              type="button"
              onClick={finish}
              className="btn-gold mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium"
            >
              <CalendarCheck className="size-4" aria-hidden="true" />
              {context.reviewOf ? "Concluir a revisão" : "Concluir e agendar revisões"}
            </button>
          </div>
        )}

        {!finished && view !== "concluir" ? (
          <div className="border-line mt-8 flex items-center justify-between gap-3 border-t pt-5 print:hidden">
            {view !== "resumo" ? (
              <button
                type="button"
                onClick={() => go(ORDER[ORDER.indexOf(view) - 1] ?? "resumo")}
                className="text-ink-muted hover:text-ink inline-flex min-h-11 items-center gap-1.5 text-sm"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {STEPS[ORDER[ORDER.indexOf(view) - 1] ?? "resumo"].label}
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={advance}
              className="btn-gold inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium"
            >
              Próximo passo: {STEPS[ORDER[ORDER.indexOf(view) + 1] ?? "concluir"].label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
