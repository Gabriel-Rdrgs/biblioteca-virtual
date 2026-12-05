"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Eye, RotateCcw, X } from "lucide-react";
import type {
  MicroscopeField,
  MicroscopeMarker,
  MicroscopeRegion,
} from "@/components/histologia/microscope";
import {
  arrowField,
  structureAnswer,
  type HistologySlide,
  type SlideStructure,
} from "@/lib/domain/histology";
import { checkAnswer, type Verdict } from "@/lib/domain/typed-answer";
import { recordAnswer } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * "Nomeie a estrutura": a seta aponta, a pessoa escreve o nome.
 *
 * A lógica (ordem sorteada, correção tolerante a acento e erro de digitação,
 * placar, registro no histórico) fica no hook; o painel é só a cara. A
 * página de uma lâmina e o treino com todas as lâminas usam os dois.
 */

export type DrillSlide = Pick<HistologySlide, "slug" | "title" | "width" | "height" | "mpp">;

export interface DrillItem {
  readonly slide: DrillSlide;
  readonly structure: SlideStructure;
}

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function useStructureDrill(items: readonly DrillItem[]) {
  const [order, setOrder] = useState<readonly DrillItem[]>([]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  // Sorteia no cliente: no servidor, o sorteio não bateria com o do navegador.
  useEffect(() => {
    setOrder(shuffle(items));
    setIndex(0);
    setTyped("");
    setVerdict(null);
    setScore({ right: 0, total: 0 });
  }, [items]);

  const current = order[index] ?? null;
  const finished = order.length > 0 && index >= order.length;

  const field = useMemo<MicroscopeField | null>(
    () => (current ? arrowField(current.slide, current.structure) : null),
    [current],
  );

  const markers = useMemo<readonly MicroscopeMarker[]>(
    () =>
      current
        ? [
            {
              id: current.structure.id,
              x: current.structure.x,
              y: current.structure.y,
              // Com contorno, o nome vai na região; sem, na seta.
              label: verdict && !current.structure.pieces.length ? current.structure.name : null,
              active: true,
            },
          ]
        : [],
    [current, verdict],
  );

  // Depois da resposta, a estrutura inteira acende: o tamanho e a forma
  // também ensinam.
  const regions = useMemo<readonly MicroscopeRegion[]>(
    () =>
      verdict && current?.structure.pieces.length
        ? [
            {
              id: current.structure.id,
              pieces: current.structure.pieces,
              anchor: [current.structure.x, current.structure.y] as const,
              tone: "ativa",
              label: current.structure.name,
            },
          ]
        : [],
    [current, verdict],
  );

  function grade(result: Verdict) {
    if (!current || verdict) return;
    setVerdict(result);
    const ok = result !== "errado";
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    recordAnswer({
      mode: "histologia",
      ref: `histologia:${current.slide.slug}:${current.structure.id}`,
      ok,
      group: "histologia",
      groupLabel: "Histologia",
      axis: `histologia:${current.slide.slug}`,
      axisLabel: current.slide.title,
    });
  }

  return {
    current,
    index,
    count: order.length,
    finished,
    field,
    markers,
    regions,
    typed,
    setTyped,
    verdict,
    score,
    submit: () => grade(checkAnswer(typed, current ? structureAnswer(current.structure) : "")),
    giveUp: () => grade("errado"),
    next: () => {
      setIndex((i) => i + 1);
      setTyped("");
      setVerdict(null);
    },
    restart: () => {
      setOrder(shuffle(items));
      setIndex(0);
      setTyped("");
      setVerdict(null);
      setScore({ right: 0, total: 0 });
    },
  };
}

export type StructureDrill = ReturnType<typeof useStructureDrill>;

const VERDICT_TEXT: Record<Verdict, string> = {
  certo: "Isso.",
  quase: "Quase — confira a grafia.",
  errado: "Não era essa.",
};

/** O painel do treino: a pergunta, o campo de resposta, a correção e o placar. */
export function DrillPanel({
  drill,
  showSlide = false,
}: {
  drill: StructureDrill;
  /** No treino com todas as lâminas, dizer de que lâmina é o campo. */
  showSlide?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { current, verdict, score } = drill;

  // O foco anda junto: no campo para responder, no "Próxima" depois.
  useEffect(() => {
    if (verdict) nextButton.current?.focus();
    else input.current?.focus({ preventScroll: true });
  }, [verdict, current]);

  if (drill.finished) {
    const percent = score.total ? Math.round((score.right / score.total) * 100) : 0;
    return (
      <div className="space-y-3">
        <p className="text-ink-faint text-sm">Fim da rodada</p>
        <p className="text-2xl font-medium">
          {score.right} de {score.total} <span className="text-ink-faint text-lg">· {percent}%</span>
        </p>
        <button
          type="button"
          onClick={drill.restart}
          className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Treinar de novo
        </button>
      </div>
    );
  }

  if (!current) return <div className="min-h-40" aria-hidden="true" />;

  return (
    <div>
      <p className="text-ink-faint text-sm">
        {drill.index + 1} de {drill.count}
        {score.total ? ` · ${score.right} ${score.right === 1 ? "certa" : "certas"}` : ""}
        {/* O nome da lâmina entregaria a resposta: só depois da correção. */}
        {showSlide && verdict ? ` · ${current.slide.title}` : ""}
      </p>
      <h3 className="mt-1 text-lg font-medium">Que estrutura a seta aponta?</h3>

      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (verdict) drill.next();
          else if (drill.typed.trim()) drill.submit();
        }}
      >
        <input
          ref={input}
          value={drill.typed}
          onChange={(e) => drill.setTyped(e.target.value)}
          disabled={Boolean(verdict)}
          placeholder="Escreva o nome"
          aria-label="Nome da estrutura"
          autoComplete="off"
          className="border-line bg-surface min-h-11 min-w-0 flex-1 rounded-xl border px-3 text-sm disabled:opacity-70"
        />
        {verdict ? null : (
          <button
            type="submit"
            disabled={!drill.typed.trim()}
            className="btn-gold min-h-11 rounded-xl px-4 text-sm font-medium disabled:opacity-50"
          >
            Conferir
          </button>
        )}
      </form>

      {verdict ? (
        <div
          className={cn(
            "mt-3 rounded-xl p-4",
            verdict === "errado" ? "bg-night text-white" : "bg-sage-soft",
          )}
        >
          <p
            className={cn(
              "flex items-center gap-1.5 text-sm font-semibold",
              verdict === "errado" ? "text-gold" : "text-sage",
            )}
          >
            {verdict === "errado" ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Check className="size-4" aria-hidden="true" />
            )}
            {VERDICT_TEXT[verdict]}
          </p>
          <p className="mt-1 font-medium">{current.structure.name}</p>
          <p className={cn("mt-0.5 text-sm", verdict === "errado" ? "text-white/80" : "text-ink-muted")}>
            {current.structure.description}
          </p>
          <button
            ref={nextButton}
            type="button"
            onClick={drill.next}
            className="btn-gold mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
          >
            {drill.index + 1 < drill.count ? "Próxima" : "Ver o resultado"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={drill.giveUp}
          className="text-ink-muted hover:text-ink mt-2 inline-flex items-center gap-1.5 text-sm"
        >
          <Eye className="size-4" aria-hidden="true" />
          Não sei — mostrar
        </button>
      )}
    </div>
  );
}
