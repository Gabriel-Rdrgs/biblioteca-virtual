import { describe, expect, it } from "vitest";
import { seedDecks } from "@/lib/data/flashcards";
import { bankQuestions } from "@/lib/data/questions";
import { aes1Discursivas } from "@/lib/data/questions/aes-1-discursivas";
import { aes1Objetivas } from "@/lib/data/questions/aes-1-objetivas";
import { celulaOrganelasMembrana } from "@/lib/data/topicos/aulas/celula-organelas-membrana";
import { COVERAGE_TARGET, lessonCoverage } from "@/lib/domain/lesson-coverage";
import { BOOK_SHORT } from "@/lib/domain/provenance";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import { getTopic } from "@/lib/repository/topics";

/**
 * O piloto de AES 1 (eixo celula-organelas-membrana): a aula com imagens,
 * as questões no formato pedido e o baralho que o tópico acha pelo eixo.
 */

const AXIS = "celula-organelas-membrana";
const all = [...aes1Objetivas, ...aes1Discursivas].filter((q) => q.axisId === AXIS);

describe("AES 1 · célula, organelas e membrana", () => {
  it("a aula tem ao menos seis imagens, todas esquemas próprios, e fontes com citação curta", () => {
    const c = lessonCoverage(celulaOrganelasMembrana.blocks);
    expect(c.images).toBeGreaterThanOrEqual(COVERAGE_TARGET.images);
    expect(c.schemas).toBeGreaterThanOrEqual(1);
    expect(c.sectionsWithoutImage).toEqual([]);
    for (const [key, p] of Object.entries(celulaOrganelasMembrana.sources)) {
      expect(provenanceSchema.safeParse(p).success, key).toBe(true);
      expect(BOOK_SHORT[p.book], key).toBeTruthy();
    }
  });

  it("as perguntas do fim são pelo menos oito", () => {
    const items = celulaOrganelasMembrana.blocks.flatMap((b) =>
      b.type === "perguntas" ? b.items : [],
    );
    expect(items.length).toBeGreaterThanOrEqual(8);
  });

  it("as questões estão pendentes, com fonte, dificuldade e no banco", () => {
    expect(all).toHaveLength(15);
    for (const q of all) {
      expect(q.reviewStatus, q.id).toBe("pendente");
      expect(q.areaId, q.id).toBe("celula-bioquimica");
      expect(q.difficulty, q.id).toBeDefined();
      expect(q.provenance?.length, q.id).toBeGreaterThan(0);
      for (const p of q.provenance ?? [])
        expect(provenanceSchema.safeParse(p).success, q.id).toBe(true);
      expect(bankQuestions, q.id).toContain(q);
    }
  });

  it("12 objetivas (dificuldade 3/5/4), quatro opções distintas e gabarito variado", () => {
    const objs = all.filter((q) => q.kind === "objetiva");
    expect(objs).toHaveLength(12);
    expect([1, 2, 3].map((d) => objs.filter((q) => q.difficulty === d).length)).toEqual([3, 5, 4]);
    for (const q of objs) {
      if (q.kind !== "objetiva") continue;
      expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
      expect(q.explanation.length, q.id).toBeGreaterThan(80);
    }
    const letters = new Set(objs.map((q) => (q.kind === "objetiva" ? q.answer : "")));
    expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("3 discursivas, com os pontos dos itens somando o valor e o esperado por ideia", () => {
    const disc = all.filter((q) => q.kind === "discursiva");
    expect(disc).toHaveLength(3);
    for (const q of disc) {
      if (q.kind !== "discursiva") continue;
      expect(q.items.reduce((s, i) => s + i.points, 0)).toBeCloseTo(q.points);
      for (const item of q.items) expect(item.expected.length).toBeGreaterThan(1);
    }
  });

  it("o baralho tem 20 a 30 cartões de texto do eixo, e o tópico o acha", () => {
    const deck = seedDecks.find((d) => d.slug === "aes1-celula-organelas-membrana");
    expect(deck).toBeDefined();
    expect(deck!.cards.length).toBeGreaterThanOrEqual(20);
    expect(deck!.cards.length).toBeLessThanOrEqual(30);
    for (const c of deck!.cards) {
      expect(c.kind).toBe("texto");
      if (c.kind === "texto") expect(c.axisId).toBe(AXIS);
    }
    const topic = getTopic(`celula-bioquimica-${AXIS}`);
    expect(topic?.decks[0]).toBe(deck!.id);
    expect(topic?.questionAxes).toEqual([{ areaId: "celula-bioquimica", axisId: AXIS }]);
    expect(topic?.disciplineId).toBe("aes-1");
  });
});
