import { describe, expect, it } from "vitest";
import { lessons } from "@/lib/data/topicos/aulas";
import { anatomiaReferenciais } from "@/lib/data/topicos/aulas/anatomia-referenciais";
import { describeEsquema, esquemaSpecSchema } from "@/lib/domain/esquema";
import { COVERAGE_TARGET, coverageGaps, lessonCoverage } from "@/lib/domain/lesson-coverage";
import type { SummaryBlock } from "@/lib/domain/topic-types";

const fig = { src: "/api/flashcards/figuras/x.jpg", width: 10, height: 10, caption: "x" };

describe("lessonCoverage", () => {
  it("conta figuras, esquemas e corpo 3D, e acha a seção espacial sem imagem", () => {
    const blocks: SummaryBlock[] = [
      { type: "secao", title: "1. Texto" },
      { type: "figura", src: "/api/resumos/a.webp", width: 1, height: 1 },
      { type: "secao", title: "2. Planos", espacial: true },
      { type: "figuras", items: [fig, fig] },
      { type: "secao", title: "3. Termos", espacial: true },
      { type: "texto", text: "sem imagem" },
      { type: "secao", title: "4. Eixos", espacial: true },
      {
        type: "cartoes",
        items: [
          {
            title: "dentro do cartão",
            blocks: [{ type: "esquema", spec: { kind: "eixos" }, caption: "c" }],
          },
        ],
      },
      { type: "secao", title: "5. Corpo", espacial: true },
      { type: "corpo3d", structures: [{ id: "umero", label: "Úmero", keys: ["k"] }] },
    ];
    const c = lessonCoverage(blocks);
    expect(c.images).toBe(4);
    expect(c.schemas).toBe(1);
    expect(c.bodies).toBe(1);
    expect(c.spatialSections).toEqual(["2. Planos", "3. Termos", "4. Eixos", "5. Corpo"]);
    expect(c.sectionsWithoutImage).toEqual(["3. Termos"]);
    expect(coverageGaps(c)).toEqual(["4/6 imagens", "seção sem imagem: 3. Termos"]);
  });

  it("um corpo 3D vazio não conta", () => {
    const c = lessonCoverage([{ type: "corpo3d", structures: [] }]);
    expect(c.bodies).toBe(0);
    expect(coverageGaps(c)).toContain("sem corpo 3D");
  });
});

describe("esquemas", () => {
  it("o spec é validado: tipo desconhecido, campo a mais e par repetido caem", () => {
    expect(esquemaSpecSchema.safeParse({ kind: "planos" }).success).toBe(true);
    expect(esquemaSpecSchema.safeParse({ kind: "inventado" }).success).toBe(false);
    expect(esquemaSpecSchema.safeParse({ kind: "planos", extra: 1 }).success).toBe(false);
    expect(esquemaSpecSchema.safeParse({ kind: "termos", pares: [] }).success).toBe(false);
    expect(
      esquemaSpecSchema.safeParse({ kind: "termos", pares: ["medial-lateral", "medial-lateral"] })
        .success,
    ).toBe(false);
  });

  it("todo esquema das aulas tem spec válido, legenda e descrição", () => {
    const found: SummaryBlock[] = [];
    const walk = (list: readonly SummaryBlock[]) => {
      for (const b of list) {
        if (b.type === "esquema") found.push(b);
        if (b.type === "cartoes") b.items.forEach((i) => walk(i.blocks));
        if (b.type === "colunas") b.columns.forEach(walk);
      }
    };
    lessons.forEach((l) => walk(l.blocks));
    expect(found.length).toBeGreaterThan(0);
    for (const b of found) {
      if (b.type !== "esquema") continue;
      expect(esquemaSpecSchema.safeParse(b.spec).success, JSON.stringify(b.spec)).toBe(true);
      expect(b.caption.length).toBeGreaterThan(10);
      expect(describeEsquema(b.spec).length).toBeGreaterThan(40);
    }
  });

  it("os pares de termos aparecem na descrição", () => {
    const text = describeEsquema({ kind: "termos", pares: ["proximal-distal"] });
    expect(text).toContain("proximal e distal");
    expect(text).not.toContain("medial");
  });
});

describe("cobertura de imagens das aulas", () => {
  it("o piloto (referenciais) cumpre a meta inteira", () => {
    const c = lessonCoverage(anatomiaReferenciais.blocks);
    expect(coverageGaps(c)).toEqual([]);
    expect(c.images).toBeGreaterThanOrEqual(COVERAGE_TARGET.images);
    expect(c.spatialSections.length).toBe(5);
  });

  it("as figuras do atlas 3D na aula levam o crédito Z-Anatomy", () => {
    const figs = anatomiaReferenciais.blocks.flatMap((b) => (b.type === "figuras" ? b.items : []));
    expect(figs.length).toBeGreaterThan(0);
    for (const f of figs) {
      expect(f.src).toMatch(/^\/api\/flashcards\/figuras\/anat3d-ref-[a-z-]+\.jpg$/);
      expect(f.credit?.license).toBe("CC BY-SA 4.0");
    }
  });

  it("lista as aulas de anatomia abaixo da meta (só aviso)", () => {
    const below = lessons
      .filter((l) => l.areaId === "anatomia")
      .map((l) => ({
        aula: `${l.areaId}/${l.axisId}`,
        gaps: coverageGaps(lessonCoverage(l.blocks)),
      }))
      .filter((r) => r.gaps.length);
    if (below.length) {
      console.warn(
        `Aulas de anatomia abaixo da meta de imagens:\n${below
          .map((r) => `  - ${r.aula}: ${r.gaps.join("; ")}`)
          .join("\n")}`,
      );
    }
    expect(Array.isArray(below)).toBe(true);
  });
});
