"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { Microscope, type MicroscopeField } from "@/components/histologia/microscope";
import { randomField, scaleKnown, type HistologySlide } from "@/lib/domain/histology";
import { recordAnswer } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * "Que tecido é esse?": um campo sorteado de uma lâmina sorteada, num
 * aumento sorteado, sem nome e sem poder mexer. Quatro opções — as erradas
 * puxadas do mesmo grupo quando dá, porque a pegadinha mora entre parecidos
 * (esquelético × cardíaco × liso). Depois da resposta, a lâmina se solta
 * para você explorar o que viu.
 */

type Slide = Pick<
  HistologySlide,
  "slug" | "title" | "organ" | "category" | "width" | "height" | "mpp" | "tissuePoints" | "recognize"
>;

interface Round {
  readonly slide: Slide;
  readonly field: MicroscopeField;
  readonly options: readonly Slide[];
}

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

function makeRound(slides: readonly Slide[], previous?: string): Round {
  const pool = slides.filter((s) => s.slug !== previous);
  const slide = pool[Math.floor(Math.random() * pool.length)] ?? slides[0]!;
  const same = shuffle(slides.filter((s) => s.slug !== slide.slug && s.category === slide.category));
  const other = shuffle(slides.filter((s) => s.slug !== slide.slug && s.category !== slide.category));
  const options = shuffle([slide, ...[...same, ...other].slice(0, 3)]);
  return { slide, field: randomField(slide), options };
}

export function TissueQuiz({ slides }: { slides: readonly Slide[] }) {
  const [round, setRound] = useState<Round | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  // Sorteia no cliente: no servidor, o sorteio não bateria com o do navegador.
  useEffect(() => setRound(makeRound(slides)), [slides]);

  const answered = picked !== null;
  const right = answered && picked === round?.slide.slug;

  function answer(slug: string) {
    if (!round || answered) return;
    setPicked(slug);
    const ok = slug === round.slide.slug;
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    recordAnswer({
      mode: "histologia",
      ref: `histologia:${round.slide.slug}`,
      ok,
      group: "histologia",
      groupLabel: "Histologia",
      axis: `histologia:${round.slide.slug}`,
      axisLabel: round.slide.title,
    });
  }

  function next() {
    setPicked(null);
    setRound((r) => makeRound(slides, r?.slide.slug));
  }

  const percent = useMemo(
    () => (score.total ? Math.round((score.right / score.total) * 100) : 0),
    [score],
  );

  if (!round) return <div className="min-h-[60vh]" aria-hidden="true" />;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <Microscope
          key={round.slide.slug}
          slug={round.slide.slug}
          width={round.slide.width}
          height={round.slide.height}
          mpp={round.slide.mpp}
          field={round.field}
          locked={!answered}
          className="h-[60vh] min-h-[400px]"
        />
        <p className="text-ink-faint mt-2 text-xs">
          {answered
            ? "A lâmina está solta: explore o que você viu."
            : `Campo sorteado${scaleKnown(round.slide.mpp) ? ` a ≈ ${round.field.magnification}×` : ""}. Sem mexer: reconheça pelo que está na tela.`}
        </p>
      </div>

      <aside className="space-y-4">
        <div className="glass rounded-panel p-5">
          <p className="text-ink-faint text-sm">
            {score.total ? `${score.right} de ${score.total} · ${percent}%` : "Primeiro campo"}
          </p>
          <h2 className="mt-1 text-xl font-medium">Que tecido é esse?</h2>
          <ul className="mt-4 space-y-2">
            {round.options.map((option) => {
              const isAnswer = option.slug === round.slide.slug;
              const chosen = option.slug === picked;
              return (
                <li key={option.slug}>
                  <button
                    type="button"
                    disabled={answered}
                    onClick={() => answer(option.slug)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                      !answered && "border-line hover:bg-surface-sunken",
                      answered && isAnswer && "border-sage bg-sage-soft",
                      answered && chosen && !isAnswer && "border-danger bg-danger-soft",
                      answered && !isAnswer && !chosen && "border-line opacity-50",
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{option.title}</span>
                      {answered ? (
                        <span className="text-ink-faint block text-xs">{option.organ}</span>
                      ) : null}
                    </span>
                    {answered && isAnswer ? <Check className="text-sage size-4" aria-hidden="true" /> : null}
                    {answered && chosen && !isAnswer ? (
                      <X className="text-danger size-4" aria-hidden="true" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {answered ? (
          <div className={cn("rounded-panel p-5", right ? "bg-sage-soft" : "bg-night text-white")}>
            <p className={cn("text-sm font-semibold", right ? "text-sage" : "text-gold")}>
              {right ? "Isso." : `Era ${round.slide.title.toLowerCase()}.`}
            </p>
            <p className="mt-1 text-sm leading-relaxed">{round.slide.recognize}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={next}
                className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
              >
                Próximo campo
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <Link
                href={`/histologia/${round.slide.slug}`}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm",
                  right ? "hover:bg-white/60" : "text-white/80 hover:text-white",
                )}
              >
                Estudar a lâmina
              </Link>
            </div>
          </div>
        ) : null}

        {score.total > 0 ? (
          <button
            type="button"
            onClick={() => {
              setScore({ right: 0, total: 0 });
              next();
            }}
            className="text-ink-muted hover:text-ink inline-flex items-center gap-1.5 text-sm"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Zerar o placar
          </button>
        ) : null}
      </aside>
    </div>
  );
}
