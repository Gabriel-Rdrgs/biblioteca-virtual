import { describe, expect, it } from "vitest";
import { publicBook } from "@/lib/domain/public-view";
import type { Book } from "@/lib/domain/types";

/**
 * O que a turma recebe do catálogo.
 *
 * `publicBook` é a fronteira: tudo que vai para o navegador do aluno passa por
 * aqui, e o que sobra é do administrador. A citação literal do plano, a nota
 * de revisão e a ficha do arquivo existem para quem mantém o catálogo — a
 * própria página do livro mostra a nota do arquivo num bloco marcado "visível
 * só para admin". O teste fixa essa divisão campo a campo, para que um
 * `...book` distraído não devolva a lição de casa para a turma.
 */

const base: Book = {
  id: "gartner-tratado-de-histologia",
  slug: "gartner-tratado-de-histologia",
  title: "Tratado de Histologia em Cores",
  authors: ["GARTNER, Leslie P.", "HIATT, James L."],
  publisher: "Elsevier",
  publicationYear: 2021,
  edition: "5ª",
  kind: "livro",
  accessType: "class_only",
  visibility: "visivel",
  coverSource: "placeholder",
  coverMotif: "histologia",
  topics: ["histologia", "tecidos"],
  provenance: {
    sourceKind: "plano_de_ensino",
    sourcePlanId: "mac-1",
    sourceSection: "Bibliografia básica",
    sourcePage: 4,
    rawCitation: "GARTNER, L. P.; HIATT, J. L. Tratado de Histologia em Cores. 5. ed. Rio de Janeiro: Elsevier, 2021.",
    reviewStatus: "pendente",
    reviewNote: "O plano cita a 5ª edição; o arquivo é a 2ª.",
  },
  addedAt: "2026-09-20T00:00:00.000Z",
};

const livro = (over: Partial<Book> = {}): Book => ({ ...base, ...over });

describe("publicBook", () => {
  it("mantém tudo que o aluno precisa para achar e abrir o livro", () => {
    const publico = publicBook(livro());

    expect(publico).toMatchObject({
      id: "gartner-tratado-de-histologia",
      slug: "gartner-tratado-de-histologia",
      title: "Tratado de Histologia em Cores",
      authors: ["GARTNER, Leslie P.", "HIATT, James L."],
      publisher: "Elsevier",
      publicationYear: 2021,
      edition: "5ª",
      kind: "livro",
      accessType: "class_only",
      visibility: "visivel",
      topics: ["histologia", "tecidos"],
      addedAt: "2026-09-20T00:00:00.000Z",
    });
  });

  it("troca a citação literal do plano por nada", () => {
    const publico = publicBook(livro());

    expect(publico.provenance).toEqual({
      sourceKind: "plano_de_ensino",
      rawCitation: "",
      reviewStatus: "ok",
    });
  });

  it("não deixa escapar a página e a seção do plano", () => {
    const publico = publicBook(livro());

    expect(publico.provenance).not.toHaveProperty("sourcePlanId");
    expect(publico.provenance).not.toHaveProperty("sourceSection");
    expect(publico.provenance).not.toHaveProperty("sourcePage");
  });

  it("engole a nota de revisão e trata o registro como revisado", () => {
    // O seed de exemplo tem reviewStatus "pendente": para o aluno, isso não
    // existe. O aviso fica com o admin.
    const publico = publicBook(livro());

    expect(publico.provenance.reviewStatus).toBe("ok");
    expect(publico.provenance).not.toHaveProperty("reviewNote");
  });

  it("tira a origem e a autorização do arquivo, e só elas", () => {
    const publico = publicBook(
      livro({
        file: {
          path: "gartner-2ed.pdf",
          origin: "Enviado pela turma, cópia própria",
          authorization: "Uso interno da turma",
          sizeBytes: 41_000_000,
          addedAt: "2026-09-20T00:00:00.000Z",
          note: "O arquivo é a 2ª edição; o plano cita a 5ª.",
        },
      }),
    );

    // O caminho é o que o leitor usa para abrir o PDF; origem, autorização e a
    // nota da ficha ficam na área do admin.
    expect(publico.file).toEqual({
      path: "gartner-2ed.pdf",
      origin: "",
      authorization: "",
      addedAt: "2026-09-20T00:00:00.000Z",
      sizeBytes: 41_000_000,
    });
  });

  it("não inventa tamanho quando o arquivo não traz", () => {
    const publico = publicBook(
      livro({
        file: {
          path: "x.pdf",
          origin: "Enviado pela turma",
          authorization: "Cópia própria",
          addedAt: "2026-09-20T00:00:00.000Z",
        },
      }),
    );

    expect(publico.file).not.toHaveProperty("sizeBytes");
  });

  it("não inventa arquivo para quem só tem referência catalogada", () => {
    const publico = publicBook(livro({ accessType: "reference_only" }));

    expect("file" in publico).toBe(false);
  });

  it("não altera o registro guardado no repositório", () => {
    // O repositório entrega uma cópia e continua com o original: mutar aqui
    // apagaria a citação e a nota também para o admin.
    const original = livro();
    publicBook(original);

    expect(original.provenance.rawCitation).not.toBe("");
    expect(original.provenance.reviewStatus).toBe("pendente");
    expect(original.provenance.reviewNote).toBeDefined();
  });
});
