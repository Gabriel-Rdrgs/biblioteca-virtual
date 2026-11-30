"use client";

/**
 * O que a home guarda no aparelho, além do que os outros modos já guardam:
 * as metas do dia, o nome e a foto do banner e as revisões agendadas — à
 * mão, no fim de um bloco de foco ou pelo plano até a prova. (O cronômetro
 * mora em lib/focus.ts.)
 *
 * Como o resto do Atlas, sem conta individual: é de quem segura o aparelho.
 * Uma foto de perfil fica aqui reduzida a 320px, para caber com folga.
 */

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

export type PlanKind = "revisao" | "roteiro" | "flashcards" | "questoes" | "erros" | "leitura";

export const PLAN_KINDS: Record<PlanKind, string> = {
  revisao: "Revisão espaçada",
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
  /** O tópico de estudo que a revisão percorre (abre a trilha dele). */
  readonly topic?: string;
  /** Vários tópicos, em sequência (uma linha ampla do plano até a prova). */
  readonly topics?: readonly string[];
}

export function loadPlan(): PlanItem[] {
  const data = readJson<{ items: PlanItem[] }>(PLAN_KEY, { items: [] });
  return Array.isArray(data.items) ? data.items : [];
}

export function savePlan(items: readonly PlanItem[]): void {
  writeJson(PLAN_KEY, { items });
}

/** Junta itens à agenda, sem repetir os que já estão lá (mesmo id). */
export function addToPlan(items: readonly PlanItem[]): PlanItem[] {
  const current = loadPlan();
  const ids = new Set(current.map((p) => p.id));
  const next = [...current, ...items.filter((p) => !ids.has(p.id))];
  savePlan(next);
  return next;
}

function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y ?? 1970, (m ?? 1) - 1, (d ?? 1) + n);
  const pad = (v: number) => String(v).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Os intervalos da curva do esquecimento: amanhã, em uma semana, em um mês. */
export const SPACED_DAYS = [1, 7, 30] as const;

/**
 * As três revisões espaçadas de um assunto estudado hoje. O id sai do
 * assunto e do dia, para o mesmo bloco não agendar duas vezes.
 */
export function spacedReviews(
  topic: string,
  studiedOn: string,
  time = "19:00",
  topicSlug?: string,
): PlanItem[] {
  const slug = (topicSlug ?? topic)
    .normalize("NFD")
    .split("")
    // Tira os acentos que o NFD separou (U+0300 a U+036F).
    .filter((c) => c.charCodeAt(0) < 0x300 || c.charCodeAt(0) > 0x36f)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40);
  return SPACED_DAYS.map((n) => ({
    id: `esp-${studiedOn}-${slug}-d${n}`,
    date: addDays(studiedOn, n),
    time,
    title: `Revisar: ${topic} (D+${n})`.slice(0, 120),
    kind: "revisao" as const,
    done: false,
    ...(topicSlug ? { topic: topicSlug } : {}),
  }));
}
