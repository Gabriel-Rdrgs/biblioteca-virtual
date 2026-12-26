import { describe, expect, it } from "vitest";
import {
  DIFFICULTY_LEVELS,
  difficultyInfo,
  difficultyLabel,
  isDifficultyLevel,
  levelFromRubricSum,
  parseDifficultyParam,
} from "@/lib/domain/difficulty";
import { pickQuickQuestions } from "@/lib/repository/exams";

describe("escala de dificuldade", () => {
  it("tem cinco níveis, em ordem, com rótulos fixos", () => {
    expect(DIFFICULTY_LEVELS.map((l) => l.id)).toEqual([1, 2, 3, 4, 5]);
    expect(DIFFICULTY_LEVELS.map((l) => l.label)).toEqual([
      "Muito fácil",
      "Fácil",
      "Média",
      "Difícil",
      "Muito difícil",
    ]);
    expect(DIFFICULTY_LEVELS.map((l) => l.short)).toEqual([
      "M. fácil",
      "Fácil",
      "Média",
      "Difícil",
      "M. difícil",
    ]);
    for (const l of DIFFICULTY_LEVELS) expect(l.description.length).toBeGreaterThan(20);
  });

  it("acha o rótulo pelo nível", () => {
    expect(difficultyLabel(1)).toBe("Muito fácil");
    expect(difficultyLabel(3)).toBe("Média");
    expect(difficultyInfo(5).short).toBe("M. difícil");
  });

  it("só aceita os inteiros de 1 a 5", () => {
    for (const ok of [1, 2, 3, 4, 5]) expect(isDifficultyLevel(ok)).toBe(true);
    for (const bad of [0, 6, 2.5, -1, "3", null, undefined, Number.NaN]) {
      expect(isDifficultyLevel(bad)).toBe(false);
    }
  });

  it("converte a soma da rubrica nas faixas do documento", () => {
    const levels = Array.from({ length: 11 }, (_, sum) => levelFromRubricSum(sum));
    expect(levels).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5]);
    expect(() => levelFromRubricSum(11)).toThrow(RangeError);
    expect(() => levelFromRubricSum(-1)).toThrow(RangeError);
    expect(() => levelFromRubricSum(4.5)).toThrow(RangeError);
  });

  it("interpreta o parâmetro de dificuldade da URL ignorando lixo e repetição", () => {
    expect(parseDifficultyParam(undefined)).toEqual([]);
    expect(parseDifficultyParam("")).toEqual([]);
    expect(parseDifficultyParam("4, 2, 4, 9, abc, 0, 1")).toEqual([1, 2, 4]);
    expect(parseDifficultyParam("5")).toEqual([5]);
  });

  it("pickQuickQuestions filtra apenas questões dos níveis pedidos", () => {
    const pick = pickQuickQuestions({ difficulties: [4, 5], count: 15, seed: 42 });
    expect(pick.questions.length).toBeGreaterThan(0);
    for (const q of pick.questions) {
      expect([4, 5]).toContain(q.difficulty);
    }
  });
});
