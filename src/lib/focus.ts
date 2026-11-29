"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { dayKey } from "@/lib/domain/study-stats";

/**
 * O modo foco.
 *
 * Um cronômetro de estudo líquido: conta só enquanto está ligado, e cada
 * bloco fecha no dia e na matéria em que foi feito — é o que vira o
 * histórico em Desempenho. Três ritmos:
 *
 * - `livre`: corre até a pessoa pausar (e para sozinho em 3 h, para um
 *   cronômetro esquecido ligado não inventar uma madrugada de estudo);
 * - `pomodoro`: 25 min de foco e 5 de pausa;
 * - `bloco`: 50 min de foco e 10 de pausa.
 *
 * No fim de um bloco o aparelho toca, avisa (se a aba estiver escondida e
 * a pessoa tiver deixado) e começa a pausa, que não conta.
 *
 * O estado mora no localStorage e numa cópia em memória compartilhada por
 * todos os componentes da página — a home e a pílula do cabeçalho mostram
 * o mesmo relógio, e outra aba acompanha pelo evento `storage`. Por ser um
 * relógio de parede (guarda quando começou, não quanto falta), continua
 * certo com a aba fechada.
 */

const KEY = "atlas:foco:v1";

export type FocusMode = "livre" | "pomodoro" | "bloco";

export const FOCUS_MODES: Record<
  FocusMode,
  { readonly label: string; readonly focus: number; readonly pause: number }
> = {
  livre: { label: "Livre", focus: 0, pause: 0 },
  pomodoro: { label: "Pomodoro 25/5", focus: 25 * 60, pause: 5 * 60 },
  bloco: { label: "Bloco 50/10", focus: 50 * 60, pause: 10 * 60 },
};

/** Até onde vai um bloco livre esquecido ligado. */
export const FREE_CAP = 3 * 3600;

/** Um bloco menor que isto não pede revisão agendada. */
export const MIN_BLOCK_TO_REVIEW = 10 * 60;

/** Sem matéria escolhida, o tempo cai aqui. */
export const NO_DISCIPLINE = "_";

export interface FocusBlock {
  readonly at: number;
  readonly seconds: number;
  readonly subject: string;
  readonly discipline: string;
}

export interface FocusState {
  /** Segundos de estudo por dia (AAAA-MM-DD), já fechados. */
  readonly days: Record<string, number>;
  /** Quantas vezes o cronômetro foi ligado em cada dia. */
  readonly sessions: Record<string, number>;
  /** dia -> matéria -> segundos. */
  readonly byDiscipline: Record<string, Record<string, number>>;
  /** Blocos de pomodoro completos por dia. */
  readonly blocks: Record<string, number>;
  /** Quando o bloco atual começou, em ms; null se parado. */
  readonly run: number | null;
  /** Fim da pausa em curso, em ms. */
  readonly pauseUntil: number | null;
  readonly mode: FocusMode;
  /** "O que você está estudando?" */
  readonly subject: string;
  /** Id da matéria, ou "" sem matéria. */
  readonly discipline: string;
  /** O último bloco fechado, até a pessoa agendar a revisão ou dispensar. */
  readonly last: FocusBlock | null;
}

export const emptyFocus: FocusState = {
  days: {},
  sessions: {},
  byDiscipline: {},
  blocks: {},
  run: null,
  pauseUntil: null,
  mode: "livre",
  subject: "",
  discipline: "",
  last: null,
};

/* ---------- as regras, puras ---------- */

function cap(state: FocusState): number {
  return FOCUS_MODES[state.mode].focus || FREE_CAP;
}

/** Segundos do bloco que está correndo (0 se parado). */
export function runningSeconds(state: FocusState, now: number): number {
  if (!state.run) return 0;
  return Math.min(cap(state), Math.max(0, Math.floor((now - state.run) / 1000)));
}

/** Os segundos de hoje, contando o bloco que está correndo. */
export function focusSeconds(state: FocusState, now: number): number {
  return (state.days[dayKey(now)] ?? 0) + runningSeconds(state, now);
}

/** Quanto falta no bloco ou na pausa, quando o ritmo tem fim; senão null. */
export function remaining(state: FocusState, now: number): number | null {
  if (state.pauseUntil) return Math.max(0, Math.ceil((state.pauseUntil - now) / 1000));
  const focus = FOCUS_MODES[state.mode].focus;
  if (!state.run || !focus) return null;
  return Math.max(0, focus - runningSeconds(state, now));
}

export function startFocus(state: FocusState, now: number): FocusState {
  if (state.run) return state;
  const today = dayKey(now);
  return {
    ...state,
    run: now,
    pauseUntil: null,
    sessions: { ...state.sessions, [today]: (state.sessions[today] ?? 0) + 1 },
  };
}

/**
 * Fecha o bloco: o tempo vai para o dia em que começou e para a matéria.
 * `completed` é o fim natural de um pomodoro, que abre a pausa.
 */
export function stopFocus(state: FocusState, now: number, completed = false): FocusState {
  if (!state.run) return state;
  const seconds = runningSeconds(state, now);
  const day = dayKey(state.run);
  const subject = state.discipline || NO_DISCIPLINE;
  const perDay = state.byDiscipline[day] ?? {};
  const pause = FOCUS_MODES[state.mode].pause;
  return {
    ...state,
    run: null,
    days: { ...state.days, [day]: (state.days[day] ?? 0) + seconds },
    byDiscipline: {
      ...state.byDiscipline,
      [day]: { ...perDay, [subject]: (perDay[subject] ?? 0) + seconds },
    },
    blocks: completed ? { ...state.blocks, [day]: (state.blocks[day] ?? 0) + 1 } : state.blocks,
    pauseUntil: completed && pause ? now + pause * 1000 : null,
    last:
      seconds >= MIN_BLOCK_TO_REVIEW
        ? { at: now, seconds, subject: state.subject, discipline: state.discipline }
        : state.last,
  };
}

