"use client";

import Link from "next/link";
import { Timer } from "lucide-react";
import { dayKey } from "@/lib/domain/study-stats";
import {
  NO_DISCIPLINE,
  runningSeconds,
  totalsByDiscipline,
  useFocus,
  useFocusClock,
} from "@/lib/focus";

/**
 * O que o modo foco registrou: horas por dia nas duas últimas semanas e
 * para onde foi o tempo do último mês, matéria a matéria. É a pergunta que
 * o número de questões não responde — "estou estudando o bastante, e o
 * quê?".
 */

function hm(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return h ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`;
}

export function FocusHistory({
  disciplines,
}: {
  disciplines: Readonly<Record<string, { readonly shortName: string; readonly color: string }>>;
}) {
  const focus = useFocus();
  const now = useFocusClock(focus);

  if (!focus || now === null) return <div className="min-h-40" aria-hidden="true" />;

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (13 - i));
    const key = dayKey(d);
    const running = key === dayKey(now) ? runningSeconds(focus, now) : 0;
    return {
      key,
      label: `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`,
      seconds: (focus.days[key] ?? 0) + running,
    };
  });
  const week = days.slice(-7).reduce((n, d) => n + d.seconds, 0);
  const max = Math.max(1, ...days.map((d) => d.seconds));
  const best = days.reduce((a, b) => (b.seconds > a.seconds ? b : a));

  const month = Object.entries(totalsByDiscipline(focus, now, 30))
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1]);
  const monthTotal = month.reduce((n, [, s]) => n + s, 0);

  if (days.every((d) => d.seconds === 0) && monthTotal === 0) {
    return (
      <div className="glass rounded-hero flex flex-wrap items-center gap-4 p-5 sm:p-6">
        <span className="bg-night text-gold grid size-11 place-items-center rounded-full">
          <Timer className="size-5" aria-hidden="true" />
        </span>
        <p className="text-ink-muted min-w-0 flex-1 text-sm leading-relaxed">
          Ligue o modo foco na página inicial, escolha a matéria e estude: o tempo aparece aqui,
          por dia e por matéria.
        </p>
        <Link
          href="/#foco"
          className="bg-primary text-on-primary rounded-full px-4 py-2 text-sm font-medium"
        >
          Abrir o modo foco
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section className="glass rounded-hero p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold">Horas de foco, 14 dias</h3>
          <p className="text-ink-faint text-xs">
            {hm(week)} nos últimos 7 dias · média {hm(Math.round(week / 7))}/dia
            {best.seconds ? ` · melhor: ${best.label} (${hm(best.seconds)})` : ""}
          </p>
        </div>
        <ol className="mt-4 flex h-40 items-end gap-1.5" aria-label="Tempo de foco por dia">
          {days.map((day) => (
            <li
              key={day.key}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
              aria-label={`${day.label}: ${hm(day.seconds)}`}
            >
              <span
                className={
                  day.seconds
                    ? "seg-on block w-full max-w-8 rounded-md"
                    : "bg-surface-sunken-2 block w-full max-w-8 rounded-md"
                }
                style={{ height: `${Math.max((day.seconds / max) * 100, day.seconds ? 4 : 2)}%` }}
              />
              <span className="text-ink-faint text-[0.6rem] tabular-nums">{day.label.slice(0, 2)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="glass rounded-hero p-5 sm:p-6">
        <h3 className="text-base font-semibold">Por matéria, 30 dias</h3>
        <p className="text-ink-faint text-xs">{hm(monthTotal)} no total.</p>
        <ul className="mt-4 space-y-3">
          {month.map(([id, seconds]) => {
            const d = disciplines[id];
            return (
              <li key={id}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="truncate">
                    {id === NO_DISCIPLINE ? "Sem matéria" : (d?.shortName ?? id)}
                  </span>
                  <span className="text-ink-muted font-mono text-xs">
                    {hm(seconds)} · {Math.round((seconds / monthTotal) * 100)}%
                  </span>
                </div>
                <span className="bg-surface-sunken mt-1 block h-2 overflow-hidden rounded-full">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${(seconds / monthTotal) * 100}%`,
                      background: d?.color ?? "var(--gold-deep)",
                    }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
