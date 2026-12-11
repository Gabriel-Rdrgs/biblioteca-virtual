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
  /** Vazio nos previstos. */
  readonly area: string;
  readonly draft: boolean;
  /** "3.2". */
  readonly number: string;
  /** É um tema da prova prática (roteiro, estação). */
  readonly practice: boolean;
  /** Previsto pelo plano de ensino, ainda sem material nem página. */
  readonly planned: boolean;
}

export interface ModuleView extends Omit<StudyModule, "topics"> {
  readonly topics: readonly ModuleTopic[];
  /** O módulo de sobra, para tópicos que ainda não ganharam lugar. */
  readonly leftover: boolean;
  /** Fecha com uma estação de prova prática (só MAC I tem prova prática). */
  readonly station: boolean;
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

/**
 * As áreas da prova prática de MAC I (lib/domain/practice). A parasitologia
 * fica de fora enquanto não houver imagens próprias (ovos, larvas) para uma
 * estação; HA I tem prova prática, mas no formato OSCE, que é outra coisa.
 */
const STATION_AREAS: Readonly<Record<string, readonly string[]>> = {
  "mac-1": ["Anatomia", "Histologia", "Embriologia"],
};

const areaRank = (area: string) => {
  const i = AREA_ORDER.indexOf(area);
  return i < 0 ? AREA_ORDER.length : i;
};

type Topic = ReturnType<typeof getTopics>[number];

function row(t: Topic, number: string): ModuleTopic {
  return {
    slug: t.slug,
    title: t.title,
    area: t.area,
    draft: Boolean(t.draft),
    number,
    practice: Boolean(t.practiceTopic) && !t.questionAxes.length,
    planned: false,
  };
}

function build(): ModuleView[] {
  const topics = getTopics();
  const bySlug = new Map(topics.map((t) => [t.slug, t]));
  const placed = new Set<string>();

  const views: ModuleView[] = studyModules.map(({ topics: entries, ...rest }) => {
    // Um previsto cujo tópico já existe vira o tópico; um slug que não existe cai.
    const rows = entries.flatMap((entry): (Topic | { slug: string; title: string })[] => {
      const slug = typeof entry === "string" ? entry : entry.slug;
      const t = bySlug.get(slug);
      if (t) return [t];
      return typeof entry === "string" ? [] : [entry];
    });
    return {
      ...rest,
      leftover: false,
      station: (STATION_AREAS[rest.disciplineId] ?? []).includes(rest.area),
      topics: rows.map((r, i) => {
        const number = topicNumber(rest.order, i);
        if ("disciplineId" in r) {
          placed.add(r.slug);
          return row(r, number);
        }
        return {
          slug: r.slug,
          title: r.title,
          area: "",
          draft: false,
          number,
          practice: false,
          planned: true,
        };
      }),
    };
  });

  // Os que sobraram: um "Outros" por matéria e área, depois do último módulo.
  const orphans = topics.filter((t) => !placed.has(t.slug));
  const groups = new Map<string, Topic[]>();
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
      station: false,
      topics: list.map((t, i) => row(t, topicNumber(order, i))),
    });
  }

  return views
    .filter((m) => m.topics.length > 0)
    .sort(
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
    const own = mod.topics.find((t) => t.slug === slug && !t.planned);
    if (!own) continue;
    // Anterior e próximo só entre os que têm página: os previstos ficam de fora.
    const open = mod.topics.filter((t) => !t.planned);
    const place = topicNeighbors(
      open.map((t) => t.slug),
      slug,
    );
    const find = (s: string | null | undefined) =>
      s ? (open.find((t) => t.slug === s) ?? null) : null;
    return {
      module: mod,
      areaName: AREA_NAMES[mod.area] ?? mod.area,
      number: own.number,
      prev: find(place?.prev),
      next: find(place?.next),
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
