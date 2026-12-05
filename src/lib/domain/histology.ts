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

/**
 * Uma peça do contorno: um polígono em px da resolução cheia. O 1º anel é a
 * borda; os seguintes são furos (o perineuro é um anel em volta do fascículo).
 */
export type StructureRegion = readonly (readonly (readonly [number, number])[])[];

/**
 * Como o contorno foi feito — o que diz quanto confiar nele:
 * "aproximado" (forma geométrica em volta de um exemplo), "cor" (mancha de
 * cor parecida) ou "segmentado" (o pipeline de segmentação, auditado).
 */
export type ContourMethod = "aproximado" | "cor" | "segmentado";

/** De onde vem a imagem da lâmina, para o crédito que a licença pede. */
export interface SlideSource {
  /** "GTEx". */
  readonly collection: string;
  readonly license: string;
  readonly licenseUrl: string;
  /** A linha de crédito, como aparece embaixo da lâmina. */
  readonly credit: string;
  /** A página da lâmina no acervo de origem, quando houver. */
  readonly url?: string;
  /** Identificador da lâmina no acervo (série DICOM no GTEx), para refazer. */
  readonly series?: string;
}

/** Uma estrutura marcada na lâmina: as peças que acendem e o ponto do rótulo. */
export interface SlideStructure {
  readonly id: string;
  readonly name: string;
  /** Outras formas aceitas quando a pessoa digita o nome. */
  readonly aliases?: readonly string[];
  /** Uma linha: o que é. */
  readonly description: string;
  /** Como reconhecer na lâmina (o cartão do destaque mostra embaixo). */
  readonly hint?: string;
  /** Para onde a seta do treino aponta (px da resolução cheia), dentro de uma peça. */
  readonly x: number;
  readonly y: number;
  /** A objetiva em que a estrutura se vê bem. */
  readonly magnification: number;
  /**
   * Todas as peças da estrutura na lâmina (todas as fibras, todos os
   * folículos…), de contornos/<lâmina>.json. Vazio: ainda sem contorno.
   */
  readonly pieces: readonly StructureRegion[];
  readonly method?: ContourMethod;
}

/** A peça que contém o ponto; sem nenhuma, a de centro mais próximo. */
export function pieceAt(
  pieces: readonly StructureRegion[],
  x: number,
  y: number,
): StructureRegion | undefined {
  const inside = pieces.find((p) => regionContains(p, x, y));
  if (inside) return inside;
  let best: StructureRegion | undefined;
  let bestD = Infinity;
  for (const p of pieces) {
    const b = regionBounds(p);
    if (!b) continue;
    const d = ((b.x0 + b.x1) / 2 - x) ** 2 + ((b.y0 + b.y1) / 2 - y) ** 2;
    if (d < bestD) [best, bestD] = [p, d];
  }
  return best;
}

/** O ponto cai em alguma peça (dentro da borda, fora dos furos). */
export function piecesContain(pieces: readonly StructureRegion[], x: number, y: number): boolean {
  return pieces.some((p) => regionContains(p, x, y));
}

/** Área de um anel (fórmula do laço), sempre positiva. */
function ringArea(ring: readonly (readonly [number, number])[]): number {
  let sum = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    sum += (ring[j]![0] + ring[i]![0]) * (ring[j]![1] - ring[i]![1]);
  }
  return Math.abs(sum) / 2;
}

/** Área de uma peça: a borda menos os furos, em px². */
export function pieceArea(piece: StructureRegion): number {
  const [outer, ...holes] = piece;
  if (!outer) return 0;
  return Math.max(0, ringArea(outer) - holes.reduce((n, h) => n + ringArea(h), 0));
}

/** Distância do ponto à peça: 0 dentro dela; fora, até a linha mais próxima (borda ou furo). */
export function distanceToPiece(piece: StructureRegion, x: number, y: number): number {
  if (regionContains(piece, x, y)) return 0;
  let best = Infinity;
  for (const ring of piece) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[j]!;
      const [bx, by] = ring[i]!;
      const dx = bx - ax;
      const dy = by - ay;
      const len = dx * dx + dy * dy;
      const t = len ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
      best = Math.min(best, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
    }
  }
  return best;
}

/**
 * A estrutura sob o dedo. Dentro de várias (a fibra dentro do fascículo), vale
 * a de menor peça: é a mais específica, e a grande continua alcançável fora
 * dela. Fora de todas, vale a mais próxima a até `tolerance` px da imagem —
 * o dedo é largo e a borda de uma camada fina é difícil de acertar.
 */
export function structureAt(
  structures: readonly Pick<SlideStructure, "id" | "pieces">[],
  x: number,
  y: number,
  tolerance = 0,
): { readonly id: string; readonly piece: StructureRegion } | null {
  let inside: { id: string; piece: StructureRegion; area: number } | null = null;
  let near: { id: string; piece: StructureRegion; d: number } | null = null;
  for (const s of structures) {
    for (const piece of s.pieces) {
      const box = regionBounds(piece);
      if (
        !box ||
        x < box.x0 - tolerance ||
        x > box.x1 + tolerance ||
        y < box.y0 - tolerance ||
        y > box.y1 + tolerance
      ) {
        continue;
      }
      if (regionContains(piece, x, y)) {
        const area = pieceArea(piece);
        if (!inside || area < inside.area) inside = { id: s.id, piece, area };
      } else if (!inside && tolerance > 0) {
        const d = distanceToPiece(piece, x, y);
        if (d <= tolerance && (!near || d < near.d)) near = { id: s.id, piece, d };
      }
    }
  }
  if (inside) return { id: inside.id, piece: inside.piece };
  return near ? { id: near.id, piece: near.piece } : null;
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
  /** De onde vem a imagem e o crédito que a licença pede. */
  readonly source: SlideSource;
  /** As estruturas marcadas (data/histologia/laminas e contornos). */
  readonly structures: readonly SlideStructure[];
}

