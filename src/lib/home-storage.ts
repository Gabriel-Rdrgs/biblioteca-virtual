"use client";

import { dayKey } from "@/lib/domain/study-stats";

/**
 * O que a home guarda no aparelho, além do que os outros modos já guardam:
 * o cronômetro do modo foco, as metas do dia, o nome e a foto do banner e
 * as revisões que a pessoa agenda à mão.
 *
 * Como o resto do Atlas, sem conta individual: é de quem segura o aparelho.
 * Uma foto de perfil fica aqui reduzida a 320px, para caber com folga.
 */

const FOCUS_KEY = "atlas:foco:v1";
const GOALS_KEY = "atlas:metas:v1";
const PROFILE_KEY = "atlas:perfil:v1";
const PLAN_KEY = "atlas:revisoes:v1";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? ({ ...fallback, ...(JSON.parse(raw) as T) } as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Janela anônima ou cota cheia: a home funciona, só não lembra.
    return false;
  }
}

/* ---------- modo foco ---------- */

export interface FocusState {
  /** Segundos de estudo por dia (AAAA-MM-DD), já fechados. */
  readonly days: Record<string, number>;
  /** Quantas vezes o cronômetro foi ligado em cada dia. */
  readonly sessions: Record<string, number>;
  /** Quando foi ligado, em ms; null se está parado. */
  readonly run: number | null;
  /** "O que você está estudando?" */
  readonly subject: string;
}

const emptyFocus: FocusState = { days: {}, sessions: {}, run: null, subject: "" };

export function loadFocus(): FocusState {
  return readJson(FOCUS_KEY, emptyFocus);
}

export function saveFocus(state: FocusState): void {
  writeJson(FOCUS_KEY, state);
}

/** Os segundos de hoje, contando o trecho que está correndo agora. */
export function focusSeconds(state: FocusState, now: number): number {
  const closed = state.days[dayKey(now)] ?? 0;
  return closed + (state.run ? Math.max(0, Math.floor((now - state.run) / 1000)) : 0);
}

/** Liga ou pausa. Pausar fecha o trecho no dia de hoje. */
export function toggleFocus(state: FocusState, now: number): FocusState {
  const today = dayKey(now);
  if (state.run) {
    return { ...state, days: { ...state.days, [today]: focusSeconds(state, now) }, run: null };
  }
  return {
    ...state,
    run: now,
    sessions: { ...state.sessions, [today]: (state.sessions[today] ?? 0) + 1 },
  };
}

export function resetFocusToday(state: FocusState, now: number): FocusState {
  const today = dayKey(now);
  return {
    ...state,
    run: null,
    days: { ...state.days, [today]: 0 },
    sessions: { ...state.sessions, [today]: 0 },
  };
}

/* ---------- metas ---------- */

export interface Goals {
  readonly hours: number;
  readonly questions: number;
  readonly cards: number;
}

export const GOAL_LIMITS: Record<keyof Goals, number> = { hours: 16, questions: 500, cards: 500 };

const defaultGoals: Goals = { hours: 4, questions: 30, cards: 50 };

export function loadGoals(): Goals {
  return readJson(GOALS_KEY, defaultGoals);
}

export function saveGoals(goals: Goals): void {
  writeJson(GOALS_KEY, goals);
}

/* ---------- perfil ---------- */

export interface Profile {
  readonly name: string;
  /** Data URL da foto, já reduzida. */
  readonly avatar?: string;
}

export const DEFAULT_NAME = "Estudante";
export const NAME_MAX = 24;

export function loadProfile(): Profile {
  return readJson<Profile>(PROFILE_KEY, { name: DEFAULT_NAME });
}

/** Devolve false quando o aparelho não deixou guardar (foto grande demais). */
export function saveProfile(profile: Profile): boolean {
  return writeJson(PROFILE_KEY, profile);
}

/** Reduz a foto escolhida para no máximo `max` px e devolve um JPEG. */
export function shrinkImage(file: File, max = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Imagem ilegível"));
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Sem canvas"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- revisões agendadas à mão ---------- */

export type PlanKind = "roteiro" | "flashcards" | "questoes" | "erros" | "leitura";

export const PLAN_KINDS: Record<PlanKind, string> = {
  roteiro: "Roteiro",
  flashcards: "Flashcards",
  questoes: "Questões",
  erros: "Caderno de erros",
  leitura: "Leitura",
};

export interface PlanItem {
  readonly id: string;
  /** AAAA-MM-DD */
  readonly date: string;
  /** HH:MM */
  readonly time: string;
  readonly title: string;
  readonly kind: PlanKind;
  readonly done: boolean;
}

export function loadPlan(): PlanItem[] {
  const data = readJson<{ items: PlanItem[] }>(PLAN_KEY, { items: [] });
  return Array.isArray(data.items) ? data.items : [];
}

export function savePlan(items: readonly PlanItem[]): void {
  writeJson(PLAN_KEY, { items });
}
