/**
 * As ligações dentro do texto de um resumo: `[rótulo](tipo:id)`.
 *
 * É o que faz uma aula ser interligada: "a circunflexa posterior passa com
 * o [nervo axilar](nervo:axilar)" leva à ficha do nervo, e a ficha do
 * nervo sabe em que aulas ele aparece. Puro (sem dados): quem resolve o
 * id é lib/entity-links, no servidor.
 */

export type EntityKind = "nervo" | "musculo" | "topico";

export interface EntityRef {
  readonly kind: EntityKind;
  readonly id: string;
}

export type TextPart =
  | { readonly type: "text"; readonly text: string }
  | { readonly type: "link"; readonly label: string; readonly ref: EntityRef };

const KINDS: readonly EntityKind[] = ["nervo", "musculo", "topico"];
const LINK = /\[([^\]\n]+)\]\(([a-z]+):([a-z0-9-]+)\)/g;

/** Corta uma linha em texto e ligações; um tipo desconhecido fica como texto. */
export function splitEntityLinks(line: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const match of line.matchAll(LINK)) {
    const [whole, label = "", kind = "", id = ""] = match;
    const at = match.index ?? 0;
    if (!KINDS.includes(kind as EntityKind)) continue;
    if (at > last) parts.push({ type: "text", text: line.slice(last, at) });
    parts.push({ type: "link", label, ref: { kind: kind as EntityKind, id } });
    last = at + whole.length;
  }
  if (last < line.length) parts.push({ type: "text", text: line.slice(last) });
  return parts;
}

/** Todas as ligações de um texto, na ordem, sem repetir. */
export function entityRefs(text: string): EntityRef[] {
  const seen = new Set<string>();
  const out: EntityRef[] = [];
  for (const part of splitEntityLinks(text)) {
    if (part.type !== "link") continue;
    const key = `${part.ref.kind}:${part.ref.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(part.ref);
  }
  return out;
}

/** O texto sem a marcação das ligações (para títulos, busca e leitor de tela). */
export function stripEntityLinks(text: string): string {
  return text.replace(LINK, (_whole, label: string) => label);
}
