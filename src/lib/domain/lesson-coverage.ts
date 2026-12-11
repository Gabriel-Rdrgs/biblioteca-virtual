import type { SummaryBlock } from "./topic-types";

/**
 * A regra de imagens das aulas: anatomia se aprende vendo. Cada aula deve
 * ter ao menos uma imagem em cada seção espacial (`secao` com
 * `espacial: true`), seis imagens no total, um esquema próprio e o corpo 3D.
 * Conta como imagem: cada figura (`figura`, cada item de `figuras`) e cada
 * `esquema`; o `corpo3d` conta à parte, mas também cobre a sua seção.
 */
export const COVERAGE_TARGET = { images: 6, schemas: 1, bodies: 1 } as const;

export interface LessonCoverage {
  readonly images: number;
  readonly schemas: number;
  readonly bodies: number;
  /** Títulos das seções espaciais. */
  readonly spatialSections: readonly string[];
  /** Seções espaciais ainda sem nenhuma imagem. */
  readonly sectionsWithoutImage: readonly string[];
}

/** Conta as imagens dos blocos, entrando em cartões e colunas. */
export function lessonCoverage(blocks: readonly SummaryBlock[]): LessonCoverage {
  let images = 0;
  let schemas = 0;
  let bodies = 0;
  const spatial: string[] = [];
  const covered = new Set<string>();
  let current: string | null = null;

  const visual = () => {
    if (current) covered.add(current);
  };

  const walk = (list: readonly SummaryBlock[]) => {
    for (const block of list) {
      switch (block.type) {
        case "secao":
          current = block.espacial ? block.title : null;
          if (block.espacial) spatial.push(block.title);
          break;
        case "figura":
          images += 1;
          visual();
          break;
        case "figuras":
          images += block.items.length;
          if (block.items.length) visual();
          break;
        case "esquema":
          images += 1;
          schemas += 1;
          visual();
          break;
        case "corpo3d":
          if (block.structures.length) {
            bodies += 1;
            visual();
          }
          break;
        case "cartoes":
          for (const item of block.items) walk(item.blocks);
          break;
        case "colunas":
          for (const column of block.columns) walk(column);
          break;
        default:
          break;
      }
    }
  };
  walk(blocks);

  return {
    images,
    schemas,
    bodies,
    spatialSections: spatial,
    sectionsWithoutImage: spatial.filter((t) => !covered.has(t)),
  };
}

/** O que falta para a aula bater a meta, em frases curtas (vazio = cumpre). */
export function coverageGaps(c: LessonCoverage): string[] {
  const gaps: string[] = [];
  if (c.images < COVERAGE_TARGET.images) {
    gaps.push(`${c.images}/${COVERAGE_TARGET.images} imagens`);
  }
  if (c.schemas < COVERAGE_TARGET.schemas) gaps.push("sem esquema próprio");
  if (c.bodies < COVERAGE_TARGET.bodies) gaps.push("sem corpo 3D");
  for (const title of c.sectionsWithoutImage) gaps.push(`seção sem imagem: ${title}`);
  return gaps;
}
