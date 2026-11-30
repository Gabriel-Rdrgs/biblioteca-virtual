/**
 * O microscópio: as lâminas, as objetivas e a escala.
 *
 * Puro — as contas do zoom e da barra de escala ficam aqui para o teste.
 */

export type SlideCategory = "epitelio" | "conjuntivo" | "muscular" | "nervoso" | "orgao";

/** Uma estrutura marcada na lâmina: para onde a seta aponta. */
export interface SlideStructure {
  readonly id: string;
  readonly name: string;
  /** Outras formas aceitas quando a pessoa digita o nome. */
  readonly aliases?: readonly string[];
  /** Uma linha: o que é e como se vê. */
  readonly hint: string;
  /** Pixels da resolução cheia. */
  readonly x: number;
  readonly y: number;
  /** A objetiva em que a estrutura se vê bem. */
  readonly magnification: number;
}

export interface HistologySlide {
  readonly slug: string;
  /** O que a lâmina ensina: "Músculo estriado esquelético". */
  readonly title: string;
  /** De onde é o corte: "Gastrocnêmio". */
  readonly organ: string;
  readonly category: SlideCategory;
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

/** O campo do microscópio que mostra uma estrutura: centro e objetiva. */
export function structureField(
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