export type FocusEvent = "fim-do-bloco" | "fim-da-pausa";

/**
 * O que o tempo faz sozinho: o bloco chega ao fim (ou ao teto do livre) e
 * a pausa termina. Devolve o estado novo e o que aconteceu, para tocar.
 */
export function advance(
  state: FocusState,
  now: number,
): { state: FocusState; event: FocusEvent | null } {
  if (state.run && Math.floor((now - state.run) / 1000) >= cap(state)) {
    const end = state.run + cap(state) * 1000;
    const pomodoro = FOCUS_MODES[state.mode].focus > 0;
    // Um pomodoro que terminou com a aba fechada já passou da pausa também.
    const next = stopFocus(state, end, pomodoro);
    if (next.pauseUntil && now >= next.pauseUntil) {
      return { state: { ...next, pauseUntil: null }, event: "fim-do-bloco" };
    }
    return { state: next, event: "fim-do-bloco" };
  }
  if (state.pauseUntil && now >= state.pauseUntil) {
    return { state: { ...state, pauseUntil: null }, event: "fim-da-pausa" };
  }
  return { state, event: null };
}

export function resetFocusToday(state: FocusState, now: number): FocusState {
  const today = dayKey(now);
  return {
    ...state,
    run: null,
    pauseUntil: null,
    days: { ...state.days, [today]: 0 },
    sessions: { ...state.sessions, [today]: 0 },
    byDiscipline: { ...state.byDiscipline, [today]: {} },
    blocks: { ...state.blocks, [today]: 0 },
    last: null,
  };
}

/** Soma por matéria nos últimos `days` dias, terminando em `now`. */
export function totalsByDiscipline(
  state: FocusState,
  now: number,
  days: number,
): Record<string, number> {
  const out: Record<string, number> = {};
  const cursor = new Date(now);
  for (let i = 0; i < days; i++) {
    for (const [id, s] of Object.entries(state.byDiscipline[dayKey(cursor)] ?? {})) {
      out[id] = (out[id] ?? 0) + s;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return out;
}

/* ---------- o armazenamento ---------- */

export function loadFocus(): FocusState {
  if (typeof window === "undefined") return emptyFocus;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyFocus;
    const data = JSON.parse(raw) as Partial<FocusState>;
    const mode = data.mode && data.mode in FOCUS_MODES ? data.mode : "livre";
    return { ...emptyFocus, ...data, mode };
  } catch {
    return emptyFocus;
  }
}

let cache: FocusState | null = null;
const listeners = new Set<() => void>();

function snapshot(): FocusState {
  cache ??= loadFocus();
  return cache;
}

export function setFocus(next: FocusState): void {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Sem armazenamento, o relógio vale só enquanto a página estiver aberta.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** O estado do foco; null no servidor e no primeiro desenho. */
export function useFocus(): FocusState | null {
  return useSyncExternalStore<FocusState | null>(subscribe, snapshot, () => null);
}

/* ---------- o relógio ---------- */

function chime(event: FocusEvent): void {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    // Três notas subindo no fim do bloco; duas descendo no fim da pausa.
    const notes = event === "fim-do-bloco" ? [660, 880, 1320] : [880, 660];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.22;
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    });
    window.setTimeout(() => void ctx.close(), 1500);
  } catch {
    // Sem som, o aviso na tela basta.
  }
}

function notify(event: FocusEvent, state: FocusState): void {
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  if (!document.hidden) return;
  const pause = FOCUS_MODES[state.mode].pause / 60;
  try {
    new Notification(event === "fim-do-bloco" ? "Fim do bloco de foco" : "Fim da pausa", {
      body:
        event === "fim-da-pausa"
          ? "Hora de voltar. Toque em Começar quando estiver pronto."
          : pause
            ? `Levante, beba água: ${pause} minutos de pausa.`
            : "O cronômetro livre parou sozinho depois de 3 horas.",
      icon: "/icon.png",
      tag: "atlas-foco",
    });
  } catch {
    // Alguns celulares só aceitam notificação vinda de service worker.
  }
}

/** Pede para avisar no fim do bloco — só no clique de quem liga o pomodoro. */
export function askToNotify(): void {
  if (typeof Notification === "undefined" || Notification.permission !== "default") return;
  void Notification.requestPermission().catch(() => undefined);
}

/**
 * A hora, atualizada a cada segundo enquanto há bloco ou pausa correndo.
 * Quem usa também faz o tempo andar: fecha o bloco que acabou, encerra a
 * pausa e toca. Se dois componentes estiverem montados, o primeiro faz a
 * transição e o segundo já encontra o estado novo.
 */
export function useFocusClock(state: FocusState | null): number | null {
  const [now, setNow] = useState<number | null>(null);
  const live = Boolean(state?.run || state?.pauseUntil);

  useEffect(() => {
    const step = () => {
      const t = Date.now();
      const current = snapshot();
      const { state: next, event } = advance(current, t);
      if (next !== current) {
        setFocus(next);
        if (event) {
          chime(event);
          notify(event, next);
        }
      }
      setNow(t);
    };
    step();
    if (!live) return;
    const id = window.setInterval(step, 1000);
    return () => window.clearInterval(id);
  }, [live]);

  return now;
}

/** "12:34" ou "1:02:03". */
export function formatClock(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
