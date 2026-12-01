import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/anatomia/ficha/route";
import { entitySummary } from "@/lib/entity-summary";

/**
 * O painel das estruturas: o resumo de um nervo ou músculo que abre ao
 * tocar no nome dentro de uma aula, e a rota que o serve.
 */

describe("o resumo da ficha", () => {
  it("nervo: função, músculos ligados, lesões, atlas e ficha completa", () => {
    const s = entitySummary({ kind: "nervo", id: "axilar" })!;
    expect(s.title).toBe("Nervo axilar");
    expect(s.rows.map((r) => r.label)).toContain("Função motora");
    expect(s.related?.items.map((i) => i.id).sort()).toEqual(["deltoide", "redondo-menor"]);
    expect(s.related?.items.every((i) => i.kind === "musculo")).toBe(true);
    expect(s.atlasHref).toBe("/anatomia/atlas?nervo=axilar");
    expect(s.pageHref).toBe("/anatomia/nervo/axilar");
    expect(s.sources.length).toBeGreaterThan(0);
  });

  it("músculo: origem, inserção, ação, inervação e o nervo para abrir", () => {
    const s = entitySummary({ kind: "musculo", id: "deltoide" })!;
    expect(s.rows.map((r) => r.label)).toEqual(["Origem", "Inserção", "Ação", "Inervação"]);
    expect(s.related?.items).toEqual([{ kind: "nervo", id: "axilar", name: "Nervo axilar" }]);
    expect(s.atlasHref).toBe("/anatomia/atlas?estrutura=deltoide");
  });

  it("um id que não existe não tem resumo", () => {
    expect(entitySummary({ kind: "nervo", id: "nao-existe" })).toBeNull();
  });
});

describe("a rota /api/anatomia/ficha", () => {
  const get = (q: string) => GET(new Request(`http://local/api/anatomia/ficha?${q}`));

  it("responde o resumo", async () => {
    const res = get("tipo=nervo&id=radial");
    expect(res.status).toBe(200);
    expect(((await res.json()) as { title: string }).title).toBe("Nervo radial");
  });

  it("recusa tipo ou id fora do formato, e não acha o que não existe", () => {
    expect(get("tipo=livro&id=radial").status).toBe(400);
    expect(get("tipo=nervo&id=../../etc").status).toBe(400);
    expect(get("tipo=nervo&id=nao-existe").status).toBe(404);
  });
});
