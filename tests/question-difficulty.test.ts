import { describe, expect, it } from "vitest";
import { practiceData } from "@/lib/data/pratica";
import { bankQuestions } from "@/lib/data/questions";
import { DIFFICULTY_LEVELS, isDifficultyLevel } from "@/lib/domain/difficulty";

/**
 * Toda questão do banco e toda estação da prova prática têm nível de 1 a 5
 * (docs/DIFICULDADE.md).
 *
 * Exceção temporária: as questões de IESCG I (área `sus-aps`) estavam sendo
 * escritas em outra frente quando a escala entrou e serão classificadas
 * depois. Quando forem, apague `PENDENTES` e o filtro: o teste passa a
 * cobrir o banco inteiro.
 */
const PENDENTES = new Set(["sus-aps"]);

describe("dificuldade das questões", () => {
  const banco = bankQuestions.filter((q) => !PENDENTES.has(q.areaId));

  it("toda questão do banco tem nível de 1 a 5", () => {
    const semNivel = banco.filter((q) => !isDifficultyLevel(q.difficulty)).map((q) => q.id);
    expect(semNivel).toEqual([]);
  });

  it("toda estação da prova prática tem nível de 1 a 5", () => {
    const semNivel = practiceData.stations
      .filter((s) => !isDifficultyLevel(s.difficulty))
      .map((s) => s.id);
    expect(semNivel).toEqual([]);
  });

  it("os ids do banco e das estações não se repetem", () => {
    const ids = bankQuestions.map((q) => q.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    const est = practiceData.stations.map((s) => s.id);
    expect(est.filter((id, i) => est.indexOf(id) !== i)).toEqual([]);
  });

  it("contagem por nível (informativa)", () => {
    const porNivel = DIFFICULTY_LEVELS.map(
      (n) => `${n.label}: ${banco.filter((q) => q.difficulty === n.id).length}`,
    );
    console.info(`Questões por nível (${banco.length}): ${porNivel.join(" · ")}`);
    expect(banco.length).toBeGreaterThan(0);
  });
});
