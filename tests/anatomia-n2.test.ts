import { describe, expect, it } from "vitest";
import { books } from "@/lib/data/books";
import { seedDecks } from "@/lib/data/flashcards";
import { anatomiaN2Discursivas, anatomiaN2Objetivas } from "@/lib/data/questions/anatomia-n2";
import { anatomiaArea } from "@/lib/data/questions/anatomia";
import { bankQuestions } from "@/lib/data/questions";
import { writtenPoints } from "@/lib/data/topicos";
import { matchTopics } from "@/lib/domain/topic-match";
import { BOOK_SHORT, sourceHref, sourceLabel, type Provenance } from "@/lib/domain/provenance";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import { getExamPrep } from "@/lib/repository/exam-prep";
import { getTopic, topicSummaries } from "@/lib/repository/topics";

/**
 * PR 1 — a N2 de MAC I (artrologia, membro superior, membro inferior e
 * prática articular). Nada de conteúdo clínico novo sem fonte e sem estado
 * de revisão; tudo ligado à trilha, ao plano e à prontidão da prova.
 */

const N2_AXES = [
  "artrologia-geral",
  "esqueleto-ms",
  "articulacoes-ms",
  "miologia-ms",
  "plexo-braquial-nervos-ms",
  "esqueleto-mi",
  "articulacoes-mi",
  "miologia-mi",
  "nervos-mi-plexo-lombossacral",
  "pratica-articular",
] as const;

const N2_QUESTIONS = [...anatomiaN2Objetivas, ...anatomiaN2Discursivas];
const bookIds = new Set(books.map((b) => b.id));

function expectValidSources(list: readonly Provenance[] | undefined, where: string) {
  expect(list?.length, `${where}: sem fonte`).toBeGreaterThan(0);
  for (const p of list ?? []) {
    expect(provenanceSchema.safeParse(p).success, `${where}: fonte fora do formato`).toBe(true);
    expect(bookIds.has(p.book), `${where}: livro ${p.book} fora do catálogo`).toBe(true);
    expect(BOOK_SHORT[p.book], `${where}: livro sem citação curta`).toBeTruthy();
    expect(p.page, `${where}: sem página do PDF`).toBeGreaterThan(0);
  }
}

describe("a fonte de um conteúdo", () => {
  it("cita livro, capítulo, seção, figura e página, e abre o leitor na página", () => {
    const moore: Provenance = {
      book: "moore-anatomia-clinica",
      chapter: "3",
      section: "Plexo braquial",
      locator: "Quadro 3.8",
      page: 291,
    };
    expect(sourceLabel(moore)).toBe(
      "Moore, 9ª ed., cap. 3 — Plexo braquial · Quadro 3.8 · PDF p. 291",
    );
    expect(sourceHref(moore)).toBe("/livros/moore-anatomia-clinica/ler?pagina=291");
  });

  it("prefere a página impressa quando o livro a tem", () => {
    const lippert: Provenance = {
      book: "cinesiologia-clinica-e-anatomia",
      chapter: "3",
      section: "Planos e eixos",
      page: 30,
      printedPage: "23",
    };
    expect(sourceLabel(lippert)).toBe("Lippert, 5ª ed., cap. 3 — Planos e eixos · p. 23");
    expect(sourceHref(lippert)).toBe("/livros/cinesiologia-clinica-e-anatomia/ler?pagina=30");
  });

  it("recusa campos fora do formato", () => {
    expect(provenanceSchema.safeParse({ book: "moore", section: "x", pagina: 3 }).success).toBe(
      false,
    );
    expect(provenanceSchema.safeParse({ book: "moore", section: "x", page: 0 }).success).toBe(
      false,
    );
  });
});

describe("os eixos da N2", () => {
  it("estão na área de anatomia, com nome, grupo e o que fazer quando fracos", () => {
    for (const id of N2_AXES) {
      const axis = anatomiaArea.axes.find((a) => a.id === id);
      expect(axis, id).toBeDefined();
      expect(axis!.label.length, id).toBeGreaterThan(5);
      expect(axis!.group, id).toBeTruthy();
      expect(axis!.remedy, id).toBeTruthy();
    }
    const ids = anatomiaArea.axes.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cada eixo tem pontos-chave, todos com fonte e marcados para revisão", () => {
    for (const id of N2_AXES) {
      const written = writtenPoints.find((w) => w.areaId === "anatomia" && w.axisId === id);
      expect(written, id).toBeDefined();
      expect(written!.reviewStatus, id).toBe("pendente");
      expect(written!.points.length, id).toBeGreaterThanOrEqual(5);
      written!.points.forEach((p, i) => expectValidSources(p.provenance, `${id} #${i + 1}`));
    }
  });

  it("todo conteúdo marcado como pendente tem fonte em cada ponto", () => {
    for (const w of writtenPoints.filter((x) => x.reviewStatus)) {
      w.points.forEach((p, i) => expectValidSources(p.provenance, `${w.axisId} #${i + 1}`));
    }
  });
});

