import { describe, expect, it } from "vitest";
import { compareBooks, findDuplicateCandidates } from "@/lib/domain/dedupe";
import type { Book } from "@/lib/domain/types";

/**
 * Quando dois registros são o mesmo livro.
 *
 * A regra é conservadora de propósito: só o ISBN prova. O resto volta como
 * suspeita para uma pessoa decidir, porque o catálogo real tem dois
 * "Semiologia Médica" de autores diferentes (Rocco e Porto) e duas edições do
 * Código de Ética Médica que precisam ficar separadas. Aqui os livros são
 * montados à mão, mudando um campo por vez, para que a diferença testada seja
 * só a que importa. O efeito no catálogo de verdade fica em
 * `tests/catalog.test.ts`, que lê o repositório e não a função isolada.
 */

const base: Book = {
  id: "livro",
  slug: "livro",
  title: "Semiologia Médica",
  authors: ["PORTO, Celmo Celeno"],
  publisher: "Guanabara Koogan",
  publicationYear: 2019,
  kind: "livro",
  accessType: "reference_only",
  visibility: "oculto",
  coverSource: "placeholder",
  coverMotif: "semiologia",
  topics: [],
  provenance: {
    sourceKind: "plano_de_ensino",
    rawCitation: "citação literal do plano de ensino",
    reviewStatus: "ok",
  },
  addedAt: "2026-08-01T00:00:00.000Z",
};

const livro = (over: Partial<Book> = {}): Book => ({ ...base, ...over });

describe("compareBooks", () => {
  it("trata o ISBN como prova, mesmo escrito com hífens", () => {
    const verdict = compareBooks(
      livro({ id: "impresso", isbn: "978-85-277-2027-4" }),
      livro({ id: "digital", isbn: "9788527720274" }),
    );

    expect(verdict).toEqual({ duplicate: true, reason: "ISBN idêntico", confidence: "alta" });
  });

  it("não confirma sem ISBN, mas diz que a suspeita é alta", () => {
    const verdict = compareBooks(livro({ id: "a" }), livro({ id: "b" }));

    expect(verdict.duplicate).toBe(false);
    expect(verdict.reason).toBe("Mesmo título e autor, sem ISBN para confirmar");
    expect(verdict.confidence).toBe("alta");
  });

  it("separa as edições pelo ano de publicação", () => {
    const verdict = compareBooks(
      livro({
        id: "etica-2010",
        title: "Código de Ética Médica",
        authors: ["Conselho Federal de Medicina"],
        publicationYear: 2010,
      }),
      livro({
        id: "etica-2019",
        title: "Código de Ética Médica",
        authors: ["Conselho Federal de Medicina"],
        publicationYear: 2019,
      }),
    );

    expect(verdict.duplicate).toBe(false);
    expect(verdict.reason).toBe("Mesmo título e autor, anos de publicação diferentes");
    expect(verdict.confidence).toBe("media");
  });

  it("não junta dois livros diferentes que só compartilham o título", () => {
    const verdict = compareBooks(
      livro({ id: "rocco", authors: ["ROCCO, José Rodolfo"] }),
      livro({ id: "porto", authors: ["PORTO, Celmo Celeno"] }),
    );

    expect(verdict).toEqual({
      duplicate: false,
      reason: "Mesmo título, autores diferentes",
      confidence: "baixa",
    });
  });

  it("compara autores por sobrenome e iniciais", () => {
    // O plano escreve "PORTO, C.C."; a ficha catalográfica, o nome inteiro.
    const verdict = compareBooks(
      livro({ id: "a", authors: ["PORTO, C.C."] }),
      livro({ id: "b", authors: ["PORTO, Celmo Celeno"] }),
    );

    expect(verdict.reason).toBe("Mesmo título e autor, sem ISBN para confirmar");
    expect(verdict.confidence).toBe("alta");
  });

  it("ignora o ruído de edição que vem da extração do PDF", () => {
    const verdict = compareBooks(
      livro({ id: "a", title: "Parasitologia Contemporânea, 4ª edição" }),
      livro({ id: "b", title: "Parasitologia Contemporânea" }),
    );

    expect(verdict.reason).toBe("Mesmo título e autor, sem ISBN para confirmar");
  });

  it("dois ISBNs diferentes não provam nada", () => {
    // Caso real: o plano cita o ISBN do e-book, o arquivo traz o da versão
    // impressa. Continua sendo suspeita para uma pessoa conferir — nunca
    // unificação automática.
    const verdict = compareBooks(
      livro({ id: "a", isbn: "978-85-277-2027-4" }),
      livro({ id: "b", isbn: "978-85-352-6285-8" }),
    );

    expect(verdict.duplicate).toBe(false);
  });

  it("não vê indício nenhum entre livros que nada têm em comum", () => {
    const verdict = compareBooks(
      livro({ id: "a", title: "Anatomia Orientada para a Clínica", authors: ["MOORE, Keith L."] }),
      livro({ id: "b", title: "Bioquímica Básica", authors: ["NELSON, David L."] }),
    );

    expect(verdict).toEqual({
      duplicate: false,
      reason: "Sem indício de duplicidade",
      confidence: "baixa",
    });
  });
});

describe("findDuplicateCandidates", () => {
  it("não devolve nada para livros sem relação", () => {
    const candidates = findDuplicateCandidates([
      livro({ id: "a", title: "Anatomia Orientada para a Clínica", authors: ["MOORE, Keith L."] }),
      livro({ id: "b", title: "Bioquímica Básica", authors: ["NELSON, David L."] }),
    ]);

    expect(candidates).toEqual([]);
  });

  it("lista cada par uma vez, com o motivo e a confiança do veredito", () => {
    const candidates = findDuplicateCandidates([
      livro({ id: "rocco", authors: ["ROCCO, José Rodolfo"] }),
      livro({ id: "porto", authors: ["PORTO, Celmo Celeno"] }),
    ]);

    expect(candidates).toEqual([
      {
        leftId: "rocco",
        rightId: "porto",
        reason: "Mesmo título, autores diferentes",
        confidence: "baixa",
      },
    ]);
  });

  it("sugere unificar quando o ISBN é o mesmo", () => {
    const candidates = findDuplicateCandidates([
      livro({ id: "impresso", isbn: "978-85-277-2027-4" }),
      livro({ id: "digital", isbn: "9788527720274" }),
    ]);

    expect(candidates).toEqual([
      {
        leftId: "impresso",
        rightId: "digital",
        reason: "ISBN idêntico — unificar",
        confidence: "alta",
      },
    ]);
  });

  it("mantém a ordem da lista: o par sai como (primeiro, segundo)", () => {
    const candidates = findDuplicateCandidates([
      livro({ id: "z-primeiro", authors: ["PORTO, C.C."] }),
      livro({ id: "a-segundo", authors: ["PORTO, Celmo Celeno"] }),
    ]);

    expect(candidates[0]?.leftId).toBe("z-primeiro");
    expect(candidates[0]?.rightId).toBe("a-segundo");
  });

  it("aguenta lista vazia e catálogo de um livro só", () => {
    expect(findDuplicateCandidates([])).toEqual([]);
    expect(findDuplicateCandidates([livro({ id: "unico" })])).toEqual([]);
  });
});
