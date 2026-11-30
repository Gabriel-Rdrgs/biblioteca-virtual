import { describe, expect, it } from "vitest";
import { missedQuestionIds } from "@/lib/my-errors";
import { examReadiness, levelOf, type ReadinessInput } from "@/lib/domain/readiness";
import {
  COST,
  buildSessionPlan,
  minutesOf,
  stepProgress,
  type SessionInput,
} from "@/lib/domain/session-plan";
import { checkAnswer, normalizeAnswer, shortAnswerOf, suggestedGrade } from "@/lib/domain/typed-answer";
import { weeklySummary } from "@/lib/domain/weekly";

const base: SessionInput = {
  minutes: 30,
  dueDecks: [],
  errors: [],
  reviews: [],
  fallbackAreaIds: ["parasito"],
};

describe("Estudar agora: a sessão", () => {
  it("põe erros, cartões, revisões e questões nessa ordem, dentro do tempo", () => {
    const steps = buildSessionPlan({
      ...base,
      errors: Array.from({ length: 40 }, (_, i) => `q${i}`),
      dueDecks: [
        { deckId: "oficial:a", title: "A", href: "/flashcards/a", count: 50 },
        { deckId: "oficial:b", title: "B", href: "/flashcards/b", count: 8 },
      ],
      reviews: [{ id: "r1", title: "Revisar: crânio (D+1)" }],
      nextExam: { label: "N2 de MAC I", areaIds: ["anato"], daysLeft: 6 },
    });
    expect(steps.map((s) => s.kind)).toEqual(["erros", "cartoes", "cartoes", "revisao"]);
    // Erros: no máximo 30% de 30 min, a 75 s cada.
    expect(steps[0]?.count).toBe(Math.floor((30 * 60 * 0.3) / COST.question));
    expect(steps[0]?.href).toContain("origem=erros&questoes=q0,q1");
    expect(steps[1]?.href).toBe("/flashcards/a?pendentes=1");
    expect(minutesOf(steps)).toBeLessThanOrEqual(30);
  });

  it("o baralho de erros abre na aba dos cartões, só com os pendentes", () => {
    const steps = buildSessionPlan({
      ...base,
      dueDecks: [
        { deckId: "meus-erros", title: "Meus erros", href: "/estudar/erros?modo=cartoes", count: 3 },
      ],
    });
    expect(steps[0]?.href).toBe("/estudar/erros?modo=cartoes&pendentes=1");
  });

  it("preenche com questões da próxima prova quando sobra tempo", () => {
    const steps = buildSessionPlan({
      ...base,
      minutes: 15,
      nextExam: { label: "N2 de MAC I", areaIds: ["anato", "histo"], daysLeft: 1 },
    });
    expect(steps).toHaveLength(1);
    expect(steps[0]).toMatchObject({ kind: "questoes", count: 12 });
    expect(steps[0]?.href).toBe("/estudar/rapido?areas=anato,histo&n=12");
    expect(steps[0]?.detail).toContain("amanhã");
  });

  it("o tempo que sobra volta para os cartões", () => {
    const steps = buildSessionPlan({
      ...base,
      minutes: 15,
      fallbackAreaIds: [],
      dueDecks: [{ deckId: "d", title: "D", href: "/flashcards/d", count: 200 }],
    });
    expect(steps).toHaveLength(1);
    expect(steps[0]?.count).toBe(60);
  });

  it("sem nada pendente e sem áreas, não há sessão", () => {
    expect(buildSessionPlan({ ...base, fallbackAreaIds: [] })).toEqual([]);
  });

  it("lê o progresso no diário, uma resposta para uma etapa só", () => {
    const steps = buildSessionPlan({
      ...base,
      errors: ["q1", "q2", "q3"],
      dueDecks: [{ deckId: "oficial:a", title: "A", href: "/f/a", count: 3 }],
      nextExam: { label: "N2", areaIds: ["parasito"], daysLeft: 5 },
    });
    const t0 = 1_000;
    const events = [
      { t: 500, mode: "rapido", ref: "q1", group: "parasito" }, // antes da sessão
      { t: 1_100, mode: "rapido", ref: "q1", group: "parasito" },
      { t: 1_200, mode: "rapido", ref: "q2", group: "parasito" },
      { t: 1_300, mode: "flashcards", ref: "oficial:a#c1" },
      { t: 1_400, mode: "rapido", ref: "q99", group: "parasito" },
    ];
    const progress = stepProgress(steps, events, t0, new Set());
    expect(progress.erros).toBe(2);
    expect(progress["cartoes-oficial:a"]).toBe(1);
    // q1 e q2 já contaram para a fila de erros; só q99 conta para as questões.
    expect(progress.questoes).toBe(1);
    expect(stepProgress(steps, events, t0, new Set(["erros"])).erros).toBe(3);
  });
});

