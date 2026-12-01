import type { ContentReview, Provenance } from "./provenance";

/**
 * Os nervos como entidade: o que cada um é, de onde sai, por onde passa, o
 * que inerva e o que acontece quando é lesado.
 *
 * Duas camadas, para nada ser inventado:
 *
 * 1. Os **músculos** de cada nervo não são escritos à mão — saem das fichas
 *    dos músculos do atlas (o campo `innervation`), por um dicionário de
 *    nomes (`aliases`). Assim a ficha do músculo e a do nervo nunca se
 *    contradizem, e um músculo novo no atlas entra no nervo sozinho.
 * 2. O que é texto clínico (origem, trajeto, território sensitivo, lesões)
 *    só existe com fonte (`provenance`) e estado de revisão. Nervo sem esse
 *    texto ainda aparece, com os músculos, e a página diz que a ficha
 *    clínica está em construção.
 *
 * Puro e leve (vai ao navegador, na ficha do músculo); a validação Zod mora
 * em nerve-schema.ts.
 */

export const NERVE_GROUPS = [
  "craniano",
  "plexo-cervical",
  "plexo-braquial",
  "plexo-lombar",
  "plexo-sacral",
  "espinal",
] as const;
export type NerveGroup = (typeof NERVE_GROUPS)[number];

export const NERVE_GROUP_LABELS: Record<NerveGroup, string> = {
  craniano: "Nervos cranianos",
  "plexo-cervical": "Plexo cervical",
  "plexo-braquial": "Plexo braquial",
  "plexo-lombar": "Plexo lombar",
  "plexo-sacral": "Plexo sacral",
  espinal: "Nervos espinais do tronco",
};

export interface NerveInjury {
  /** O que lesa: "Fratura do colo cirúrgico do úmero". */
  readonly cause: string;
  /** O que se perde. */
  readonly deficit: string;
  /** O sinal que se vê no exame, quando há um clássico. */
  readonly sign?: string;
  readonly provenance: readonly Provenance[];
}

export interface Nerve {
  /** Slug estável: "radial", "fibular-comum". */
  readonly id: string;
  readonly name: string;
  readonly group: NerveGroup;
  /** O nervo de que este é ramo (o interósseo anterior é do mediano). */
  readonly parent?: string;
  /** Raízes ou segmentos: "C5–T1". */
  readonly roots?: string;
  /**
   * Como o nervo aparece no texto de inervação das fichas, sem acento e em
   * minúsculas. Uma frase pode valer por mais de um nervo, ou por um ramo e
   * não pelo nervo-pai: `aliasTargets` diz por quais ids ela vale.
   */
  readonly aliases: readonly string[];
  readonly aliasTargets?: Readonly<Record<string, readonly string[]>>;
  readonly origin?: string;
  readonly course?: string;
  /** O que o nervo inerva, como o livro resume ("compartimento anterior do braço"). */
  readonly motor?: string;
  readonly sensory?: string;
  readonly injuries?: readonly NerveInjury[];
  /** De onde vêm origem, trajeto, motor e sensitivo. */
  readonly provenance?: readonly Provenance[];
  readonly reviewStatus?: ContentReview;
}

/** A ficha clínica existe (não só os músculos derivados). */
export function hasClinicalCard(nerve: Pick<Nerve, "course" | "motor" | "sensory" | "injuries">) {
  return Boolean(nerve.course || nerve.motor || nerve.sensory || nerve.injuries?.length);
}

