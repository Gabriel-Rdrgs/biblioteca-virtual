import { z } from "zod";

/**
 * De onde vem um conteúdo de estudo: o livro da bibliografia, o capítulo, a
 * seção e a página — para a turma conferir, e para quem revisa saber onde
 * olhar.
 *
 * Todo conteúdo clínico novo (pontos-chave, questões, fichas) traz pelo
 * menos uma fonte e um estado de revisão. Enquanto ninguém da turma revisou,
 * o estado é "pendente" e a tela mostra o selo "Revisar".
 *
 * `page` é a página do **PDF da biblioteca** — é ela que o leitor abre
 * (`/livros/<livro>/ler?pagina=N`). O Moore é um e-book sem numeração
 * impressa; quando o livro tem número impresso (o Lippert), ele vai em
 * `printedPage`, que é o que se cita.
 */

export const provenanceSchema = z
  .object({
    /** O id do livro no catálogo (lib/data/books.ts). */
    book: z.string().min(1),
    chapter: z.string().min(1).optional(),
    section: z.string().min(1),
    /** Figura, quadro ou tabela: "Quadro 3.9", "Figura B3.13". */
    locator: z.string().min(1).optional(),
    /** Página do PDF da biblioteca (1 = primeira). */
    page: z.number().int().positive().optional(),
    /** A página impressa, quando o livro a tem. */
    printedPage: z.string().min(1).optional(),
  })
  .strict();

export type Provenance = z.infer<typeof provenanceSchema>;

/** O estado de revisão do conteúdo — o mesmo vocabulário do catálogo. */
export const contentReviewSchema = z.enum(["pendente", "ok", "corrigido"]);
export type ContentReview = z.infer<typeof contentReviewSchema>;

/** Uma fonte pronta para a tela: o que escrever e para onde levar. */
export interface SourceRef {
  readonly label: string;
  readonly href: string;
}

/**
 * Como cada livro aparece numa citação curta. É a edição do **arquivo da
 * biblioteca**, que é o que a página aponta — o Lippert do acervo é a 5ª
 * edição (2013), embora o plano de ensino cite a 7ª.
 */
export const BOOK_SHORT: Readonly<Record<string, string>> = {
  "moore-anatomia-clinica": "Moore, 9ª ed.",
  "cinesiologia-clinica-e-anatomia": "Lippert, 5ª ed.",
};

/** "Moore, 9ª ed., cap. 3 — Plexo braquial · Quadro 3.8 · PDF p. 291". */
export function sourceLabel(p: Provenance): string {
  const book = BOOK_SHORT[p.book] ?? p.book;
  const head = p.chapter ? `${book}, cap. ${p.chapter}` : book;
  const page = p.printedPage ? `p. ${p.printedPage}` : p.page ? `PDF p. ${p.page}` : null;
  return [`${head} — ${p.section}`, p.locator, page].filter(Boolean).join(" · ");
}

/** O leitor do livro na página da fonte (ou a ficha do livro, sem página). */
export function sourceHref(p: Provenance): string {
  const slug = encodeURIComponent(p.book);
  return p.page ? `/livros/${slug}/ler?pagina=${p.page}` : `/livros/${slug}`;
}

export function toSourceRefs(list: readonly Provenance[] | undefined): SourceRef[] {
  return (list ?? []).map((p) => ({ label: sourceLabel(p), href: sourceHref(p) }));
}