describe("Como estou para a prova", () => {
  const input: ReadinessInput = {
    daysLeft: 6,
    questions: { answered: 40, correct: 30, distinct: 30, total: 60 },
    axes: [
      { id: "a", label: "Ossos do crânio", answered: 10, correct: 3 },
      { id: "b", label: "Coluna", answered: 5, correct: 5 },
      { id: "c", label: "Pouco visto", answered: 2, correct: 0 },
    ],
    cards: { total: 100, mastered: 50, due: 12 },
    plan: { total: 0, done: 0 },
    focusSeconds: 5 * 3600,
  };

  it("pesa os sinais, e o que não tem base sai da conta", () => {
    const r = examReadiness(input);
    // acerto .75×35 + cobertura .5×15 + cartões .5×25 + foco .5×15, sobre 90
    expect(r.score).toBe(Math.round(((0.75 * 35 + 0.5 * 15 + 0.5 * 25 + 0.5 * 15) / 90) * 100));
    expect(r.signals.find((s) => s.key === "plano")?.value).toBeNull();
    expect(r.level).toBe(levelOf(r.score));
  });

  it("aponta o ponto fraco primeiro (com ao menos 3 respostas)", () => {
    const r = examReadiness(input);
    expect(r.weakAxes.map((a) => a.id)).toEqual(["a"]);
    expect(r.advice[0]).toMatchObject({ kind: "eixo", axisId: "a" });
    expect(r.advice.some((a) => a.kind === "cartoes")).toBe(true);
    expect(r.advice.some((a) => a.kind === "plano")).toBe(true);
  });

  it("com menos de 10 respostas, o acerto não conta", () => {
    const r = examReadiness({ ...input, questions: { answered: 4, correct: 4, distinct: 4, total: 60 } });
    expect(r.signals.find((s) => s.key === "acerto")?.value).toBeNull();
    expect(r.advice.some((a) => a.kind === "questoes")).toBe(true);
  });

  it("o semáforo", () => {
    expect([levelOf(80), levelOf(50), levelOf(20)]).toEqual(["verde", "amarelo", "vermelho"]);
  });
});

describe("Resumo da semana", () => {
  const now = new Date(2026, 10, 29, 20);
  const at = (day: number, mode = "rapido", ok = true, axis?: string) => ({
    t: new Date(2026, 10, day, 10).getTime(),
    mode,
    ok,
    group: "parasito",
    groupLabel: "Parasitologia",
    ...(axis ? { axis, axisLabel: axis } : {}),
  });

  it("compara os últimos 7 dias com os 7 anteriores", () => {
    const events = [
      at(29),
      at(28, "rapido", false, "Giardíase"),
      at(28, "rapido", false, "Giardíase"),
      at(27, "rapido", false, "Giardíase"),
      at(26, "flashcards"),
      at(20), // semana anterior
    ];
    const week = weeklySummary(events, { "2026-11-25": 1800, "2026-11-18": 600 }, now);
    expect(week.start).toBe("2026-11-23");
    expect(week.end).toBe("2026-11-29");
    expect(week.current).toEqual({
      focusSeconds: 1800,
      answered: 4,
      correct: 1,
      cards: 1,
      activeDays: 5,
    });
    expect(week.previous).toMatchObject({ answered: 1, focusSeconds: 600, activeDays: 2 });
    expect(week.weakest).toMatchObject({ label: "Giardíase", percent: 0 });
    expect(week.next).toContain("Giardíase");
  });
});

describe("Resposta digitada", () => {
  it("ignora acento, maiúscula, artigo e pontuação", () => {
    expect(normalizeAnswer("O Músculo  Masseter.")).toBe("musculo masseter");
    expect(checkAnswer("musculo masseter", "Músculo masseter")).toBe("certo");
  });

  it("um erro de digitação é quase; outra palavra é erro", () => {
    expect(checkAnswer("maseter", "Masseter")).toBe("quase");
    expect(checkAnswer("temporal", "Masseter")).toBe("errado");
    expect(checkAnswer("", "Masseter")).toBe("errado");
  });

  it("aceita as alternativas do gabarito", () => {
    expect(checkAnswer("cubito", "Ulna / cúbito")).toBe("certo");
    expect(suggestedGrade("quase")).toBe("quase");
  });

  it("só pede para digitar respostas curtas", () => {
    expect(shortAnswerOf("**Forame oval**")).toBe("Forame oval");
    expect(shortAnswerOf("Uma explicação longa\ncom duas linhas")).toBeNull();
    expect(shortAnswerOf("x".repeat(61))).toBeNull();
  });
});

describe("Meus erros", () => {
  it("as erradas do rápido e do simulado, a mais recente primeiro, sem repetir", () => {
    expect(
      missedQuestionIds([
        { mode: "rapido", ref: "q1", ok: false },
        { mode: "flashcards", ref: "d#c", ok: false },
        { mode: "simulado", ref: "q2", ok: false },
        { mode: "rapido", ref: "q3", ok: true },
        { mode: "rapido", ref: "q1", ok: false },
      ]),
    ).toEqual(["q1", "q2"]);
  });
});
