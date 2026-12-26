import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { EmbryologyExplorer } from "@/components/embriologia/embryology-explorer";
import { EMBRYO_STAGES, GERM_DERIVATIVES, GERM_LAYERS } from "@/lib/data/embriologia";

describe("EmbryologyExplorer", () => {
  it("troca de etapa, acende estrutura no esquema e permite buscar derivados e treinar", async () => {
    const user = userEvent.setup();
    render(
      <EmbryologyExplorer
        stages={EMBRYO_STAGES}
        layers={GERM_LAYERS}
        derivatives={GERM_DERIVATIVES}
        initialStage="gastr"
      />,
    );

    expect(screen.getByRole("heading", { name: /Gastrulação e folhetos/i })).toBeInTheDocument();
    // Começa na Progressão 2D contínua (Dia 1–28) com barra de desenvolvimento e narração.
    expect(screen.getByRole("button", { name: /Progressão 2D/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("slider", { name: /Barra de desenvolvimento/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Mapa anatômico de localização/i)).toBeInTheDocument();
    expect(screen.getByText(/1ª onda de invaginação/i)).toBeInTheDocument();

    // Simulador clínico "E se der errado?" abre a explicação de defeito do tubo neural.
    await user.click(screen.getByRole("button", { name: /Defeito do tubo neural/i }));
    expect(screen.getByText(/Falha no fechamento do tubo neural/i)).toBeInTheDocument();

    // Aba Prova no esquema: pede para tocar numa estrutura com rótulos ocultos.
    await user.click(screen.getByRole("tab", { name: /Prova no esquema/i }));
    expect(screen.getByText(/Toque em:/i)).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /Linha do tempo/i }));

    // Alterna para a Progressão 3D (Dia 1–28) mantendo o mesmo dia e cenário clínico!
    await user.click(screen.getByRole("button", { name: /Progressão 3D/i }));
    expect(screen.getByRole("slider", { name: /Barra de desenvolvimento 3D/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Corte/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Separar camadas/i })).toBeInTheDocument();
    expect(screen.getByText(/Falha no fechamento do tubo neural/i)).toBeInTheDocument();

    // Modo comparação 2D × 3D lado a lado
    await user.click(screen.getByRole("button", { name: /2D × 3D/i }));
    expect(screen.getByRole("slider", { name: /Barra de desenvolvimento \(Dia 0 a Dia 28\)/i })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: /Barra de desenvolvimento 3D/i })).toBeInTheDocument();

    // Modo Mórula → Blastocisto (7 etapas + botão "O que está acontecendo?") dentro da aba principal!
    await user.click(screen.getByRole("button", { name: /Mórula → Blastocisto/i }));
    expect(screen.getByRole("button", { name: /3\. Fluido uterino/i })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /O que está acontecendo\?/i }));
    expect(screen.getByText(/sem aumento do volume total do concepto/i)).toBeInTheDocument();

    // Alterna para o Esquema 2D, troca para a 4ª semana e seleciona Notocorda.
    await user.click(screen.getByRole("button", { name: /Esquema 2D/i }));
    await user.click(screen.getByRole("button", { name: /4ª semana/i }));
    expect(screen.getByRole("heading", { name: /Notocorda, neurulação e somitos/i })).toBeInTheDocument();
    await user.click(screen.getAllByRole("button", { name: "Notocorda" })[0]!);
    expect(screen.getByText(/núcleo pulposo/i)).toBeInTheDocument();

    // Aba Folhetos e derivados: busca sem acento.
    await user.click(screen.getByRole("tab", { name: /Folhetos e derivados/i }));
    await user.type(screen.getByRole("searchbox"), "melanocito");
    expect(screen.getByText(/Melanócitos e medula da suprarrenal/i)).toBeInTheDocument();

    // Aba Treinar: responde uma pergunta e vê o feedback imediato.
    await user.click(screen.getByRole("tab", { name: /Treinar folhetos/i }));
    await user.click(screen.getByRole("button", { name: "Ectoderma" }));
    expect(screen.getByRole("button", { name: /Próximo/i })).toBeInTheDocument();
  }, 15_000);
});
