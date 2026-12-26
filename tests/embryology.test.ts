import { describe, expect, it } from "vitest";
import { EMBRYO_STAGES, GERM_DERIVATIVES, GERM_LAYERS } from "@/lib/data/embriologia";
import { STAGE_CHAPTERS, chapterAt } from "@/lib/data/embriologia/animation-steps";
import { MORULA_BLASTOCYST_STEPS, morulaStepAt } from "@/lib/data/embriologia/morula-blastocisto";
import {
  CLINICAL_SCENARIOS,
  TIMELAPSE_MILESTONES,
  gestationalWeekLabel,
  milestoneAtDay,
} from "@/lib/data/embriologia/timelapse";
import { filterDerivatives, pickLayerQuiz, stageById } from "@/lib/domain/embryology";
import { resolveLink } from "@/lib/topic-links";

describe("embriologia: integridade dos dados", () => {
  it("tem as 5 etapas em ordem, com estruturas, fonte e ligações válidas", () => {
    expect(EMBRYO_STAGES.map((s) => s.id)).toEqual(["ovario", "luteo", "extra", "gastr", "neuro"]);
    for (const stage of EMBRYO_STAGES) {
      expect(stage.structures.length, stage.id).toBeGreaterThanOrEqual(4);
      expect(stage.source, stage.id).toMatch(/Moore/i);
      expect(stage.memo.length, stage.id).toBeGreaterThan(10);
      const ids = stage.structures.map((x) => x.id);
      expect(new Set(ids).size, stage.id).toBe(ids.length);
    }
  });

  it("cobre os 3 folhetos germinativos com derivados e fonte em cada item", () => {
    expect(GERM_LAYERS.map((l) => l.id)).toEqual(["ectoderma", "mesoderma", "endoderma"]);
    for (const layer of GERM_LAYERS) {
      const items = GERM_DERIVATIVES.filter((d) => d.layer === layer.id);
      expect(items.length, layer.id).toBeGreaterThanOrEqual(5);
    }
    for (const item of GERM_DERIVATIVES) {
      expect(item.source, item.id).toMatch(/Moore/i);
    }
  });

  it("resolve links da ferramenta de embriologia para a etapa certa", () => {
    expect(resolveLink({ kind: "ferramenta", tool: "embriologia", ref: "gastr" })?.href).toBe(
      "/embriologia?etapa=gastr",
    );
    expect(resolveLink({ kind: "ferramenta", tool: "embriologia", ref: "geral" })?.href).toBe(
      "/embriologia",
    );
  });
});

describe("embriologia: domínio puro", () => {
  it("stageById encontra a etapa ou devolve undefined", () => {
    expect(stageById(EMBRYO_STAGES, "neuro")?.id).toBe("neuro");
    expect(stageById(EMBRYO_STAGES, "inexistente")).toBeUndefined();
    expect(stageById(EMBRYO_STAGES, undefined)).toBeUndefined();
  });

  it("filterDerivatives filtra por folheto e busca sem acento", () => {
    const mesoderm = filterDerivatives(GERM_DERIVATIVES, { layer: "mesoderma" });
    expect(mesoderm.every((d) => d.layer === "mesoderma")).toBe(true);

    const search = filterDerivatives(GERM_DERIVATIVES, { query: "vertebra" });
    expect(search.some((d) => d.id === "vertebras-costelas")).toBe(true);

    const combined = filterDerivatives(GERM_DERIVATIVES, {
      layer: "ectoderma",
      query: "melanocito",
    });
    expect(combined.map((d) => d.id)).toEqual(["melanocitos"]);
  });

  it("pickLayerQuiz sorteia itens únicos de forma determinística com seed", () => {
    const a = pickLayerQuiz(GERM_DERIVATIVES, 8, 42);
    const b = pickLayerQuiz(GERM_DERIVATIVES, 8, 42);
    expect(a).toEqual(b);
    expect(a).toHaveLength(8);
    expect(new Set(a.map((d) => d.id)).size).toBe(8);
  });

  it("toda etapa tem 4 capítulos narrados cujos focos existem nas estruturas da etapa", () => {
    for (const stage of EMBRYO_STAGES) {
      const chapters = STAGE_CHAPTERS[stage.id];
      expect(chapters, stage.id).toHaveLength(4);
      const validIds = new Set(stage.structures.map((s) => s.id));
      for (const ch of chapters) {
        expect(validIds.has(ch.focusStructureId), `${stage.id}/${ch.focusStructureId}`).toBe(true);
      }
      expect(chapterAt(stage.id, 0).index).toBe(0);
      expect(chapterAt(stage.id, 0.99).index).toBe(3);
    }
  });

  it("o timelapse cobre continuamente do Dia 0 (Ovulação) ao Dia 28 sem lacunas", () => {
    expect(TIMELAPSE_MILESTONES[0]?.dayStart).toBe(0);
    expect(TIMELAPSE_MILESTONES[TIMELAPSE_MILESTONES.length - 1]?.dayEnd).toBe(28);
    for (let i = 1; i < TIMELAPSE_MILESTONES.length; i++) {
      expect(TIMELAPSE_MILESTONES[i]!.dayStart).toBe(TIMELAPSE_MILESTONES[i - 1]!.dayEnd);
    }
    expect(milestoneAtDay(0).id).toBe("ovulacao-gametas");
    expect(milestoneAtDay(1).id).toBe("fecundacao-zigoto");
    expect(milestoneAtDay(2).id).toBe("clivagem-inicial");
    expect(milestoneAtDay(3.4).id).toBe("zigoto-clivagem");
    expect(milestoneAtDay(17).id).toBe("invaginacao-endoderma");
    expect(milestoneAtDay(26).id).toBe("fechamento-tubo");
    expect(gestationalWeekLabel(21)).toBe("≈ 5,0 sem de IG");
  });

  it("Mórula → Blastocisto tem as 7 etapas obrigatórias, fontes e nota clínica de ectópica", () => {
    expect(MORULA_BLASTOCYST_STEPS).toHaveLength(7);
    expect(MORULA_BLASTOCYST_STEPS.map((s) => s.id)).toEqual([
      "morula",
      "compactacao",
      "entrada-fluido",
      "blastocele",
      "trofoblasto",
      "embrioblasto",
      "blastocisto",
    ]);
    for (const step of MORULA_BLASTOCYST_STEPS) {
      expect(step.source).toMatch(/Moore/i);
      expect(step.mechanism.length).toBeGreaterThan(30);
    }
    expect(morulaStepAt(0).id).toBe("morula");
    expect(morulaStepAt(6).id).toBe("blastocisto");
    expect(CLINICAL_SCENARIOS.some((c) => c.id === "ectopica")).toBe(true);
  });
});
