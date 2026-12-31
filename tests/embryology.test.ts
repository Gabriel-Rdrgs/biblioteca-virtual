import { describe, expect, it } from "vitest";
import { EMBRYO_STAGES, GERM_DERIVATIVES, GERM_LAYERS } from "@/lib/data/embriologia";
import {
  ANATOMICAL_ZONES,
  journeyStateAtDay,
  journeyStateForMorulaStep,
} from "@/lib/data/embriologia/anatomical-journey";
import { STAGE_CHAPTERS, chapterAt } from "@/lib/data/embriologia/animation-steps";
import { MORULA_BLASTOCYST_STEPS, morulaStepAt } from "@/lib/data/embriologia/morula-blastocisto";
import {
  CLINICAL_SCENARIOS,
  PLAYBACK_SPEEDS,
  TIMELAPSE_MILESTONES,
  advanceDayByPace,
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

  it("o mapa anatômico localiza corretamente ovulação, fecundação na ampola, implantação no endométrio e ectópica", () => {
    expect(ANATOMICAL_ZONES.map((z) => z.id)).toEqual([
      "ovario",
      "fimbrias",
      "infundibulo",
      "ampola",
      "istmo",
      "cavidade-uterina",
      "endometrio",
    ]);
    expect(journeyStateAtDay(0).zoneId).toBe("ovario");
    expect(journeyStateAtDay(1.0).zoneId).toBe("ampola");
    expect(journeyStateAtDay(1.0).where).toMatch(/ampola/i);
    expect(journeyStateAtDay(2.5).zoneId).toBe("istmo");
    expect(journeyStateAtDay(5.0).zoneId).toBe("cavidade-uterina");
    expect(journeyStateAtDay(6.8).zoneId).toBe("endometrio");

    const ectopic = journeyStateAtDay(6.4, "ectopica");
    expect(ectopic.zoneId).toBe("ampola");
    expect(ectopic.isEctopicAlert).toBe(true);

    expect(journeyStateForMorulaStep(0).zoneId).toBe("istmo");
    expect(journeyStateForMorulaStep(6).zoneId).toMatch(/cavidade-uterina|endometrio/);
  });

  it("o ritmo didático (Fase 2) garante duração mínima >= 6s por etapa, 0,25×–2× e pausa automática", () => {
    expect(PLAYBACK_SPEEDS[0]).toBe(0.25);
    expect(PLAYBACK_SPEEDS[PLAYBACK_SPEEDS.length - 1]).toBe(2);
    for (const m of TIMELAPSE_MILESTONES) {
      expect(m.minDurationSec, m.id).toBeGreaterThanOrEqual(6);
      expect(m.mechanismDetail.length, m.id).toBeGreaterThan(40);
      expect(m.source, m.id).toMatch(/Moore|Langman/i);
    }

    // Ovulação (Dia 0 -> 0,7 em 6s): 1 segundo em 1× avança ~0,1167 dias; em 0,25× avança 4× menos
    const step1x = advanceDayByPace(0, 1, 1);
    const step025x = advanceDayByPace(0, 1, 0.25);
    expect(step1x.nextDay).toBeCloseTo(0.7 / 6, 4);
    expect(step025x.nextDay).toBeCloseTo(step1x.nextDay / 4, 4);
    expect(step1x.crossedMilestone).toBe(false);

    // Modo contínuo (autoPause = false): atravessa 0,7 sem travar e segue para fecundacao-zigoto!
    const cont1 = advanceDayByPace(0.65, 1, 1, false);
    expect(cont1.nextDay).toBeGreaterThan(0.7);
    expect(cont1.crossedMilestone).toBe(true);
    expect(milestoneAtDay(cont1.nextDay).id).toBe("fecundacao-zigoto");
    const cont2 = advanceDayByPace(cont1.nextDay, 1, 1, false);
    expect(cont2.nextDay).toBeGreaterThan(cont1.nextDay);

    // Modo pausar por etapa (autoPause = true): para exatamente no fim da Ovulação e retoma ao avançar para dayEnd
    const paused = advanceDayByPace(0.65, 1, 1, true);
    expect(paused.nextDay).toBeLessThan(0.7);
    expect(paused.crossedMilestone).toBe(true);
    expect(milestoneAtDay(paused.nextDay).id).toBe("ovulacao-gametas");
    const resumed = advanceDayByPace(0.701, 1, 1, true);
    expect(milestoneAtDay(resumed.nextDay).id).toBe("fecundacao-zigoto");
    expect(resumed.nextDay).toBeGreaterThan(0.701);
  });
});
