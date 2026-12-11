/**
 * O progresso de um módulo, a numeração dos tópicos e os vizinhos de um
 * tópico — funções puras sobre o que o aparelho já guarda por tópico
 * (lib/topic-progress). Nada de formato novo no aparelho: o módulo é só a
 * soma dos seus tópicos.
 */

/** O mínimo do progresso de um tópico que o módulo precisa ler. */
export interface TopicProgressLike {
  /** Trilha começada e não terminada. */
  readonly run?: unknown;
  /** Quando a trilha foi concluída pela última vez. */
  readonly completedAt?: number;
}

export type TopicState = "novo" | "andamento" | "concluido";

/** O estado de um tópico, com a mesma regra da lista de tópicos. */
export function topicState(progress: TopicProgressLike | undefined): TopicState {
  if (progress?.run) return "andamento";
  if (progress?.completedAt) return "concluido";
  return "novo";
}

/** "3.2": o módulo 3, segundo tópico. `index` começa em 0. */
export function topicNumber(moduleOrder: number, index: number): string {
  return `${moduleOrder}.${index + 1}`;
}

export interface ModuleProgress {
  readonly total: number;
  readonly done: number;
  readonly inProgress: number;
  /** 0 a 100, arredondado: só os concluídos contam. */
  readonly percent: number;
}

export function moduleProgress(
  slugs: readonly string[],
  store: Readonly<Record<string, TopicProgressLike>>,
): ModuleProgress {
  let done = 0;
  let inProgress = 0;
  for (const slug of slugs) {
    const state = topicState(store[slug]);
    if (state === "concluido") done += 1;
    else if (state === "andamento") inProgress += 1;
  }
  const total = slugs.length;
  return { total, done, inProgress, percent: total ? Math.round((done / total) * 100) : 0 };
}

/**
 * Para onde o "Continuar" leva: o primeiro tópico, na ordem do módulo, que
 * ainda não foi concluído (começado ou não). Tudo concluído: null.
 */
export function nextTopic(
  slugs: readonly string[],
  store: Readonly<Record<string, TopicProgressLike>>,
): string | null {
  return slugs.find((slug) => topicState(store[slug]) !== "concluido") ?? null;
}

export interface TopicNeighbors {
  readonly index: number;
  readonly prev: string | null;
  readonly next: string | null;
}

/** O lugar de um tópico na ordem do módulo; null se não estiver nele. */
export function topicNeighbors(slugs: readonly string[], slug: string): TopicNeighbors | null {
  const index = slugs.indexOf(slug);
  if (index < 0) return null;
  return { index, prev: slugs[index - 1] ?? null, next: slugs[index + 1] ?? null };
}
