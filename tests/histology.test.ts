import { describe, expect, it } from "vitest";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import {
  REGISTERED_CONTOURS,
  REGISTERED_CONTOUR_LOADERS,
  REGISTERED_SLUGS,
  SYSTEM_LABELS,
  getSlide,
  getSlideMeta,
  histologyCatalog,
  histologySlides,
  loadSlide,
} from "@/lib/data/histologia";
import generated from "@/lib/data/histologia/medidas.json";
import {
  imageZoomFor,
  magnificationOf,
  objectivesFor,
  scaleKnown,
  randomField,
  scaleBar,
  arrowField,
  masteredStructures,
  distanceToPiece,
  examField,
  missedStructures,
  pieceArea,
  pieceAt,
  piecesContain,
  regionBounds,
  structureAnswer,
  structureAt,
  structureField,
  tapVerdict,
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

  it("numa lâmina escaneada mais fina, a mesma objetiva pede menos zoom e ganha a de imersão", () => {
    // 0,252 µm/px: o pixel a pixel equivale a ~39×.
    expect(imageZoomFor(40, 0.252)).toBeCloseTo(1.02, 2);
    expect(objectivesFor(0.252)).toEqual([4, 10, 20, 40, 100]);
    expect(objectivesFor(0.4942)).toEqual([4, 10, 20, 40]);
  });

  it("uma foto sem escala não tem objetivas, mas o zoom continua a funcionar", () => {
    expect(scaleKnown(0)).toBe(false);
    expect(objectivesFor(0)).toEqual([]);
    expect(imageZoomFor(20, 0)).toBe(1);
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
      // GTEx a 0,49 µm/px; o esfregaço (IDC) e o TCGA a ~0,25; as fotos do
      // Commons, sem escala (0).
      expect([0.4942, 0.252, 0.2457, 0], slide.slug).toContain(slide.mpp);
      expect(slide.tissuePoints.length, slide.slug).toBeGreaterThan(20);
      for (const [x, y] of slide.tissuePoints) {
        expect(x >= 0 && x <= 1 && y >= 0 && y <= 1, slide.slug).toBe(true);
      }
      expect(slide.lookFor.length, slide.slug).toBeGreaterThan(2);
      expect(slide.confuseWith.length, slide.slug).toBeGreaterThan(0);
    }
  });

  it("os temas da prova prática abrem a sua lâmina (e o que não tem lâmina fica sem link)", () => {
    expect(getSlide("nervo-periferico")?.topic).toBe("histologia-nervo-periferico");
    expect(resolveLink({ kind: "ferramenta", tool: "histologia", ref: "nervo" })?.href).toBe(
      "/histologia/nervo-periferico",
    );
    expect(resolveLink({ kind: "ferramenta", tool: "histologia", ref: "compacto" })?.href).toBe(
      "/histologia/osso-compacto",
    );
    expect(resolveLink({ kind: "ferramenta", tool: "histologia", ref: "denso" })?.href).toBe("/histologia/tendao");
    expect(resolveLink({ kind: "ferramenta", tool: "histologia", ref: "esponjoso" })?.href).toBeNull();
  });
});

