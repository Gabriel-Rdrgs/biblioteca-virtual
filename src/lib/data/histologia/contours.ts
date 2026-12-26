import type { ContourMethod, HistologySlide, StructureRegion } from "@/lib/domain/histology";
import { getSlideMeta } from "./catalog";

/**
 * Carregador de contornos sob demanda, por lâmina.
 *
 * Cada lâmina tem seu próprio `import()` dinâmico para que rotas de uma
 * única lâmina (`/histologia/[slug]` e `/topicos/[slug]`) carreguem apenas
 * os polígonos dela, em vez dos ~3 MB de todas as 26 lâminas.
 */

export type SlideContours = Record<
  string,
  { readonly method: ContourMethod; readonly pieces: readonly StructureRegion[] }
>;

type ContourLoader = () => Promise<{ readonly default: unknown }>;

const CONTOUR_LOADERS: Record<string, ContourLoader> = {
  "nervo-periferico": () => import("./contornos/nervo-periferico.json"),
  "musculo-esqueletico": () => import("./contornos/musculo-esqueletico.json"),
  "musculo-cardiaco": () => import("./contornos/musculo-cardiaco.json"),
  "musculo-liso": () => import("./contornos/musculo-liso.json"),
  esofago: () => import("./contornos/esofago.json"),
  pele: () => import("./contornos/pele.json"),
  bexiga: () => import("./contornos/bexiga.json"),
  aorta: () => import("./contornos/aorta.json"),
  "tecido-adiposo": () => import("./contornos/tecido-adiposo.json"),
  pulmao: () => import("./contornos/pulmao.json"),
  cerebelo: () => import("./contornos/cerebelo.json"),
  "cortex-cerebral": () => import("./contornos/cortex-cerebral.json"),
  "glandula-salivar": () => import("./contornos/glandula-salivar.json"),
  tireoide: () => import("./contornos/tireoide.json"),
  "arteria-muscular": () => import("./contornos/arteria-muscular.json"),
  colon: () => import("./contornos/colon.json"),
  "esfregaco-sangue": () => import("./contornos/esfregaco-sangue.json"),
  cartilagem: () => import("./contornos/cartilagem.json"),
  bronquiolo: () => import("./contornos/bronquiolo.json"),
  "mucosa-oral": () => import("./contornos/mucosa-oral.json"),
  "cerebelo-prata": () => import("./contornos/cerebelo-prata.json"),
  "osso-compacto": () => import("./contornos/osso-compacto.json"),
  "ganglio-espinal": () => import("./contornos/ganglio-espinal.json"),
  "medula-espinal": () => import("./contornos/medula-espinal.json"),
  tendao: () => import("./contornos/tendao.json"),
  fibrocartilagem: () => import("./contornos/fibrocartilagem.json"),
};

export const REGISTERED_CONTOUR_LOADERS: readonly string[] = Object.keys(CONTOUR_LOADERS);

const cache = new Map<string, Promise<SlideContours>>();

/** Carrega os contornos de uma única lâmina (com cache em memória por slug). */
export function loadSlideContours(slug: string): Promise<SlideContours> {
  const loader = CONTOUR_LOADERS[slug];
  if (!loader) return Promise.resolve({});
  const cached = cache.get(slug);
  if (cached) return cached;
  const promise = loader().then((mod) => mod.default as SlideContours);
  cache.set(slug, promise);
  return promise;
}

/** Aplica um mapa de contornos aos metadados de uma lâmina. */
export function attachContours(slide: HistologySlide, contours: SlideContours): HistologySlide {
  return {
    ...slide,
    structures: slide.structures.map((s) => ({
      ...s,
      pieces: contours[s.id]?.pieces ?? [],
      method: contours[s.id]?.method,
    })),
  };
}

/** Carrega uma lâmina completa (metadados + contornos) sob demanda. */
export async function loadSlide(slug: string): Promise<HistologySlide | undefined> {
  const meta = getSlideMeta(slug);
  if (!meta) return undefined;
  const contours = await loadSlideContours(slug);
  return attachContours(meta, contours);
}