describe("as questões da N2", () => {
  it("têm ids únicos no banco inteiro", () => {
    const ids = bankQuestions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("são rascunhos com fonte, num eixo da N2", () => {
    for (const q of N2_QUESTIONS) {
      expect(q.reviewStatus, q.id).toBe("pendente");
      expect(N2_AXES as readonly string[], q.id).toContain(q.axisId);
      expect(q.areaId, q.id).toBe("anatomia");
      expectValidSources(q.provenance, q.id);
      expect(bankQuestions, q.id).toContain(q);
    }
  });

  it("as objetivas têm quatro alternativas distintas e o gabarito entre elas", () => {
    for (const q of anatomiaN2Objetivas) {
      if (q.kind !== "objetiva") throw new Error(`${q.id} não é objetiva`);
      const options = Object.values(q.options);
      expect(options, q.id).toHaveLength(4);
      expect(new Set(options).size, q.id).toBe(4);
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(q.explanation.length, q.id).toBeGreaterThan(20);
      if (q.statements) expect(q.statements.length, q.id).toBeGreaterThanOrEqual(3);
    }
  });

  it("as discursivas têm itens com pontos que somam o valor da questão", () => {
    for (const q of anatomiaN2Discursivas) {
      if (q.kind !== "discursiva") throw new Error(`${q.id} não é discursiva`);
      const sum = q.items.reduce((n, item) => n + item.points, 0);
      expect(sum, q.id).toBeCloseTo(q.points);
      for (const item of q.items)
        expect(item.expected.length, `${q.id}${item.label}`).toBeGreaterThan(0);
    }
  });

  it("cada eixo tem ao menos três objetivas e uma discursiva", () => {
    for (const id of N2_AXES) {
      expect(anatomiaN2Objetivas.filter((q) => q.axisId === id).length, id).toBeGreaterThanOrEqual(
        3,
      );
      expect(
        anatomiaN2Discursivas.filter((q) => q.axisId === id).length,
        id,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it("o gabarito usa as quatro letras, sem nenhuma dominar (não dá para chutar)", () => {
    const answers = anatomiaN2Objetivas.flatMap((q) => (q.kind === "objetiva" ? [q.answer] : []));
    for (const letter of ["a", "b", "c", "d"] as const) {
      const share = answers.filter((x) => x === letter).length / answers.length;
      expect(share, letter).toBeGreaterThan(0.1);
      expect(share, letter).toBeLessThanOrEqual(0.4);
    }
  });
});

describe("a trilha de cada eixo da N2", () => {
  it("tem resumo com fontes, cartões do Netter, questões e selo de revisão", () => {
    for (const id of N2_AXES) {
      const topic = getTopic(`anatomia-${id}`);
      expect(topic, id).toBeDefined();
      expect(topic!.review, id).toBe("pendente");
      expect(topic!.decks.length, id).toBeGreaterThan(0);
      for (const deckId of topic!.decks) {
        expect(deckId, id).toMatch(/^oficial:netter-/);
        expect(
          seedDecks.some((d) => d.id === deckId),
          `${id}: ${deckId}`,
        ).toBe(true);
      }
      expect(topic!.questionAxes, id).toEqual([{ areaId: "anatomia", axisId: id }]);
      const items = topic!.summary.flatMap((b) => (b.type === "perguntas" ? b.items : []));
      expect(items.length, id).toBeGreaterThanOrEqual(5);
      for (const item of items) {
        expect(item.sources?.length, `${id}: ${item.q}`).toBeGreaterThan(0);
        for (const s of item.sources ?? [])
          expect(s.href).toMatch(/^\/livros\/[a-z0-9-]+\/ler\?pagina=\d+$/);
      }
    }
  });

  it("os eixos de membros acendem estruturas no corpo 3D", () => {
    for (const id of N2_AXES.filter((x) => x !== "artrologia-geral" && x !== "pratica-articular")) {
      const block = getTopic(`anatomia-${id}`)!.summary.find((b) => b.type === "corpo3d");
      expect(block, id).toBeDefined();
      if (block?.type === "corpo3d") expect(block.structures.length, id).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("a N2 no plano e na prontidão", () => {
  it("o conteúdo de anatomia da N2 chama os dez tópicos novos, e não os da N1", () => {
    const line = "Anatomia: artrologia, membro superior e membro inferior.";
    const hits = matchTopics(line, topicSummaries("mac-1"));
    for (const id of N2_AXES) expect(hits, id).toContain(`anatomia-${id}`);
    expect(hits).not.toContain("anatomia-cranio");
    expect(hits).not.toContain("anatomia-parede-abdominal");
  });

  it("a prontidão da N2 teórica enxerga os eixos novos e conta as questões novas", async () => {
    const prep = await getExamPrep("mac-1-n2-teorica");
    expect(prep).toBeDefined();
    const anatomia = prep!.areas.find((a) => a.area.id === "anatomia");
    expect(anatomia).toBeDefined();
    const axisIds = anatomia!.area.axes.map((a) => a.id);
    for (const id of N2_AXES) expect(axisIds, id).toContain(id);
    const objetivas = bankQuestions.filter((q) => q.areaId === "anatomia" && q.kind === "objetiva");
    expect(anatomia!.objetivas).toBe(objetivas.length);
  });
});
