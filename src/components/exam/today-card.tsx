"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookX, ChevronRight, Layers, PlayCircle, Repeat, type LucideIcon } from "lucide-react";
import { dayKey } from "@/lib/domain/study-stats";
import { loadOpenAttempts, type StoredAttempt } from "@/lib/exam-storage";
import { loadAllReviews } from "@/lib/flashcard-storage";
import { loadPlan } from "@/lib/home-storage";
import { loadErrorQueue } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * "Hoje": o que está esperando você, em quatro linhas — um simulado pela
 * metade, cartões vencidos, a fila de erros e as revisões agendadas. Cada
 * linha leva direto ao lugar. Tudo do aparelho, então só depois de montar.
 */

interface Pending {
  readonly cards: number;
  readonly errors: number;
  readonly reviews: number;
  readonly open?: StoredAttempt;
}

function Row({
  href,
  icon: Icon,
  title,
  hint,
  value,
  alert,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  hint: string;
  value?: number;
  alert?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        className="hover:bg-surface-sunken group flex items-center gap-3 rounded-xl px-3 py-3"
      >
        <span
          aria-hidden="true"
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full",
            alert ? "bg-danger-soft text-danger" : "bg-surface-sunken text-ink",
          )}
        >
          <Icon className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.95rem] font-medium">{title}</span>
          <span className="text-ink-faint block truncate text-xs">{hint}</span>
        </span>
        {value !== undefined ? (
          <span className="text-xl font-light tabular-nums">{value}</span>
        ) : null}
        <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
      </Link>
    </li>
  );
}

export function TodayCard() {
  const [pending, setPending] = useState<Pending | null>(null);

  useEffect(() => {
    const now = new Date();
    const iso = now.toISOString();
    let cards = 0;
    for (const deck of Object.values(loadAllReviews())) {
      for (const state of Object.values(deck)) if (state.due <= iso) cards++;
    }
    const today = dayKey(now);
    const open = loadOpenAttempts()[0];
    setPending({
      cards,
      errors: loadErrorQueue().length,
      reviews: loadPlan().filter((p) => p.date === today && !p.done).length,
      ...(open ? { open } : {}),
    });
  }, []);

  return (
    <section aria-labelledby="hoje" className="glass rounded-panel p-2">
      <h2 id="hoje" className="px-3 pt-3 pb-1 text-lg font-medium">
        Hoje
      </h2>
      {!pending ? (
        <div className="min-h-48" aria-hidden="true" />
      ) : (
        <ul>
          {pending.open ? (
            <Row
              href={pending.open.href ?? `/simulados/${pending.open.examId}/fazer`}
              icon={PlayCircle}
              title="Continuar"
              hint={pending.open.title ?? "Simulado pela metade"}
            />
          ) : null}
          <Row
            href="/flashcards#revisar"
            icon={Layers}
            title="Cartões vencidos"
            hint={pending.cards ? "Revise antes que esfriem" : "Nada vencido"}
            value={pending.cards}
            alert={pending.cards > 0}
          />
          <Row
            href="/estudar/erros"
            icon={BookX}
            title="Fila de erros"
            hint={pending.errors ? "Saem com dois acertos seguidos" : "Fila vazia"}
            value={pending.errors}
            alert={pending.errors > 0}
          />
          <Row
            href="/#semana-titulo"
            icon={Repeat}
            title="Revisões agendadas"
            hint={pending.reviews ? "Para hoje, na sua semana" : "Nenhuma para hoje"}
            value={pending.reviews}
          />
        </ul>
      )}
    </section>
  );
}
