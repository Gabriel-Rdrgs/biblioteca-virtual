import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SourceList } from "@/components/ui/source-list";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";

/**
 * As fontes na tela.
 *
 * O que estes testes guardam não é a aparência: é que a turma consiga
 * conferir de onde veio o conteúdo. O `SourceList` aparece no resumo do
 * tópico, na ficha do nervo, no drawer e na correção das questões — se o
 * rótulo perder a página, ou o link abrir o PDF na página errada, o aluno
 * perde o caminho até o livro. Monto a fonte com `toSourceRefs`, que é quem
 * formata o rótulo e o endereço no app: se o formato mudar, o teste muda
 * junto, em vez de mentir.
 */

const fonte = (p: Provenance) => toSourceRefs([p]);
const fontes = (list: readonly Provenance[]) => toSourceRefs(list);

describe("o SourceList", () => {
  it("mostra livro, seção, página e o link que abre o PDF na página", () => {
    render(
      <SourceList
        sources={fonte({
          book: "moore-anatomia-clinica",
          chapter: "3",
          section: "Plexo braquial",
          locator: "Quadro 3.8",
          page: 291,
        })}
      />,
    );

    const link = screen.getByRole("link");
    expect(link).toHaveTextContent(
      "Moore, 9ª ed., cap. 3 — Plexo braquial · Quadro 3.8 · PDF p. 291",
    );
    expect(link).toHaveAttribute("href", "/livros/moore-anatomia-clinica/ler?pagina=291");
  });

  it("cita a página impressa e ainda abre o PDF na página do arquivo", () => {
    render(
      <SourceList
        sources={fonte({
          book: "cinesiologia-clinica-e-anatomia",
          section: "Cinesiologia do ombro",
          printedPage: "412",
          page: 500,
        })}
      />,
    );

    // O Lippert tem numeração impressa: é ela que se cita. Mas o leitor abre
    // o PDF da biblioteca, que segue a paginação do arquivo.
    const link = screen.getByRole("link", { name: /p\. 412/ });
    expect(link).not.toHaveTextContent("PDF p. 500");
    expect(link).toHaveAttribute("href", "/livros/cinesiologia-clinica-e-anatomia/ler?pagina=500");
  });

  it("leva à ficha do livro quando a fonte não tem página", () => {
    render(
      <SourceList
        sources={fonte({ book: "gartner-tratado-de-histologia", section: "Epitélio" })}
      />,
    );

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/livros/gartner-tratado-de-histologia",
    );
  });

  it("codifica o id do livro no endereço", () => {
    render(<SourceList sources={fonte({ book: "livro da turma", section: "Aula 1", page: 7 })} />);

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/livros/livro%20da%20turma/ler?pagina=7",
    );
  });

  it("não renderiza nada quando não há fonte", () => {
    // Várias telas chamam o componente sem saber se a questão tem fonte; um
    // espaço vazio no lugar de um título é pior do que nada.
    const { container } = render(<SourceList sources={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("lista uma fonte por linha e aceita classe extra", () => {
    const { container } = render(
      <SourceList
        className="mt-3"
        sources={fontes([
          { book: "moore-anatomia-clinica", section: "Plexo braquial", page: 291 },
          { book: "moore-anatomia-clinica", section: "Nervo mediano", page: 305 },
        ])}
      />,
    );

    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.getByRole("link", { name: /Nervo mediano/ })).toHaveAttribute(
      "href",
      "/livros/moore-anatomia-clinica/ler?pagina=305",
    );
    expect(container.querySelector("ul")).toHaveClass("mt-3");
  });
});