/**
 * O campo do microscópio que mostra uma estrutura. Com contorno, centra na
 * peça do rótulo e diz o tamanho dela (o visor reduz o aumento para caber
 * inteira); sem contorno, centra no ponto da seta.
 */
export function structureField(
  slide: Pick<HistologySlide, "width" | "height">,
  structure: Pick<SlideStructure, "x" | "y" | "magnification" | "pieces">,
): {
  readonly x: number;
  readonly y: number;
  readonly magnification: number;
  readonly span?: { readonly w: number; readonly h: number };
} {
  const piece = pieceAt(structure.pieces, structure.x, structure.y);
  const box = piece ? regionBounds(piece) : null;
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
 * As objetivas. As lâminas do GTEx foram escaneadas a 0,49 µm/px, o
 * equivalente a uma objetiva de 20×: nela, 1 pixel da imagem = 1 pixel da
 * tela. As outras são frações ou múltiplos disso. Uma lâmina escaneada mais
 * fina (o esfregaço de sangue, a 0,25 µm/px) chega a 20× com menos zoom de
 * imagem — a ampliação sai da escala de cada lâmina.
 */
export const SCAN_MAGNIFICATION = 20;
export const GTEX_MPP = 0.4942;
export const OBJECTIVES = [4, 10, 20, 40] as const;

/**
 * Escala conhecida? As imagens estáticas (fotos de microscópio do Wikimedia
 * Commons) vêm sem a escala: mpp = 0. Nelas o zoom usa a escala do GTEx só
 * como referência interna, e o visor não mostra objetivas nem barra de escala.
 */
export function scaleKnown(mpp: number): boolean {
  return mpp > 0;
}

/** A objetiva equivalente a 1 pixel da imagem = 1 pixel da tela. */
export function scanMagnification(mpp: number = GTEX_MPP): number {
  return scaleKnown(mpp) ? SCAN_MAGNIFICATION * (GTEX_MPP / mpp) : SCAN_MAGNIFICATION;
}

/** As objetivas do revólver: a de imersão (100×) só onde há resolução para ela; nenhuma sem escala. */
export function objectivesFor(mpp: number = GTEX_MPP): readonly number[] {
  if (!scaleKnown(mpp)) return [];
  return scanMagnification(mpp) >= 35 ? [...OBJECTIVES, 100] : OBJECTIVES;
}

/** Pixels de tela por pixel de imagem para uma objetiva. */
export function imageZoomFor(magnification: number, mpp: number = GTEX_MPP): number {
  return magnification / scanMagnification(mpp);
}

/** A ampliação equivalente a um zoom de imagem. */
export function magnificationOf(imageZoom: number, mpp: number = GTEX_MPP): number {
  return imageZoom * scanMagnification(mpp);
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
 * A correção do modo prova: a pessoa tocou em (x, y) procurando `target`.
 * Certo se o toque cai numa peça dela, ou a até `tolerance` da borda — vale
 * mesmo que caia numa estrutura menor por cima (tocar numa fibra dentro do
 * fascículo é tocar no fascículo). `hit` diz o que havia ali, para o retorno.
 */
export function tapVerdict(
  target: Pick<SlideStructure, "id" | "pieces">,
  structures: readonly Pick<SlideStructure, "id" | "pieces">[],
  x: number,
  y: number,
  tolerance: number,
): { readonly ok: boolean; readonly hit: string | null } {
  const ok = target.pieces.some((p) => distanceToPiece(p, x, y) <= tolerance);
  const hit = ok ? target.id : (structureAt(structures, x, y, tolerance)?.id ?? null);
  return { ok, hit };
}

/**
 * O campo de uma pergunta do modo prova: perto da estrutura, mas não
 * centrado nela (centrar entregaria a resposta) e com metade do aumento,
 * para caberem as vizinhas. A pessoa pode mover e aproximar à vontade.
 */
export function examField(
  slide: Pick<HistologySlide, "width" | "height"> & { readonly mpp?: number },
  structure: Pick<SlideStructure, "x" | "y" | "magnification" | "pieces">,
  random: () => number = Math.random,
): { readonly x: number; readonly y: number; readonly magnification: number } {
  const piece = pieceAt(structure.pieces, structure.x, structure.y);
  const box = piece ? regionBounds(piece) : null;
  const cx = box ? (box.x0 + box.x1) / 2 : structure.x;
  const cy = box ? (box.y0 + box.y1) / 2 : structure.y;
  const magnification = Math.max(4, structure.magnification / 2);
  // Até ~1/4 do campo visível para o lado (o campo a 20× tem ~1000 px de imagem).
  const reach = (250 * scanMagnification(slide.mpp)) / magnification;
  const clamp = (v: number) => Math.min(0.97, Math.max(0.03, v));
  return {
    x: clamp((cx + (random() * 2 - 1) * reach) / slide.width),
    y: clamp((cy + (random() * 2 - 1) * reach) / slide.height),
    magnification,
  };
}

/** As estruturas que a pessoa errou da última vez que respondeu (o "refazer"). */
export function missedStructures(
  events: readonly { readonly ref: string; readonly ok: boolean }[],
  slug: string,
): Set<string> {
  const prefix = `histologia:${slug}:`;
  const last = new Map<string, boolean>();
  for (const e of events) if (e.ref.startsWith(prefix)) last.set(e.ref.slice(prefix.length), e.ok);
  return new Set([...last].filter(([, ok]) => !ok).map(([id]) => id));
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
