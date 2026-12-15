import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Esquema } from "@/components/topics/esquemas";
import { RELATION_PAIRS, type EsquemaSpec } from "@/lib/domain/esquema";
import {
  SUS_FIGURES,
  SUS_FIGURE_KINDS,
  gradeRowHeight,
  type SusFigure,
} from "@/lib/domain/esquemas-sus";
import { OSSO_FIGURES, OSSO_FIGURE_KINDS } from "@/lib/domain/esquemas-osso";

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
  ...SUS_FIGURE_KINDS.map((kind) => ({ kind })),
  { kind: "osso-longo" },
  { kind: "compacto-esponjoso" },
  ...OSSO_FIGURE_KINDS.map((kind) => ({ kind })),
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

describe("quadros feitos de dados (IESCG I e osteologia)", () => {
  const figures: [string, SusFigure][] = [
    ...SUS_FIGURE_KINDS.map((k): [string, SusFigure] => [k, SUS_FIGURES[k]]),
    ...OSSO_FIGURE_KINDS.map((k): [string, SusFigure] => [k, OSSO_FIGURES[k]]),
  ];

  it("o texto de cada caixa cabe na altura e na largura da caixa", () => {
    for (const [kind, f] of figures) {
      if (f.type !== "grade") continue;
      const cellW = 640 / f.cols;
      for (const b of f.boxes) {
        const h = gradeRowHeight(f, b.row) - 22;
        const lines = b.lines ?? [];
        // título a 20, linhas a 37 + 15 por linha, e uma folga embaixo
        const bottom = lines.length ? 37 + (lines.length - 1) * 15 + 6 : 26;
        expect(bottom, `${kind}/${b.id}: texto mais alto que a caixa`).toBeLessThanOrEqual(h);
        // ~6,2 unidades por caractere a 12 px; o título a 13 px
        const w = (b.span ?? 1) * cellW - 14;
        for (const line of lines)
          expect(
            line.length * 6.2,
            `${kind}/${b.id}: “${line}” mais largo que a caixa`,
          ).toBeLessThanOrEqual(w);
        expect(
          b.title.length * 6.9,
          `${kind}/${b.id}: título mais largo que a caixa`,
        ).toBeLessThanOrEqual(w);
      }
    }
  });

  it("toda seta liga duas caixas que existem", () => {
    for (const [kind, f] of figures) {
      if (f.type !== "grade") continue;
      const ids = new Set(f.boxes.map((b) => b.id));
      for (const [from, to] of f.arrows ?? []) {
        expect(ids.has(from) && ids.has(to), `${kind}: ${from} → ${to}`).toBe(true);
      }
    }
  });

  it("os esquemas da osteologia mostram as estruturas que a aula cita", () => {
    const { container } = render(<Esquema id="o" spec={{ kind: "osso-longo" }} caption="Osso" />);
    const text = container.querySelector("svg")?.textContent ?? "";
    for (const part of [
      "lâmina epifisial",
      "metáfise",
      "periósteo",
      "endósteo",
      "artéria nutrícia",
    ])
      expect(text, part).toContain(part);
    const { container: c2 } = render(
      <Esquema id="c" spec={{ kind: "compacto-esponjoso" }} caption="Compacto" />,
    );
    const text2 = c2.querySelector("svg")?.textContent ?? "";
    for (const part of [
      "canal de Havers",
      "canal de Volkmann",
      "lamelas intersticiais",
      "trabécula",
    ])
      expect(text2, part).toContain(part);
  });
});
