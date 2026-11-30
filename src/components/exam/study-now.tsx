"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BookX,
  Check,
  CircleDashed,
  Layers,
  ListChecks,
  Repeat,
  SkipForward,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { unlockAmbient } from "@/lib/ambient";
import {
  buildSessionPlan,
  minutesOf,
  stepProgress,
  type SessionInput,
  type SessionStep,
  type StepKind,
} from "@/lib/domain/session-plan";
import { dayKey } from "@/lib/domain/study-stats";
import { loadAllReviews, loadOwnDecks } from "@/lib/flashcard-storage";
import { setFocus, startFocus, stopFocus, useFocus } from "@/lib/focus";
import { loadPlan, savePlan } from "@/lib/home-storage";
import { MY_ERRORS_DECK_ID } from "@/lib/my-errors";
import { loadErrorQueue, loadStudyLog } from "@/lib/study-log";
import { loadSession, saveSession, type StudyNowSession } from "@/lib/study-now";
import { cn } from "@/lib/utils";

/**
 * "Estudar agora": escolha o tempo, o Atlas monta a sessão (domain/
 * session-plan) e você segue os passos. Cada passo abre o modo de estudo
 * que já existe; ao voltar, o progresso é lido do diário de estudo, então
 * nada precisa ser marcado à mão — só as revisões agendadas, que não
 * acontecem dentro do app.
 */

export interface StudyNowDeck {
  readonly title: string;
  readonly href: string;
}

export interface StudyNowExam {
  readonly id: string;
  readonly label: string;
  readonly daysLeft: number;
  readonly areaIds: readonly string[];
}

const ICONS: Record<StepKind, LucideIcon> = {
  erros: BookX,
  cartoes: Layers,
  revisao: Repeat,
  questoes: ListChecks,
};

const CHOICES = [15, 30, 60] as const;

function gather(
  minutes: number,
  decks: Readonly<Record<string, StudyNowDeck>>,
  nextExam: StudyNowExam | undefined,
  fallbackAreaIds: readonly string[],
): SessionInput {
  const now = new Date();
  const iso = now.toISOString();
  const own = new Map(
    loadOwnDecks().map((d) => [`meu:${d.id}`, { title: d.title, href: `/flashcards/meus/${d.id}` }]),
  );
  const due: (SessionInput["dueDecks"][number] & { oldest: string })[] = [];
  for (const [deckId, cards] of Object.entries(loadAllReviews())) {
    const ref =
      decks[deckId] ??
      own.get(deckId) ??
      (deckId === MY_ERRORS_DECK_ID ? { title: "Meus erros", href: "/estudar/erros?modo=cartoes" } : undefined);
    if (!ref) continue;
    let count = 0;
    let oldest = iso;
    for (const state of Object.values(cards)) {
      if (state.due > iso) continue;
      count++;
      if (state.due < oldest) oldest = state.due;
    }
    if (count) due.push({ deckId, title: ref.title, href: ref.href, count, oldest });
  }
  due.sort((a, b) => a.oldest.localeCompare(b.oldest));

  const today = dayKey(now);
  return {
    minutes,
    dueDecks: due,
    errors: loadErrorQueue()
      .sort((a, b) => b.misses - a.misses)
      .map((e) => e.questionId),
    reviews: loadPlan()
      .filter((p) => p.date === today && !p.done)
      .map((p) => ({ id: p.id, title: p.title })),
    ...(nextExam
      ? { nextExam: { label: nextExam.label, areaIds: nextExam.areaIds, daysLeft: nextExam.daysLeft } }
      : {}),
    fallbackAreaIds,
  };
}

