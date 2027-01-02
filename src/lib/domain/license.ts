/**
 * Content Licensing Gate (WP-003).
 *
 * Classifica todo ativo de conteúdo quanto à sua licença e permite alternar
 * entre o modo comercial limpo (`commercial`) e o modo legado da turma
 * (`internal_class`) sem quebrar nenhuma rota.
 *
 * Em `ATLAS_CONTENT_MODE=commercial`, nenhum ativo `restrito_turma` (PDFs de
 * livros comerciais, baralhos Netter, figuras de Tortora/Moore/Gartner, fotos
 * clínicas sem consentimento ou planos do UNIEURO) é exposto na UI ou em APIs.
 */

export type LicenseTier =
  | "proprio"
  | "licenciado"
  | "cc_by"
  | "cc_by_sa"
  | "restrito_turma";

export type ContentMode = "commercial" | "internal_class";

export function getContentMode(): ContentMode {
  const raw = process.env.ATLAS_CONTENT_MODE?.trim().toLowerCase();
  if (raw === "commercial") return "commercial";
  return "internal_class";
}

export function isCommercialMode(): boolean {
  return getContentMode() === "commercial";
}

export function isAllowedInCurrentMode(tier: LicenseTier, mode: ContentMode = getContentMode()): boolean {
  if (mode === "internal_class") return true;
  return tier !== "restrito_turma";
}

/** Prefixos/slugs de baralhos oficiais com figuras de terceiros sem licença comercial. */
export const RESTRICTED_DECK_PREFIXES = ["netter-", "virus-", "pele-"] as const;
export const RESTRICTED_DECK_SLUGS = new Set([
  "semio-cranio",
  "semio-facies",
  "semio-linfonodos",
]);

function stripDeckOrigin(deckIdOrSlug: string): string {
  return deckIdOrSlug.replace(/^(oficial|turma|meu):/, "");
}

export function deckLicenseTier(deckIdOrSlug: string): LicenseTier {
  const slug = stripDeckOrigin(deckIdOrSlug);
  if (
    RESTRICTED_DECK_PREFIXES.some((p) => slug.startsWith(p)) ||
    RESTRICTED_DECK_SLUGS.has(slug)
  ) {
    return "restrito_turma";
  }
  if (slug.startsWith("anatomia-") || slug.startsWith("anat-")) return "cc_by_sa";
  if (slug.startsWith("histo-")) return "cc_by";
  return "proprio";
}
