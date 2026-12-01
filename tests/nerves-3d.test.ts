import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import traces from "@/lib/data/anatomia/z-anatomy/nervos.json";
import { anatomyData, anatomyLandmarks } from "@/lib/data/anatomia";
import { MODEL_URL } from "@/lib/data/anatomia/model-url";
import { atlasNerves, nerveLines } from "@/lib/data/anatomia/nervos-atlas";
import { getNerve } from "@/lib/data/anatomia/nervos";
import { meshKey } from "@/lib/domain/anatomy-types";

/**
 * O modelo 3D é o Z-Anatomy (scripts/anatomia/z-anatomy). Os testes conferem
 * que toda ficha e todo acidente apontam para uma peça que existe no modelo
 * publicado, e que os nervos desenhados são do modelo, no lugar certo.
 */

const data = traces as unknown as {
  nerves: Record<string, { curves: string[]; lines: number[][][] }>;
  plexoBraquial: Record<string, { curves: string[]; lines: number[][][] }>;
};

/** Os nomes das malhas do GLB publicado (o pedaço JSON do arquivo). */
function modelKeys(): { keys: Set<string>; layers: Map<string, string> } {
  const buf = readFileSync(`public${MODEL_URL}`);
  const length = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.subarray(20, 20 + length).toString("utf8")) as {
    nodes: { extras?: { name?: string; layer?: string } }[];
  };
  const keys = new Set<string>();
  const layers = new Map<string, string>();
  for (const node of gltf.nodes) {
    if (!node.extras?.name) continue;
    const key = meshKey(node.extras.name);
    keys.add(key);
    layers.set(key, node.extras.layer ?? "");
  }
  return { keys, layers };
}

describe("o modelo 3D", () => {
  const { keys, layers } = modelKeys();

  it("tem toda peça que uma ficha cita", () => {
    expect(keys.size).toBeGreaterThan(400);
    for (const s of anatomyData.structures) {
      for (const part of s.parts) expect(keys.has(part), `${s.id}: ${part}`).toBe(true);
    }
  });

  it("tem a peça de cada acidente ósseo", () => {
    for (const [bone, list] of Object.entries(anatomyLandmarks)) {
      for (const m of list) expect(keys.has(m.part), `${bone}/${m.id}: ${m.part}`).toBe(true);
    }
  });

  it("põe cada músculo com ficha na camada da ficha", () => {
    const LAYER = { superficial: "superficial muscles", deep: "deep muscles", skeleton: "skeleton" };
    for (const s of anatomyData.structures) {
      if (!(s.layer in LAYER)) continue;
      for (const part of s.parts) {
        expect(layers.get(part), `${s.id}: ${part}`).toBe(LAYER[s.layer as keyof typeof LAYER]);
      }
    }
  });
});

describe("os nervos no corpo 3D", () => {
  it("cada nervo com trajeto existe no atlas e tem linhas de verdade", () => {
    expect(Object.keys(data.nerves).length).toBeGreaterThanOrEqual(30);
    for (const [id, n] of Object.entries(data.nerves)) {
      expect(getNerve(id), id).toBeDefined();
      expect(n.lines.length, id).toBeGreaterThan(0);
      for (const line of n.lines) expect(line.length, id).toBeGreaterThanOrEqual(2);
    }
  });

  it("os pontos ficam dentro do corpo, do lado esquerdo do modelo", () => {
    for (const [id, n] of Object.entries(data.nerves)) {
      for (const line of n.lines) {
        for (const [x = 0, y = 0, z = 0] of line) {
          expect(x, id).toBeGreaterThan(-0.03);
          expect(Math.abs(x), id).toBeLessThan(0.34);
          expect(y, id).toBeGreaterThan(0);
          expect(y, id).toBeLessThan(1.72);
          expect(Math.abs(z), id).toBeLessThan(0.15);
        }
      }
    }
  });

  it("o tibial e o fibular comum começam onde o isquiático termina", () => {
    const sciatic = data.nerves.isquiatico!.lines.flat();
    const lowest = sciatic.reduce((a, b) => ((b[1] ?? 0) < (a[1] ?? 0) ? b : a));
    const near = (id: string) =>
      Math.min(
        ...data.nerves[id]!.lines.flat().map((p) => Math.hypot(...p.map((v, i) => v - (lowest[i] ?? 0)))),
      );
    expect(near("tibial")).toBeLessThan(0.03);
    expect(near("fibular-comum")).toBeLessThan(0.03);
  });

  it("o plexo braquial vem com raízes, troncos, divisões e fascículo posterior", () => {
    for (const part of ["raizes", "tronco-superior", "tronco-medio", "tronco-inferior", "fasciculo-posterior"]) {
      expect(data.plexoBraquial[part]?.lines.length, part).toBeGreaterThan(0);
    }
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

  it("as linhas vão junto só quando o modelo tem o nervo", () => {
    expect(byId.get("radial")!.lines).toEqual(nerveLines("radial"));
    expect(byId.get("alca-cervical")!.lines).toBeUndefined();
  });
});
