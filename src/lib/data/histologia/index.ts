import type {
  HistologySlide,
  SlideCategory,
  SlideSystem,
  StructureRegion,
} from "@/lib/domain/histology";
import { SLIDE_STRUCTURES } from "./estruturas";
import generated from "./laminas.json";
import regions from "./regioes.json";

/**
 * As lâminas do microscópio.
 *
 * O que é medida (tamanho, escala, pontos de tecido) sai do script
 * scripts/histologia/laminas.py, em laminas.json; o que é ensino (o que
 * procurar, como reconhecer, com o que não confundir) é escrito aqui.
 *
 * Todas vêm do GTEx — tecidos humanos normais, corados em HE e escaneados a
 * 0,49 µm por pixel —, distribuído pelo NCI Imaging Data Commons sob
 * CC BY 4.0. O crédito aparece em toda lâmina.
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
  "width" | "height" | "mpp" | "tissuePoints" | "series" | "structures"
>;

const CONTENT: readonly Authored[] = [
  {
    slug: "nervo-periferico",
    title: "Nervo periférico",
    organ: "Nervo tibial",
    category: "nervoso",
    system: "nervoso",
    lead: "Um nervo misto em corte transversal: vários fascículos, cada um envolto pelo perineuro, dentro de uma capa de conjuntivo denso.",
    lookFor: [
      "**Epineuro**: o conjuntivo denso que envolve o nervo inteiro, com adipócitos e vasos entre os fascículos.",
      "**Perineuro**: a bainha fina e bem delimitada em volta de cada fascículo.",
      "**Endoneuro**: o conjuntivo delicado entre as fibras, dentro do fascículo.",
      "**Fibras mielínicas**: o axônio no centro de um halo claro (a mielina, que o processamento dissolve).",
      "**Núcleos de células de Schwann**: alongados, colados às fibras.",
    ],
    recognize:
      "Vários compartimentos arredondados, cada um com a própria bainha, cheios de pequenos círculos com halo claro: é nervo.",
    confuseWith: [
      "**Músculo liso**: células fusiformes com núcleo no centro, sem fascículos com perineuro nem halos de mielina.",
      "**Tendão**: feixes paralelos de colágeno com fibroblastos achatados, sem axônios.",
    ],
    topic: "histologia-nervo",
    body3d: { href: "/anatomia/regiao/perna-pe", label: "A perna no corpo 3D" },
  },
  {
    slug: "musculo-esqueletico",
    title: "Músculo estriado esquelético",
    organ: "Gastrocnêmio",
    category: "muscular",
    system: "locomotor",
    lead: "Fibras longas e cilíndricas, multinucleadas, com os núcleos na periferia e estrias transversais nítidas no aumento maior.",
    lookFor: [
      "**Fibras musculares** em corte longitudinal: longas, paralelas, sem ramificação.",
      "**Núcleos periféricos**, achatados, logo abaixo do sarcolema — vários por fibra.",
      "**Estrias transversais** (bandas A e I): aproxime até 40× para vê-las.",
      "**Endomísio** entre as fibras e **perimísio** entre os fascículos.",
    ],
    recognize: "Núcleos na borda e estrias: é esquelético. Núcleo no centro muda tudo.",
    confuseWith: [
      "**Músculo cardíaco**: núcleo central (1 ou 2), fibras que se ramificam e discos intercalares.",
      "**Músculo liso**: núcleo central em charuto e nenhuma estria.",
    ],
    body3d: { href: "/anatomia/atlas?estrutura=gastrocnemio", label: "O gastrocnêmio no corpo 3D" },
  },
  {
    slug: "musculo-cardiaco",
    title: "Músculo estriado cardíaco",
    organ: "Ventrículo esquerdo",
    category: "muscular",
    system: "cardiovascular",
    lead: "Cardiomiócitos ramificados, unidos por discos intercalares, com um ou dois núcleos centrais e estrias.",
    lookFor: [
      "**Cardiomiócitos** que se ramificam e se unem formando uma rede.",
      "**Núcleo central**, às vezes com um halo claro em volta (região perinuclear).",
      "**Discos intercalares**: linhas escuras transversais entre as células (aproxime bem).",
      "**Estrias transversais**, mais discretas que no esquelético.",
      "**Conjuntivo frouxo** muito vascularizado entre as fibras.",
    ],
    recognize: "Estrias com núcleo central e fibras que se ramificam: é cardíaco.",
    confuseWith: [
      "**Músculo esquelético**: núcleos periféricos, fibras que não se ramificam.",
      "**Músculo liso**: sem estrias e sem discos intercalares.",
    ],
  },
  {
    slug: "musculo-liso",
    title: "Músculo liso",
    organ: "Camada muscular do esôfago",
    category: "muscular",
    system: "digestorio",
    lead: "Células fusiformes, sem estrias, com núcleo central alongado — em camadas cortadas em planos diferentes.",
    lookFor: [
      "**Células fusiformes**, afiladas nas pontas, bem juntas.",
      "**Núcleo central alongado** (em charuto) no corte longitudinal; redondo no transversal.",
      "**Camadas em planos diferentes**: a circular interna e a longitudinal externa aparecem uma em corte transversal e a outra em longitudinal.",
      "**Nenhuma estria transversal**, mesmo a 40×.",
    ],
    recognize: "Sem estrias, núcleo central em charuto: é liso.",
    confuseWith: [
      "**Nervo periférico**: fascículos com perineuro e halos de mielina.",
      "**Conjuntivo denso**: fibroblastos com núcleo achatado e muito colágeno entre eles.",
    ],
  },
  {
    slug: "esofago",
    title: "Epitélio estratificado pavimentoso não queratinizado",
    organ: "Mucosa do esôfago",
    category: "epitelio",
    system: "digestorio",
    lead: "Muitas camadas de células, achatadas na superfície e ainda com núcleo — protege contra o atrito sem a camada córnea da pele.",
    lookFor: [
      "**Camada basal**: células cúbicas a cilíndricas, bem coradas, sobre a membrana basal.",
      "**Camadas intermediárias** de células poliédricas.",
      "**Células superficiais achatadas, com núcleo**: não há camada córnea.",
      "**Lâmina própria** (conjuntivo frouxo) e a **muscular da mucosa** (músculo liso) logo abaixo.",
    ],
    recognize: "Várias camadas, superfície achatada e ainda nucleada, sem queratina: é o não queratinizado.",
    confuseWith: [
      "**Pele**: queratinizada — camada granulosa e uma camada córnea anucleada na superfície.",
      "**Epitélio de transição** (bexiga): células superficiais grandes, em guarda-chuva, não achatadas.",
    ],
  },
  {
    slug: "pele",
    title: "Pele",
    organ: "Pele da perna",
    category: "epitelio",
    system: "tegumentar",
    lead: "Epiderme de epitélio estratificado pavimentoso queratinizado sobre a derme, com folículos e glândulas.",
    lookFor: [
      "**Epiderme**: camadas basal, espinhosa, granulosa e a **camada córnea** sem núcleos na superfície.",
      "**Derme papilar**: conjuntivo frouxo logo abaixo da epiderme, nas papilas.",
      "**Derme reticular**: conjuntivo **denso não modelado** — feixes grossos de colágeno em todas as direções.",
      "**Folículos pilosos**, **glândulas sebáceas** e **glândulas sudoríparas** na derme.",
    ],
    recognize: "Epitélio estratificado com camada córnea por cima e anexos (pelos, glândulas) embaixo: é pele.",
    confuseWith: [
      "**Esôfago**: não queratinizado, superfície com células nucleadas.",
      "**Tendão**: denso **modelado**, feixes paralelos — na derme, os feixes se cruzam.",
    ],
    body3d: { href: "/anatomia/regiao/perna-pe", label: "A perna no corpo 3D" },
  },
  {
    slug: "bexiga",
    title: "Epitélio de transição (urotélio)",
    organ: "Bexiga urinária",
    category: "epitelio",
    system: "urinario",
    lead: "Um epitélio estratificado que se estica: as células da superfície são grandes, em cúpula — as células em guarda-chuva.",
    lookFor: [
      "**Urotélio**: várias camadas, com **células em guarda-chuva** grandes, às vezes binucleadas, na superfície.",
      "**Lâmina própria** de conjuntivo sob o epitélio.",
      "**Músculo detrusor**: feixes grossos de músculo liso em várias direções.",
    ],
    recognize: "Estratificado com células superficiais grandes e abauladas, não achatadas: é de transição.",
    confuseWith: [
      "**Estratificado pavimentoso** (esôfago): superfície achatada.",
      "**Pseudoestratificado** (traqueia): todas as células tocam a membrana basal, com cílios.",
    ],
  },
  {
    slug: "aorta",
    title: "Artéria elástica",
    organ: "Aorta torácica",
    category: "conjuntivo",
    system: "cardiovascular",
    lead: "Uma túnica média espessa feita de lâminas elásticas onduladas, alternadas com músculo liso.",
    lookFor: [
      "**Túnica íntima**: endotélio e uma camada subendotelial fina.",
      "**Túnica média**: dezenas de **lâminas elásticas** fenestradas, onduladas, com músculo liso entre elas.",
      "**Túnica adventícia**: conjuntivo com **vasa vasorum** e nervos.",
    ],
    recognize: "Uma média enorme, com camadas elásticas paralelas e onduladas: é artéria elástica.",
    confuseWith: [
      "**Artéria muscular**: média de músculo liso, com só duas lâminas elásticas (interna e externa).",
      "**Veia**: média fina, adventícia mais grossa que a média.",
    ],
  },
  {
    slug: "tecido-adiposo",
    title: "Tecido adiposo unilocular",
    organ: "Tecido subcutâneo",
    category: "conjuntivo",
    system: "tegumentar",
    lead: "Células grandes com uma única gota de gordura — que o processamento dissolve, deixando a célula vazia no HE.",
    lookFor: [
      "**Adipócitos** grandes, poligonais, com o citoplasma reduzido a um anel fino.",
      "**Núcleo achatado na periferia**: o aspecto de **anel de sinete**.",
      "**Septos** de conjuntivo com **vasos sanguíneos** dividindo o tecido em lóbulos.",
    ],
    recognize: "Uma rede de bolhas vazias, cada uma com o núcleo espremido na borda: é adiposo unilocular.",
    confuseWith: [
      "**Pulmão**: os alvéolos também parecem espaços vazios, mas as paredes são septos com capilares, sem núcleo em sinete.",
      "**Adiposo multilocular** (marrom): várias gotas pequenas por célula e núcleo central.",
    ],
  },
  {
    slug: "pulmao",
    title: "Pulmão",
    organ: "Parênquima pulmonar",
    category: "orgao",
    system: "respiratorio",
    lead: "Alvéolos de paredes finas, com bronquíolos e ramos da artéria pulmonar entre eles.",
    lookFor: [
      "**Alvéolos**: espaços de ar separados por **septos interalveolares** finos, cheios de capilares.",
      "**Pneumócitos tipo I** (achatados) e **tipo II** (cúbicos, nos cantos).",
      "**Bronquíolos**: epitélio simples, músculo liso na parede e **sem cartilagem**.",
      "**Ramos da artéria pulmonar** acompanhando as vias aéreas.",
      "**Macrófagos alveolares**, às vezes com pigmento escuro.",
    ],
    recognize: "Uma renda de espaços de ar com paredes finíssimas: é pulmão.",
    confuseWith: [
      "**Tecido adiposo**: espaços vazios com núcleo em sinete, sem capilares nas paredes.",
      "**Brônquio**: tem cartilagem e glândulas; o bronquíolo não.",
    ],
  },
];

export const CATEGORY_LABELS: Record<SlideCategory, string> = {
  epitelio: "Epitélios",
  conjuntivo: "Conjuntivos",
  muscular: "Músculos",
  nervoso: "Tecido nervoso",
  orgao: "Órgãos",
};

/** Os contornos traçados por scripts/histologia/contornos.py. */
const REGIONS = regions as unknown as Record<string, Record<string, StructureRegion>>;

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
export const histologySlides: readonly HistologySlide[] = CONTENT.flatMap((c) => {
  const g = measures.get(c.slug);
  return g
    ? [
        {
          ...c,
          width: g.width,
          height: g.height,
          mpp: g.mpp,
          tissuePoints: g.tissuePoints,
          series: g.source.series,
          structures: (SLIDE_STRUCTURES[c.slug] ?? []).map((s) => ({
            ...s,
            region: REGIONS[c.slug]?.[s.id],
          })),
        },
      ]
    : [];
});

export function getSlide(slug: string): HistologySlide | undefined {
  return histologySlides.find((s) => s.slug === slug);
}

export const GTEX_CREDIT =
  "GTEx Consortium · NCI Imaging Data Commons · CC BY 4.0";
