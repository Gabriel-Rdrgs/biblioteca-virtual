import { normalizeText } from "./normalize";

/**
 * Domínio da ferramenta interativa de Embriologia:
 * - Linha do tempo das primeiras semanas (da foliculogênese à neurulação);
 * - Mapa de folhetos germinativos e derivados (busca e filtro);
 * - Treino rápido "De qual folheto vem?".
 */

export type GermLayerId = "ectoderma" | "mesoderma" | "endoderma";

export type EmbryoStageId = "ovario" | "luteo" | "extra" | "gastr" | "neuro";

export interface StageStructure {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly origin?: string;
  readonly fate?: string;
  readonly layer?: GermLayerId;
}

export interface EmbryoStage {
  readonly id: EmbryoStageId;
  readonly order: number;
  readonly shortLabel: string;
  readonly title: string;
  /** Idade embrionária (pós-fecundação). */
  readonly embryonicAge: string;
  /** Idade gestacional clínica correspondente (DUM ≈ +2 semanas). */
  readonly gestationalAge: string;
  readonly lead: string;
  readonly clinical: string;
  readonly memo: string;
  readonly source: string;
  readonly topicSlug: string;
  readonly practiceTopicId: string;
  readonly structures: readonly StageStructure[];
}

export interface GermLayer {
  readonly id: GermLayerId;
  readonly name: string;
  readonly tagline: string;
  readonly overview: string;
  readonly source: string;
}

export interface GermDerivative {
  readonly id: string;
  readonly name: string;
  readonly layer: GermLayerId;
  readonly subdivision: string;
  readonly note: string;
  readonly clinical?: string;
  readonly source: string;
}

export function stageById(
  stages: readonly EmbryoStage[],
  id: string | null | undefined,
): EmbryoStage | undefined {
  if (!id) return undefined;
  return stages.find((s) => s.id === id);
}

/** Filtra derivados por folheto e/ou busca textual (sem acento e sem maiúsculas). */
export function filterDerivatives(
  derivatives: readonly GermDerivative[],
  options: { readonly layer?: GermLayerId | "todos"; readonly query?: string },
): readonly GermDerivative[] {
  const q = normalizeText(options.query ?? "");
  return derivatives.filter((item) => {
    if (options.layer && options.layer !== "todos" && item.layer !== options.layer) {
      return false;
    }
    if (!q) return true;
    const haystack = normalizeText(
      `${item.name} ${item.subdivision} ${item.note} ${item.clinical ?? ""}`,
    );
    return haystack.includes(q);
  });
}

/** Sorteia derivados de forma determinística (quando `seed` é informado) para o treino. */
export function pickLayerQuiz(
  derivatives: readonly GermDerivative[],
  count: number,
  seed = Date.now() % 100000,
): readonly GermDerivative[] {
  const out = [...derivatives];
  let state = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    const j = state % (i + 1);
    const a = out[i]!;
    out[i] = out[j]!;
    out[j] = a;
  }
  return out.slice(0, Math.max(1, Math.min(count, out.length)));
}
