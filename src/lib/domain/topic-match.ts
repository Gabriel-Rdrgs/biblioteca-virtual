/**
 * De um texto livre ("Histologia: epitelial, conjuntivo, ósseo…") para os
 * tópicos de estudo que ele cobre — é o que faz uma linha do plano até a
 * prova, ou uma revisão escrita à mão, abrir uma trilha.
 *
 * Duas passadas: primeiro a área citada (Embriologia, Histologia…); dentro
 * dela, os tópicos cujas palavras-chave aparecem no texto. Se nenhuma
 * aparece, a linha fala da área inteira — vão todos os tópicos dela. Sem
 * área citada, valem só as palavras-chave.
 *
 * Puro, para o teste.
 */

export interface MatchableTopic {
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  /** Palavras que identificam o tópico num texto ("membro superior"). */
  readonly keywords?: readonly string[];
}

/** Palavras do título que não distinguem um tópico de outro. */
const COMMON = new Set([
  "tecido",
  "tecidos",
  "semana",
  "estruturas",
  "sistema",
  "doenca",
  "doencas",
  "introducao",
  "musculos",
  "musculo",
  "muscular",
  "ossos",
  "nervos",
  "geral",
  "qualidade",
  "estudos",
]);

export function fold(text: string): string {
  return ` ${text
    .normalize("NFD")
    .split("")
    .filter((c) => c.charCodeAt(0) < 0x300 || c.charCodeAt(0) > 0x36f)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `;
}

function keysOf(topic: MatchableTopic): string[] {
  const fromTitle = fold(topic.title)
    .trim()
    .split(" ")
    .filter((w) => w.length >= 5 && !COMMON.has(w));
  return [...fromTitle, ...(topic.keywords ?? []).map((k) => fold(k).trim())].filter(Boolean);
}

export function matchTopics(text: string, topics: readonly MatchableTopic[]): string[] {
  const t = fold(text);
  const has = (word: string) => t.includes(` ${word} `);
  const areas = new Set(topics.map((x) => x.area).filter((a) => has(fold(a).trim())));
  const pool = areas.size ? topics.filter((x) => areas.has(x.area)) : topics;
  const hits = pool.filter((x) => keysOf(x).some(has));
  if (hits.length) return hits.map((x) => x.slug);
  return areas.size ? pool.map((x) => x.slug) : [];
}
