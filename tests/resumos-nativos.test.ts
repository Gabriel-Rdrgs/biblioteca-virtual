import { describe, expect, it } from "vitest";
import { nativeSlugs, getNativeSummary } from "@/lib/data/resumos/nativos";
import { seedSummaries as summaries } from "@/lib/data/summaries";
import type { SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Os resumos convertidos para blocos nativos (scripts/resumos/converter.py).
 * Cada um corresponde a um resumo do catálogo pelo nome do PDF, e as figuras
 * apontam para a rota privada com o nome que o conversor dá.
 */

function walk(blocks: readonly SummaryBlock[], visit: (b: SummaryBlock) => void) {
  for (const b of blocks) {
    visit(b);
    if (b.type === "cartoes") for (const item of b.items) walk(item.blocks, visit);
    if (b.type === "colunas") for (const column of b.columns) walk(column, visit);
  }
}

describe("os resumos nativos", () => {
  it("cada um é de um resumo do catálogo (pelo nome do PDF)", () => {
    expect(nativeSlugs().length).toBeGreaterThan(0);
    const pdfs = new Set(summaries.map((s) => s.pdfPath.replace(/\.pdf$/, "")));
    for (const key of nativeSlugs()) expect(pdfs.has(key), key).toBe(true);
  });

  for (const key of nativeSlugs()) {
    it(`${key}: tem seções, texto e figuras na rota privada`, () => {
      const native = getNativeSummary(`${key}.pdf`)!;
      const types = new Set<string>();
      const figures: string[] = [];
      walk(native.blocks, (b) => {
        types.add(b.type);
        if (b.type === "figura") figures.push(b.src);
        if (b.type === "texto" || b.type === "destaque") {
          // Marcação fechada: cada ** e * abre e fecha.
          const text = b.text;
          expect((text.match(/\*\*/g) ?? []).length % 2, `${key}: ${text.slice(0, 60)}`).toBe(0);
        }
      });
      expect(types.has("secao")).toBe(true);
      expect(types.has("texto") || types.has("lista")).toBe(true);
      const prefix = `/api/resumos/${key}-f`;
      for (const src of figures) {
        expect(src.startsWith(prefix), src).toBe(true);
        expect(src.slice(prefix.length), src).toMatch(/^[0-9]+[.]webp$/);
      }
      expect(new Set(figures).size).toBe(figures.length);
    });
  }
});
