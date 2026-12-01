import { describe, expect, it } from "vitest";
import { getExamPrep } from "@/lib/repository/exam-prep";
import { examJourney, examTopics } from "@/lib/repository/journey";

/**
 * A jornada da prova: do "o que cai" da avaliação até o simulado, em cinco
 * etapas, só com o que já existe no Atlas. Caso real: a N2 de MAC I
 * (embriologia, histologia e anatomia dos membros).
 */

describe("a jornada da N2 de MAC I", async () => {
  const prep = (await getExamPrep("mac-1-n2-teorica"))!;
  const stages = examJourney(prep);
  const stage = (id: string) => stages.find((s) => s.id === id);

  it("tem as cinco etapas, na ordem", () => {
    expect(stages.map((s) => s.id)).toEqual(["reconhecer", "entender", "conectar", "aplicar", "prova"]);
  });

  it("entender: os tópicos que casam com o que cai, inclusive as aulas", () => {
    const slugs = examTopics(prep).map((t) => t.slug);
    expect(slugs).toContain("anatomia-irrigacao-ms");
    expect(slugs).toContain("anatomia-plexo-braquial-nervos-ms");
    expect(slugs.some((s) => s.startsWith("histologia-"))).toBe(true);
    expect(stage("entender")!.topics!.map((t) => t.slug)).toEqual(slugs);
  });

  it("reconhecer: as lições e o 3D das regiões dos membros", () => {
    const hrefs = stage("reconhecer")!.items.map((i) => i.href);
    expect(hrefs).toContain("/anatomia/licoes#ombro-braco");
    expect(hrefs).toContain("/anatomia/atlas?regiao=ombro-braco");
  });

  it("conectar: os nervos abrem no painel, e as lições de nervos das regiões", () => {
    const items = stage("conectar")!.items;
    const radial = items.find((i) => i.href === "/anatomia/nervo/radial");
    expect(radial?.entity).toEqual({ kind: "nervo", id: "radial" });
    expect(items.some((i) => i.href === "/anatomia/licao/ombro-braco-nervos-1")).toBe(true);
  });

  it("aplicar: uma rodada com tudo, e questões por assunto", () => {
    const items = stage("aplicar")!.items;
    expect(items[0]?.title).toBe("Uma rodada com tudo o que cai");
    expect(items.some((i) => i.href.includes("eixos=irrigacao-ms"))).toBe(true);
  });

  it("prova: os simulados, os desta prova primeiro", () => {
    const items = stage("prova")!.items;
    expect(items.length).toBeGreaterThan(0);
    expect(items[0]!.hint).toMatch(/feito para esta prova/);
  });

  it("nenhum link repetido dentro de uma etapa", () => {
    for (const s of stages) {
      const hrefs = s.items.map((i) => i.href);
      expect(new Set(hrefs).size, s.id).toBe(hrefs.length);
    }
  });
});
