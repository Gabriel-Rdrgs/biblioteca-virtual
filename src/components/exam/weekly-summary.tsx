"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, CalendarRange, Minus } from "lucide-react";
import { weeklySummary, type WeekNumbers, type WeeklySummary } from "@/lib/domain/weekly";
import { loadFocus } from "@/lib/focus";
import { loadStudyLog } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * A semana em cinco números, cada um contra a semana anterior, e uma
 * frase para a próxima (domain/weekly). Tudo do aparelho.
 */

function hm(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  return h ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`;
}

function shortDate(key: string): string {
  const [, m, d] = key.split("-");
  return `${d}/${m}`;
}

function Delta({ now, before }: { now: number; before: number }) {
  if (now === before) {
    return <Minus className="text-ink-faint size-3.5" aria-label="igual à semana anterior" />;
  }
  const up = now > before;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <Icon
      className={cn("size-3.5", up ? "text-sage" : "text-danger")}
      aria-label={up ? "mais que na semana anterior" : "menos que na semana anterior"}
    />
  );
}

function rate(n: WeekNumbers): number {
  return n.answered ? Math.round((n.correct / n.answered) * 100) : 0;
}

export function WeeklySummaryCard() {
  const [week, setWeek] = useState<WeeklySummary | null>(null);

  useEffect(() => {
    setWeek(weeklySummary(loadStudyLog().events, loadFocus().days, new Date()));
  }, []);

  if (!week) return <div className="min-h-40" aria-hidden="true" />;
  const { current: c, previous: p } = week;

  const tiles = [
    { label: "Foco", value: hm(c.focusSeconds), now: c.focusSeconds, before: p.focusSeconds, was: hm(p.focusSeconds) },
    { label: "Dias com estudo", value: `${c.activeDays}/7`, now: c.activeDays, before: p.activeDays, was: `${p.activeDays}/7` },
    { label: "Questões", value: String(c.answered), now: c.answered, before: p.answered, was: String(p.answered) },
    { label: "Acerto", value: c.answered ? `${rate(c)}%` : "—", now: rate(c), before: rate(p), was: p.answered ? `${rate(p)}%` : "—" },
    { label: "Cartões", value: String(c.cards), now: c.cards, before: p.cards, was: String(p.cards) },
  ];

  return (
    <section aria-labelledby="semana-resumo" className="glass rounded-hero p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="semana-resumo" className="flex items-center gap-2 text-lg font-semibold">
          <CalendarRange className="size-5" aria-hidden="true" />
          Sua semana
        </h2>
        <p className="text-ink-faint font-mono text-xs">
          {shortDate(week.start)}–{shortDate(week.end)} · contra os 7 dias anteriores
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {tiles.map((t) => (
          <div key={t.label} className="bg-surface-sunken rounded-xl p-3">
            <dt className="text-ink-faint text-xs">{t.label}</dt>
            <dd className="mt-1 flex items-center gap-1.5 text-2xl font-light tabular-nums">
              {t.value}
              <Delta now={t.now} before={t.before} />
            </dd>
            <dd className="text-ink-faint text-[0.7rem]">antes: {t.was}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        {week.topGroup ? (
          <p className="text-ink-muted">
            Mais estudada: <span className="text-ink font-medium">{week.topGroup.label}</span> (
            {week.topGroup.answered} respostas, {week.topGroup.percent}%)
          </p>
        ) : null}
        {week.weakest ? (
          <p className="text-ink-muted">
            Mais difícil: <span className="text-ink font-medium">{week.weakest.label}</span> (
            {week.weakest.percent}% em {week.weakest.answered})
          </p>
        ) : null}
      </div>
      <p className="bg-primary-soft mt-4 rounded-xl px-4 py-3 text-sm">
        <span className="font-medium">Para a próxima semana:</span> {week.next}
      </p>
    </section>
  );
}
