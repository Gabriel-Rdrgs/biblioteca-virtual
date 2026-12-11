import { AREA_NAMES, AREA_ORDER, studyModules } from "@/lib/data/modulos";
import type { ModuleCover, StudyModule } from "@/lib/domain/module-types";
import { topicNeighbors, topicNumber } from "@/lib/domain/module-progress";
import type { FigureCredit } from "@/lib/domain/topic-types";
import type { DisciplineId } from "@/lib/domain/types";
import { getTopics } from "./topics";

/**
 * O lado de leitura dos módulos de estudo: cada módulo com os seus tópicos
 * já resolvidos e numerados, agrupados por área na ordem do aprendizado.
 *
 * Um tópico que nenhum módulo lista não some da tela: cai num módulo
 * "Outros" da sua área, no fim (e tests/modules.test.ts acusa).
 */

/** Um tópico dentro do módulo: o que o card e a lista precisam. */
export interface ModuleTopic {
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  readonly draft: boolean;
  /** "3.2". */
  readonly number: string;
  /** É um tema da prova prática (roteiro, estação). */
  readonly practice: boolean;
}

export interface ModuleView extends Omit<StudyModule, "topics"> {
  readonly topics: readonly ModuleTopic[];
  /** O módulo de sobra, para tópicos que ainda não ganharam lugar. */
  readonly leftover: boolean;
}

export interface ModuleTrack {
  /** O rótulo dos tópicos ("Parasito"). */
  readonly area: string;
  /** O nome por extenso ("Parasitologia"). */
  readonly name: string;
  readonly modules: readonly ModuleView[];
}

/** O crédito da arte gerada por código, para o rodapé. */
const ART_CREDIT: FigureCredit = {
  author: "Atlas da Turma XVI (arte gerada por código)",
  license: "Própria",
};

const areaRank = (area: string) => {
  const i = AREA_ORDER.indexOf(area);
  return i < 0 ? AREA_ORDER.length : i;
};

function build(disciplineId?: DisciplineId): ModuleView[] {
  const topics = getTopics(disciplineId);
  const bySlug = new Map(topics.map((t) => [t.slug, t]));
  const placed = new Set<string>();

  const views: ModuleView[] = studyModules
    .filter((m) => !disciplineId || m.disciplineId === disciplineId)
    .map(({ topics: slugs, ...rest }) => {
      const resolved = slugs.flatMap((slug) => {
        const t = bySlug.get(slug);
        return t ? [t] : [];
      });
      resolved.forEach((t) => placed.add(t.slug));
      return {
        ...rest,
        leftover: false,
        topics: resolved.map((t, i) => ({
          slug: t.slug,
          title: t.title,
          area: t.area,
          draft: Boolean(t.draft),
          number: topicNumber(rest.order, i),
          practice: Boolean(t.practiceTopic) && !t.questionAxes.length,
        })),
      };
    })
    .filter((m) => m.topics.length > 0);

  // Os que sobraram: um "Outros" por matéria e área, depois do último módulo.
  const orphans = topics.filter((t) => !placed.has(t.slug));
  const groups = new Map<string, typeof orphans>();
  for (const t of orphans) {
    const key = `${t.disciplineId}|${t.area}`;
    groups.set(key, [...(groups.get(key) ?? []), t]);
  }
  for (const [key, list] of groups) {
    const [discipline = "", area = ""] = key.split("|");
    const order =
      Math.max(
        0,
        ...views
          .filter((m) => m.disciplineId === discipline && m.area === area)
          .map((m) => m.order),
      ) + 1;
    views.push({
      id: `${discipline}-${area.toLowerCase()}-outros`,
      disciplineId: discipline,
      area,
      order,
      title: "Outros",
      subtitle: "Tópicos que ainda não ganharam módulo",
      goal: "Os tópicos novos desta área, até entrarem num módulo.",
      cover: { kind: "arte", motif: "metodologia", seed: order },
      leftover: true,
      topics: list.map((t, i) => ({
        slug: t.slug,
        title: t.title,
        area: t.area,
        draft: Boolean(t.draft),
        number: topicNumber(order, i),
        practice: Boolean(t.practiceTopic) && !t.questionAxes.length,
      })),
    });
  }

  return views.sort(
    (a, b) =>
      a.disciplineId.localeCompare(b.disciplineId) ||
      areaRank(a.area) - areaRank(b.area) ||
      a.order - b.order,
  );
}

let cache: ModuleView[] | null = null;
function all(): ModuleView[] {
  cache ??= build();
  return cache;
}

/** Os módulos de uma matéria (ou de todas), na ordem de estudo. */
export function getModules(disciplineId?: DisciplineId): readonly ModuleView[] {
  return all().filter((m) => !disciplineId || m.disciplineId === disciplineId);
}

export function getModule(id: string): ModuleView | undefined {
  return all().find((m) => m.id === id);
}

/** Os módulos de uma matéria agrupados por área, na ordem das áreas. */
export function getModuleTracks(disciplineId: DisciplineId): readonly ModuleTrack[] {
  const byArea = new Map<string, ModuleView[]>();
  for (const m of getModules(disciplineId)) byArea.set(m.area, [...(byArea.get(m.area) ?? []), m]);
  return [...byArea].map(([area, modules]) => ({ area, name: AREA_NAMES[area] ?? area, modules }));
}

/** Onde um tópico está: o módulo, o número e os vizinhos dentro dele. */
export interface TopicPlace {
  readonly module: ModuleView;
  readonly areaName: string;
  readonly number: string;
  readonly prev: ModuleTopic | null;
  readonly next: ModuleTopic | null;
}

export function getTopicPlace(slug: string): TopicPlace | null {
  for (const mod of all()) {
    const slugs = mod.topics.map((t) => t.slug);
    const place = topicNeighbors(slugs, slug);
    if (!place) continue;
    const find = (s: string | null) => (s ? (mod.topics.find((t) => t.slug === s) ?? null) : null);
    return {
      module: mod,
      areaName: AREA_NAMES[mod.area] ?? mod.area,
      number: topicNumber(mod.order, place.index),
      prev: find(place.prev),
      next: find(place.next),
    };
  }
  return null;
}

/** O endereço que abre um módulo na lista de tópicos. */
export function moduleHref(module: Pick<StudyModule, "id" | "disciplineId">): string {
  return `/topicos?materia=${module.disciplineId}#m-${module.id}`;
}

/** O crédito da capa: o da imagem, ou o da arte gerada. */
export function coverCredit(cover: ModuleCover): FigureCredit {
  return cover.kind === "imagem" ? cover.credit : ART_CREDIT;
}

/** Os créditos das capas, sem repetição, para o rodapé da página. */
export function moduleCredits(disciplineId?: DisciplineId): readonly FigureCredit[] {
  const seen = new Map<string, FigureCredit>();
  for (const m of getModules(disciplineId)) {
    const credit = coverCredit(m.cover);
    seen.set(`${credit.author}|${credit.license}`, credit);
  }
  return [...seen.values()];
}
