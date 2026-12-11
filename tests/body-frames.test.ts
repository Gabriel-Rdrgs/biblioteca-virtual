import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BODY_AXES,
  BODY_MOVEMENTS,
  BODY_PLANES,
  SEGMENTS,
  axisDirection,
  inSegments,
  motionAt,
  movementById,
  rotateAbout,
  slabCentroid,
  type BodyMovement,
  type Vec3,
} from "@/lib/domain/body-frames";
import { meshKey } from "@/lib/domain/anatomy-types";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import { anatomiaReferenciais } from "@/lib/data/topicos/aulas/anatomia-referenciais";
import { resolveLink } from "@/lib/topic-links";

/**
 * Planos, eixos e movimentos do atlas 3D: o sentido de cada movimento
 * (a flexão vai para a frente; a do joelho, para trás), o plano coerente com
 * o eixo (Moore, cap. 1) e as peças que existem de fato no modelo.
 */

/** Os nomes das peças do esqueleto, lidos do JSON do próprio GLB. */
function skeletonKeys(): Set<string> {
  const buf = readFileSync(resolve(process.cwd(), "public/anatomia/z-anatomy.meshopt.glb"));
  const length = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.subarray(20, 20 + length).toString("utf8")) as {
    nodes: { extras?: { name?: string; layer?: string } }[];
  };
  return new Set(
    gltf.nodes.flatMap((n) =>
      n.extras?.layer === "skeleton" && n.extras.name ? [meshKey(n.extras.name)] : [],
    ),
  );
}

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

/** Para onde vai um ponto do segmento quando o movimento chega a `angle`. */
function displacement(m: BodyMovement, start: Vec3, angle: number, axis?: Vec3): Vec3 {
  const pivot: Vec3 = [0, 0, 0];
  const dir = axis ?? (m.rotation.kind === "body" ? axisDirection(m.rotation.axis) : [0, -1, 0]);
  return sub(rotateAbout(start, pivot, dir, angle), start);
}

describe("o catálogo", () => {
  it("quatro planos e três eixos, cada eixo com o plano em que giram os movimentos", () => {
    expect(BODY_PLANES.map((p) => p.id)).toEqual(["mediano", "sagital", "frontal", "transverso"]);
    expect(BODY_AXES.map((a) => [a.id, a.plane])).toEqual([
      ["laterolateral", "sagital"],
      ["anteroposterior", "frontal"],
      ["longitudinal", "transverso"],
    ]);
  });

  it("cada movimento: plano coerente com o eixo, intervalo que passa pela posição anatômica e fonte", () => {
    const ids = new Set<string>();
    for (const m of BODY_MOVEMENTS) {
      expect(ids.has(m.id), m.id).toBe(false);
      ids.add(m.id);
      expect(m.range[0], m.id).toBeLessThanOrEqual(0);
      expect(m.range[1], m.id).toBeGreaterThanOrEqual(0);
      expect(m.range[0], m.id).toBeLessThan(m.range[1]);
      expect(provenanceSchema.safeParse(m.source).success, m.id).toBe(true);
      if (m.rotation.kind === "body") {
        const id = m.rotation.axis;
        const axis = BODY_AXES.find((a) => a.id === id);
        expect(m.plane, m.id).toBe(axis?.plane);
      } else {
        expect(m.plane, m.id).toBeNull();
      }
    }
    expect(movementById("joelho-flexao-extensao")?.joint).toBe("joelho");
    expect(movementById("nao-existe")).toBeUndefined();
  });
});