/** Sem acento, minúsculo, espaços simples — o mesmo jeito dos `aliases`. */
export function foldText(text: string): string {
  return text
    .normalize("NFD")
    .split("")
    .filter((c) => c.charCodeAt(0) < 0x300 || c.charCodeAt(0) > 0x36f)
    .join("")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

interface AliasEntry {
  readonly alias: string;
  readonly ids: readonly string[];
}

/** Todos os aliases, do mais longo ao mais curto (o longo vence o curto). */
export function aliasTable(
  nerves: readonly Pick<Nerve, "id" | "aliases" | "aliasTargets">[],
): AliasEntry[] {
  const table: AliasEntry[] = [];
  for (const n of nerves) {
    for (const alias of n.aliases) {
      table.push({ alias, ids: n.aliasTargets?.[alias] ?? [n.id] });
    }
  }
  return table.sort((a, b) => b.alias.length - a.alias.length);
}

/**
 * Os nervos citados num texto de inervação, na ordem em que aparecem.
 * Cada trecho achado é apagado antes de procurar o próximo alias, para
 * "nervo interósseo anterior, ramo do nervo mediano" valer só pelo ramo.
 */
export function nervesInText(text: string, table: readonly AliasEntry[]): string[] {
  let rest = foldText(text);
  const found: { at: number; ids: readonly string[] }[] = [];
  for (const { alias, ids } of table) {
    let at = rest.indexOf(alias);
    while (at >= 0) {
      found.push({ at, ids });
      rest = rest.slice(0, at) + " ".repeat(alias.length) + rest.slice(at + alias.length);
      at = rest.indexOf(alias);
    }
  }
  const out: string[] = [];
  for (const { ids } of found.sort((a, b) => a.at - b.at)) {
    for (const id of ids) if (!out.includes(id)) out.push(id);
  }
  return out;
}

export interface InnervatedStructure {
  readonly id: string;
  readonly ficha?: { readonly innervation: string };
}

export interface NerveIndex {
  /** Músculo → nervos (os que a ficha cita). */
  readonly byMuscle: ReadonlyMap<string, readonly string[]>;
  /** Nervo → músculos que ele inerva diretamente. */
  readonly direct: ReadonlyMap<string, readonly string[]>;
  /** Nervo → ramos (ids dos nervos com `parent` igual a ele). */
  readonly branches: ReadonlyMap<string, readonly string[]>;
  /** Músculos com ficha e nenhum nervo reconhecido (para a auditoria). */
  readonly unmapped: readonly string[];
}

export function buildNerveIndex(
  structures: readonly InnervatedStructure[],
  nerves: readonly Pick<Nerve, "id" | "parent" | "aliases" | "aliasTargets">[],
): NerveIndex {
  const table = aliasTable(nerves);
  const byMuscle = new Map<string, readonly string[]>();
  const direct = new Map<string, string[]>();
  const unmapped: string[] = [];
  for (const s of structures) {
    if (!s.ficha) continue;
    const ids = nervesInText(s.ficha.innervation, table);
    if (!ids.length) {
      unmapped.push(s.id);
      continue;
    }
    byMuscle.set(s.id, ids);
    for (const id of ids) direct.set(id, [...(direct.get(id) ?? []), s.id]);
  }
  const branches = new Map<string, string[]>();
  for (const n of nerves) {
    if (n.parent) branches.set(n.parent, [...(branches.get(n.parent) ?? []), n.id]);
  }
  return { byMuscle, direct, branches, unmapped };
}

/** Os músculos de um nervo, contando os dos seus ramos (o radial inclui o interósseo posterior). */
export function musclesOfNerve(index: NerveIndex, id: string): string[] {
  const out = new Set(index.direct.get(id) ?? []);
  for (const branch of index.branches.get(id) ?? []) {
    for (const m of musclesOfNerve(index, branch)) out.add(m);
  }
  return [...out];
}

/**
 * Um nervo como o atlas 3D o recebe: o resumo da ficha, os músculos que
 * inerva (ids das estruturas, para acender no modelo) e o trajeto
 * esquemático, quando já foi desenhado.
 */
export interface AtlasNerve {
  readonly id: string;
  readonly name: string;
  readonly group: NerveGroup;
  readonly roots?: string;
  readonly course?: string;
  readonly motor?: string;
  readonly sensory?: string;
  readonly injuries: readonly { readonly cause: string; readonly sign?: string }[];
  readonly parent?: string;
  readonly branches: readonly string[];
  readonly muscles: readonly string[];
  /**
   * O trajeto no modelo 3D (Z-Anatomy): o tronco e os ramos, cada um uma
   * linha de pontos no lado esquerdo (+X; o visualizador espelha). Sem
   * isso, o modelo não tem o nervo.
   */
  readonly lines?: readonly (readonly (readonly number[])[])[];
  readonly sources: readonly { readonly label: string; readonly href: string }[];
  readonly review?: ContentReview;
}
