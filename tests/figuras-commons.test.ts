import { describe, expect, it } from "vitest";
import { FIGURAS_COMMONS, commonsUrl, figuraCommons } from "@/lib/data/figuras/commons";
import { lessons } from "@/lib/data/topicos/aulas";

/** O app pode virar comercial: nenhuma licença NC ou ND entra no manifesto. */
describe("figuras do Wikimedia Commons", () => {
  it("só tem licenças livres, sem NC nem ND", () => {
    for (const f of FIGURAS_COMMONS) {
      expect(f.license).not.toMatch(/NC|ND/);
      expect(f.template.toLowerCase()).not.toMatch(/-nc|-nd/);
    }
  });

  it("não repete id nem arquivo", () => {
    const ids = FIGURAS_COMMONS.map((f) => f.id);
    const arquivos = FIGURAS_COMMONS.map((f) => f.commons);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(arquivos).size).toBe(arquivos.length);
  });

  it("monta o bloco com crédito e o endereço da página do arquivo", () => {
    const f = FIGURAS_COMMONS[0];
    if (!f) throw new Error("manifesto vazio");
    const bloco = figuraCommons(f.id, "legenda");
    expect(bloco).toMatchObject({
      type: "figura",
      src: `/api/resumos/${f.id}.webp`,
      credit: { author: f.author, license: f.license },
    });
    expect(commonsUrl(f)).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    expect(() => figuraCommons("nao-existe", "x")).toThrow();
  });

  it("toda foto do Commons servida em /api/resumos está no manifesto", () => {
    const ids = new Set(FIGURAS_COMMONS.map((f) => f.id));
    for (const lesson of lessons) {
      for (const b of lesson.blocks) {
        if (b.type !== "figura" || !b.src.startsWith("/api/resumos/")) continue;
        if (!b.credit?.url?.includes("commons.wikimedia.org")) continue;
        const id = b.src.replace("/api/resumos/", "").replace(".webp", "");
        expect(ids.has(id), id).toBe(true);
      }
    }
  });
});