describe("as estruturas marcadas", () => {
  it("toda lâmina tem estruturas, com ids únicos, dentro da peça e numa objetiva do revólver", () => {
    for (const slide of histologySlides) {
      // Uma foto do Commons (sem escala) mostra um campo só: bastam duas.
      expect(slide.structures.length, slide.slug).toBeGreaterThanOrEqual(scaleKnown(slide.mpp) ? 3 : 2);
      const ids = slide.structures.map((s) => s.id);
      expect(new Set(ids).size, slide.slug).toBe(ids.length);
      for (const s of slide.structures) {
        expect(s.x, `${slide.slug}/${s.id}`).toBeGreaterThan(0);
        expect(s.x, `${slide.slug}/${s.id}`).toBeLessThan(slide.width);
        expect(s.y, `${slide.slug}/${s.id}`).toBeGreaterThan(0);
        expect(s.y, `${slide.slug}/${s.id}`).toBeLessThan(slide.height);
        // Sem escala, a "objetiva" é só o zoom relativo de referência.
        expect(scaleKnown(slide.mpp) ? objectivesFor(slide.mpp) : [4, 10, 20, 40], `${slide.slug}/${s.id}`).toContain(
          s.magnification,
        );
        expect(s.description.length, `${slide.slug}/${s.id}`).toBeGreaterThan(10);
      }
    }
  });

  it("todo arquivo de lâmina e de contorno da pasta está registrado, e vice-versa", () => {
    const dir = resolve(__dirname, "../src/lib/data/histologia");
    const files = (sub: string) =>
      readdirSync(resolve(dir, sub))
        .filter((f) => f.endsWith(".json"))
        .map((f) => f.replace(/[.]json$/, ""))
        .sort();
    expect([...REGISTERED_SLUGS].sort()).toEqual(files("laminas"));
    expect([...REGISTERED_CONTOURS].sort()).toEqual(files("contornos"));
    expect([...REGISTERED_CONTOUR_LOADERS].sort()).toEqual(files("contornos"));
  });

  it("toda lâmina diz de onde vem a imagem, com licença e crédito", () => {
    for (const slide of histologySlides) {
      expect(slide.source.collection, slide.slug).toBeTruthy();
      expect(slide.source.license, slide.slug).toBeTruthy();
      expect(slide.source.licenseUrl, slide.slug).toMatch(/^https:[/][/]/);
      expect(slide.source.credit, slide.slug).toBeTruthy();
    }
  });

  it("o campo da estrutura centra a seta, em frações da peça", () => {
    const field = structureField(
      { width: 1000, height: 500 },
      { x: 250, y: 100, magnification: 40, pieces: [] },
    );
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
  it("toda estrutura tem contorno, e a seta do treino aponta para dentro de uma peça", () => {
    for (const slide of histologySlides) {
      for (const s of slide.structures) {
        const where = `${slide.slug}/${s.id}`;
        expect(s.pieces.length, where).toBeGreaterThan(0);
        expect(s.method, where).toBeDefined();
        expect(piecesContain(s.pieces, s.x, s.y), where).toBe(true);
        for (const piece of s.pieces) {
          expect(piece[0]!.length, where).toBeGreaterThanOrEqual(3);
          const box = regionBounds(piece)!;
          expect(box.x0, where).toBeGreaterThanOrEqual(0);
          expect(box.y0, where).toBeGreaterThanOrEqual(0);
          expect(box.x1, where).toBeLessThanOrEqual(slide.width);
          expect(box.y1, where).toBeLessThanOrEqual(slide.height);
        }
      }
    }
  });

  it("com várias peças, acha a que tem o ponto; fora de todas, a mais próxima", () => {
    const square = (x: number, y: number) =>
      [
        [
          [x, y],
          [x + 10, y],
          [x + 10, y + 10],
          [x, y + 10],
        ],
      ] as const;
    const pieces = [square(0, 0), square(100, 0)];
    expect(pieceAt(pieces, 105, 5)).toBe(pieces[1]);
    expect(pieceAt(pieces, 80, 5)).toBe(pieces[1]);
    expect(piecesContain(pieces, 5, 5)).toBe(true);
    expect(piecesContain(pieces, 50, 5)).toBe(false);
    expect(pieceAt([], 0, 0)).toBeUndefined();
  });

  it("o anel tem furo: o perineuro não acende o fascículo inteiro", () => {
    const nerve = getSlide("nervo-periferico")!;
    const perineuro = nerve.structures.find((s) => s.id === "perineuro")!;
    const fasciculo = nerve.structures.find((s) => s.id === "fasciculo")!;
    // Há anéis fechados (borda + furo), e o miolo do fascículo não é perineuro.
    expect(perineuro.pieces.some((p) => p.length >= 2)).toBe(true);
    expect(piecesContain(perineuro.pieces, fasciculo.x, fasciculo.y)).toBe(false);
    expect(piecesContain(perineuro.pieces, perineuro.x, perineuro.y)).toBe(true);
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
    const s = { x: 120, y: 150, magnification: 40, pieces: [region] };
    expect(structureField({ width: 1000, height: 1000 }, s)).toEqual({
      x: 0.2,
      y: 0.15,
      magnification: 40,
      span: { w: 200, h: 100 },
    });
    expect(arrowField({ width: 1000, height: 1000 }, s)).toEqual({ x: 0.12, y: 0.15, magnification: 40 });
  });
});

describe("o toque na lâmina", () => {
  const square = (x: number, y: number, size: number) =>
    [
      [
        [x, y],
        [x + size, y],
        [x + size, y + size],
        [x, y + size],
      ],
    ] as const;
  // Um fascículo (100×100) com uma fibra (10×10) dentro, e uma camada ao lado.
  const fasciculo = { id: "fasciculo", pieces: [square(0, 0, 100)] };
  const fibra = { id: "fibra", pieces: [square(40, 40, 10), square(70, 70, 10)] };
  const camada = { id: "camada", pieces: [square(200, 0, 20)] };
  const all = [fasciculo, fibra, camada];

  it("mede a área tirando os furos", () => {
    expect(pieceArea(square(0, 0, 10))).toBe(100);
    const ring = [square(0, 0, 10)[0], square(2, 2, 6)[0]];
    expect(pieceArea(ring)).toBe(64);
  });

  it("mede a distância até a borda (zero dentro)", () => {
    expect(distanceToPiece(square(0, 0, 10), 5, 5)).toBe(0);
    expect(distanceToPiece(square(0, 0, 10), 13, 5)).toBe(3);
    expect(distanceToPiece(square(0, 0, 10), 13, 14)).toBe(5);
  });

  it("dentro de duas, escolhe a menor; em qualquer peça dela", () => {
    expect(structureAt(all, 45, 45)?.id).toBe("fibra");
    expect(structureAt(all, 75, 75)?.id).toBe("fibra");
    expect(structureAt(all, 20, 20)?.id).toBe("fasciculo");
  });

  it("fora de todas, só pega a mais próxima dentro da folga do dedo", () => {
    expect(structureAt(all, 195, 10)).toBeNull();
    expect(structureAt(all, 195, 10, 8)?.id).toBe("camada");
    expect(structureAt(all, 150, 10, 8)).toBeNull();
    expect(structureAt([], 0, 0, 10)).toBeNull();
  });

  it("devolve a peça tocada, para o nome ir em cima dela", () => {
    expect(structureAt(all, 75, 75)?.piece).toBe(fibra.pieces[1]);
  });

  it("na prova, tocar numa estrutura menor por cima da pedida ainda é acerto", () => {
    expect(tapVerdict(fasciculo, all, 45, 45, 0)).toEqual({ ok: true, hit: "fasciculo" });
    expect(tapVerdict(fibra, all, 20, 20, 0)).toEqual({ ok: false, hit: "fasciculo" });
    expect(tapVerdict(camada, all, 150, 10, 4)).toEqual({ ok: false, hit: null });
    // Perto da borda, dentro da folga do dedo, conta.
    expect(tapVerdict(camada, all, 196, 10, 6).ok).toBe(true);
  });

  it("o campo da prova fica perto da estrutura, sem centrar nela, com metade do aumento", () => {
    const slide = { width: 10_000, height: 10_000 };
    const s = { x: 5000, y: 5000, magnification: 20, pieces: [square(4900, 4900, 200)] };
    const field = examField(slide, s, () => 1);
    expect(field.magnification).toBe(10);
    expect(field.x).toBeGreaterThan(0.5);
    expect(Math.abs(field.x * 10_000 - 5000)).toBeLessThanOrEqual(500);
    expect(examField(slide, { ...s, magnification: 4 }, () => 0.5)).toEqual({ x: 0.5, y: 0.5, magnification: 4 });
    // Nunca sai da lâmina.
    const edge = examField(slide, { ...s, x: 10, y: 10, pieces: [square(0, 0, 20)] }, () => 0);
    expect(edge.x).toBeGreaterThanOrEqual(0.03);
  });

  it("refazer: volta o que foi errado da última vez, não o que já foi corrigido", () => {
    const events = [
      { ref: "histologia:pele:camada-basal", ok: false },
      { ref: "histologia:pele:foliculo", ok: false },
      { ref: "histologia:pele:foliculo", ok: true },
      { ref: "histologia:aorta:media", ok: false },
    ];
    expect([...missedStructures(events, "pele")]).toEqual(["camada-basal"]);
  });

  it("nas lâminas, tocar no ponto do rótulo escolhe a própria estrutura", () => {
    for (const slide of histologySlides) {
      for (const s of slide.structures) {
        expect(structureAt(slide.structures, s.x, s.y)?.id, `${slide.slug}/${s.id}`).toBe(s.id);
      }
    }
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

  it("o catálogo leve não inclui contornos e loadSlide carrega os mesmos polígonos sob demanda", async () => {
    expect(histologyCatalog.length).toBe(histologySlides.length);
    for (const meta of histologyCatalog) {
      for (const s of meta.structures) {
        expect(s.pieces, `${meta.slug}/${s.id}`).toEqual([]);
      }
    }
    expect(getSlideMeta("inexistente")).toBeUndefined();
    expect(await loadSlide("inexistente")).toBeUndefined();

    const loaded = await loadSlide("nervo-periferico");
    expect(loaded).toEqual(getSlide("nervo-periferico"));
  });
});
