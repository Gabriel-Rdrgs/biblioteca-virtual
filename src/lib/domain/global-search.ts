import { normalizeText } from "./normalize";

/**
 * Motor puro de busca global unificada do Atlas (WP-008).
 * Pesquisa de forma insensível a acentos e maiúsculas em todos os domínios
 * (Anatomia 3D, Nervos, Histologia, Embriologia, Tópicos, Flashcards, Matérias e Livros).
 */

export type GlobalSearchKind =
  | "anatomia"
  | "nervo"
  | "histologia"
  | "embriologia"
  | "topico"
  | "flashcard"
  | "disciplina"
  | "livro";

export interface GlobalSearchItem {
  readonly id: string;
  readonly kind: GlobalSearchKind;
  readonly title: string;
  readonly subtitle: string;
  readonly href: string;
  readonly keywords?: readonly string[];
}

export interface GlobalSearchHit extends GlobalSearchItem {
  readonly score: number;
}

export function searchGlobalItems(
  items: readonly GlobalSearchItem[],
  rawQuery: string,
  limit = 18,
): GlobalSearchHit[] {
  const q = normalizeText(rawQuery).trim();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const hits: GlobalSearchHit[] = [];

  for (const item of items) {
    const titleNorm = normalizeText(item.title);
    const subNorm = normalizeText(item.subtitle);
    const kwNorm = (item.keywords ?? []).map(normalizeText).join(" ");
    const haystack = `${titleNorm} ${subNorm} ${kwNorm}`;

    if (!terms.every((t) => haystack.includes(t))) continue;

    let score = 10;
    if (titleNorm === q) score += 100;
    else if (titleNorm.startsWith(q)) score += 60;
    else if (titleNorm.includes(q)) score += 35;
    if (kwNorm.includes(q)) score += 20;
    if (subNorm.includes(q)) score += 10;

    // Pequeno bônus para ferramentas visuais interativas
    if (
      item.kind === "anatomia" ||
      item.kind === "histologia" ||
      item.kind === "embriologia" ||
      item.kind === "nervo"
    ) {
      score += 5;
    }

    hits.push({ ...item, score });
  }

  return hits
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "pt-BR"))
    .slice(0, limit);
}
