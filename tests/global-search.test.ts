import { describe, expect, it } from "vitest";
import { searchGlobalItems, type GlobalSearchItem } from "@/lib/domain/global-search";

const SAMPLE: GlobalSearchItem[] = [
  {
    id: "anat:biceps-braquial",
    kind: "anatomia",
    title: "Bíceps braquial",
    subtitle: "Atlas 3D · Músculo",
    href: "/anatomia/atlas?estrutura=biceps-braquial",
    keywords: ["musculus biceps brachii"],
  },
  {
    id: "histo:esofago",
    kind: "histologia",
    title: "Esôfago",
    subtitle: "Microscópio · Tubo digestório",
    href: "/histologia/esofago",
    keywords: ["epitélio pavimentoso estratificado"],
  },
  {
    id: "embrio:neuro",
    kind: "embriologia",
    title: "Neurulação",
    subtitle: "Embriologia 2D/3D · Dias 18–28",
    href: "/embriologia?etapa=neuro",
    keywords: ["tubo neural", "crista neural"],
  },
  {
    id: "livro:moore",
    kind: "livro",
    title: "Anatomia Orientada para a Clínica",
    subtitle: "Biblioteca · Keith L. Moore",
    href: "/livros/moore",
    keywords: ["Moore"],
  },
];

describe("busca global unificada (WP-008)", () => {
  it("encontra estruturas, lâminas e embriologia sem depender de acentos", () => {
    expect(searchGlobalItems(SAMPLE, "biceps")[0]?.id).toBe("anat:biceps-braquial");
    expect(searchGlobalItems(SAMPLE, "esofago")[0]?.id).toBe("histo:esofago");
    expect(searchGlobalItems(SAMPLE, "tubo neural")[0]?.id).toBe("embrio:neuro");
    expect(searchGlobalItems(SAMPLE, "moore")[0]?.id).toBe("livro:moore");
  });

  it("retorna lista vazia para query vazia ou sem correspondência", () => {
    expect(searchGlobalItems(SAMPLE, "   ")).toEqual([]);
    expect(searchGlobalItems(SAMPLE, "zzzz-inexistente")).toEqual([]);
  });
});
