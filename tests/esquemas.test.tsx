import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Esquema } from "@/components/topics/esquemas";
import { RELATION_PAIRS, type EsquemaSpec } from "@/lib/domain/esquema";

const SPECS: EsquemaSpec[] = [
  { kind: "posicao" },
  { kind: "planos" },
  { kind: "termos", pares: [...RELATION_PAIRS] },
  { kind: "eixos" },
  { kind: "corte" },
  { kind: "orientacao" },
  { kind: "celula" },
  { kind: "procarioto-eucarioto" },
  { kind: "membrana" },
  { kind: "via-secretora" },
  { kind: "mitocondria" },
  { kind: "difusao" },
  { kind: "micela-bicamada" },
  { kind: "lipidio-movimentos" },
  { kind: "proteinas-membrana" },
  { kind: "hemacia-espectrina" },
  { kind: "tonicidade" },
  { kind: "acesso-alternado" },
  { kind: "transporte-acoplado" },
  { kind: "cinetica-transporte" },
  { kind: "bomba-na-k" },
  { kind: "enterocito-glicose" },
  { kind: "potencial-membrana" },
  { kind: "potencial-acao" },
  { kind: "endocitose" },
  { kind: "sinal-srp" },
  { kind: "topologia-membrana" },
  { kind: "glicosilacao-calnexina" },
  { kind: "copii-copi" },
  { kind: "golgi-compartimentos" },
  { kind: "fusao-snare" },
  { kind: "secrecao-regulada" },
  { kind: "lisossomo-estrutura" },
  { kind: "vias-lisossomo" },
  { kind: "endossomo-maturacao" },
  { kind: "destinos-receptores" },
  { kind: "autofagia" },
  { kind: "proteassomo" },
  { kind: "peroxissomo" },
  { kind: "respiracao-etapas" },
  { kind: "cadeia-respiratoria" },
  { kind: "atp-sintase" },
  { kind: "desacopladores" },
  { kind: "importacao-mitocondrial" },
  { kind: "dna-mitocondrial" },
  { kind: "heranca-mitocondrial" },
  { kind: "endossimbiose" },
  { kind: "tres-filamentos" },
  { kind: "microtubulo-estrutura" },
  { kind: "instabilidade-dinamica" },
  { kind: "centrossomo" },
  { kind: "motores-microtubulo" },
  { kind: "axonema" },
  { kind: "actina-dinamica" },
  { kind: "sarcomero" },
  { kind: "ciclo-miosina" },
  { kind: "filamento-intermediario" },
  { kind: "migracao-celular" },
  { kind: "nucleo-interfasico" },
  { kind: "complexo-poro" },
  { kind: "transporte-nuclear" },
  { kind: "nucleossomo" },
  { kind: "compactacao-cromatina" },
  { kind: "eucromatina-heterocromatina" },
  { kind: "nucleolo-ribossomos" },
  { kind: "cromossomo-metafasico" },
  { kind: "envoltorio-mitose" },
  { kind: "sus-linha-tempo" },
  { kind: "sus-caixas-inamps" },
  { kind: "sus-acesso-antes-depois" },
  { kind: "sus-dois-ministerios" },
  { kind: "sus-financiamento-caixas" },
];

describe("Esquema", () => {
  it.each(SPECS)("$kind é uma imagem com nome e descrição", (spec) => {
    const { container } = render(<Esquema id="e1" spec={spec} caption="Legenda do esquema" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAccessibleName(/^Esquema d/);
    expect(img.getAttribute("aria-labelledby")).toBe("e1-titulo e1-descricao");
    expect(container.querySelector("#e1-descricao")?.textContent?.length).toBeGreaterThan(40);
    expect(container.querySelector("svg")).not.toBeNull();
    expect(screen.getByText("Legenda do esquema")).toBeInTheDocument();
    expect(screen.getByText(/desenhado por código/)).toBeInTheDocument();
    // Só tokens do tema: nenhuma cor solta no desenho.
    expect(container.innerHTML).not.toMatch(/#[0-9a-f]{3,6}\b/i);
  });

  it("os planos trazem a legenda do par que cada um separa", () => {
    render(<Esquema id="p" spec={{ kind: "planos" }} caption="Planos" />);
    const legend = within(screen.getByRole("list"));
    expect(legend.getAllByRole("listitem")).toHaveLength(4);
    expect(legend.getByText(/anterior × posterior/)).toBeInTheDocument();
    expect(legend.getByText(/superior × inferior/)).toBeInTheDocument();
  });

  it("os termos desenham só os pares pedidos", () => {
    const { container } = render(
      <Esquema id="t" spec={{ kind: "termos", pares: ["medial-lateral"] }} caption="Termos" />,
    );
    const svgText = container.querySelector("svg")?.textContent ?? "";
    expect(svgText).toContain("medial");
    expect(svgText).not.toContain("proximal");
    expect(svgText).not.toContain("de perfil");
  });
});
