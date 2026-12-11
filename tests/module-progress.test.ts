import { describe, expect, it } from "vitest";
import {
  moduleProgress,
  nextTopic,
  topicNeighbors,
  topicNumber,
  topicState,
} from "@/lib/domain/module-progress";

const slugs = ["a", "b", "c", "d"];

describe("o progresso de um módulo", () => {
  it("lê o estado do tópico como a lista de tópicos", () => {
    expect(topicState(undefined)).toBe("novo");
    expect(topicState({ completedAt: 1 })).toBe("concluido");
    // Recomeçou um tópico já concluído: está em andamento de novo.
    expect(topicState({ completedAt: 1, run: {} })).toBe("andamento");
  });

  it("conta concluídos e em andamento; só os concluídos fazem a porcentagem", () => {
    const store = { a: { completedAt: 1 }, b: { run: {} }, x: { completedAt: 2 } };
    expect(moduleProgress(slugs, store)).toEqual({ total: 4, done: 1, inProgress: 1, percent: 25 });
    expect(moduleProgress([], store)).toEqual({ total: 0, done: 0, inProgress: 0, percent: 0 });
    expect(moduleProgress(["a", "b", "c"], { a: { completedAt: 1 } }).percent).toBe(33);
  });

  it("continua pelo primeiro tópico não concluído, na ordem do módulo", () => {
    expect(nextTopic(slugs, {})).toBe("a");
    expect(nextTopic(slugs, { a: { completedAt: 1 }, c: { run: {} } })).toBe("b");
    const all = Object.fromEntries(slugs.map((s) => [s, { completedAt: 1 }]));
    expect(nextTopic(slugs, all)).toBeNull();
  });

  it("numera e acha os vizinhos", () => {
    expect(topicNumber(3, 0)).toBe("3.1");
    expect(topicNumber(12, 4)).toBe("12.5");
    expect(topicNeighbors(slugs, "a")).toEqual({ index: 0, prev: null, next: "b" });
    expect(topicNeighbors(slugs, "d")).toEqual({ index: 3, prev: "c", next: null });
    expect(topicNeighbors(slugs, "z")).toBeNull();
  });
});
