import { describe, expect, it } from "vitest";
import { anatomyLessons, maskName, nerveAnswer, trainableMuscle } from "@/lib/data/anatomia";
import { nerveLines } from "@/lib/data/anatomia/nervos-3d";
import { fold } from "@/lib/domain/anatomy-types";

/**
 * As lições de nervos: em cada região, os nervos que o modelo 3D desenha e
 * que inervam músculos dela. O nervo acende sobre o território; escreve-se o
 * nome, sem "nervo".
 */

const nerveLessons = anatomyLessons.filter((l) => l.track === "nervos");
const items = [...new Set(nerveLessons.flatMap((l) => l.itemIds))].map((id) => trainableMuscle(id)!);

describe("as lições de nervos", () => {
  it("existem nas regiões dos membros e do tronco, com itens treináveis", () => {
    const regions = new Set(nerveLessons.map((l) => l.region));
    for (const r of ["ombro-braco", "antebraco-mao", "coxa", "perna-pe"]) expect(regions.has(r), r).toBe(true);
    for (const l of nerveLessons) {
      expect(l.kind).toBe("nerve");
      for (const id of l.itemIds) {
        expect(id.startsWith("nervo:"), id).toBe(true);
        expect(trainableMuscle(id), id).toBeDefined();
      }
    }
  });

  it("cada item traz o trajeto do modelo e o território", () => {
    for (const item of items) {
      expect(item.kind).toBe("nerve");
      expect(item.nerve, item.id).toEqual(nerveLines(item.id.slice("nervo:".length)));
      expect(item.parts.length, item.id).toBeGreaterThan(0);
    }
  });

  it("a resposta é o nome sem \"nervo\", e a dica nunca o entrega", () => {
    expect(nerveAnswer("Nervo radial")).toBe("Radial");
    expect(nerveAnswer("Nervo dorsal da escápula")).toBe("Dorsal da escápula");
    expect(nerveAnswer("Nervos intercostais")).toBe("Intercostais");
    for (const item of items) {
      expect(fold(item.namePt), item.id).not.toMatch(/^nervo/);
      const words = fold(item.namePt.replace(/\s*\(.*\)$/, ""))
        .split(/[^a-z]+/)
        .filter((w) => w.length >= 4);
      for (const w of words) expect(fold(item.clue).includes(w), `${item.id}: "${w}" na dica`).toBe(false);
    }
  });

  it("mascara as palavras do nome, inclusive com outra terminação", () => {
    expect(maskName("Inerva o subclávio.", "Subclávio")).toBe("Inerva o ….");
    expect(maskName("Parte superior do subescapular", "Subescapular superior")).toBe("Parte … do …");
  });
});
