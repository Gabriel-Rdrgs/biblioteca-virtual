import { describe, expect, it } from "vitest";
import { getSlide, histologySlides } from "@/lib/data/histologia";
import generated from "@/lib/data/histologia/laminas.json";
import {
  imageZoomFor,
  magnificationOf,
  randomField,
  scaleBar,
  tilesUrl,
} from "@/lib/domain/histology";
import { resolveLink } from "@/lib/topic-links";

describe("o microscópio", () => {
  it("a objetiva de 20× mostra a lâmina pixel a pixel (escaneada a 0,49 µm/px)", () => {
    expect(imageZoomFor(20)).toBe(1);
    expect(imageZoomFor(40)).toBe(2);
    expect(imageZoomFor(4)).toBe(0.2);
    expect(magnificationOf(0.5)).toBe(10);
  });

  it("a barra de escala é sempre um número redondo que cabe na tela", () => {
    const at20 = scaleBar(0.4942, 1, 140);
    expect(at20).toMatchObject({ microns: 50, label: "50 µm" });
    expect(at20.px).toBeCloseTo(50 / 0.4942, 3);
    expect(at20.px).toBeLessThanOrEqual(140);
    const overview = scaleBar(0.4942, 0.02, 140);
    expect(overview.label).toBe("2 mm");
    expect(overview.px).toBeLessThanOrEqual(140);
  });

  it("o campo sorteado cai em tecido, numa objetiva do treino", () => {
    const slide = { tissuePoints: [[0.2, 0.3], [0.7, 0.8]] as const };
    const seq = [0.9, 0.1];
    let i = 0;
    const field = randomField(slide, () => seq[i++ % seq.length]!);
    expect(field).toEqual({ x: 0.7, y: 0.8, magnification: 10 });
  });

  it("os blocos ficam atrás da senha, na rota da turma", () => {
    expect(tilesUrl("pele")).toBe("/api/histologia/pele/pele_files/");
  });
});

describe("as lâminas", () => {
  it("toda lâmina escrita foi montada pelo script, e vice-versa", () => {
    const built = (generated as { slug: string }[]).map((g) => g.slug).sort();
    expect(histologySlides.map((s) => s.slug).sort()).toEqual(built);
    expect(histologySlides.length).toBeGreaterThanOrEqual(10);
  });

  it("têm medidas e pontos de tecido válidos para o quiz", () => {
    for (const slide of histologySlides) {
      expect(slide.width, slide.slug).toBeGreaterThan(1000);
      expect(slide.mpp, slide.slug).toBeCloseTo(0.4942, 3);
      expect(slide.tissuePoints.length, slide.slug).toBeGreaterThan(20);
      for (const [x, y] of slide.tissuePoints) {
        expect(x >= 0 && x <= 1 && y >= 0 && y <= 1, slide.slug).toBe(true);
      }
      expect(slide.lookFor.length, slide.slug).toBeGreaterThan(2);
      expect(slide.confuseWith.length, slide.slug).toBeGreaterThan(0);
    }
  });

  it("o tópico de nervo da prova prática abre a lâmina do nervo", () => {
    expect(getSlide("nervo-periferico")?.topic).toBe("histologia-nervo");
    expect(resolveLink({ kind: "ferramenta", tool: "histologia", ref: "nervo" })?.href).toBe(
      "/histologia/nervo-periferico",
    );
    expect(resolveLink({ kind: "ferramenta", tool: "histologia", ref: "compacto" })?.href).toBeNull();
  });
});
