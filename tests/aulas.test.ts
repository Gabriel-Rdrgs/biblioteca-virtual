import { describe, expect, it } from "vitest";
import { books } from "@/lib/data/books";
import { anatomiaAulasObjetivas } from "@/lib/data/questions/anatomia-aulas";
import { blockTexts, lessons, lessonsMentioning } from "@/lib/data/topicos/aulas";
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
      expect(q.reviewStatus, q.id).toBe("pendente");
      expect(q.provenance?.length, q.id).toBeGreaterThan(0);
      if (q.kind !== "objetiva") continue;
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
    }
    const letters = new Set(anatomiaAulasObjetivas.map((q) => (q.kind === "objetiva" ? q.answer : "")));
    expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
  });
});
