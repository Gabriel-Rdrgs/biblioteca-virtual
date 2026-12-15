import { describe, expect, it } from "vitest";
import { books } from "@/lib/data/books";
import { bankQuestions } from "@/lib/data/questions";
import { anatomiaArea } from "@/lib/data/questions/anatomia";
import { anatomiaAulasObjetivas } from "@/lib/data/questions/anatomia-aulas";
import {
  anatomiaOsteologiaDiscursivas,
  anatomiaOsteologiaObjetivas,
} from "@/lib/data/questions/anatomia-osteologia";
import {
  anatomiaReferenciaisDiscursivas,
  anatomiaReferenciaisObjetivas,
} from "@/lib/data/questions/anatomia-referenciais";
import { writtenPoints } from "@/lib/data/topicos";
import { blockTexts, lessons, lessonsMentioning } from "@/lib/data/topicos/aulas";
import { isDifficultyLevel } from "@/lib/domain/difficulty";
import { entityRefs, splitEntityLinks, stripEntityLinks } from "@/lib/domain/entity-text";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import { entityHref } from "@/lib/entity-links";
import { getTopic } from "@/lib/repository/topics";
import { resolveLink } from "@/lib/topic-links";

/**
 * As aulas: explicação com fonte em cada trecho, ligações que levam a
 * algum lugar e o caminho de volta (a ficha do nervo sabe em que aula
 * aparece).
 */

const bookIds = new Set(books.map((b) => b.id));
const booksById = new Map(books.map((b) => [b.id, b]));
// Páginas do PDF do Moore 9ª ed. na biblioteca.
const MOORE_PAGES = 1454;

describe("as ligações dentro do texto", () => {
  it("corta o texto em trechos e ligações", () => {
    expect(splitEntityLinks("passa com o [nervo axilar](nervo:axilar) pelo espaço")).toEqual([
      { type: "text", text: "passa com o " },
      { type: "link", label: "nervo axilar", ref: { kind: "nervo", id: "axilar" } },
      { type: "text", text: " pelo espaço" },
    ]);
  });

  it("um tipo desconhecido fica como texto, e o texto limpo perde só a marcação", () => {
    expect(splitEntityLinks("[x](site:y)")).toEqual([{ type: "text", text: "[x](site:y)" }]);
    expect(stripEntityLinks("o **[deltoide](musculo:deltoide)** e o resto")).toBe(
      "o **deltoide** e o resto",
    );
  });

  it("um id que não existe não vira link", () => {
    expect(entityHref({ kind: "nervo", id: "nervo-que-nao-existe" })).toBeNull();
    expect(entityHref({ kind: "musculo", id: "deltoide" })).toBe(
      "/anatomia/atlas?estrutura=deltoide",
    );
  });
});

