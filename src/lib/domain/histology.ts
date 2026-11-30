/**
 * O microscópio: as lâminas, as objetivas e a escala.
 *
 * Puro — as contas do zoom e da barra de escala ficam aqui para o teste.
 */

export type SlideCategory = "epitelio" | "conjuntivo" | "muscular" | "nervoso" | "orgao";

/** O sistema do corpo de onde vem o corte: o outro jeito de organizar o acervo. */
export type SlideSystem =
  | "tegumentar"
  | "locomotor"
  | "nervoso"
  | "cardiovascular"
  | "respiratorio"
  | "digestorio"
  | "urinario"
  | "endocrino"
  | "linfatico"
  | "reprodutor";

/** O contorno de uma estrutura: anéis em px cheios; do 2º em diante, furos. */
export type StructureRegion = readonly (readonly (readonly [number, number])[])[];

/** Uma estrutura marcada na lâmina: a região que acende e o ponto da seta. */
export interface SlideStructure {
  readonly id: string;
  readonly name: string;
  /** Outras formas aceitas quando a pessoa digita o nome. */
  readonly aliases?: readonly string[];
  /** Uma linha: o que é e como se vê. */
  readonly hint: string;
  /** Para onde a seta do treino aponta (px da resolução cheia), dentro da região. */
  readonly x: number;
  readonly y: number;
  /** A objetiva em que a estrutura se vê bem. */
  readonly magnification: number;
  /** O contorno (scripts/histologia/contornos.py → regioes.json). */
  readonly region?: StructureRegion;
}

/** O retângulo que contém o contorno (só o anel de fora). */
export function regionBounds(
  region: StructureRegion,
): { readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number } | null {
  const outer = region[0];
  if (!outer?.length) return null;
  const xs = outer.map((p) => p[0]);
  const ys = outer.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

/** O ponto está dentro da região (par-ímpar: dentro do contorno, fora dos furos). */
export function regionContains(region: StructureRegion, x: number, y: number): boolean {
  let inside = false;
  for (const ring of region) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i]!;
      const [xj, yj] = ring[j]!;
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

export interface HistologySlide {
  readonly slug: string;
  /** O que a lâmina ensina: "Músculo estriado esquelético". */
  readonly title: string;
  /** De onde é o corte: "Gastrocnêmio". */
  readonly organ: string;
  readonly category: SlideCategory;
  readonly system: SlideSystem;
  readonly lead: string;
  /** O que procurar, com **negrito** no nome de cada estrutura. */
  readonly lookFor: readonly string[];
  readonly recognize: string;
  readonly confuseWith: readonly string[];
  /** Tópico de estudo ligado (trilha). */
  readonly topic?: string;
  /** Onde fica no corpo 3D. */
  readonly body3d?: { readonly href: string; readonly label: string };
  /** Pixels da peça em resolução cheia. */
  readonly width: number;
  readonly height: number;
  /** Micrômetros por pixel na resolução cheia. */
  readonly mpp: number;
  /** Pontos com tecido (0–1), para sortear campos. */
  readonly tissuePoints: readonly (readonly [number, number])[];
  /** Série DICOM de origem, para o crédito e para refazer. */
  readonly series: string;
  /** As estruturas marcadas (data/histologia/estruturas.ts). */
  readonly structures: readonly SlideStructure[];
}

/**
 * O campo do microscópio que mostra uma estrutura. Com contorno, centra na
 * região e diz o tamanho dela (o visor reduz o aumento para caber inteira);
 * sem contorno, centra no ponto da seta.
 */
export function structureField(
  slide: Pick<HistologySlide, "width" | "height">,
  structure: Pick<SlideStructure, "x" | "y" | "magnification" | "region">,
): {
  readonly x: number;
  readonly y: number;
  readonly magnification: number;
  readonly span?: { readonly w: number; readonly h: number };
} {
  const box = structure.region ? regionBounds(structure.region) : null;
  if (!box) {
    return {
      x: structure.x / slide.width,
      y: structure.y / slide.height,
      magnification: structure.magnification,
    };
  }
  return {
    x: (box.x0 + box.x1) / 2 / slide.width,
    y: (box.y0 + box.y1) / 2 / slide.height,
    magnification: structure.magnification,
    span: { w: Math.max(1, box.x1 - box.x0), h: Math.max(1, box.y1 - box.y0) },
  };
}

/** O campo do treino: sempre centrado no ponto da seta, no aumento da estrutura. */
export function arrowField(
  slide: Pick<HistologySlide, "width" | "height">,
  structure: Pick<SlideStructure, "x" | "y" | "magnification">,
): { readonly x: number; readonly y: number; readonly magnification: number } {
  return {
    x: structure.x / slide.width,
    y: structure.y / slide.height,
    magnification: structure.magnification,
  };
}

/** O gabarito do treino: o nome e os sinônimos, no formato do checkAnswer. */
export function structureAnswer(structure: Pick<SlideStructure, "name" | "aliases">): string {
  return [structure.name, ...(structure.aliases ?? [])].join(" / ");
}

/** O endereço dos blocos Deep Zoom de uma lâmina. */
export function tilesUrl(slug: string): string {
  return `/api/histologia/${slug}/${slug}_files/`;
}

export function thumbnailUrl(slug: string): string {
  return `/api/histologia/${slug}/miniatura.jpg`;
}

/**
 * As objetivas. A lâmina foi escaneada a 0,49 µm/px, o equivalente a uma
 * objetiva de 20×: nela, 1 pixel da imagem = 1 pixel da tela. As outras são
 * frações ou múltiplos disso.
 */
export const SCAN_MAGNIFICATION = 20;
export const OBJECTIVES = [4, 10, 20, 40] as const;

/** Pixels de tela por pixel de imagem para uma objetiva. */
export function imageZoomFor(magnification: number): number {
  return magnification / SCAN_MAGNIFICATION;
}

/** A ampliação equivalente a um zoom de imagem. */
export function magnificationOf(imageZoom: number): number {
  return imageZoom * SCAN_MAGNIFICATION;
}

const NICE = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];

