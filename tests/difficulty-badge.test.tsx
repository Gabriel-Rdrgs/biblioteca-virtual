import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DifficultyBadge } from "@/components/exam/difficulty-badge";

describe("DifficultyBadge", () => {
  it("mostra o rótulo, os cinco pontos e uma frase para o leitor de tela", () => {
    const { container } = render(<DifficultyBadge level={3} />);
    const badge = screen.getByRole("img", { name: "Dificuldade média, 3 de 5" });
    expect(badge).toHaveAttribute("data-difficulty", "3");
    // Texto sempre presente: o rótulo curto (celular) e o completo (telas maiores).
    expect(badge).toHaveTextContent("Média");
    const dots = container.querySelectorAll("[data-difficulty] > span:last-child > span");
    expect(dots).toHaveLength(5);
    expect([...dots].filter((d) => d.className.includes("bg-gold-deep"))).toHaveLength(3);
  });

  it("usa o rótulo curto no celular para os nomes longos", () => {
    render(<DifficultyBadge level={5} />);
    const badge = screen.getByRole("img", { name: "Dificuldade muito difícil, 5 de 5" });
    expect(badge).toHaveTextContent("M. difícil");
    expect(badge).toHaveTextContent("Muito difícil");
  });

  it("não mostra nada sem nível ou com nível inválido", () => {
    const { container: semNivel } = render(<DifficultyBadge />);
    expect(semNivel).toBeEmptyDOMElement();
    const { container: nulo } = render(<DifficultyBadge level={null} />);
    expect(nulo).toBeEmptyDOMElement();
    // Um JSON malformado pode trazer um número fora da escala.
    const { container: fora } = render(<DifficultyBadge level={7 as unknown as 3} />);
    expect(fora).toBeEmptyDOMElement();
  });

  it("não usa verde nem vermelho, que no app são acerto e erro", () => {
    const { container } = render(<DifficultyBadge level={4} />);
    expect(container.innerHTML).not.toMatch(/sage|danger|green|red/);
  });
});
