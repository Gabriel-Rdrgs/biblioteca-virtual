import { getStructure } from "@/lib/data/anatomia";
import { getNerve } from "@/lib/data/anatomia/nervos";
import type { EntityRef } from "@/lib/domain/entity-text";
import { getTopic } from "@/lib/repository/topics";

/**
 * Para onde leva uma ligação do texto: a ficha do nervo, o músculo aceso
 * no atlas, outro tópico. null quando o id não existe — a tela mostra só o
 * rótulo, e o teste dos resumos acusa a ligação quebrada.
 */
export function entityHref(ref: EntityRef): string | null {
  switch (ref.kind) {
    case "nervo":
      return getNerve(ref.id) ? `/anatomia/nervo/${ref.id}` : null;
    case "musculo":
      return getStructure(ref.id) ? `/anatomia/atlas?estrutura=${ref.id}` : null;
    case "topico":
      return getTopic(ref.id) ? `/topicos/${ref.id}` : null;
  }
}