describe("cada aula", () => {
  for (const lesson of lessons) {
    const where = `${lesson.areaId}/${lesson.axisId}`;

    it(`${where}: vira o resumo do tópico do eixo, sem o selo de rascunho`, () => {
      const topic = getTopic(`${lesson.areaId}-${lesson.axisId}`);
      expect(topic, where).toBeDefined();
      expect(topic!.draft, where).toBeFalsy();
      expect(topic!.review, where).toBe(lesson.reviewStatus);
      expect(topic!.lead).toBe(lesson.lead);
      expect(topic!.summary.slice(0, lesson.blocks.length)).toEqual(lesson.blocks);
    });

    it(`${where}: toda ligação do texto leva a algum lugar`, () => {
      const refs = lesson.blocks.flatMap(blockTexts).flatMap(entityRefs);
      // Na anatomia, a aula liga os nomes às fichas (nervos, músculos); na
      // histologia, a ligação é com a lâmina.
      if (lesson.areaId === "anatomia") expect(refs.length).toBeGreaterThan(5);
      for (const ref of refs) expect(entityHref(ref), `${ref.kind}:${ref.id}`).not.toBeNull();
      for (const link of lesson.next) expect(resolveLink(link), link.slug).not.toBeNull();
    });

    it(`${where}: cada seção termina com fonte, e toda fonte é de livro do catálogo`, () => {
      // Seções numeradas = explicação; cada uma fecha com o bloco de fontes.
      let open: string | null = null;
      for (const block of lesson.blocks) {
        if (block.type === "secao") {
          expect(open, `seção sem fonte: ${open}`).toBeNull();
          open = /^\d+\./.test(block.title) ? block.title : null;
        }
        if (block.type === "fontes") {
          expect(block.sources.length).toBeGreaterThan(0);
          open = null;
        }
      }
      expect(open, `seção sem fonte: ${open}`).toBeNull();
      for (const [key, p] of Object.entries(lesson.sources)) {
        expect(provenanceSchema.safeParse(p).success, key).toBe(true);
        expect(bookIds.has(p.book), key).toBe(true);
        // Documento aberto, sem PDF na biblioteca (lei, portaria): não há
        // página, e a citação é o dispositivo ("art. 196", "§ 1º").
        if (!booksById.get(p.book)?.file && booksById.get(p.book)?.accessType === "public") {
          expect(p.page, key).toBeUndefined();
          expect(p.locator, key).toBeTruthy();
          continue;
        }
        expect(p.page, key).toBeGreaterThan(0);
        expect(p.page, key).toBeLessThanOrEqual(MOORE_PAGES);
      }
    });

    it(`${where}: as perguntas do fim têm fonte (viram o quiz do tópico)`, () => {
      const items = lesson.blocks.flatMap((b) => (b.type === "perguntas" ? b.items : []));
      expect(items.length).toBeGreaterThanOrEqual(5);
      for (const item of items) expect(item.sources?.length, item.q).toBeGreaterThan(0);
    });
  }
});

describe("a aula de irrigação do membro superior", () => {
  it("a ficha do nervo aponta de volta para a aula", () => {
    for (const nerve of ["axilar", "radial", "ulnar", "toracodorsal", "supraescapular"]) {
      expect(
        lessonsMentioning("nervo", nerve).map((l) => l.axisId),
        nerve,
      ).toContain("irrigacao-ms");
    }
    expect(lessonsMentioning("nervo", "femoral")).toEqual([]);
  });

  it("o tópico leva às questões do eixo e aos vizinhos", () => {
    const topic = getTopic("anatomia-irrigacao-ms")!;
    expect(topic.questionAxes).toEqual([{ areaId: "anatomia", axisId: "irrigacao-ms" }]);
    const slugs = topic.links.flatMap((l) => (l.kind === "topico" ? [l.slug] : []));
    expect(slugs).toContain("anatomia-plexo-braquial-nervos-ms");
  });

  it("as questões têm fonte, gabarito válido e letras variadas", () => {
    const ids = new Set<string>();
    for (const q of anatomiaAulasObjetivas) {
      expect(ids.has(q.id), q.id).toBe(false);
      ids.add(q.id);
      expect(q.reviewStatus, q.id).toBe("ok");
      expect(q.provenance?.length, q.id).toBeGreaterThan(0);
      if (q.kind !== "objetiva") continue;
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
    }
    const letters = new Set(
      anatomiaAulasObjetivas.map((q) => (q.kind === "objetiva" ? q.answer : "")),
    );
    expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
  });
});

