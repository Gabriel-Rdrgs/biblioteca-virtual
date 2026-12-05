"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Hand, RotateCcw, X } from "lucide-react";
import type { MicroscopeField, MicroscopeRegion } from "@/components/histologia/microscope";
import type { DrillSlide } from "@/components/histologia/structure-drill";
import {
  examField,
  missedStructures,
  tapVerdict,
  type SlideStructure,
} from "@/lib/domain/histology";
import { loadStudyLog, recordAnswer } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * O modo prova: "toque no perineuro". Os nomes somem; a pessoa procura a
 * estrutura na lâmina (pode mover e aproximar) e toca nela. A correção vem
 * na hora: acertou, a estrutura acende em verde; errou, o que ela tocou
 * acende em vermelho, com o nome, e a certa aparece em dourado.
 *
 * Cada resposta entra no histórico com a mesma referência do "Nomear"
 * (histologia:<lâmina>:<estrutura>): os dois treinos contam juntos para o
 * domínio, e o que foi errado da última vez volta no "Refazer as que errei".
 */

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

interface Answer {
  readonly ok: boolean;
  /** O que havia onde a pessoa tocou (null: nenhuma estrutura marcada). */
  readonly hit: string | null;
  /** Onde tocou, para o nome do erro ir em cima da peça tocada. */
  readonly at: readonly [number, number];
}

