import { describe, expect, it } from "vitest";
import { SYSTEM_LABELS, getSlide, histologySlides } from "@/lib/data/histologia";
import { SLIDE_STRUCTURES } from "@/lib/data/histologia/estruturas";
import generated from "@/lib/data/histologia/laminas.json";
import {
  imageZoomFor,
  magnificationOf,
  randomField,
  scaleBar,
  arrowField,
  masteredStructures,
  regionBounds,
  regionContains,
  structureAnswer,
  structureField,
  tilesUrl,
} from "@/lib/domain/histology";
import { checkAnswer } from "@/lib/domain/typed-answer";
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

describe("as estruturas marcadas", () => {
  it("toda lâmina tem estruturas, com ids únicos, dentro da peça e numa objetiva do revólver", () => {
    for (const slide of histologySlides) {
      expect(slide.structures.length, slide.slug).toBeGreaterThanOrEqual(3);
      const ids = slide.structures.map((s) => s.id);
      expect(new Set(ids).size, slide.slug).toBe(ids.length);
      for (const s of slide.structures) {
        expect(s.x, `${slide.slug}/${s.id}`).toBeGreaterThan(0);
        expect(s.x, `${slide.slug}/${s.id}`).toBeLessThan(slide.width);
        expect(s.y, `${slide.slug}/${s.id}`).toBeGreaterThan(0);
        expect(s.y, `${slide.slug}/${s.id}`).toBeLessThan(slide.height);
        expect([4, 10, 20, 40], `${slide.slug}/${s.id}`).toContain(s.magnification);
        expect(s.hint.length, `${slide.slug}/${s.id}`).toBeGreaterThan(10);
      }
    }
  });

  it("toda estrutura marcada é de uma lâmina que existe", () => {
    const slugs = new Set(histologySlides.map((s) => s.slug));
    for (const slug of Object.keys(SLIDE_STRUCTURES)) expect(slugs.has(slug), slug).toBe(true);
  });

  it("o campo da estrutura centra a seta, em frações da peça", () => {
    const field = structureField({ width: 1000, height: 500 }, { x: 250, y: 100, magnification: 40 });
    expect(field).toEqual({ x: 0.25, y: 0.2, magnification: 40 });
  });

  it("o treino aceita o nome, os sinônimos, sem acento e com um erro de digitação", () => {
    const perimisio = getSlide("musculo-esqueletico")!.structures.find((s) => s.id === "perimisio")!;
    const sinete = getSlide("tecido-adiposo")!.structures.find((s) => s.id === "sinete")!;
    expect(checkAnswer("Perimísio", structureAnswer(perimisio))).toBe("certo");
    expect(checkAnswer("perimisio", structureAnswer(perimisio))).toBe("certo");
    expect(checkAnswer("perimizio", structureAnswer(perimisio))).toBe("quase");
    expect(checkAnswer("endomísio", structureAnswer(perimisio))).toBe("errado");
    expect(checkAnswer("núcleo periférico", structureAnswer(sinete))).toBe("certo");
  });
});

describe("os contornos das estruturas", () => {
  it("toda estrutura tem contorno, e a seta do treino aponta para dentro dele", () => {
    for (const slide of histologySlides) {
      for (const s of slide.structures) {
        const where = `${slide.slug}/${s.id}`;
        expect(s.region, where).toBeDefined();
        expect(s.region![0]!.length, where).toBeGreaterThanOrEqual(3);
        expect(regionContains(s.region!, s.x, s.y), where).toBe(true);
        const box = regionBounds(s.region!)!;
        expect(box.x0, where).toBeGreaterThanOrEqual(0);
        expect(box.y0, where).toBeGreaterThanOrEqual(0);
        expect(box.x1, where).toBeLessThanOrEqual(slide.width);
        expect(box.y1, where).toBeLessThanOrEqual(slide.height);
      }
    }
  });

  it("o anel tem furo: o perineuro não acende o fascículo inteiro", () => {
    const nerve = getSlide("nervo-periferico")!;
    const perineuro = nerve.structures.find((s) => s.id === "perineuro")!;
    const fasciculo = nerve.structures.find((s) => s.id === "fasciculo")!;
    expect(perineuro.region!.length).toBe(2);
    expect(regionContains(perineuro.region!, fasciculo.x, fasciculo.y)).toBe(false);
  });

  it("com contorno, o campo centra na região e diz o tamanho; o treino centra na seta", () => {
    const region = [
      [
        [100, 100],
        [300, 100],
        [300, 200],
        [100, 200],
      ],
    ] as const;
    const s = { x: 120, y: 150, magnification: 40, region };
    expect(structureField({ width: 1000, height: 1000 }, s)).toEqual({
      x: 0.2,
      y: 0.15,
      magnification: 40,
      span: { w: 200, h: 100 },
    });
    expect(arrowField({ width: 1000, height: 1000 }, s)).toEqual({ x: 0.12, y: 0.15, magnification: 40 });
  });
});

describe("o acervo", () => {
  it("toda lâmina tem um sistema com nome", () => {
    for (const slide of histologySlides) expect(SYSTEM_LABELS[slide.system], slide.slug).toBeTruthy();
  });

  it("domina a estrutura quem acertou a última vez, não quem acertou alguma vez", () => {
    const events = [
      { ref: "histologia:pele:foliculo", ok: true },
      { ref: "histologia:pele:sebacea", ok: true },
      { ref: "histologia:pele:sebacea", ok: false },
      { ref: "histologia:pele:camada-basal", ok: false },
      { ref: "histologia:pele:camada-basal", ok: true },
      { ref: "histologia:nervo-periferico:perineuro", ok: true },
      { ref: "histologia:pele", ok: true },
    ];
    expect([...masteredStructures(events, "pele")].sort()).toEqual(["camada-basal", "foliculo"]);
  });
});