/**
 * A barra de escala: o maior comprimento "redondo" que cabe em `maxPx` pixels
 * de tela. Devolve o comprimento em µm, a largura em px e o rótulo.
 */
export function scaleBar(
  mpp: number,
  imageZoom: number,
  maxPx = 140,
): { readonly microns: number; readonly px: number; readonly label: string } {
  const micronsPerScreenPx = mpp / Math.max(imageZoom, 1e-6);
  const fits = NICE.filter((n) => n / micronsPerScreenPx <= maxPx);
  const microns = fits[fits.length - 1] ?? NICE[0]!;
  const px = microns / micronsPerScreenPx;
  const label = microns >= 1000 ? `${microns / 1000} mm` : `${microns} µm`;
  return { microns, px, label };
}

/** Sorteia um campo para o quiz: um ponto de tecido e uma objetiva. */
export function randomField(
  slide: Pick<HistologySlide, "tissuePoints">,
  random: () => number = Math.random,
): { readonly x: number; readonly y: number; readonly magnification: number } {
  const points = slide.tissuePoints;
  const point = points[Math.floor(random() * points.length)] ?? [0.5, 0.5];
  const magnification = [10, 20, 20, 40][Math.floor(random() * 4)] ?? 20;
  return { x: point[0], y: point[1], magnification };
}

/**
 * As estruturas de uma lâmina que a pessoa domina: as que, no treino de
 * nomear, tiveram a última resposta certa. Lê os eventos do histórico
 * (ref "histologia:<lâmina>:<estrutura>"), em ordem.
 */
export function masteredStructures(
  events: readonly { readonly ref: string; readonly ok: boolean }[],
  slug: string,
): Set<string> {
  const prefix = `histologia:${slug}:`;
  const last = new Map<string, boolean>();
  for (const e of events) if (e.ref.startsWith(prefix)) last.set(e.ref.slice(prefix.length), e.ok);
  return new Set([...last].filter(([, ok]) => ok).map(([id]) => id));
}