describe("o sentido de cada movimento (lado esquerdo: +X; frente: +Z)", () => {
  const down: Vec3 = [0, -1, 0];
  const front: Vec3 = [0, 0, 1];

  it("flexão do ombro, do cotovelo e do quadril levam o segmento para a frente", () => {
    for (const id of [
      "ombro-flexao-extensao",
      "cotovelo-flexao-extensao",
      "quadril-flexao-extensao",
    ]) {
      const m = movementById(id)!;
      expect(m.decreasing, id).toBe("Flexão");
      expect(displacement(m, down, m.range[0])[2], id).toBeGreaterThan(0.5);
    }
  });

  it("a flexão do joelho leva a perna para trás", () => {
    const m = movementById("joelho-flexao-extensao")!;
    expect(m.increasing).toBe("Flexão");
    expect(displacement(m, down, m.range[1])[2]).toBeLessThan(-0.5);
  });

  it("abdução afasta do plano mediano: o membro esquerdo vai para +X", () => {
    for (const id of ["ombro-abducao-aducao", "quadril-abducao-aducao"]) {
      const m = movementById(id)!;
      expect(m.increasing, id).toBe("Abdução");
      expect(displacement(m, down, m.range[1])[0], id).toBeGreaterThan(0.5);
    }
  });

  it("flexão dorsal levanta a ponta do pé; a plantar abaixa", () => {
    const m = movementById("tornozelo-dorsiflexao-plantar")!;
    expect(displacement(m, front, m.range[0])[1]).toBeGreaterThan(0.2);
    expect(displacement(m, front, m.range[1])[1]).toBeLessThan(-0.5);
  });

  it("eversão vira a planta do pé esquerdo para fora (+X); inversão, para dentro", () => {
    const m = movementById("pe-inversao-eversao")!;
    expect(displacement(m, down, m.range[1])[0]).toBeGreaterThan(0.2);
    expect(displacement(m, down, m.range[0])[0]).toBeLessThan(-0.2);
  });

  it("pronação leva a face anterior do antebraço esquerdo para medial (−X)", () => {
    const m = movementById("antebraco-pronacao-supinacao")!;
    expect(m.increasing).toBe("Pronação");
    // O eixo vai da cabeça do rádio (em cima) à da ulna (embaixo): aponta para baixo.
    expect(displacement(m, front, 30, down)[0]).toBeLessThan(-0.3);
  });

  it("rotação medial do ombro leva o antebraço fletido para a linha média", () => {
    const m = movementById("ombro-rotacao")!;
    expect(m.increasing).toBe("Rotação medial");
    expect(m.pose?.angle).toBeLessThan(0); // cotovelo fletido: antebraço para a frente
    expect(displacement(m, front, m.range[1], down)[0]).toBeLessThan(-0.5);
  });

  it("cabeça: flexão abaixa a face, rotação positiva vira para a esquerda, flexão lateral esquerda inclina para +X", () => {
    const flex = movementById("cabeca-flexao-extensao")!;
    expect(flex.increasing).toBe("Flexão");
    expect(displacement(flex, front, flex.range[1])[1]).toBeLessThan(-0.3);
    const rot = movementById("cabeca-rotacao")!;
    expect(rot.increasing).toBe("Rotação para a esquerda");
    expect(displacement(rot, front, rot.range[1])[0]).toBeGreaterThan(0.5);
    const lat = movementById("cabeca-flexao-lateral")!;
    expect(lat.decreasing).toBe("Flexão lateral esquerda");
    expect(displacement(lat, [0, 1, 0], lat.range[0])[0]).toBeGreaterThan(0.3);
  });
});

