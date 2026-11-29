/**
 * O resumo da semana: os últimos 7 dias contra os 7 anteriores.
 *
 * Horas de foco, respostas, acerto, cartões e dias em que houve estudo; a
 * área que mais andou e o assunto que mais pede atenção. Puro: o diário e
 * as horas entram, a semana sai.
 */

import { dayKey } from "./study-stats";

export interface WeekEvent {
  readonly t: number;
  readonly mode: string;
  readonly ok: boolean;
  readonly group?: string;
  readonly groupLabel?: string;
  readonly axis?: string;
  readonly axisLabel?: string;
}

export interface WeekNumbers {
  readonly focusSeconds: number;
  readonly answered: number;
  readonly correct: number;
  readonly cards: number;
  readonly activeDays: number;
}

export interface WeeklySummary {
  readonly start: string;
  readonly end: string;
  readonly current: WeekNumbers;
  readonly previous: WeekNumbers;
  /** A área com mais respostas na semana. */
  readonly topGroup?: { readonly label: string; readonly answered: number; readonly percent: number };
  /** O assunto com pior acerto (ao menos 3 respostas na semana). */
  readonly weakest?: {
    readonly id: string;
    readonly label: string;
    readonly answered: number;
    readonly percent: number;
  };
  /** Uma frase para a semana que vem. */
  readonly next: string;
}

function weekKeys(now: Date, back: number): string[] {
  const keys: string[] = [];
  for (let i = back + 6; i >= back; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    keys.push(dayKey(d));
  }
  return keys;
}

function numbers(
  events: readonly WeekEvent[],
  focusDays: Readonly<Record<string, number>>,
  keys: readonly string[],
): WeekNumbers {
  const set = new Set(keys);
  const active = new Set<string>();
  let answered = 0;
  let correct = 0;
  let cards = 0;
  for (const e of events) {
    const k = dayKey(e.t);
    if (!set.has(k)) continue;
    active.add(k);
    if (e.mode === "flashcards") cards++;
    else {
      answered++;
      if (e.ok) correct++;
    }
  }
  let focusSeconds = 0;
  for (const k of keys) {
    const s = focusDays[k] ?? 0;
    focusSeconds += s;
    if (s > 0) active.add(k);
  }
  return { focusSeconds, answered, correct, cards, activeDays: active.size };
}

export function weeklySummary(
  events: readonly WeekEvent[],
  focusDays: Readonly<Record<string, number>>,
  now: Date,
): WeeklySummary {
  const thisWeek = weekKeys(now, 0);
  const lastWeek = weekKeys(now, 7);
  const current = numbers(events, focusDays, thisWeek);
  const previous = numbers(events, focusDays, lastWeek);

  const inWeek = new Set(thisWeek);
  const groups = new Map<string, { label: string; answered: number; correct: number }>();
  const axes = new Map<string, { label: string; answered: number; correct: number }>();
  for (const e of events) {
    if (e.mode === "flashcards" || !inWeek.has(dayKey(e.t))) continue;
    if (e.group) {
      const g = groups.get(e.group) ?? { label: e.groupLabel ?? e.group, answered: 0, correct: 0 };
      g.answered++;
      if (e.ok) g.correct++;
      groups.set(e.group, g);
    }
    if (e.axis) {
      const a = axes.get(e.axis) ?? { label: e.axisLabel ?? e.axis, answered: 0, correct: 0 };
      a.answered++;
      if (e.ok) a.correct++;
      axes.set(e.axis, a);
    }
  }
  const top = [...groups.values()].sort((a, b) => b.answered - a.answered)[0];
  const weak = [...axes.entries()]
    .filter(([, a]) => a.answered >= 3)
    .map(([id, a]) => ({ id, label: a.label, answered: a.answered, percent: Math.round((a.correct / a.answered) * 100) }))
    .sort((a, b) => a.percent - b.percent || b.answered - a.answered)[0];

  let next: string;
  if (current.activeDays === 0) next = "Recomece devagar: 15 minutos por dia já contam.";
  else if (weak && weak.percent < 60)
    next = `Comece a semana por ${weak.label}: foi onde você mais errou (${weak.percent}%).`;
  else if (current.activeDays < 4)
    next = `Você estudou em ${current.activeDays} dias; tente chegar a 5 na próxima semana.`;
  else if (current.focusSeconds < previous.focusSeconds)
    next = "Menos horas que na semana anterior: proteja um bloco de foco por dia.";
  else next = "Boa semana. Mantenha o ritmo e faça um simulado completo.";

  return {
    start: thisWeek[0] ?? "",
    end: thisWeek[thisWeek.length - 1] ?? "",
    current,
    previous,
    ...(top
      ? {
          topGroup: {
            label: top.label,
            answered: top.answered,
            percent: Math.round((top.correct / top.answered) * 100),
          },
        }
      : {}),
    ...(weak ? { weakest: weak } : {}),
    next,
  };
}
