"use client";

import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { RichText } from "@/components/flashcards/rich-text";
import { markStep } from "@/lib/topic-progress";
import { TRAIL_EVENT } from "./topic-trail";

/**
 * O passo dos cartões para um tópico que ainda não tem baralho (os temas
 * de embriologia e histologia): as perguntas de revisão do resumo, uma por
 * vez — pense, revele, diga se sabia. No fim, o passo se fecha sozinho e o
 * que você errou aparece para reler.
 */
export function KeyPointQuiz({
  slug,
  items,
}: {
  slug: string;
  items: readonly { readonly q: string; readonly a: string }[];
}) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [missed, setMissed] = useState<number[]>([]);
  const done = index >= items.length;
  const item = items[index];

  function grade(knew: boolean) {
    if (!knew) setMissed((m) => [...m, index]);
    setShown(false);
    const next = index + 1;
    setIndex(next);
    if (next >= items.length) {
      markStep(slug, "cartoes");
      window.dispatchEvent(new Event(TRAIL_EVENT));
    }
  }

  if (done) {
    return (
      <div className="glass rounded-panel p-6">
        <p className="text-xl font-medium">
          {items.length - missed.length} de {items.length} de cabeça.
        </p>
        {missed.length ? (
          <>
            <p className="text-ink-muted mt-1 text-sm">Releia as que escaparam:</p>
            <ul className="mt-3 space-y-2">
              {missed.map((i) => (
                <li key={i} className="bg-surface-sunken rounded-xl px-4 py-3">
                  <RichText text={items[i]?.q ?? ""} className="font-medium" />
                  <RichText text={items[i]?.a ?? ""} className="text-ink-muted mt-1 text-sm" />
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setMissed([]);
          }}
          className="text-ink-muted hover:text-ink mt-4 inline-flex items-center gap-1.5 text-sm"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          De novo
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-panel p-6">
      <p className="text-ink-faint font-mono text-xs">
        {index + 1} / {items.length}
      </p>
      <RichText text={item?.q ?? ""} className="mt-2 text-xl leading-snug font-medium" />
      {shown ? (
        <>
          <RichText text={item?.a ?? ""} className="text-ink-muted border-line mt-4 border-t pt-4 leading-relaxed" />
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => grade(false)}
              className="border-danger text-danger hover:bg-danger inline-flex min-h-12 items-center justify-center gap-2 rounded-full border font-semibold hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
              Não sabia
            </button>
            <button
              type="button"
              onClick={() => grade(true)}
              className="bg-ink text-canvas inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold"
            >
              <Check className="size-4" aria-hidden="true" />
              Sabia
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setShown(true)}
          className="btn-gold mt-6 inline-flex min-h-12 items-center rounded-xl px-5 text-sm font-medium"
        >
          Pensei — mostrar a resposta
        </button>
      )}
    </div>
  );
}
