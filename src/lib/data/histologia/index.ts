import type { HistologySlide } from "@/lib/domain/histology";
import aortaC from "./contornos/aorta.json";
import arteriaMuscularC from "./contornos/arteria-muscular.json";
import bexigaC from "./contornos/bexiga.json";
import bronquioloC from "./contornos/bronquiolo.json";
import cartilagemC from "./contornos/cartilagem.json";
import cerebeloPrataC from "./contornos/cerebelo-prata.json";
import cerebeloC from "./contornos/cerebelo.json";
import colonC from "./contornos/colon.json";
import cortexCerebralC from "./contornos/cortex-cerebral.json";
import esfregacoSangueC from "./contornos/esfregaco-sangue.json";
import esofagoC from "./contornos/esofago.json";
import fibrocartilagemC from "./contornos/fibrocartilagem.json";
import ganglioEspinalC from "./contornos/ganglio-espinal.json";
import glandulaSalivarC from "./contornos/glandula-salivar.json";
import medulaEspinalC from "./contornos/medula-espinal.json";
import mucosaOralC from "./contornos/mucosa-oral.json";
import musculoCardiacoC from "./contornos/musculo-cardiaco.json";
import musculoEsqueleticoC from "./contornos/musculo-esqueletico.json";
import musculoLisoC from "./contornos/musculo-liso.json";
import nervoPerifericoC from "./contornos/nervo-periferico.json";
import ossoCompactoC from "./contornos/osso-compacto.json";
import peleC from "./contornos/pele.json";
import pulmaoC from "./contornos/pulmao.json";
import tecidoAdiposoC from "./contornos/tecido-adiposo.json";
import tendaoC from "./contornos/tendao.json";
import tireoideC from "./contornos/tireoide.json";
import {
  CATEGORY_LABELS,
  GTEX_CREDIT,
  REGISTERED_SLUGS,
  SLIDES_CREDIT,
  SYSTEM_LABELS,
  getSlideMeta,
  histologyCatalog,
} from "./catalog";
import {
  REGISTERED_CONTOUR_LOADERS,
  attachContours,
  loadSlide,
  loadSlideContours,
  type SlideContours,
} from "./contours";

/**
 * As lâminas do microscópio, em três arquivos por lâmina — todos JSON, no
 * repositório, que é a fonte da verdade:
 *
 * - laminas/<lâmina>.json: o ensino (metadados leves em `./catalog`);
 * - contornos/<lâmina>.json: por estrutura, as peças que acendem e o método
 *   que as gerou (scripts/histologia), carregáveis sob demanda em `./contours`;
 * - medidas.json: tamanho, escala e pontos de tecido para sortear campos.
 *
 * Preferência para código novo:
 * - só precisa de metadados (lista, busca, quiz de tecido) → `./catalog`;
 * - precisa dos contornos de uma lâmina → `loadSlide(slug)` de `./contours`;
 * - precisa de todas as lâminas com contornos de forma síncrona → este módulo.
 */

export {
  CATEGORY_LABELS,
  GTEX_CREDIT,
  REGISTERED_CONTOUR_LOADERS,
  REGISTERED_SLUGS,
  SLIDES_CREDIT,
  SYSTEM_LABELS,
  getSlideMeta,
  histologyCatalog,
  loadSlide,
  loadSlideContours,
};

const CONTOURS: Record<string, SlideContours> = {
  "nervo-periferico": nervoPerifericoC,
  "musculo-esqueletico": musculoEsqueleticoC,
  "musculo-cardiaco": musculoCardiacoC,
  "musculo-liso": musculoLisoC,
  esofago: esofagoC,
  pele: peleC,
  bexiga: bexigaC,
  aorta: aortaC,
  "tecido-adiposo": tecidoAdiposoC,
  pulmao: pulmaoC,
  cerebelo: cerebeloC,
  "cortex-cerebral": cortexCerebralC,
  "glandula-salivar": glandulaSalivarC,
  tireoide: tireoideC,
  "arteria-muscular": arteriaMuscularC,
  colon: colonC,
  "esfregaco-sangue": esfregacoSangueC,
  cartilagem: cartilagemC,
  bronquiolo: bronquioloC,
  "mucosa-oral": mucosaOralC,
  "cerebelo-prata": cerebeloPrataC,
  "osso-compacto": ossoCompactoC,
  "ganglio-espinal": ganglioEspinalC,
  "medula-espinal": medulaEspinalC,
  tendao: tendaoC,
  fibrocartilagem: fibrocartilagemC,
} as unknown as Record<string, SlideContours>;

/** Todas as lâminas com os contornos já acoplados (síncrono). */
export const histologySlides: readonly HistologySlide[] = histologyCatalog.map((slide) =>
  attachContours(slide, CONTOURS[slide.slug] ?? {}),
);

export const REGISTERED_CONTOURS: readonly string[] = Object.keys(CONTOURS);

export function getSlide(slug: string): HistologySlide | undefined {
  return histologySlides.find((s) => s.slug === slug);
}
