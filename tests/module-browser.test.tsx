import { afterEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { ModuleBrowser, type BrowserDiscipline } from "@/components/topics/module-browser";
import { getModuleStation } from "@/lib/repository/module-station";
import { getModules, type ModuleView } from "@/lib/repository/modules";

/**
 * O navegador de módulos: chips de matéria e de área, o card com o
 * "Continuar" certo pelo progresso do aparelho e o painel com os tópicos
 * numerados (os previstos sem link). Módulos montados à mão.
 */

// A chave de lib/topic-progress: o formato do aparelho não muda.
const KEY = "atlas:trilhas:v1";

function mod(over: Partial<ModuleView> & Pick<ModuleView, "id" | "order" | "title">): ModuleView {
  return {
    disciplineId: "mac-1",
    area: "Anatomia",
    subtitle: "Subtítulo",
    goal: "Um objetivo de uma frase só.",
    cover: { kind: "arte", motif: "anatomia", seed: 1 },
    leftover: false,
    station: false,
    topics: [],
    ...over,
  };
}

const topic = (slug: string, number: string, planned = false) => ({
  slug,
  title: `Tópico ${slug}`,
  area: planned ? "" : "Anatomia",
  draft: false,
  number,
  practice: false,
  planned,
});

const anatomy = [
  mod({ id: "a1", order: 1, title: "Linguagem", topics: [topic("x", "1.1"), topic("y", "1.2")] }),
  mod({
    id: "a2",
    order: 2,
    title: "Ossos",
    station: true,
    topics: [topic("z", "2.1"), topic("previsto", "2.2", true)],
  }),
];
const disciplines: BrowserDiscipline[] = [
  {
    id: "mac-1",
    shortName: "MAC I",
    name: "Morfofuncional",
    motif: "anatomia",
    tracks: [
      { area: "Anatomia", name: "Anatomia", modules: anatomy },
      {
        area: "Histologia",
        name: "Histologia",
        modules: [
          mod({
            id: "h1",
            order: 1,
            title: "Epitélios",
            area: "Histologia",
            topics: [topic("e", "1.1")],
          }),
        ],
      },
    ],
  },
  {
    id: "ic-1",
    shortName: "IC I",
    name: "Iniciação Científica",
    motif: "metodologia",
    tracks: [
      {
        area: "IC",
        name: "IC",
        modules: [
          mod({
            id: "i1",
            order: 1,
            title: "Ciência",
            area: "IC",
            topics: [topic("previsto-ic", "1.1", true)],
          }),
        ],
      },
    ],
  },
];

afterEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("ModuleBrowser", () => {
  it("mostra a matéria, a área e os módulos numerados", () => {
    render(<ModuleBrowser disciplines={disciplines} />);
    expect(screen.getByRole("button", { name: "MAC I" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Anatomia" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByText(/Módulo \d/).map((n) => n.textContent)).toEqual([
      "Módulo 1",
      "Módulo 2 · com estação prática",
    ]);
  });

  it("troca de área e de matéria pelos chips", () => {
    render(<ModuleBrowser disciplines={disciplines} />);
    fireEvent.click(screen.getByRole("button", { name: "Histologia" }));
    expect(screen.getByRole("button", { name: "Epitélios" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "IC I" }));
    // Uma área só: sem chips de área. Tudo previsto: "Em breve", sem botão.
    expect(screen.queryByRole("group", { name: "Área" })).toBeNull();
    expect(screen.getByText("Em breve")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Começar|Continuar/ })).toBeNull();
    expect(window.location.search).toBe("?materia=ic-1");
  });

  it("o botão leva ao primeiro tópico não concluído", () => {
    window.localStorage.setItem(KEY, JSON.stringify({ x: { completedAt: 1, completions: 1 } }));
    render(<ModuleBrowser disciplines={disciplines} />);
    const card = screen.getByRole("button", { name: "Linguagem" }).closest("li")!;
    const go = within(card).getByRole("link", { name: /Continuar/ });
    expect(go).toHaveAttribute("href", "/topicos/y");
    expect(within(card).getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
  });

  it("abre o módulo com os tópicos numerados, o previsto sem link e a estação", () => {
    render(<ModuleBrowser disciplines={disciplines} />);
    const toggle = screen.getByRole("button", { name: "Ossos" });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const panel = screen.getByRole("region", { name: "Módulo 2: Ossos" });
    expect(within(panel).getByRole("link", { name: /2\.1/ })).toHaveAttribute("href", "/topicos/z");
    expect(within(panel).getByText("Tópico previsto")).toBeInTheDocument();
    expect(within(panel).queryByRole("link", { name: /previsto/ })).toBeNull();
    expect(within(panel).getByRole("link", { name: /Estação prática do módulo/ })).toHaveAttribute(
      "href",
      "/topicos/modulo/a2/estacao",
    );
    expect(window.location.hash).toBe("#m-a2");
  });

  it("chega com o módulo aberto pelo endereço (#m-…), e o antigo #mac-1 escolhe a matéria", () => {
    window.history.replaceState(null, "", "/topicos#m-h1");
    const { unmount } = render(<ModuleBrowser disciplines={disciplines} />);
    expect(screen.getByRole("region", { name: "Módulo 1: Epitélios" })).toBeInTheDocument();
    unmount();
    window.history.replaceState(null, "", "/topicos#ic-1");
    render(<ModuleBrowser disciplines={disciplines} />);
    expect(screen.getByRole("button", { name: "IC I" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("a estação do módulo", () => {
  it("existe só nos módulos com estação e sempre tem alguma parte", () => {
    for (const m of getModules()) {
      const station = getModuleStation(m.id);
      if (!m.station) {
        expect(station, m.id).toBeNull();
        continue;
      }
      const parts =
        station!.exam.stations.length +
        (station!.anatomy ? 1 : 0) +
        station!.slides.length +
        (station!.questions ? 1 : 0);
      expect(parts, m.id).toBeGreaterThan(0);
    }
  });

  it("usa só as estações dos temas do módulo e só as estruturas dele", () => {
    const s = getModuleStation("anatomia-membro-superior-musculos")!;
    expect(new Set(s.exam.stations.map((x) => x.topic))).toEqual(new Set(["biceps", "cotovelo"]));
    const ids = s.anatomy!.data.structures.map((x) => x.id);
    expect(ids).toContain("deltoide");
    expect(ids).not.toContain("gluteo-maximo");
    for (const st of s.exam.stations) expect(s.exam.figures[st.figure], st.id).toBeDefined();
  });

  it("a histologia leva as lâminas do módulo", () => {
    const s = getModuleStation("histologia-musculo")!;
    expect(s.slides.length).toBe(3);
    expect(s.anatomy).toBeNull();
  });
});
