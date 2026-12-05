import type {
  ContourMethod,
  HistologySlide,
  SlideCategory,
  SlideStructure,
  SlideSystem,
  StructureRegion,
} from "@/lib/domain/histology";
import aortaC from "./contornos/aorta.json";
import cerebeloC from "./contornos/cerebelo.json";
import cortexCerebralC from "./contornos/cortex-cerebral.json";
import glandulaSalivarC from "./contornos/glandula-salivar.json";
import tireoideC from "./contornos/tireoide.json";
import arteriaMuscularC from "./contornos/arteria-muscular.json";
import colonC from "./contornos/colon.json";
import esfregacoSangueC from "./contornos/esfregaco-sangue.json";
import cartilagemC from "./contornos/cartilagem.json";
import bronquioloC from "./contornos/bronquiolo.json";
import mucosaOralC from "./contornos/mucosa-oral.json";
import cerebeloPrataC from "./contornos/cerebelo-prata.json";
import ossoCompactoC from "./contornos/osso-compacto.json";
import ganglioEspinalC from "./contornos/ganglio-espinal.json";
import medulaEspinalC from "./contornos/medula-espinal.json";
import tendaoC from "./contornos/tendao.json";
import fibrocartilagemC from "./contornos/fibrocartilagem.json";
import bexigaC from "./contornos/bexiga.json";
import esofagoC from "./contornos/esofago.json";
import musculoCardiacoC from "./contornos/musculo-cardiaco.json";
import musculoEsqueleticoC from "./contornos/musculo-esqueletico.json";
import musculoLisoC from "./contornos/musculo-liso.json";
import nervoPerifericoC from "./contornos/nervo-periferico.json";
import peleC from "./contornos/pele.json";
import pulmaoC from "./contornos/pulmao.json";
import tecidoAdiposoC from "./contornos/tecido-adiposo.json";
import aorta from "./laminas/aorta.json";
import cerebelo from "./laminas/cerebelo.json";
import cortexCerebral from "./laminas/cortex-cerebral.json";
import glandulaSalivar from "./laminas/glandula-salivar.json";
import tireoide from "./laminas/tireoide.json";
import arteriaMuscular from "./laminas/arteria-muscular.json";
import colon from "./laminas/colon.json";
import esfregacoSangue from "./laminas/esfregaco-sangue.json";
import cartilagem from "./laminas/cartilagem.json";
import bronquiolo from "./laminas/bronquiolo.json";
import mucosaOral from "./laminas/mucosa-oral.json";
import cerebeloPrata from "./laminas/cerebelo-prata.json";
import ossoCompacto from "./laminas/osso-compacto.json";
import ganglioEspinal from "./laminas/ganglio-espinal.json";
import medulaEspinal from "./laminas/medula-espinal.json";
import tendao from "./laminas/tendao.json";
import fibrocartilagem from "./laminas/fibrocartilagem.json";
import bexiga from "./laminas/bexiga.json";
import esofago from "./laminas/esofago.json";
import musculoCardiaco from "./laminas/musculo-cardiaco.json";
import musculoEsqueletico from "./laminas/musculo-esqueletico.json";
import musculoLiso from "./laminas/musculo-liso.json";
import nervoPeriferico from "./laminas/nervo-periferico.json";
import pele from "./laminas/pele.json";
import pulmao from "./laminas/pulmao.json";
import tecidoAdiposo from "./laminas/tecido-adiposo.json";
import generated from "./medidas.json";

/**
 * As lâminas do microscópio, em três arquivos por lâmina — todos JSON, no
 * repositório, que é a fonte da verdade:
 *
 * - laminas/<lâmina>.json: o ensino. Os textos da lâmina (o que procurar,
 *   como reconhecer, com o que não confundir), a fonte da imagem e as
 *   estruturas (nome, sinônimos, descrição, ponto do rótulo, objetiva);
 * - contornos/<lâmina>.json: por estrutura, as peças que acendem e o método
 *   que as gerou (scripts/histologia);
 * - medidas.json: o que o script de montagem mediu (tamanho, escala, pontos
 *   de tecido para sortear campos).
 *
 * Uma lâmina nova entra nas três listas abaixo; tests/histology.test.ts
 * confere que nenhum arquivo da pasta ficou de fora.
 */

