/**
 * A trilha de um tópico: resumo → cartões → questões no estilo da prova →
 * (a lâmina, nos tópicos de histologia) → concluir (e agendar as revisões). Sempre nessa ordem, porque é a ordem
 * em que se aprende: entender, lembrar, aplicar.
 *
 * O progresso de cartões e questões é lido do diário de estudo desde que a
 * trilha começou — ninguém precisa marcar nada à mão quando o app consegue
 * ver. O resumo se marca ao chegar ao fim dele; o que acontece fora do
 * alcance do diário (o tema da prova prática) tem um "fiz".
 *
 * Puro: o estado entra, os passos saem.
 */

export type TrailStepId = "resumo" | "cartoes" | "questoes" | "lamina" | "concluir";

export interface TrailRun {
  readonly startedAt: number;
  /** Quando chegou ao fim do resumo. */
  readonly readAt?: number;
  /** Passos marcados à mão ("fiz", "pular"). */
  readonly manual: readonly TrailStepId[];
  /** Revisão agendada que esta volta cumpre, quando é revisão. */
  readonly reviewOf?: string;
  /** Tarefa de estudo da agenda (do plano até a prova) que esta volta cumpre. */
  readonly taskOf?: string;
}

export interface TrailScope {
  readonly decks: readonly string[];
  /** Respostas que fecham o passo dos cartões (0 = o passo usa as perguntas do resumo). */
  readonly cardTarget: number;
  readonly axes: readonly string[];
  /** Respostas que fecham o passo das questões. */
  readonly questionTarget: number;
  /** Tema da prova prática, quando as questões são de lá. */
  readonly practiceTopic?: string;
  /** A lâmina do tema (histologia): o passo fecha com `target` respostas no microscópio. */
  readonly slide?: { readonly slug: string; readonly target: number };
}

export interface TrailEvent {
  readonly t: number;
  readonly mode: string;
  readonly ref: string;
  readonly axis?: string;
}

export interface TrailStep {
  readonly id: TrailStepId;
  readonly done: boolean;
  /** Feitos / meta, quando o passo conta respostas. */
  readonly count?: number;
  readonly target?: number;
}

export function trailSteps(scope: TrailScope, run: TrailRun, events: readonly TrailEvent[]): TrailStep[] {
  const recent = events.filter((e) => e.t >= run.startedAt);
  const manual = new Set(run.manual);

  const cards = recent.filter(
    (e) => e.mode === "flashcards" && scope.decks.some((d) => e.ref.startsWith(`${d}#`)),
  ).length;

  const axes = new Set(scope.axes);
  const practiceAxis = scope.practiceTopic ? `pratica:${scope.practiceTopic}` : null;
  const questions = recent.filter(
    (e) =>
      ((e.mode === "rapido" || e.mode === "simulado") && e.axis && axes.has(e.axis)) ||
      (e.mode === "pratica" && practiceAxis !== null && e.axis === practiceAxis),
  ).length;

  const cardTarget = scope.cardTarget;
  const questionTarget = scope.questionTarget;

  const slidePrefix = scope.slide ? `histologia:${scope.slide.slug}:` : null;
  const slideAnswers = slidePrefix
    ? recent.filter((e) => e.mode === "histologia" && e.ref.startsWith(slidePrefix)).length
    : 0;
  const slideTarget = scope.slide?.target ?? 0;

  const resumo = Boolean(run.readAt) || manual.has("resumo");
  const cartoes = manual.has("cartoes") || (cardTarget > 0 && cards >= cardTarget);
  const questoes =
    manual.has("questoes") || (questionTarget > 0 && questions >= questionTarget);

  return [
    { id: "resumo", done: resumo },
    {
      id: "cartoes",
      done: cartoes,
      ...(cardTarget > 0 ? { count: Math.min(cards, cardTarget), target: cardTarget } : {}),
    },
    {
      id: "questoes",
      done: questoes,
      ...(questionTarget > 0
        ? { count: Math.min(questions, questionTarget), target: questionTarget }
        : {}),
    },
    ...(scope.slide
      ? [
          {
            id: "lamina" as const,
            done: manual.has("lamina") || (slideTarget > 0 && slideAnswers >= slideTarget),
            ...(slideTarget > 0 ? { count: Math.min(slideAnswers, slideTarget), target: slideTarget } : {}),
          },
        ]
      : []),
    { id: "concluir", done: manual.has("concluir") },
  ];
}

/** A ordem dos passos de uma trilha (a lâmina só quando o tópico tem uma). */
export function trailOrder(scope: Pick<TrailScope, "slide">): readonly TrailStepId[] {
  return scope.slide
    ? ["resumo", "cartoes", "questoes", "lamina", "concluir"]
    : ["resumo", "cartoes", "questoes", "concluir"];
}

/** O passo em que a pessoa está: o primeiro que falta. */
export function currentStep(steps: readonly TrailStep[]): TrailStepId | null {
  return steps.find((s) => !s.done)?.id ?? null;
}

/** Metas de uma volta: dez cartões e cinco questões, ou menos se não houver tantos. */
export function trailTargets(cards: number, questions: number): { cardTarget: number; questionTarget: number } {
  return { cardTarget: Math.min(10, cards), questionTarget: Math.min(5, questions) };
}
