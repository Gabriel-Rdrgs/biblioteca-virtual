import { musclesOfNerveId, nerveIndex } from "@/lib/data/anatomia";
import { nerves } from "@/lib/data/anatomia/nervos";
import type { AtlasNerve } from "@/lib/domain/nerves";
import { toSourceRefs } from "@/lib/domain/provenance";
import { nerveLines } from "./nervos-3d";

/**
 * Os nervos para o atlas 3D (servidor): a ficha resumida, os músculos do
 * índice derivado e o trajeto do nervo no modelo Z-Anatomy (tronco e ramos),
 * montado por scripts/anatomia/z-anatomy/montar.py.
 */
export { nerveLines };

export function atlasNerves(): AtlasNerve[] {
  return nerves.map((n) => {
    const lines = nerveLines(n.id);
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
      ...(lines ? { lines } : {}),
      sources: [...new Map(sources.map((s) => [s.href + s.label, s])).values()],
      ...(n.reviewStatus ? { review: n.reviewStatus } : {}),
    };
  });
}
