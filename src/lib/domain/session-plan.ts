/**
 * "Estudar agora": a sessão do dia, montada para o tempo que a pessoa tem.
 *
 * Quatro fontes, nesta ordem de prioridade, porque é a ordem em que o
 * esquecimento cobra:
 *
 * 1. a fila de erros — o que você já errou e ainda não acertou duas vezes;
 * 2. os cartões vencidos — cada dia de atraso dobra o trabalho depois;
 * 3. as revisões agendadas para hoje (D+1, D+7, plano da prova);
 * 4. questões da próxima prova, para preencher o que sobrar.
 *
 * Cada fonte tem um teto, para uma fila de erros enorme não engolir a
 * sessão inteira; o que sobra de uma passa para a seguinte, e o que sobra
 * no fim volta para os cartões.
 *
 * Puro: o estado entra, os passos saem. Quem executa é a tela.
 */

/** Segundos que cada coisa costuma levar. */
export const COST = { card: 15, question: 75, review: 10 * 60 } as const;

/** Menos que isto não dá para rever nada com calma. */
const MIN_REVIEW = 5 * 60;

export type StepKind = "erros" | "cartoes" | "revisao" | "questoes";

export interface SessionStep {
  readonly id: string;
  readonly kind: StepKind;
  readonly title: string;
  readonly detail: string;
  /** Para onde a etapa leva; a revisão agendada sem endereço é só marcar. */
  readonly href?: string;
  /** Quantas respostas fecham a etapa (cartões ou questões). */
  readonly count: number;
  readonly seconds: number;
  /** Como reconhecer, no diário de estudo, o que pertence à etapa. */
  readonly match:
    | { readonly mode: "flashcards"; readonly refPrefix: string }
    | { readonly mode: "rapido"; readonly refs: readonly string[] }
    | { readonly mode: "rapido"; readonly groups: readonly string[] }
    | { readonly mode: "manual"; readonly planId: string };
}

