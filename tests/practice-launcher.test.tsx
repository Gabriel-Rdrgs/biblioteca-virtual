import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PracticeLauncher, type LauncherSubject } from "@/components/exam/practice-launcher";

const SUBJECTS: readonly LauncherSubject[] = [
  {
    id: "mac-1",
    name: "MAC I",
    areas: [
      {
        id: "histologia",
        label: "Histologia",
        axes: [{ id: "epitelial", label: "Tecido epitelial", count: 12 }],
      },
    ],
    images: true,
    atlas: true,
    slides: true,
    stations: true,
  },
];

describe("PracticeLauncher: filtro por dificuldade", () => {
  it("monta o endereço do modo rápido com os níveis escolhidos e remove ao desmarcar", async () => {
    const user = userEvent.setup();
    render(<PracticeLauncher subjects={SUBJECTS} />);

    const link = screen.getByRole("link", { name: /Começar/i });
    expect(link).toHaveAttribute("href", "/estudar/rapido?areas=histologia&n=10");

    await user.click(screen.getByRole("button", { name: "Difícil" }));
    await user.click(screen.getByRole("button", { name: "Média" }));
    expect(link).toHaveAttribute("href", "/estudar/rapido?areas=histologia&dificuldade=3,4&n=10");

    // Desmarcar volta ao filtro sem o nível removido.
    await user.click(screen.getByRole("button", { name: "Média" }));
    expect(link).toHaveAttribute("href", "/estudar/rapido?areas=histologia&dificuldade=4&n=10");
  });
});
