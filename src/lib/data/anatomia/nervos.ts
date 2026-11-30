import { aliasTable, nervesInText, type Nerve } from "@/lib/domain/nerves";
import raw from "./nervos.json";

/**
 * Os nervos do atlas (nervos.json), sem as fichas dos músculos — leve o
 * bastante para a ficha do músculo, no navegador, mostrar o link do nervo.
 * O índice completo (nervo → músculos) mora em ./index (servidor).
 *
 * A forma do JSON é conferida em tests/nerves.test.ts (nerve-schema.ts).
 */
export const nerves = (raw as unknown as { nerves: readonly Nerve[] }).nerves;

const byId = new Map(nerves.map((n) => [n.id, n]));
const table = aliasTable(nerves);

export function getNerve(id: string): Nerve | undefined {
  return byId.get(id);
}

/** Os nervos citados num texto de inervação, com nome, prontos para link. */
export function nervesOfInnervation(
  text: string,
): { readonly id: string; readonly name: string }[] {
  return nervesInText(text, table).flatMap((id) => {
    const n = byId.get(id);
    return n ? [{ id: n.id, name: n.name }] : [];
  });
}
