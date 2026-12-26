import type {
  HistologySlide,
  SlideCategory,
  SlideStructure,
  SlideSystem,
} from "@/lib/domain/histology";
import aorta from "./laminas/aorta.json";
import arteriaMuscular from "./laminas/arteria-muscular.json";
import bexiga from "./laminas/bexiga.json";
import bronquiolo from "./laminas/bronquiolo.json";
import cartilagem from "./laminas/cartilagem.json";
import cerebeloPrata from "./laminas/cerebelo-prata.json";
import cerebelo from "./laminas/cerebelo.json";
import colon from "./laminas/colon.json";
import cortexCerebral from "./laminas/cortex-cerebral.json";
import esfregacoSangue from "./laminas/esfregaco-sangue.json";
import esofago from "./laminas/esofago.json";
import fibrocartilagem from "./laminas/fibrocartilagem.json";
import ganglioEspinal from "./laminas/ganglio-espinal.json";
import glandulaSalivar from "./laminas/glandula-salivar.json";
import medulaEspinal from "./laminas/medula-espinal.json";
import mucosaOral from "./laminas/mucosa-oral.json";
import musculoCardiaco from "./laminas/musculo-cardiaco.json";
import musculoEsqueletico from "./laminas/musculo-esqueletico.json";
import musculoLiso from "./laminas/musculo-liso.json";
import nervoPeriferico from "./laminas/nervo-periferico.json";
import ossoCompacto from "./laminas/osso-compacto.json";
import pele from "./laminas/pele.json";
import pulmao from "./laminas/pulmao.json";
import tecidoAdiposo from "./laminas/tecido-adiposo.json";
import tendao from "./laminas/tendao.json";
import tireoide from "./laminas/tireoide.json";
import generated from "./medidas.json";

/**
 * Catálogo leve das lâminas de histologia — sem os ~3 MB de polígonos de
 * contornos. Páginas que só listam lâminas, contam estruturas ou sorteiam
 * campos importam este módulo para não puxar todos os contornos no bundle.
 *
 * Para carregar os contornos de uma lâmina específica sob demanda, use
 * `loadSlide(slug)` em `./contours`.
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

/** Só entram as lâminas que o script já montou (sem os polígonos de contorno). */
export const histologyCatalog: readonly HistologySlide[] = AUTHORED.flatMap((c) => {
  const g = measures.get(c.slug);
  if (!g) return [];
  return [
    {
      ...c,
      source: { ...c.source, series: c.source.series ?? g.source.series },
      width: g.width,
      height: g.height,
      mpp: g.mpp,
      tissuePoints: g.tissuePoints,
      structures: c.structures.map((s) => ({ ...s, pieces: [] })),
    },
  ];
});

/** Os arquivos de lâmina registrados acima, para o teste conferir a pasta. */
export const REGISTERED_SLUGS: readonly string[] = AUTHORED.map((c) => c.slug);

export function getSlideMeta(slug: string): HistologySlide | undefined {
  return histologyCatalog.find((s) => s.slug === slug);
}

/** O crédito das lâminas do GTEx (as outras trazem o seu em `source`). */
export const GTEX_CREDIT = "GTEx Consortium · NCI Imaging Data Commons · CC BY 4.0";

/** O crédito do acervo inteiro, para as páginas que misturam lâminas. */
export const SLIDES_CREDIT =
  "GTEx Consortium, Cancer Moonshot Biobank e TCGA (NCI), pelo NCI Imaging Data Commons · CC BY 4.0 e 3.0; fotos do Wikimedia Commons · CC BY 4.0, CC BY-SA 3.0 e 4.0, CC0";