interface Generated {
  readonly slug: string;
  readonly width: number;
  readonly height: number;
  readonly mpp: number;
  readonly tissuePoints: readonly (readonly [number, number])[];
  readonly source: { readonly series: string; readonly tissue: string };
}

type Authored = Omit<
  HistologySlide,
  "width" | "height" | "mpp" | "tissuePoints" | "structures"
> & {
  readonly structures: readonly Omit<SlideStructure, "pieces" | "method">[];
};

type Contours = Record<
  string,
  { readonly method: ContourMethod; readonly pieces: readonly StructureRegion[] }
>;

/** Na ordem em que aparecem no acervo. */
const AUTHORED = [
  nervoPeriferico,
  cortexCerebral,
  cerebelo,
  cerebeloPrata,
  medulaEspinal,
  ganglioEspinal,
  musculoEsqueletico,
  musculoCardiaco,
  musculoLiso,
  mucosaOral,
  esofago,
  pele,
  bexiga,
  aorta,
  arteriaMuscular,
  tecidoAdiposo,
  esfregacoSangue,
  cartilagem,
  fibrocartilagem,
  ossoCompacto,
  tendao,
  pulmao,
  bronquiolo,
  glandulaSalivar,
  tireoide,
  colon,
] as unknown as readonly Authored[];

const CONTOURS: Record<string, Contours> = {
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
} as unknown as Record<string, Contours>;

export const CATEGORY_LABELS: Record<SlideCategory, string> = {
  epitelio: "Epitélios",
  conjuntivo: "Conjuntivos",
  muscular: "Músculos",
  nervoso: "Tecido nervoso",
  orgao: "Órgãos",
};

/** Na ordem em que aparecem no acervo. */
export const SYSTEM_LABELS: Record<SlideSystem, string> = {
  tegumentar: "Tegumentar",
  locomotor: "Locomotor",
  nervoso: "Nervoso",
  cardiovascular: "Cardiovascular",
  respiratorio: "Respiratório",
  digestorio: "Digestório",
  urinario: "Urinário",
  endocrino: "Endócrino",
  linfatico: "Linfático e imune",
  reprodutor: "Reprodutor",
};

const measures = new Map((generated as unknown as Generated[]).map((g) => [g.slug, g]));

/** Só entram as lâminas que o script já montou. */
export const histologySlides: readonly HistologySlide[] = AUTHORED.flatMap((c) => {
  const g = measures.get(c.slug);
  if (!g) return [];
  const contours = CONTOURS[c.slug] ?? {};
  return [
    {
      ...c,
      source: { ...c.source, series: c.source.series ?? g.source.series },
      width: g.width,
      height: g.height,
      mpp: g.mpp,
      tissuePoints: g.tissuePoints,
      structures: c.structures.map((s) => ({
        ...s,
        pieces: contours[s.id]?.pieces ?? [],
        method: contours[s.id]?.method,
      })),
    },
  ];
});

/** Os arquivos registrados acima, para o teste conferir a pasta. */
export const REGISTERED_SLUGS: readonly string[] = AUTHORED.map((c) => c.slug);
export const REGISTERED_CONTOURS: readonly string[] = Object.keys(CONTOURS);

export function getSlide(slug: string): HistologySlide | undefined {
  return histologySlides.find((s) => s.slug === slug);
}

/** O crédito das lâminas do GTEx (as outras trazem o seu em `source`). */
export const GTEX_CREDIT =
  "GTEx Consortium · NCI Imaging Data Commons · CC BY 4.0";

/** O crédito do acervo inteiro, para as páginas que misturam lâminas. */
export const SLIDES_CREDIT =
  "GTEx Consortium, Cancer Moonshot Biobank e TCGA (NCI), pelo NCI Imaging Data Commons · CC BY 4.0 e 3.0; fotos do Wikimedia Commons · CC BY 4.0, CC BY-SA 3.0 e 4.0, CC0";
