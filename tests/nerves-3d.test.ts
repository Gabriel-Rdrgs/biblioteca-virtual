import { describe, expect, it } from "vitest";
import traces from "@/lib/data/anatomia/nervos-3d.json";
import { atlasNerves, nervePath } from "@/lib/data/anatomia/nervos-atlas";
import { getNerve } from "@/lib/data/anatomia/nervos";
import { hasClinicalCard } from "@/lib/domain/nerves";

/**
 * Os nervos no corpo 3D: trajetos esquemáticos gerados sobre o modelo
 * (scripts/anatomia/trajetos-nervos.py). O teste confere que cada trajeto é
 * de um nervo que existe, está dentro do corpo, no lado esquerdo, e segue um
 * texto de trajeto com fonte (o do próprio nervo ou o do nervo-pai).
 */

const paths = (traces as unknown as { paths: Record<string, number[][]> }).paths;

describe("os trajetos dos nervos", () => {
  it("cada trajeto é de um nervo do atlas, com pelo menos três âncoras", () => {
    expect(Object.keys(paths).length).toBeGreaterThanOrEqual(20);
    for (const [id, points] of Object.entries(paths)) {
      expect(getNerve(id), id).toBeDefined();
      expect(points.length, id).toBeGreaterThanOrEqual(3);
    }
  });

  it("os pontos ficam dentro do corpo, no lado esquerdo do modelo", () => {
    for (const [id, points] of Object.entries(paths)) {
      for (const [x, y, z] of points) {
        expect(x, id).toBeGreaterThanOrEqual(0);
        expect(x, id).toBeLessThan(0.34);
        expect(y, id).toBeGreaterThan(0);
        expect(y, id).toBeLessThan(1.5);
        expect(z, id).toBeGreaterThan(-0.12);
        expect(z, id).toBeLessThan(0.17);
      }
    }
  });

  it("o desenho segue um trajeto com fonte: o do nervo ou o do nervo-pai", () => {
    for (const id of Object.keys(paths)) {
      const nerve = getNerve(id)!;
      const grounded = [nerve, nerve.parent ? getNerve(nerve.parent) : undefined].some(
        (n) => n && hasClinicalCard(n) && (n.provenance?.length ?? 0) > 0,
      );
      expect(grounded, id).toBe(true);
    }
  });

  it("os ramos começam onde o tronco passa", () => {
    // O ramo profundo do radial sai da fossa cubital, onde o radial passa.
    const radial = paths.radial!;
    const pin = paths["interosseo-posterior"]!;
    expect(radial.some((p) => p.every((v, i) => v === pin[0]![i]))).toBe(true);
    // Tibial e fibular comum saem do ápice da fossa poplítea, o fim do isquiático.
    const sciatic = paths.isquiatico!;
    expect(paths.tibial![0]).toEqual(sciatic[sciatic.length - 1]);
    expect(paths["fibular-comum"]![0]).toEqual(sciatic[sciatic.length - 1]);
  });
});

describe("o que o atlas recebe", () => {
  const list = atlasNerves();
  const byId = new Map(list.map((n) => [n.id, n]));

  it("todo nervo vai para o atlas, com os músculos do índice", () => {
    expect(list.length).toBe(44);
    expect(byId.get("radial")!.muscles).toContain("extensor-dos-dedos");
    expect(byId.get("radial")!.branches).toContain("interosseo-posterior");
    expect([...byId.get("axilar")!.muscles].sort()).toEqual(["deltoide", "redondo-menor"]);
  });

  it("o trajeto vai junto só quando existe", () => {
    expect(byId.get("radial")!.path).toEqual(nervePath("radial"));
    expect(byId.get("facial")!.path).toBeUndefined();
  });
});
