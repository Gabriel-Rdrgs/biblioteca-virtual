import { describe, expect, it } from "vitest";
import { aes1Area } from "@/lib/data/questions/aes-1";
import { axesOfField, isKnowledgeField, KNOWLEDGE_FIELDS } from "@/lib/domain/knowledge-fields";

describe("campos do conhecimento", () => {
  it("reconhece só os campos cadastrados", () => {
    expect(isKnowledgeField("citologia")).toBe(true);
    expect(isKnowledgeField("biologia-molecular")).toBe(true);
    expect(isKnowledgeField("toString")).toBe(false);
    expect(isKnowledgeField("Citologia")).toBe(false);
  });

  it("todo eixo de AES 1 diz o seu campo, para a separação futura em trilhas", () => {
    const semCampo = aes1Area.axes.filter((axis) => !axis.field).map((axis) => axis.id);
    expect(semCampo).toEqual([]);
    for (const axis of aes1Area.axes) expect(Object.keys(KNOWLEDGE_FIELDS)).toContain(axis.field);
  });

  it("filtra os eixos de um campo mantendo a ordem", () => {
    const citologia = axesOfField(aes1Area.axes, "citologia").map((axis) => axis.id);
    expect(citologia).toEqual([
      "celula-organelas-membrana",
      "membrana-plasmatica",
      "homeostase-transporte",
      "endomembranas",
      "lisossomos-peroxissomos",
      "mitocondria",
      "citoesqueleto",
      "nucleo",
    ]);
    expect(axesOfField(aes1Area.axes, "bioquimica")).toHaveLength(3);
    expect(axesOfField(aes1Area.axes, "anatomia")).toEqual([]);
  });
});
