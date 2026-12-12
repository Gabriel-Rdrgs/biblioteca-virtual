import { describe, expect, it } from "vitest";
import { seedDecks } from "@/lib/data/flashcards";
import { bankQuestions } from "@/lib/data/questions";
import { aes1Questions } from "@/lib/data/questions/aes-1";
import { celulaOrganelasMembrana } from "@/lib/data/topicos/aulas/celula-organelas-membrana";
import { endomembranas } from "@/lib/data/topicos/aulas/endomembranas";
import { lisossomosPeroxissomos } from "@/lib/data/topicos/aulas/lisossomos-peroxissomos";
import { mitocondria } from "@/lib/data/topicos/aulas/mitocondria";
import { citoesqueleto } from "@/lib/data/topicos/aulas/citoesqueleto";
import { nucleo } from "@/lib/data/topicos/aulas/nucleo";
import { membranaPlasmatica } from "@/lib/data/topicos/aulas/membrana-plasmatica";
import { transporteHomeostase } from "@/lib/data/topicos/aulas/transporte-homeostase";
import { COVERAGE_TARGET, lessonCoverage } from "@/lib/domain/lesson-coverage";
import type { Lesson } from "@/lib/domain/topic-types";
import { BOOK_SHORT } from "@/lib/domain/provenance";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import { getTopic } from "@/lib/repository/topics";

/**
 * As aulas de Citologia de AES 1 já escritas: cada uma com imagens, as
 * questões no formato pedido (com a distribuição de dificuldade combinada) e
 * o baralho que o tópico acha pelo eixo.
 */

interface Caso {
  readonly nome: string;
  readonly lesson: Lesson;
  readonly deck: string;
  /** Objetivas por dificuldade 1, 2 e 3. */
  readonly dificuldade: readonly [number, number, number];
  readonly discursivas: number;
  readonly cartoes: number;
}

const CASOS: readonly Caso[] = [
  {
    nome: "A célula: visão geral",
    lesson: celulaOrganelasMembrana,
    deck: "aes1-celula-organelas-membrana",
    dificuldade: [2, 5, 2],
    discursivas: 2,
    cartoes: 20,
  },
  {
    nome: "Membrana plasmática",
    lesson: membranaPlasmatica,
    deck: "aes1-membrana-plasmatica",
    dificuldade: [5, 8, 7],
    discursivas: 4,
    cartoes: 26,
  },
  {
    nome: "Transporte e homeostase",
    lesson: transporteHomeostase,
    deck: "aes1-homeostase-transporte",
    dificuldade: [5, 7, 5],
    discursivas: 3,
    cartoes: 25,
  },
  {
    nome: "Retículo, Golgi e via secretora",
    lesson: endomembranas,
    deck: "aes1-endomembranas",
    dificuldade: [5, 7, 5],
    discursivas: 3,
    cartoes: 25,
  },
  {
    nome: "Lisossomos, peroxissomos e autofagia",
    lesson: lisossomosPeroxissomos,
    deck: "aes1-lisossomos-peroxissomos",
    dificuldade: [5, 7, 5],
    discursivas: 3,
    cartoes: 25,
  },
  {
    nome: "Mitocôndria",
    lesson: mitocondria,
    deck: "aes1-mitocondria",
    dificuldade: [5, 7, 5],
    discursivas: 3,
    cartoes: 25,
  },
  {
    nome: "Citoesqueleto",
    lesson: citoesqueleto,
    deck: "aes1-citoesqueleto",
    dificuldade: [5, 7, 5],
    discursivas: 3,
    cartoes: 25,
  },
  {
    nome: "Núcleo",
    lesson: nucleo,
    deck: "aes1-nucleo",
    dificuldade: [5, 7, 5],
    discursivas: 3,
    cartoes: 25,
  },
];

for (const caso of CASOS) {
  const { lesson } = caso;
  const axis = lesson.axisId;
  const qs = aes1Questions.filter((q) => q.axisId === axis);

  describe(`AES 1 · ${caso.nome}`, () => {
    it("a aula tem ao menos seis imagens e fontes com citação curta", () => {
      const c = lessonCoverage(lesson.blocks);
      expect(c.images).toBeGreaterThanOrEqual(COVERAGE_TARGET.images);
      expect(c.schemas).toBeGreaterThanOrEqual(1);
      expect(c.sectionsWithoutImage).toEqual([]);
      for (const [key, p] of Object.entries(lesson.sources)) {
        expect(provenanceSchema.safeParse(p).success, key).toBe(true);
        expect(BOOK_SHORT[p.book], key).toBeTruthy();
      }
    });

    it("as perguntas do fim são pelo menos oito", () => {
      const items = lesson.blocks.flatMap((b) => (b.type === "perguntas" ? b.items : []));
      expect(items.length).toBeGreaterThanOrEqual(8);
    });

    it("as questões estão pendentes, com fonte, dificuldade e no banco", () => {
      for (const q of qs) {
        expect(q.reviewStatus, q.id).toBe("pendente");
        expect(q.areaId, q.id).toBe("celula-bioquimica");
        expect(q.difficulty, q.id).toBeDefined();
        expect(q.provenance?.length, q.id).toBeGreaterThan(0);
        for (const p of q.provenance ?? [])
          expect(provenanceSchema.safeParse(p).success, q.id).toBe(true);
        expect(bankQuestions, q.id).toContain(q);
      }
    });

    it("objetivas na distribuição combinada, quatro opções distintas e gabarito variado", () => {
      const objs = qs.filter((q) => q.kind === "objetiva");
      expect([1, 2, 3].map((d) => objs.filter((q) => q.difficulty === d).length)).toEqual([
        ...caso.dificuldade,
      ]);
      for (const q of objs) {
        if (q.kind !== "objetiva") continue;
        expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
        expect(q.explanation.length, q.id).toBeGreaterThan(80);
      }
      const letters = new Set(objs.map((q) => (q.kind === "objetiva" ? q.answer : "")));
      expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
    });

    it("discursivas com os pontos dos itens somando o valor e o esperado por ideia", () => {
      const disc = qs.filter((q) => q.kind === "discursiva");
      expect(disc).toHaveLength(caso.discursivas);
      for (const q of disc) {
        if (q.kind !== "discursiva") continue;
        expect(q.items.reduce((s, i) => s + i.points, 0)).toBeCloseTo(q.points);
        for (const item of q.items) expect(item.expected.length).toBeGreaterThan(1);
      }
    });

    it("o baralho tem só cartões de texto do eixo, e o tópico o acha", () => {
      const deck = seedDecks.find((d) => d.slug === caso.deck);
      expect(deck).toBeDefined();
      expect(deck!.cards).toHaveLength(caso.cartoes);
      for (const c of deck!.cards) {
        expect(c.kind).toBe("texto");
        if (c.kind === "texto") expect(c.axisId).toBe(axis);
      }
      const topic = getTopic(`celula-bioquimica-${axis}`);
      expect(topic?.decks[0]).toBe(deck!.id);
      expect(topic?.questionAxes).toEqual([{ areaId: "celula-bioquimica", axisId: axis }]);
      expect(topic?.disciplineId).toBe("aes-1");
    });
  });
}

it("os ids das questões de AES 1 não se repetem", () => {
  const ids = aes1Questions.map((q) => q.id);
  expect(new Set(ids).size).toBe(ids.length);
});
