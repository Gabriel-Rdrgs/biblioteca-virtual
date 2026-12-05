import { describe, expect, it } from "vitest";
import { getSlide, histologySlides } from "@/lib/data/histologia";
import legado from "./fixtures/histologia-legado.json";

/**
 * A migração das marcações (dez/2026): estruturas.ts + regioes.json viraram
 * um JSON por lâmina (laminas/ e contornos/). A foto em fixtures foi tirada
 * do app antes da mudança; este teste prova que nada se perdeu — mesmas
 * lâminas, mesmos textos, mesmas estruturas, e cada contorno antigo dentro
 * das peças novas.
 *
 * Quando o pipeline de segmentação refizer os contornos de uma lâmina, as
 * peças mudam (ficam mais e mais precisas): aí o que vale é o ponto do
 * rótulo continuar dentro de alguma peça, que o teste de histology confere.
 */

type Ring = readonly (readonly [number, number])[];
interface Old {
  readonly slug: string;
  readonly title: string;
  readonly lead: string;
  readonly lookFor: readonly string[];
  readonly recognize: string;
  readonly confuseWith: readonly string[];
  readonly topic?: string;
  readonly series: string;
  readonly structures: readonly {
    readonly id: string;
    readonly name: string;
    readonly aliases?: readonly string[];
    readonly hint: string;
    readonly x: number;
    readonly y: number;
    readonly magnification: number;
    readonly region?: readonly Ring[];
  }[];
}

const old = legado as unknown as readonly Old[];

describe("a migração das marcações", () => {
  it("tem as mesmas lâminas, na mesma ordem (lâminas novas podem entrar entre elas)", () => {
    const now = histologySlides.map((s) => s.slug);
    const kept = now.filter((slug) => old.some((s) => s.slug === slug));
    expect(kept).toEqual(old.map((s) => s.slug));
  });

  for (const before of old) {
    it(`${before.slug}: textos, estruturas e contornos sem perda`, () => {
      const now = getSlide(before.slug)!;
      expect(now.title).toBe(before.title);
      expect(now.lead).toBe(before.lead);
      expect(now.lookFor).toEqual(before.lookFor);
      expect(now.recognize).toBe(before.recognize);
      expect(now.confuseWith).toEqual(before.confuseWith);
      // O tópico pode ter sido trocado de propósito (o da prova prática foi
      // absorvido pelo tema da histologia); o que não pode é sumir.
      if (before.topic) expect(now.topic).toBeTruthy();
      expect(now.source.series).toBe(before.series);

      // Nenhuma estrutura antiga some; o pipeline pode acrescentar as que o
      // Gartner nomeia naquele nível (o fascículo, o endomísio...).
      const ids = new Set(now.structures.map((s) => s.id));
      for (const b of before.structures) expect(ids.has(b.id), b.id).toBe(true);
      for (const b of before.structures) {
        const s = now.structures.find((x) => x.id === b.id)!;
        if (s.method === "segmentado") {
          // Refeita: o nome pode passar à nomenclatura do Gartner, mas o
          // antigo continua aceito como resposta no treino.
          const accepted = [s.name, ...(s.aliases ?? [])].map((n) => n.toLowerCase());
          expect(accepted, b.id).toContain(b.name.toLowerCase());
          expect(s.description.length, b.id).toBeGreaterThan(10);
        } else {
          expect(s.name, b.id).toBe(b.name);
          expect(s.aliases ?? [], b.id).toEqual(b.aliases ?? []);
          expect(s.description, b.id).toBe(b.hint);
        }
        expect(s.magnification, b.id).toBe(b.magnification);
        if (s.method === "segmentado") {
          // Contorno refeito pelo pipeline: as peças e o ponto do rótulo
          // mudam (o teste de histology confere que o rótulo cai numa peça).
          expect(s.pieces.length, b.id).toBeGreaterThan(0);
        } else {
          // Enquanto o contorno for o migrado, ele é exatamente a 1ª peça.
          expect([s.x, s.y], b.id).toEqual([b.x, b.y]);
          if (b.region) expect(s.pieces[0], b.id).toEqual(b.region);
        }
      }
    });
  }
});
