import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  State,
  type Card,
  type Grade,
} from "ts-fsrs";

/**
 * Motor Único de Repetição Espaçada do Atlas — FSRS v5 (WP-009).
 *
 * Unifica revisões de Flashcards, Anatomia 3D, Histologia, Laboratórios e
 * Fila de Erros em um único algoritmo adaptativo baseado em estabilidade,
 * dificuldade e recuperabilidade (curva de esquecimento), com detecção de
 * cartões "sanguessuga" (leeches) e migrador sem perdas a partir do Leitner.
 */

export type SrsEntityKind = "flashcard" | "anatomy" | "histology" | "lab" | "error";

export type FsrsRating = "errei" | "dificil" | "bom" | "facil";

export interface FsrsCardState {
  readonly due: string;
  readonly stability: number;
  readonly difficulty: number;
  readonly elapsedDays: number;
  readonly scheduledDays: number;
  readonly reps: number;
  readonly lapses: number;
  readonly state: State;
  readonly lastReview?: string;
}

export const LEECH_LAPSES_THRESHOLD = 8;

const scheduler = fsrs(
  generatorParameters({
    request_retention: 0.9,
    maximum_interval: 365,
    enable_fuzz: false,
  }),
);

const RATING_MAP: Record<FsrsRating, Grade> = {
  errei: Rating.Again,
  dificil: Rating.Hard,
  bom: Rating.Good,
  facil: Rating.Easy,
};

function toTsFsrsCard(card: FsrsCardState | undefined, now: Date): Card {
  if (!card) return createEmptyCard(now);
  return {
    due: new Date(card.due),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsedDays,
    scheduled_days: card.scheduledDays,
    learning_steps: 0,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.lastReview ? new Date(card.lastReview) : undefined,
  };
}

function fromTsFsrsCard(card: Card): FsrsCardState {
  return {
    due: card.due.toISOString(),
    stability: Number(card.stability.toFixed(4)),
    difficulty: Number(card.difficulty.toFixed(4)),
    elapsedDays: card.elapsed_days,
    scheduledDays: card.scheduled_days,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    ...(card.last_review ? { lastReview: card.last_review.toISOString() } : {}),
  };
}

/** Cria um cartão FSRS novo. */
export function createNewFsrsCard(now: Date = new Date()): FsrsCardState {
  return fromTsFsrsCard(createEmptyCard(now));
}

/** Aplica uma avaliação (errei / dificil / bom / facil) e devolve o novo estado FSRS. */
export function reviewFsrsCard(
  current: FsrsCardState | undefined,
  rating: FsrsRating,
  now: Date = new Date(),
): FsrsCardState {
  const card = toTsFsrsCard(current, now);
  const result = scheduler.next(card, now, RATING_MAP[rating]);
  return fromTsFsrsCard(result.card);
}

/** Formata um intervalo em dias/minutos para exibição nos 4 botões de revisão. */
export function formatFsrsInterval(dueIso: string, now: Date = new Date()): string {
  const diffMs = Math.max(0, new Date(dueIso).getTime() - now.getTime());
  const minutes = Math.round(diffMs / 60_000);
  if (minutes < 60) return `${Math.max(1, minutes)} min`;
  const hours = Math.round(diffMs / 3_600_000);
  if (hours < 24) return `${hours} h`;
  const days = Math.round(diffMs / 86_400_000);
  if (days < 30) return days === 1 ? "1 dia" : `${days} dias`;
  const months = Math.round(days / 30);
  return months === 1 ? "1 mês" : `${months} meses`;
}

/** Devolve o rótulo de próximo intervalo para cada uma das 4 notas possíveis. */
export function previewFsrsIntervals(
  current: FsrsCardState | undefined,
  now: Date = new Date(),
): Record<FsrsRating, string> {
  const ratings: FsrsRating[] = ["errei", "dificil", "bom", "facil"];
  const previews = {} as Record<FsrsRating, string>;
  for (const r of ratings) {
    const next = reviewFsrsCard(current, r, now);
    previews[r] = formatFsrsInterval(next.due, now);
  }
  return previews;
}

/** Verdadeiro quando o cartão acumula lapsos repetidos e precisa de revisão conceitual. */
export function isLeechCard(card: Pick<FsrsCardState, "lapses">): boolean {
  return card.lapses >= LEECH_LAPSES_THRESHOLD;
}

/**
 * Probabilidade estimada de lembrança agora (0 a 1) pela curva de esquecimento FSRS.
 * Cartões novos retornam 0.
 */
export function retrievabilityAt(card: FsrsCardState | undefined, now: Date = new Date()): number {
  if (!card || card.reps === 0 || card.stability <= 0) return 0;
  const last = card.lastReview ? new Date(card.lastReview).getTime() : now.getTime();
  const elapsedDays = Math.max(0, (now.getTime() - last) / 86_400_000);
  const factor = 19 / 81;
  return Math.max(0, Math.min(1, Math.pow(1 + (factor * elapsedDays) / card.stability, -0.5)));
}

const LEITNER_STABILITY_BY_BOX = [0.5, 1.2, 3.5, 8, 18, 38] as const;

/**
 * Migra um cartão legado das caixas de Leitner (0–5) para FSRS v5 sem perder
 * o progresso nem a data de vencimento do estudante.
 */
export function leitnerToFsrs(input: {
  box: number;
  due: string;
  reps: number;
  lapses: number;
  lastReview?: string;
}): FsrsCardState {
  const clampedBox = Math.max(0, Math.min(5, Math.floor(input.box)));
  const stability = LEITNER_STABILITY_BY_BOX[clampedBox] ?? 1;
  const difficulty = Math.max(1, Math.min(10, 5 + input.lapses * 0.4 - clampedBox * 0.3));
  return {
    due: input.due,
    stability,
    difficulty: Number(difficulty.toFixed(2)),
    elapsedDays: 0,
    scheduledDays: Math.round(stability),
    reps: Math.max(0, input.reps),
    lapses: Math.max(0, input.lapses),
    state: input.reps === 0 ? State.New : clampedBox === 0 ? State.Relearning : State.Review,
    ...(input.lastReview ? { lastReview: input.lastReview } : {}),
  };
}