describe("a aula de referenciais anatômicos", () => {
  const all = [...anatomiaReferenciaisObjetivas, ...anatomiaReferenciaisDiscursivas];

  it("as questões estão pendentes de revisão, com fonte e no eixo certo", () => {
    for (const q of all) {
      expect(q.reviewStatus, q.id).toBe("pendente");
      expect(q.areaId, q.id).toBe("anatomia");
      expect(q.axisId, q.id).toBe("referenciais");
      expect(q.difficulty, q.id).toBeDefined();
      expect(q.provenance?.length, q.id).toBeGreaterThan(0);
      for (const p of q.provenance ?? []) {
        expect(provenanceSchema.safeParse(p).success, q.id).toBe(true);
        expect(p.page, q.id).toBeLessThanOrEqual(MOORE_PAGES);
      }
      expect(bankQuestions, q.id).toContain(q);
    }
  });

  it("12 objetivas, com nível da escala de 5, quatro opções distintas e gabarito variado", () => {
    expect(anatomiaReferenciaisObjetivas).toHaveLength(12);
    // A distribuição sai da rubrica de docs/DIFICULDADE.md; aqui só o intervalo.
    for (const q of anatomiaReferenciaisObjetivas) {
      expect(isDifficultyLevel(q.difficulty), q.id).toBe(true);
    }
    for (const q of anatomiaReferenciaisObjetivas) {
      if (q.kind !== "objetiva") throw new Error(`${q.id} não é objetiva`);
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
      expect(q.explanation.length, q.id).toBeGreaterThan(80);
    }
    const letters = new Set(
      anatomiaReferenciaisObjetivas.map((q) => (q.kind === "objetiva" ? q.answer : "")),
    );
    expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("3 discursivas, cada item com pontos e o esperado ideia por ideia", () => {
    expect(anatomiaReferenciaisDiscursivas).toHaveLength(3);
    for (const q of anatomiaReferenciaisDiscursivas) {
      if (q.kind !== "discursiva") throw new Error(`${q.id} não é discursiva`);
      expect(
        q.items.reduce((sum, item) => sum + item.points, 0),
        q.id,
      ).toBe(q.points);
      for (const item of q.items)
        expect(item.expected.length, `${q.id}${item.label}`).toBeGreaterThan(1);
    }
  });

  it("os pontos-chave do eixo entram depois da aula, como revisão rápida", () => {
    const lesson = lessons.find((l) => l.axisId === "referenciais")!;
    const topic = getTopic("anatomia-referenciais")!;
    const after = topic.summary.slice(lesson.blocks.length);
    expect(after[0]).toEqual({ type: "secao", title: "Revisão rápida" });
    const review = after[1];
    expect(review?.type).toBe("perguntas");
    const points = writtenPoints.find((w) => w.axisId === "referenciais")!.points;
    expect(points.length).toBeGreaterThanOrEqual(20);
    if (review?.type === "perguntas") {
      expect(review.items).toHaveLength(points.length);
      for (const item of review.items) expect(item.sources?.length, item.q).toBeGreaterThan(0);
    }
  });

  it("a aula de irrigação, sem pontos escritos, não ganha a revisão rápida", () => {
    const topic = getTopic("anatomia-irrigacao-ms")!;
    expect(topic.summary.some((b) => b.type === "secao" && b.title === "Revisão rápida")).toBe(
      false,
    );
  });
});

describe("a aula de osteologia e remodelação óssea", () => {
  const objetivas = anatomiaOsteologiaObjetivas;
  const discursivas = anatomiaOsteologiaDiscursivas;
  const all = [...objetivas, ...discursivas];

  it("as questões estão pendentes de revisão, com fonte do catálogo e no eixo certo", () => {
    for (const q of all) {
      expect(q.reviewStatus, q.id).toBe("pendente");
      expect(q.areaId, q.id).toBe("anatomia");
      expect(q.axisId, q.id).toBe("osteologia-geral");
      expect(q.provenance?.length, q.id).toBeGreaterThan(0);
      for (const p of q.provenance ?? []) {
        expect(provenanceSchema.safeParse(p).success, q.id).toBe(true);
        expect(bookIds.has(p.book), q.id).toBe(true);
      }
      expect(bankQuestions, q.id).toContain(q);
    }
  });

  it("14 objetivas na distribuição pedida (1·3·4·4·2), quatro opções e gabarito variado", () => {
    expect(objetivas).toHaveLength(14);
    const levels = [1, 2, 3, 4, 5].map((n) => objetivas.filter((q) => q.difficulty === n).length);
    expect(levels).toEqual([1, 3, 4, 4, 2]);
    for (const q of objetivas) {
      if (q.kind !== "objetiva") throw new Error(`${q.id} não é objetiva`);
      expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
      expect(q.explanation.length, q.id).toBeGreaterThan(80);
    }
    const letters = new Set(objetivas.map((q) => (q.kind === "objetiva" ? q.answer : "")));
    expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("4 discursivas (níveis 3, 4, 4 e 5), com pontos que somam e o esperado ideia por ideia", () => {
    expect(discursivas.map((q) => q.difficulty)).toEqual([3, 4, 4, 5]);
    for (const q of discursivas) {
      if (q.kind !== "discursiva") throw new Error(`${q.id} não é discursiva`);
      expect(
        q.items.reduce((sum, item) => sum + item.points, 0),
        q.id,
      ).toBe(q.points);
      for (const item of q.items)
        expect(item.expected.length, `${q.id}${item.label}`).toBeGreaterThan(1);
    }
  });

  it("as duas questões com figura apontam para figuras próprias, com crédito", () => {
    const withFigure = objetivas.filter((q) => q.figureId);
    expect(withFigure.map((q) => q.figureId)).toEqual(["af15", "af16"]);
    for (const q of withFigure) {
      const figure = anatomiaArea.figures.find((f) => f.id === q.figureId);
      expect(figure, q.id).toBeDefined();
      expect(figure!.path, q.id).toMatch(/^anat-fig-oss-/);
      expect(figure!.source, q.id).not.toMatch(/Netter/);
    }
    expect(anatomiaArea.figures.find((f) => f.id === "af15")!.source).toMatch(
      /Z-Anatomy.*CC BY-SA 4\.0/,
    );
  });

  it("os pontos-chave entram depois da aula, como revisão rápida, todos com fonte", () => {
    const lesson = lessons.find((l) => l.axisId === "osteologia-geral")!;
    const topic = getTopic("anatomia-osteologia-geral")!;
    const after = topic.summary.slice(lesson.blocks.length);
    expect(after[0]).toEqual({ type: "secao", title: "Revisão rápida" });
    const written = writtenPoints.find((w) => w.axisId === "osteologia-geral")!;
    expect(written.reviewStatus).toBe("pendente");
    expect(written.points.length).toBeGreaterThanOrEqual(30);
    for (const point of written.points) {
      expect(point.provenance?.length, point.q).toBeGreaterThan(0);
      for (const p of point.provenance ?? []) {
        expect(provenanceSchema.safeParse(p).success, point.q).toBe(true);
        expect(bookIds.has(p.book), point.q).toBe(true);
      }
    }
  });

  it("o tópico abre o baralho próprio, as questões do eixo e os ossos no corpo 3D", () => {
    const topic = getTopic("anatomia-osteologia-geral")!;
    expect(topic.decks[0]).toBe("oficial:anatomia-osteologia");
    expect(topic.questionAxes).toEqual([{ areaId: "anatomia", axisId: "osteologia-geral" }]);
    const lesson = lessons.find((l) => l.axisId === "osteologia-geral")!;
    const body = lesson.blocks.find((b) => b.type === "corpo3d");
    expect(body?.type === "corpo3d" ? body.structures.length : 0).toBeGreaterThanOrEqual(8);
  });

  it("a ligação de atlas acende o acidente no 3D e some quando o acidente não existe", () => {
    expect(
      resolveLink({ kind: "ferramenta", tool: "atlas", ref: "femur/trocanter-maior" }),
    ).toEqual({
      kind: "ferramenta",
      title: "No atlas 3D",
      hint: "Trocânter maior: fêmur, no esqueleto 3D",
      href: "/anatomia/atlas?estrutura=femur&acidente=trocanter-maior&sistema=ossos&lado=esquerdo",
    });
    expect(
      resolveLink({ kind: "ferramenta", tool: "atlas", ref: "femur/acidente-inexistente" })?.href,
    ).toBeNull();
  });
});
