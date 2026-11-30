import { getStructure } from "@/lib/data/anatomia";
import type { SummaryBlock } from "@/lib/domain/topic-types";

/** O corpo 3D dentro da aula, com as estruturas acesas; as que não existem caem. */
export function corpo3d(ids: readonly string[]): SummaryBlock {
  return {
    type: "corpo3d",
    structures: ids.flatMap((id) => {
      const s = getStructure(id);
      return s && s.parts.length
        ? [{ id, label: s.namePt, keys: s.parts.map((k) => k.toLowerCase()) }]
        : [];
    }),
  };
}