function StepRow({
  step,
  done,
  current,
  progress,
  onSkip,
  onMark,
}: {
  step: SessionStep;
  done: boolean;
  current: boolean;
  progress?: number;
  onSkip?: () => void;
  onMark?: () => void;
}) {
  const Icon = done ? Check : ICONS[step.kind];
  return (
    <li
      className={cn(
        "rounded-panel border p-4 transition-colors",
        current ? "bg-night border-transparent text-white" : "glass",
        done && "opacity-60",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full",
            current ? "bg-gold text-[#241703]" : done ? "bg-sage-soft text-sage" : "bg-surface-sunken",
          )}
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("font-medium", done && "line-through")}>{step.title}</p>
          <p className={cn("text-sm", current ? "text-white/70" : "text-ink-muted")}>
            {step.detail} · ~{Math.max(1, Math.round(step.seconds / 60))} min
          </p>
          {progress !== undefined && step.count > 1 ? (
            <div className="mt-2 flex items-center gap-2">
              <span
                className={cn(
                  "h-1.5 flex-1 overflow-hidden rounded-full",
                  current ? "bg-white/15" : "bg-surface-sunken-2",
                )}
              >
                <span
                  className="seg-on block h-full rounded-full"
                  style={{ width: `${(Math.min(progress, step.count) / step.count) * 100}%` }}
                />
              </span>
              <span className="font-mono text-xs tabular-nums">
                {Math.min(progress, step.count)}/{step.count}
              </span>
            </div>
          ) : null}
        </div>
      </div>
      {current ? (
        <div className="mt-3 flex flex-wrap gap-2 pl-12">
          {step.href ? (
            <Link
              href={step.href}
              className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
            >
              Abrir
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
          {onMark ? (
            <button
              type="button"
              onClick={onMark}
              className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
            >
              <Check className="size-4" aria-hidden="true" />
              Marcar como feita
            </button>
          ) : null}
          {onSkip ? (
            <button
              type="button"
              onClick={onSkip}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm text-white/70 hover:text-white"
            >
              <SkipForward className="size-4" aria-hidden="true" />
              Pular
            </button>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

export function StudyNow({
  decks,
  nextExam,
  fallbackAreaIds,
}: {
  decks: Readonly<Record<string, StudyNowDeck>>;
  nextExam?: StudyNowExam;
  fallbackAreaIds: readonly string[];
}) {
  // undefined: ainda lendo o aparelho; null: nenhuma sessão em curso.
  const [session, setSession] = useState<StudyNowSession | null | undefined>(undefined);
  const [minutes, setMinutes] = useState<number>(30);
  const [preview, setPreview] = useState<SessionStep[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const focus = useFocus();

  const refresh = useCallback(() => {
    const s = loadSession();
    setSession(s);
    if (s) {
      setProgress(
        stepProgress(s.steps, loadStudyLog().events, s.startedAt, new Set(s.manualDone)),
      );
    }
  }, []);

  // Ao voltar de um passo (outra página ou outra aba), relê o progresso.
  useEffect(() => {
    refresh();
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", refresh);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);

  useEffect(() => {
    if (session !== null) return;
    setPreview(buildSessionPlan(gather(minutes, decks, nextExam, fallbackAreaIds)));
  }, [session, minutes, decks, nextExam, fallbackAreaIds]);

  function update(next: StudyNowSession | null) {
    saveSession(next);
    setSession(next);
    if (next) {
      setProgress(
        stepProgress(next.steps, loadStudyLog().events, next.startedAt, new Set(next.manualDone)),
      );
    }
  }

  function start() {
    if (preview.length === 0) return;
    update({ startedAt: Date.now(), minutes, steps: preview, manualDone: [] });
    // A sessão é estudo: o modo foco liga junto (e o som, se estiver configurado).
    unlockAmbient();
    if (focus && !focus.run) {
      setFocus(startFocus({ ...focus, subject: focus.subject || "Estudar agora" }, Date.now()));
    }
  }

  function finish() {
    if (focus?.run) setFocus(stopFocus(focus, Date.now()));
    update(null);
  }

  function markDone(step: SessionStep) {
    if (!session) return;
    if (step.match.mode === "manual") {
      const planId = step.match.planId;
      savePlan(loadPlan().map((p) => (p.id === planId ? { ...p, done: true } : p)));
    }
    update({ ...session, manualDone: [...session.manualDone, step.id] });
  }

  /** Pular fecha o passo na sessão, sem dizer que a revisão foi feita. */
  function skip(step: SessionStep) {
    if (!session) return;
    update({ ...session, manualDone: [...session.manualDone, step.id] });
  }

  if (session === undefined) return <div className="min-h-64" aria-hidden="true" />;

  if (session === null) {
    return (
      <section aria-labelledby="agora-montar" className="space-y-5">
        <div className="glass rounded-hero p-5 sm:p-6">
          <h2 id="agora-montar" className="text-lg font-semibold">
            Quanto tempo você tem?
          </h2>
          <div role="radiogroup" aria-label="Tempo da sessão" className="mt-3 flex flex-wrap gap-2">
            {CHOICES.map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={minutes === m}
                onClick={() => setMinutes(m)}
                className={cn(
                  "min-h-11 rounded-full px-5 text-sm font-medium transition-colors",
                  minutes === m
                    ? "bg-primary text-on-primary"
                    : "bg-surface-sunken text-ink-muted hover:text-ink",
                )}
              >
                {m} min
              </button>
            ))}
          </div>

          {preview.length === 0 ? (
            <p className="text-ink-muted mt-5 text-sm leading-relaxed">
              Nada vencido, nenhum erro na fila e nenhuma revisão para hoje. Aproveite para{" "}
              <Link href="/flashcards" className="underline">
                começar um baralho novo
              </Link>{" "}
              ou{" "}
              <Link href="/estudar/rapido" className="underline">
                fazer uma rodada de questões
              </Link>
              .
            </p>
          ) : (
            <>
              <p className="text-ink-muted mt-5 text-sm">
                Sua sessão de ~{minutesOf(preview)} min, na ordem em que o esquecimento cobra:
              </p>
              <ol className="mt-3 space-y-2">
                {preview.map((step) => (
                  <StepRow key={step.id} step={step} done={false} current={false} />
                ))}
              </ol>
              <Button size="lg" className="mt-5" onClick={start}>
                <Sparkles className="size-4" aria-hidden="true" />
                Começar a sessão
              </Button>
              <p className="text-ink-faint mt-2 text-xs">
                O modo foco liga junto. Cada passo abre o modo de estudo; volte aqui ao terminar.
              </p>
            </>
          )}
        </div>
      </section>
    );
  }

  const isDone = (step: SessionStep) =>
    session.manualDone.includes(step.id) || (progress[step.id] ?? 0) >= step.count;
  const currentStep = session.steps.find((s) => !isDone(s));
  const doneCount = session.steps.filter(isDone).length;

  return (
    <section aria-labelledby="agora-sessao" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="agora-sessao" className="text-lg font-semibold">
          {currentStep ? `Passo ${doneCount + 1} de ${session.steps.length}` : "Sessão concluída"}
        </h2>
        <button
          type="button"
          onClick={finish}
          className="text-ink-muted hover:text-ink text-sm underline"
        >
          Encerrar sessão
        </button>
      </div>

      {!currentStep ? (
        <div className="glass rounded-hero flex flex-col items-center gap-3 p-8 text-center">
          <span className="bg-night text-gold grid size-14 place-items-center rounded-full">
            <Check className="size-7" aria-hidden="true" />
          </span>
          <p className="text-2xl font-medium">Tudo feito por hoje.</p>
          <p className="text-ink-muted max-w-md text-sm">
            Os passos da sessão estão fechados. Encerre para guardar o tempo do modo foco — ou
            continue estudando, se ainda tiver fôlego.
          </p>
          <Button onClick={finish}>Encerrar e salvar o tempo</Button>
        </div>
      ) : null}

      <ol className="space-y-2">
        {session.steps.map((step) => {
          const done = isDone(step);
          const current = step === currentStep;
          return (
            <StepRow
              key={step.id}
              step={step}
              done={done}
              current={current}
              progress={progress[step.id] ?? 0}
              {...(current ? { onSkip: () => skip(step) } : {})}
              {...(current && step.match.mode === "manual" ? { onMark: () => markDone(step) } : {})}
            />
          );
        })}
      </ol>

      {currentStep ? (
        <p className="text-ink-faint flex items-center gap-1.5 text-xs">
          <CircleDashed className="size-3.5" aria-hidden="true" />
          O progresso se atualiza sozinho quando você volta para esta página.
        </p>
      ) : null}
    </section>
  );
}