export interface SessionInput {
  readonly minutes: number;
  /** Baralhos com cartões vencidos, o mais atrasado primeiro. */
  readonly dueDecks: readonly {
    readonly deckId: string;
    readonly title: string;
    readonly href: string;
    readonly count: number;
  }[];
  /** A fila de erros, o mais errado primeiro. */
  readonly errors: readonly string[];
  /** Revisões agendadas para hoje e ainda não feitas. */
  readonly reviews: readonly { readonly id: string; readonly title: string }[];
  /** A próxima prova, com as áreas do banco que ela cobre. */
  readonly nextExam?: {
    readonly label: string;
    readonly areaIds: readonly string[];
    readonly daysLeft: number;
  };
  /** Áreas para as questões, quando não há prova pela frente. */
  readonly fallbackAreaIds: readonly string[];
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

export function minutesOf(steps: readonly SessionStep[]): number {
  return Math.round(steps.reduce((n, s) => n + s.seconds, 0) / 60);
}

export function buildSessionPlan(input: SessionInput): SessionStep[] {
  const budget = Math.max(5, input.minutes) * 60;
  let left = budget;
  const steps: SessionStep[] = [];

  // 1. Erros: até 30% do tempo, no mínimo três se couberem.
  if (input.errors.length > 0) {
    const cap = Math.max(Math.floor((budget * 0.3) / COST.question), 3);
    const n = Math.min(input.errors.length, cap, Math.floor(left / COST.question), 100);
    if (n > 0) {
      const refs = input.errors.slice(0, n);
      steps.push({
        id: "erros",
        kind: "erros",
        title: "Fila de erros",
        detail: `${plural(n, "questão", "questões")} que você errou, as mais erradas primeiro`,
        href: `/estudar/rapido?origem=erros&questoes=${refs.join(",")}`,
        count: n,
        seconds: n * COST.question,
        match: { mode: "rapido", refs },
      });
      left -= n * COST.question;
    }
  }

  // 2. Cartões vencidos: até 50% do tempo, no máximo três baralhos.
  const cardSteps: { deck: SessionInput["dueDecks"][number]; n: number }[] = [];
  let cardBudget = Math.min(left, Math.floor(budget * 0.5));
  for (const deck of input.dueDecks) {
    if (cardSteps.length >= 3 || cardBudget < COST.card * 3) break;
    const n = Math.min(deck.count, Math.floor(cardBudget / COST.card));
    if (n <= 0) break;
    cardSteps.push({ deck, n });
    cardBudget -= n * COST.card;
    left -= n * COST.card;
  }

  // 3. Revisões agendadas: até dez minutos cada (cinco, no mínimo), até duas.
  const reviewSteps: SessionStep[] = [];
  for (const review of input.reviews.slice(0, 2)) {
    if (left < MIN_REVIEW) break;
    const seconds = Math.min(COST.review, left);
    reviewSteps.push({
      id: `revisao-${review.id}`,
      kind: "revisao",
      title: review.title,
      detail: "Revisão agendada para hoje",
      count: 1,
      seconds,
      match: { mode: "manual", planId: review.id },
    });
    left -= seconds;
  }

  // 4. Questões da próxima prova com o que sobrar (se der ao menos três).
  let questionStep: SessionStep | null = null;
  const areas = input.nextExam?.areaIds.length ? input.nextExam.areaIds : input.fallbackAreaIds;
  const nq = Math.min(Math.floor(left / COST.question), 20);
  if (nq >= 3 && areas.length > 0) {
    questionStep = {
      id: "questoes",
      kind: "questoes",
      title: input.nextExam ? `Questões para ${input.nextExam.label}` : "Questões do banco",
      detail: input.nextExam
        ? `${plural(nq, "questão", "questões")} · a prova é ${input.nextExam.daysLeft <= 1 ? (input.nextExam.daysLeft === 0 ? "hoje" : "amanhã") : `em ${input.nextExam.daysLeft} dias`}`
        : `${plural(nq, "questão", "questões")} sorteadas`,
      href: `/estudar/rapido?areas=${areas.join(",")}&n=${nq}`,
      count: nq,
      seconds: nq * COST.question,
      match: { mode: "rapido", groups: areas },
    };
    left -= nq * COST.question;
  }

  // O que sobrou volta para os cartões já escolhidos (ou para o próximo baralho).
  for (const step of cardSteps) {
    if (left < COST.card) break;
    const more = Math.min(step.deck.count - step.n, Math.floor(left / COST.card));
    step.n += more;
    left -= more * COST.card;
  }
  if (left >= COST.card * 5 && cardSteps.length < 3) {
    for (const deck of input.dueDecks.slice(cardSteps.length)) {
      if (cardSteps.length >= 3 || left < COST.card * 5) break;
      const n = Math.min(deck.count, Math.floor(left / COST.card));
      cardSteps.push({ deck, n });
      left -= n * COST.card;
    }
  }

  for (const { deck, n } of cardSteps) {
    steps.push({
      id: `cartoes-${deck.deckId}`,
      kind: "cartoes",
      title: deck.title,
      detail:
        n < deck.count
          ? `${n} de ${plural(deck.count, "cartão vencido", "cartões vencidos")}`
          : plural(n, "cartão vencido", "cartões vencidos"),
      href: `${deck.href}${deck.href.includes("?") ? "&" : "?"}pendentes=1`,
      count: n,
      seconds: n * COST.card,
      match: { mode: "flashcards", refPrefix: `${deck.deckId}#` },
    });
  }
  steps.push(...reviewSteps);
  if (questionStep) steps.push(questionStep);
  return steps;
}

export interface LoggedAnswer {
  readonly t: number;
  readonly mode: string;
  readonly ref: string;
  readonly group?: string;
}

/**
 * Quanto de cada etapa já foi feito desde que a sessão começou, lendo o
 * diário. Uma resposta conta para uma etapa só: a fila de erros vem antes
 * das questões da prova, para a mesma questão não fechar as duas.
 */
export function stepProgress(
  steps: readonly SessionStep[],
  events: readonly LoggedAnswer[],
  since: number,
  manualDone: ReadonlySet<string>,
): Record<string, number> {
  const out: Record<string, number> = {};
  const used = new Set<number>();
  const recent = events
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => e.t >= since);
  for (const step of steps) {
    const m = step.match;
    if (m.mode === "manual") {
      out[step.id] = manualDone.has(step.id) ? 1 : 0;
      continue;
    }
    let n = 0;
    for (const { e, i } of recent) {
      if (used.has(i) || e.mode !== m.mode) continue;
      const hit =
        "refPrefix" in m
          ? e.ref.startsWith(m.refPrefix)
          : "refs" in m
            ? m.refs.includes(e.ref)
            : Boolean(e.group && m.groups.includes(e.group));
      if (!hit) continue;
      used.add(i);
      n++;
    }
    out[step.id] = manualDone.has(step.id) ? step.count : Math.min(n, step.count);
  }
  return out;
}
