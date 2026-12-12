import { describe, expect, it } from "vitest";
import { books } from "@/lib/data/books";
import { seedDecks } from "@/lib/data/flashcards";
import { bankQuestions } from "@/lib/data/questions";
import { iescgArea, iescgQuestions } from "@/lib/data/questions/iescg-1";
import { susApsHistoriaPoliticas } from "@/lib/data/topicos/aulas/sus-aps-historia-politicas-saude";
import { susApsReformaSanitaria } from "@/lib/data/topicos/aulas/sus-aps-reforma-sanitaria";
import { susApsPrincipiosDiretrizes } from "@/lib/data/topicos/aulas/sus-aps-principios-diretrizes-sus";
import { susApsOrganizacaoGestao } from "@/lib/data/topicos/aulas/sus-aps-organizacao-gestao-controle-social";
import { susApsApsHistoriaPnab } from "@/lib/data/topicos/aulas/sus-aps-aps-historia-pnab";
import { susApsEstrategiaSaudeFamilia } from "@/lib/data/topicos/aulas/sus-aps-estrategia-saude-familia";
import { lessonCoverage } from "@/lib/domain/lesson-coverage";
import { BOOK_SHORT } from "@/lib/domain/provenance";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import type { Lesson } from "@/lib/domain/topic-types";
import { getTopic } from "@/lib/repository/topics";

/**
 * IESCG I (SUS e atenção primária): cada eixo pronto tem aula com pelo menos
 * quatro esquemas próprios, fontes que são normas abertas citadas pelo
 * dispositivo, 10 objetivas (1:3, 2:4, 3:3), as discursivas combinadas e um
 * baralho de 20 a 30 cartões que o tópico acha pelo eixo.
 */

interface Caso {
  readonly nome: string;
  readonly lesson: Lesson;
  readonly deck: string;
  readonly discursivas: number;
}

const CASOS: readonly Caso[] = [
  {
    nome: "História das políticas de saúde",
    lesson: susApsHistoriaPoliticas,
    deck: "iescg-historia-politicas-saude",
    discursivas: 2,
  },
  {
    nome: "Reforma Sanitária",
    lesson: susApsReformaSanitaria,
    deck: "iescg-reforma-sanitaria",
    discursivas: 2,
  },
  {
    nome: "Princípios e diretrizes do SUS",
    lesson: susApsPrincipiosDiretrizes,
    deck: "iescg-principios-diretrizes-sus",
    discursivas: 3,
  },
  {
    nome: "Organização, gestão e controle social",
    lesson: susApsOrganizacaoGestao,
    deck: "iescg-organizacao-gestao-controle-social",
    discursivas: 3,
  },
  {
    nome: "História da APS e PNAB",
    lesson: susApsApsHistoriaPnab,
    deck: "iescg-aps-historia-pnab",
    discursivas: 3,
  },
  {
    nome: "Estratégia Saúde da Família",
    lesson: susApsEstrategiaSaudeFamilia,
    deck: "iescg-estrategia-saude-familia",
    discursivas: 3,
  },
];

const byId = new Map(books.map((b) => [b.id, b]));

for (const caso of CASOS) {
  const { lesson } = caso;
  const axis = lesson.axisId;
  const qs = iescgQuestions.filter((q) => q.axisId === axis);

  describe(`IESCG I · ${caso.nome}`, () => {
    it("o eixo existe na área e a aula está pendente de revisão", () => {
      expect(iescgArea.axes.map((a) => a.id)).toContain(axis);
      expect(lesson.reviewStatus).toBe("pendente");
    });

    it("a aula tem ao menos quatro esquemas e oito perguntas", () => {
      expect(lessonCoverage(lesson.blocks).schemas).toBeGreaterThanOrEqual(4);
      const items = lesson.blocks.flatMap((b) => (b.type === "perguntas" ? b.items : []));
      expect(items.length).toBeGreaterThanOrEqual(8);
      expect(lesson.blocks.some((b) => b.type === "caderno")).toBe(true);
    });

    it("toda fonte é um documento aberto do catálogo, citado pelo dispositivo", () => {
      for (const [key, p] of Object.entries(lesson.sources)) {
        expect(provenanceSchema.safeParse(p).success, key).toBe(true);
        const book = byId.get(p.book);
        expect(book?.accessType, key).toBe("public");
        expect(book?.externalUrl, key).toMatch(/^https:\/\//);
        expect(book?.provenance.reviewNote, key).toMatch(/12\/12\/2026|lido/);
        expect(BOOK_SHORT[p.book], key).toBeTruthy();
        expect(p.locator, key).toBeTruthy();
        expect(p.page, key).toBeUndefined();
      }
    });

    it("10 objetivas (1:3, 2:4, 3:3), quatro opções distintas, gabarito variado", () => {
      const objs = qs.filter((q) => q.kind === "objetiva");
      expect([1, 2, 3].map((d) => objs.filter((q) => q.difficulty === d).length)).toEqual([
        3, 4, 3,
      ]);
      for (const q of objs) {
        if (q.kind !== "objetiva") continue;
        expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
        expect(q.explanation.length, q.id).toBeGreaterThan(80);
      }
      const letters = new Set(objs.map((q) => (q.kind === "objetiva" ? q.answer : "")));
      expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
    });

    it("questões pendentes, com fonte válida e no banco", () => {
      for (const q of qs) {
        expect(q.reviewStatus, q.id).toBe("pendente");
        expect(q.provenance?.length, q.id).toBeGreaterThan(0);
        for (const p of q.provenance ?? []) {
          expect(provenanceSchema.safeParse(p).success, q.id).toBe(true);
          expect(byId.has(p.book), q.id).toBe(true);
        }
        expect(bankQuestions, q.id).toContain(q);
      }
    });

    it("discursivas com os pontos somando o valor e o esperado por ideia", () => {
      const disc = qs.filter((q) => q.kind === "discursiva");
      expect(disc).toHaveLength(caso.discursivas);
      for (const q of disc) {
        if (q.kind !== "discursiva") continue;
        expect(q.items.reduce((s, i) => s + i.points, 0)).toBeCloseTo(q.points);
        for (const item of q.items) expect(item.expected.length).toBeGreaterThan(1);
      }
    });

    it("o baralho tem de 20 a 30 cartões do eixo, e o tópico o acha", () => {
      const deck = seedDecks.find((d) => d.slug === caso.deck);
      expect(deck).toBeDefined();
      expect(deck!.cards.length).toBeGreaterThanOrEqual(20);
      expect(deck!.cards.length).toBeLessThanOrEqual(30);
      for (const c of deck!.cards) {
        expect(c.kind).toBe("texto");
        if (c.kind === "texto") expect(c.axisId).toBe(axis);
      }
      const topic = getTopic(`sus-aps-${axis}`);
      expect(topic?.decks[0]).toBe(deck!.id);
      expect(topic?.questionAxes).toEqual([{ areaId: "sus-aps", axisId: axis }]);
      expect(topic?.disciplineId).toBe("iescg-1");
      expect(topic?.area).toBe("IESCG");
    });
  });
}

it("os ids das questões de IESCG I não se repetem", () => {
  const ids = iescgQuestions.map((q) => q.id);
  expect(new Set(ids).size).toBe(ids.length);
});
