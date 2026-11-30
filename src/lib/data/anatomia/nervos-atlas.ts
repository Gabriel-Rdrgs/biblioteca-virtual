import { musclesOfNerveId, nerveIndex } from "@/lib/data/anatomia";
import { nerves } from "@/lib/data/anatomia/nervos";
import type { AtlasNerve } from "@/lib/domain/nerves";
import { toSourceRefs } from "@/lib/domain/provenance";
import traces from "./nervos-3d.json";

/**
 * Os nervos para o atlas 3D (servidor): a ficha resumida, os músculos do
 * índice derivado e o trajeto desenhado por scripts/anatomia/trajetos-nervos.py.
 */
const PATHS = (traces as unknown as { paths: Record<string, number[][]> }).paths;

export function nervePath(id: string): readonly (readonly number[])[] | undefined {
  return PATHS[id];
}

export function atlasNerves(): AtlasNerve[] {
  return nerves.map((n) => {
    const path = PATHS[n.id];
    const sources = toSourceRefs([
      ...(n.provenance ?? []),
      ...(n.injuries ?? []).flatMap((i) => i.provenance),
    ]);
    return {
      id: n.id,
      name: n.name,
      group: n.group,
      ...(n.roots ? { roots: n.roots } : {}),
      ...(n.course ? { course: n.course } : {}),
      ...(n.motor ? { motor: n.motor } : {}),
      ...(n.sensory ? { sensory: n.sensory } : {}),
      injuries: (n.injuries ?? []).map((i) => ({
        cause: i.cause,
        ...(i.sign ? { sign: i.sign } : {}),
      })),
      ...(n.parent ? { parent: n.parent } : {}),
      branches: [...(nerveIndex.branches.get(n.id) ?? [])],
      muscles: musclesOfNerveId(n.id).map((m) => m.id),
      ...(path ? { path } : {}),
      sources: [...new Map(sources.map((s) => [s.href + s.label, s])).values()],
      ...(n.reviewStatus ? { review: n.reviewStatus } : {}),
    };
  });
}
