"use client";

import type { TrailRun, TrailStepId } from "@/lib/domain/topic-trail";

/**
 * O que a pessoa fez em cada tópico, no aparelho: a volta em curso na
 * trilha, quando concluiu pela última vez e quantas vezes. O progresso de
 * cartões e questões não fica aqui — é lido do diário de estudo.
 */

const KEY = "atlas:trilhas:v1";

export interface TopicProgress {
  readonly run?: TrailRun;
  readonly completedAt?: number;
  readonly completions: number;
}

type Store = Record<string, TopicProgress>;

function read(): Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
}

function write(store: Store): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // Sem armazenamento, a trilha vale enquanto a página estiver aberta.
  }
}

export function loadAllTopicProgress(): Store {
  return read();
}

export function loadTopicProgress(slug: string): TopicProgress {
  return read()[slug] ?? { completions: 0 };
}

function save(slug: string, progress: TopicProgress): TopicProgress {
  const store = read();
  store[slug] = progress;
  write(store);
  return progress;
}

/** Começa (ou recomeça) uma volta — de estudo, de uma tarefa ou de uma revisão. */
export function startRun(
  slug: string,
  context: { readonly reviewOf?: string; readonly taskOf?: string } = {},
): TopicProgress {
  const current = loadTopicProgress(slug);
  return save(slug, {
    ...current,
    run: {
      startedAt: Date.now(),
      manual: [],
      ...(context.reviewOf ? { reviewOf: context.reviewOf } : {}),
      ...(context.taskOf ? { taskOf: context.taskOf } : {}),
    },
  });
}

export function markRead(slug: string): TopicProgress {
  const current = loadTopicProgress(slug);
  if (!current.run || current.run.readAt) return current;
  return save(slug, { ...current, run: { ...current.run, readAt: Date.now() } });
}

export function markStep(slug: string, step: TrailStepId): TopicProgress {
  const current = loadTopicProgress(slug);
  if (!current.run || current.run.manual.includes(step)) return current;
  return save(slug, { ...current, run: { ...current.run, manual: [...current.run.manual, step] } });
}

/** Fecha a volta: conta mais uma conclusão e guarda quando foi. */
export function completeRun(slug: string): TopicProgress {
  const current = loadTopicProgress(slug);
  return save(slug, { completions: current.completions + 1, completedAt: Date.now() });
}

/* ---------- sequências: uma tarefa da agenda com vários tópicos ---------- */

const SEQ_KEY = "atlas:sequencias:v1";

function readSeq(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SEQ_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

/** Os tópicos já concluídos dentro de uma tarefa da agenda. */
export function sequenceDone(planId: string): string[] {
  return readSeq()[planId] ?? [];
}

export function markSequenceDone(planId: string, slug: string): string[] {
  const all = readSeq();
  const done = [...new Set([...(all[planId] ?? []), slug])];
  all[planId] = done;
  try {
    window.localStorage.setItem(SEQ_KEY, JSON.stringify(all));
  } catch {
    // Sem armazenamento, a sequência recomeça do primeiro tópico.
  }
  return done;
}
