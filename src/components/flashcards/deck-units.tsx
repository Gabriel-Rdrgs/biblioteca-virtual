"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, Images } from "lucide-react";
import { countDeck, type CardReview } from "@/lib/domain/flashcard-review";
import type { DeckSummary } from "@/lib/domain/flashcard-types";
import { loadAllReviews } from "@/lib/flashcard-storage";
import { cn } from "@/lib/utils";

/**
 * Baralhos em lista, do jeito que se escolhe um: o nome, o tamanho, quanto
 * já está dominado e quantos venceram — numa linha só. A descrição fica no
 * próprio baralho; aqui ela só faria a lista ficar três vezes mais longa.
 *
 * As unidades (a ordem do plano de ensino) se recolhem: aberta só a que tem
 * cartão vencido, ou a primeira. O progresso vem do aparelho, então aparece
 * depois de montar.
 */

export interface DeckUnitView {
  readonly title: string;
  readonly note?: string;
  readonly decks: readonly DeckSummary[];
}

export type Reviews = Record<string, Record<string, CardReview>>;

export function useReviews(): Reviews | null {
  const [reviews, setReviews] = useState<Reviews | null>(null);
  useEffect(() => setReviews(loadAllReviews()), []);
  return reviews;
}

export interface DeckStats {
  readonly total: number;
  readonly due: number;
  readonly mastered: number;
  readonly started: boolean;
}

export function deckStats(deck: DeckSummary, reviews: Reviews | null): DeckStats | null {
  if (!reviews) return null;
  const c = countDeck(deck.cardIds, reviews[deck.id] ?? {}, new Date());
  return {
    total: c.total,
    due: c.revisar,
    mastered: c.total ? Math.round((c.dominados / c.total) * 100) : 0,
    started: c.total - c.novos > 0,
  };
}

export function DeckRow({
  deck,
  reviews,
  color,
  meta,
}: {
  deck: DeckSummary;
  reviews: Reviews | null;
  color?: string;
  /** Texto extra na segunda linha (autor, matéria). */
  meta?: string;
}) {
  const stats = deckStats(deck, reviews);
  const parts = [
    `${deck.cardIds.length} cartões`,
    stats ? (stats.started ? `${stats.mastered}% dominado` : "não começado") : null,
    meta ?? null,
  ].filter(Boolean);

  return (
    <li>
      <Link
        href={deck.href}
        title={deck.description}
        className="hover:bg-surface-sunken group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors"
      >
        <span
          aria-hidden="true"
          className="size-2.5 shrink-0 rounded-full"
          style={{ background: deck.color ?? color ?? "var(--ink-faint)" }}
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate text-[0.95rem] font-medium">{deck.title}</span>
            {deck.imageCards > 0 ? (
              <Images
                className="text-ink-faint size-3.5 shrink-0"
                aria-label={`${deck.imageCards} cartões com figura`}
              />
            ) : null}
          </span>
          <span className="text-ink-faint block truncate text-xs">{parts.join(" · ")}</span>
        </span>
        {stats && stats.started ? (
          <span
            aria-hidden="true"
            className="bg-surface-sunken-2 hidden h-1.5 w-16 shrink-0 overflow-hidden rounded-full sm:block"
          >
            <span className="seg-on block h-full" style={{ width: `${stats.mastered}%` }} />
          </span>
        ) : null}
        {stats && stats.due > 0 ? (
          <span className="bg-danger-soft text-danger shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums">
            {stats.due}
            <span className="sr-only"> para revisar</span>
          </span>
        ) : null}
        <ChevronRight
          className="text-ink-faint group-hover:text-ink size-4 shrink-0 transition-colors"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}

/** Uma lista de baralhos num cartão, linhas separadas por fio. */
export function DeckList({
  decks,
  reviews,
  color,
  metaFor,
  className,
}: {
  decks: readonly DeckSummary[];
  reviews: Reviews | null;
  color?: string;
  metaFor?: (deck: DeckSummary) => string | undefined;
  className?: string;
}) {
  return (
    <ul className={cn("divide-line divide-y", className)}>
      {decks.map((deck) => {
        const meta = metaFor?.(deck);
        return (
          <DeckRow
            key={deck.id}
            deck={deck}
            reviews={reviews}
            {...(color ? { color } : {})}
            {...(meta ? { meta } : {})}
          />
        );
      })}
    </ul>
  );
}

export function DeckUnits({
  units,
  color,
  className,
}: {
  units: readonly DeckUnitView[];
  color?: string;
  className?: string;
}) {
  const reviews = useReviews();
  const dueIn = (unit: DeckUnitView) =>
    unit.decks.reduce((n, d) => n + (deckStats(d, reviews)?.due ?? 0), 0);
  const anyDue = units.some((u) => dueIn(u) > 0);

  return (
    <div className={cn("space-y-2", className)}>
      {units.map((unit, i) => {
        const due = dueIn(unit);
        const cards = unit.decks.reduce((n, d) => n + d.cardIds.length, 0);
        const open = anyDue ? due > 0 : i === 0;
        return (
          <details
            // Muda a chave quando o progresso chega, para abrir a unidade certa.
            key={`${unit.title}-${reviews ? "p" : "s"}`}
            open={open}
            className="glass rounded-panel group/unit overflow-hidden"
          >
            <summary className="hover:bg-surface-sunken flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{unit.title}</span>
                <span className="text-ink-faint block truncate text-xs">
                  {unit.decks.length} {unit.decks.length === 1 ? "baralho" : "baralhos"} · {cards}{" "}
                  cartões{unit.note ? ` · ${unit.note}` : ""}
                </span>
              </span>
              {due > 0 ? (
                <span className="bg-danger-soft text-danger shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums">
                  {due}
                  <span className="sr-only"> para revisar</span>
                </span>
              ) : null}
              <ChevronDown
                className="text-ink-faint size-4 shrink-0 transition-transform group-open/unit:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="border-line border-t px-1 py-1">
              <DeckList decks={unit.decks} reviews={reviews} {...(color ? { color } : {})} />
            </div>
          </details>
        );
      })}
    </div>
  );
}