describe("as peças e os pivôs", () => {
  const keys = skeletonKeys();

  it("cada segmento acha as suas peças no modelo, e a ulna fica fora da pronação", () => {
    const count = (id: keyof typeof SEGMENTS) =>
      [...keys].filter((k) => SEGMENTS[id].test(k)).length;
    expect(count("braco")).toBe(1);
    expect(count("antebraco")).toBe(2);
    expect(count("radio")).toBe(1);
    expect(count("mao")).toBeGreaterThanOrEqual(27);
    expect(count("coxa")).toBe(2);
    expect(count("perna")).toBe(2);
    expect(count("pe")).toBeGreaterThanOrEqual(25);
    expect(count("cabeca")).toBeGreaterThanOrEqual(20);
    expect(inSegments("ulna", ["radio", "mao"])).toBe(false);
    expect(inSegments("vertebra c3", ["cabeca"])).toBe(false);
  });

  it("toda peça citada num pivô existe no modelo", () => {
    for (const m of BODY_MOVEMENTS) {
      const specs = [
        m.pivot,
        ...(m.rotation.kind === "line" ? [m.rotation.from, m.rotation.to] : []),
        ...(m.pose ? [m.pose.pivot] : []),
      ];
      for (const s of specs)
        for (const k of s.keys) expect(keys.has(k), `${m.id}: ${k}`).toBe(true);
    }
  });

  it("a fatia da ponta: o centro do alto do osso, só a metade medial quando pedida", () => {
    // Um "fêmur" de brinquedo: cabeça medial (x 0,05) e trocânter lateral (x 0,15) no alto.
    const pts: Vec3[] = [
      [0.05, 0.88, 0],
      [0.06, 0.87, 0],
      [0.15, 0.87, 0],
      [0.16, 0.86, 0],
      [0.1, 0.5, 0],
      [0.1, 0.43, 0],
    ];
    const top = slabCentroid(pts, { keys: [], end: "top", depth: 0.03 })!;
    expect(top[0]).toBeCloseTo(0.105, 3);
    const head = slabCentroid(pts, { keys: [], end: "top", depth: 0.03, half: "medial" })!;
    expect(head[0]).toBeLessThan(0.1);
    const bottom = slabCentroid(pts, {
      keys: [],
      end: "bottom",
      depth: 0.01,
      offset: [0, 0.02, 0],
    })!;
    expect(bottom[1]).toBeCloseTo(0.45, 3);
    expect(slabCentroid([], { keys: [], end: "top", depth: 0.01 })).toBeNull();
  });
});

describe("o vaivém", () => {
  it("parte da posição anatômica, chega às duas pontas e diz o nome pelo sentido", () => {
    const m = movementById("ombro-flexao-extensao")!;
    expect(motionAt(m, 0).angle).toBeCloseTo(0);
    const quarter = motionAt(m, 1.5 - 1e-9);
    expect(quarter.angle).toBeCloseTo(-90, 0);
    expect(quarter.phase).toBe("Flexão");
    expect(motionAt(m, 2).phase).toBe("Extensão");
    expect(motionAt(m, 4.5 - 1e-9).angle).toBeCloseTo(40, 0);
    expect(motionAt(m, 6).angle).toBeCloseTo(0);
  });

  it("num par que só vai para um lado (abdução), vai e volta", () => {
    const m = movementById("ombro-abducao-aducao")!;
    expect(motionAt(m, 1).phase).toBe("Abdução");
    expect(motionAt(m, 4).phase).toBe("Adução");
    expect(motionAt(m, 3 - 1e-9).angle).toBeCloseTo(90, 0);
  });
});

describe("os atalhos da aula para o 3D", () => {
  it("planos, um plano ou um movimento viram um endereço do modo planos; o resto, nada", () => {
    const link = (ref: string) => resolveLink({ kind: "ferramenta", tool: "anatomia-3d", ref });
    expect(link("planos")?.href).toBe("/anatomia/atlas?modo=planos");
    expect(link("frontal")?.href).toBe("/anatomia/atlas?modo=planos&plano=frontal");
    expect(link("joelho-flexao-extensao")?.href).toBe(
      "/anatomia/atlas?modo=planos&movimento=joelho-flexao-extensao",
    );
    expect(link("joelho-flexao-extensao")?.hint).toBe("Joelho: flexão e extensão, no esqueleto 3D");
    expect(link("nao-existe")?.href).toBeNull();
  });

  it("todo atalho da aula de referenciais abre uma peça que existe", () => {
    const refs = anatomiaReferenciais.blocks.flatMap((b) =>
      b.type === "ligacao" && b.link.kind === "ferramenta" && b.link.tool === "anatomia-3d"
        ? [b.link.ref]
        : [],
    );
    expect(refs.length).toBeGreaterThanOrEqual(5);
    for (const ref of refs) {
      expect(resolveLink({ kind: "ferramenta", tool: "anatomia-3d", ref })?.href, ref).toBeTruthy();
    }
  });
});
