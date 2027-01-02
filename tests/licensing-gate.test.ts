import { afterEach, describe, expect, it } from "vitest";
import { deckLicenseTier, getContentMode, isAllowedInCurrentMode } from "@/lib/domain/license";
import { getOfficialDecks } from "@/lib/repository/flashcards";
import { getCatalog } from "@/lib/repository";

const ORIGINAL_MODE = process.env.ATLAS_CONTENT_MODE;

describe("Content Licensing Gate (WP-003)", () => {
  afterEach(() => {
    if (ORIGINAL_MODE === undefined) delete process.env.ATLAS_CONTENT_MODE;
    else process.env.ATLAS_CONTENT_MODE = ORIGINAL_MODE;
  });

  it("classifica baralhos restritos (Netter, Tortora, Semiologia com fotos, Pele) como restrito_turma", () => {
    expect(deckLicenseTier("oficial:netter-cabeca-pescoco-cranio")).toBe("restrito_turma");
    expect(deckLicenseTier("oficial:virus-estrutura-e-genetica")).toBe("restrito_turma");
    expect(deckLicenseTier("oficial:semio-cranio")).toBe("restrito_turma");
    expect(deckLicenseTier("oficial:pele-lesoes-primarias")).toBe("restrito_turma");
    expect(deckLicenseTier("oficial:semio-pressao-arterial")).toBe("proprio");
    expect(deckLicenseTier("oficial:anatomia-osteologia")).toBe("cc_by_sa");
    expect(deckLicenseTier("oficial:histo-esofago")).toBe("cc_by");
    expect(deckLicenseTier("oficial:iescg-principios-diretrizes-sus")).toBe("proprio");
    expect(isAllowedInCurrentMode("restrito_turma", "commercial")).toBe(false);
    expect(isAllowedInCurrentMode("restrito_turma", "internal_class")).toBe(true);
  });

  it("em ATLAS_CONTENT_MODE=commercial remove baralhos restritos e PDFs class_only do catálogo", async () => {
    process.env.ATLAS_CONTENT_MODE = "commercial";
    expect(getContentMode()).toBe("commercial");

    const decks = getOfficialDecks();
    expect(decks.length).toBeGreaterThan(0);
    expect(decks.some((d) => d.slug.startsWith("netter-"))).toBe(false);
    expect(decks.some((d) => d.slug.startsWith("virus-"))).toBe(false);
    expect(decks.some((d) => d.slug === "semio-cranio")).toBe(false);
    expect(decks.some((d) => d.slug.startsWith("pele-"))).toBe(false);
    expect(decks.some((d) => d.slug === "semio-pressao-arterial")).toBe(true);

    const catalog = await getCatalog();
    expect(catalog.some((entry) => entry.book.accessType === "class_only")).toBe(false);
    expect(catalog.some((entry) => Boolean(entry.book.file))).toBe(false);
  });

  it("em modo internal_class mantém o acervo interno da turma intacto", () => {
    process.env.ATLAS_CONTENT_MODE = "internal_class";
    const decks = getOfficialDecks();
    expect(decks.some((d) => d.slug.startsWith("netter-"))).toBe(true);
    expect(decks.some((d) => d.slug.startsWith("virus-"))).toBe(true);
  });
});
