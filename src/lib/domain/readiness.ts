/**
 * "Como estou para a prova": os sinais que o Atlas já tem, juntos.
 *
 * Cinco sinais, cada um de 0 a 1, com um peso:
 *
 * - acerto nas questões das áreas da prova (35) — só conta a partir de 10
 *   respostas; antes disso é palpite;
 * - cobertura do banco: quantas questões diferentes você já fez (15);
 * - cartões dominados nos baralhos da matéria (25);
 * - o plano até a prova, quanto já foi marcado como feito (10);
 * - horas de foco na matéria nos últimos 14 dias, contra 10 h (15).
 *
 * Um sinal sem base (a matéria não tem baralho, você não gerou o plano) sai
 * da conta e o peso dele se divide entre os outros — ninguém perde ponto
 * pelo que o Atlas não tem.
 *
 * Puro: os números entram, a leitura sai.
 */

export type Level = "verde" | "amarelo" | "vermelho";

export interface AxisRate {
  readonly id: string;
  readonly label: string;
  readonly answered: number;
  readonly correct: number;
}

export interface ReadinessInput {
  readonly daysLeft: number;
  readonly questions: {
    readonly answered: number;
    readonly correct: number;
    /** Questões diferentes já respondidas. */
    readonly distinct: number;
    /** Objetivas no banco para as áreas da prova. */
    readonly total: number;
  };
  readonly axes: readonly AxisRate[];
  readonly cards: { readonly total: number; readonly mastered: number; readonly due: number };
  readonly plan: { readonly total: number; readonly done: number };
  readonly focusSeconds: number;
}

export interface Signal {
  readonly key: "acerto" | "cobertura" | "cartoes" | "plano" | "foco";
  readonly label: string;
  /** 0 a 1, ou null quando não há base. */
  readonly value: number | null;
  readonly detail: string;
  readonly weight: number;
}

export interface Advice {
  readonly text: string;
  readonly kind: "eixo" | "cartoes" | "questoes" | "foco" | "plano" | "ok";
  readonly axisId?: string;
}

export interface Readiness {
  /** 0 a 100. */
  readonly score: number;
  readonly level: Level;
  readonly headline: string;
  readonly signals: readonly Signal[];
  /** Eixos com ao menos 3 respostas e menos de 60% de acerto, o pior primeiro. */
  readonly weakAxes: readonly AxisRate[];
  readonly advice: readonly Advice[];
}

export const FOCUS_TARGET_SECONDS = 10 * 3600;
const MIN_ANSWERS = 10;

function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

function hours(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  return h ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`;
}

export function levelOf(score: number): Level {
  return score >= 70 ? "verde" : score >= 45 ? "amarelo" : "vermelho";
}

export function examReadiness(input: ReadinessInput): Readiness {
  const { questions: q, cards, plan, axes } = input;

  const signals: Signal[] = [
    {
      key: "acerto",
      label: "Acerto nas questões",
      value: q.answered >= MIN_ANSWERS ? q.correct / q.answered : null,
      detail:
        q.answered >= MIN_ANSWERS
          ? `${pct(q.correct / q.answered)} em ${q.answered} respostas`
          : q.total > 0
            ? `${q.answered} de ${MIN_ANSWERS} respostas para medir`
            : "sem questões no banco",
      weight: 35,
    },
    {
      key: "cobertura",
      label: "Banco de questões feito",
      value: q.total > 0 ? Math.min(1, q.distinct / q.total) : null,
      detail: q.total > 0 ? `${q.distinct} de ${q.total} questões` : "sem questões no banco",
      weight: 15,
    },
    {
      key: "cartoes",
      label: "Cartões dominados",
      value: cards.total > 0 ? cards.mastered / cards.total : null,
      detail:
        cards.total > 0
          ? `${cards.mastered} de ${cards.total}${cards.due ? ` · ${cards.due} vencidos` : ""}`
          : "sem baralhos da matéria",
      weight: 25,
    },
    {
      key: "plano",
      label: "Plano até a prova",
      value: plan.total > 0 ? plan.done / plan.total : null,
      detail: plan.total > 0 ? `${plan.done} de ${plan.total} tarefas feitas` : "plano não agendado",
      weight: 10,
    },
    {
      key: "foco",
      label: "Foco na matéria (14 dias)",
      value: Math.min(1, input.focusSeconds / FOCUS_TARGET_SECONDS),
      detail: `${hours(input.focusSeconds)} de ${hours(FOCUS_TARGET_SECONDS)}`,
      weight: 15,
    },
  ];

  const counted = signals.filter((s) => s.value !== null);
  const weight = counted.reduce((n, s) => n + s.weight, 0);
  const score = weight
    ? Math.round((counted.reduce((n, s) => n + (s.value ?? 0) * s.weight, 0) / weight) * 100)
    : 0;
  const level = levelOf(score);

  const weakAxes = axes
    .filter((a) => a.answered >= 3 && a.correct / a.answered < 0.6)
    .sort((a, b) => a.correct / a.answered - b.correct / b.answered || b.answered - a.answered);

  const advice: Advice[] = [];
  for (const axis of weakAxes.slice(0, 2)) {
    advice.push({
      kind: "eixo",
      axisId: axis.id,
      text: `Reforce ${axis.label}: ${pct(axis.correct / axis.answered)} em ${axis.answered} respostas.`,
    });
  }
  if (cards.due > 0) {
    advice.push({ kind: "cartoes", text: `Revise os ${cards.due} cartões vencidos da matéria.` });
  }
  if (q.total > 0 && q.answered < MIN_ANSWERS) {
    advice.push({
      kind: "questoes",
      text: "Responda ao menos 10 questões: sem elas, o acerto é só palpite.",
    });
  } else if (q.total > 0 && q.distinct / q.total < 0.5) {
    advice.push({
      kind: "questoes",
      text: `Faltam ${q.total - q.distinct} questões do banco que você nunca viu.`,
    });
  }
  if (plan.total === 0 && input.daysLeft > 1) {
    advice.push({ kind: "plano", text: "Gere o plano até a prova e ponha na sua agenda." });
  }
  if (input.focusSeconds < FOCUS_TARGET_SECONDS / 3) {
    advice.push({
      kind: "foco",
      text: `Só ${hours(input.focusSeconds)} de foco nesta matéria nas últimas duas semanas.`,
    });
  }
  if (advice.length === 0) {
    advice.push({ kind: "ok", text: "Tudo em dia: mantenha as revisões e faça um simulado." });
  }

  const when =
    input.daysLeft <= 0
      ? "é hoje"
      : input.daysLeft === 1
        ? "é amanhã"
        : `faltam ${input.daysLeft} dias`;
  const headline =
    level === "verde"
      ? `No caminho certo — ${when}.`
      : level === "amarelo"
        ? `Dá para chegar bem, mas ${when}: ataque os pontos fracos.`
        : `Atenção: ${when} e ainda há muito a cobrir.`;

  return { score, level, headline, signals, weakAxes, advice };
}