export function useStructureExam(slide: DrillSlide, structures: readonly SlideStructure[], active: boolean) {
  // Só entram as que têm contorno: sem contorno não há onde tocar.
  const pool = useMemo(() => structures.filter((s) => s.pieces.length), [structures]);
  const [order, setOrder] = useState<readonly SlideStructure[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [missed, setMissed] = useState<readonly string[]>([]);
  const [field, setField] = useState<MicroscopeField | null>(null);

  const start = (items: readonly SlideStructure[]) => {
    const next = shuffle(items);
    setOrder(next);
    setIndex(0);
    setAnswer(null);
    setScore({ right: 0, total: 0 });
    setField(next[0] ? examField(slide, next[0]) : null);
  };

  // Ao entrar no modo, sorteia; no cliente, para o sorteio não divergir do servidor.
  useEffect(() => {
    if (!active) return;
    setMissed([...missedStructures(loadStudyLog().events, slide.slug)]);
    start(pool);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, pool]);

  const current = order[index] ?? null;
  const finished = order.length > 0 && index >= order.length;

  function tap(x: number, y: number, tolerance: number) {
    if (!current || answer) return;
    const verdict = tapVerdict(current, pool, x, y, tolerance);
    setAnswer({ ...verdict, at: [x, y] });
    setScore((s) => ({ right: s.right + (verdict.ok ? 1 : 0), total: s.total + 1 }));
    setMissed((m) =>
      verdict.ok ? m.filter((id) => id !== current.id) : m.includes(current.id) ? m : [...m, current.id],
    );
    recordAnswer({
      mode: "histologia",
      ref: `histologia:${slide.slug}:${current.id}`,
      ok: verdict.ok,
      group: "histologia",
      groupLabel: "Histologia",
      axis: `histologia:${slide.slug}`,
      axisLabel: slide.title,
    });
  }

  // Depois da resposta: a certa acende (verde se acertou, dourada se não);
  // o toque errado em vermelho, com o nome do que era.
  const regions = useMemo<readonly MicroscopeRegion[]>(() => {
    if (!current || !answer) return [];
    const out: MicroscopeRegion[] = [];
    const wrong = !answer.ok && answer.hit ? pool.find((s) => s.id === answer.hit) : null;
    if (wrong) {
      out.push({
        id: `erro-${wrong.id}`,
        pieces: wrong.pieces,
        anchor: answer.at,
        tone: "ativa",
        label: `Você tocou: ${wrong.name}`,
        accent: "errado",
      });
    }
    out.push({
      id: current.id,
      pieces: current.pieces,
      anchor: answer.ok ? answer.at : [current.x, current.y],
      tone: "ativa",
      label: current.name,
      accent: answer.ok ? "certo" : undefined,
      dim: !wrong,
    });
    return out;
  }, [current, answer, pool]);

  return {
    current,
    index,
    count: order.length,
    finished,
    answer,
    score,
    missed,
    field,
    regions,
    tap,
    /** Leva a lâmina até a resposta certa (depois de errar). */
    showAnswer: () => {
      if (!current) return;
      const piece = current.pieces[0];
      if (!piece) return;
      setField({
        x: current.x / slide.width,
        y: current.y / slide.height,
        magnification: current.magnification,
      });
    },
    next: () => {
      const i = index + 1;
      setIndex(i);
      setAnswer(null);
      const s = order[i];
      if (s) setField(examField(slide, s));
    },
    restart: () => start(pool),
    retryMissed: () => start(pool.filter((s) => missed.includes(s.id))),
    nameOf: (id: string | null) => pool.find((s) => s.id === id)?.name ?? null,
  };
}

export type StructureExam = ReturnType<typeof useStructureExam>;

/** O painel do modo prova: o pedido, a correção e o placar. */
export function ExamPanel({ exam }: { exam: StructureExam }) {
  const nextButton = useRef<HTMLButtonElement>(null);
  const { current, answer, score } = exam;

  useEffect(() => {
    if (answer) nextButton.current?.focus({ preventScroll: true });
  }, [answer]);

  if (exam.finished) {
    const percent = score.total ? Math.round((score.right / score.total) * 100) : 0;
    return (
      <div className="space-y-3">
        <p className="text-ink-faint text-sm">Fim da prova</p>
        <p className="text-2xl font-medium">
          {score.right} de {score.total} <span className="text-ink-faint text-lg">· {percent}%</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {exam.missed.length ? (
            <button
              type="button"
              onClick={exam.retryMissed}
              className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Refazer as que errei ({exam.missed.length})
            </button>
          ) : null}
          <button
            type="button"
            onClick={exam.restart}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium",
              exam.missed.length ? "border-line hover:bg-surface-sunken border" : "btn-gold",
            )}
          >
            Fazer de novo
          </button>
        </div>
      </div>
    );
  }

  if (!current) return <div className="min-h-40" aria-hidden="true" />;

  const tapped = answer && !answer.ok ? exam.nameOf(answer.hit) : null;

  return (
    <div>
      <p className="text-ink-faint text-sm">
        {exam.index + 1} de {exam.count}
        {score.total ? ` · ${score.right} ${score.right === 1 ? "certa" : "certas"}` : ""}
      </p>
      <h3 className="mt-1 flex items-center gap-2 text-lg font-medium">
        <Hand className="text-gold-deep size-5 shrink-0" aria-hidden="true" />
        <span>
          Toque: <span className="font-semibold">{current.name}</span>
        </span>
      </h3>
      {answer ? null : (
        <p className="text-ink-muted mt-1 text-sm">
          Procure na lâmina — mova e aproxime à vontade — e toque na estrutura.
        </p>
      )}
      {!answer && exam.index === 0 && exam.missed.length ? (
        <button
          type="button"
          onClick={exam.retryMissed}
          className="text-ink-muted hover:text-ink mt-2 inline-flex items-center gap-1.5 text-sm underline-offset-2 hover:underline"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Só as que errei da última vez ({exam.missed.length})
        </button>
      ) : null}

      {answer ? (
        <div
          role="status"
          className={cn("mt-3 rounded-xl p-4", answer.ok ? "bg-sage-soft" : "bg-night text-white")}
        >
          <p
            className={cn(
              "flex items-center gap-1.5 text-sm font-semibold",
              answer.ok ? "text-sage" : "text-gold",
            )}
          >
            {answer.ok ? <Check className="size-4" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}
            {answer.ok ? "Isso." : tapped ? `Não: isso é ${tapped}.` : "Não: aí não há estrutura marcada."}
          </p>
          <p className="mt-1 font-medium">{current.name}</p>
          <p className={cn("mt-0.5 text-sm", answer.ok ? "text-ink-muted" : "text-white/80")}>
            {current.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {answer.ok ? null : (
              <button
                type="button"
                onClick={exam.showAnswer}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 px-4 text-sm font-medium hover:bg-white/10"
              >
                Ver onde fica
              </button>
            )}
            <button
              ref={nextButton}
              type="button"
              onClick={exam.next}
              className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
            >
              {exam.index + 1 < exam.count ? "Próxima" : "Ver o resultado"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
