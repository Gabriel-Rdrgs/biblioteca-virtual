import { anatomyData, anatomyLandmarks, getStructure } from "@/lib/data/anatomia";
import { getSlide } from "@/lib/data/histologia";
import { practiceData } from "@/lib/data/pratica";
import { bankQuestions } from "@/lib/data/questions";
import { groupMuscles, MUSCLE_PLANS } from "@/lib/data/topicos/musculos";
import type { AnatomyData, LandmarkIndex } from "@/lib/domain/anatomy-types";
import type { PracticeData } from "@/lib/domain/practice";
import { resolveLink } from "@/lib/topic-links";
import { getModule, type ModuleView } from "./modules";
import { getTopic } from "./topics";

/**
 * A estação de prova prática de um módulo de MAC I, montada só com o que o
 * Atlas já tem — nenhuma pergunta nova é escrita aqui:
 *
 * - as estações do simulado (lib/data/pratica) dos temas do módulo;
 * - a identificação no corpo 3D, só com as estruturas do módulo (as acesas
 *   nos resumos e, nos módulos de músculos, todos os músculos das tabelas);
 * - as lâminas do módulo no modo prova ("ache a estrutura");
 * - as questões objetivas dos eixos do módulo.
 */

type Slide = NonNullable<ReturnType<typeof getSlide>>;

export interface ModuleStation {
  readonly module: ModuleView;
  readonly exam: Pick<PracticeData, "stations" | "figures"> & {
    readonly topics: readonly {
      readonly id: string;
      readonly title: string;
      readonly trap: string;
    }[];
  };
  readonly anatomy: { readonly data: AnatomyData; readonly landmarks: LandmarkIndex } | null;
  readonly slides: readonly Slide[];
  readonly questions: {
    readonly areaIds: readonly string[];
    readonly axisIds: readonly string[];
    readonly count: number;
  } | null;
}

/** Abaixo disto o quiz não tem alternativas erradas suficientes. */
const MIN_STRUCTURES = 4;

export function getModuleStation(id: string): ModuleStation | null {
  const mod = getModule(id);
  if (!mod?.station) return null;
  const topics = mod.topics.flatMap((t) => {
    const topic = t.planned ? undefined : getTopic(t.slug);
    return topic ? [topic] : [];
  });

  // 1. As estações do simulado dos temas do módulo.
  const practiceIds = new Set(topics.flatMap((t) => (t.practiceTopic ? [t.practiceTopic] : [])));
  const stations = practiceData.stations.filter((s) => practiceIds.has(s.topic));
  const figureIds = new Set(
    stations.flatMap((s) => [
      s.figure,
      ...s.questions.flatMap((q) => (q.figure ? [q.figure] : [])),
    ]),
  );
  const figures = Object.fromEntries(
    Object.entries(practiceData.figures).filter(([fid]) => figureIds.has(fid)),
  );
  const exam = {
    stations,
    figures,
    topics: practiceData.topics
      .filter((t) => practiceIds.has(t.id))
      .map((t) => ({ id: t.id, title: t.title, trap: t.traps[0] ?? "" })),
  };

  // 2. As estruturas do módulo no corpo 3D.
  const structureIds = new Set<string>();
  for (const topic of topics) {
    for (const block of topic.summary) {
      if (block.type === "corpo3d") block.structures.forEach((s) => structureIds.add(s.id));
    }
    const axis = topic.slug.startsWith("anatomia-") ? topic.slug.slice("anatomia-".length) : "";
    for (const group of MUSCLE_PLANS[axis]?.groups ?? []) {
      groupMuscles(group).forEach((m) => structureIds.add(m.id));
    }
  }
  const structures = [...structureIds].flatMap((sid) => {
    const s = getStructure(sid);
    return s && s.parts.length ? [s] : [];
  });
  const regions = new Set(structures.map((s) => s.region));
  const anatomy =
    structures.length >= MIN_STRUCTURES
      ? {
          data: {
            regions: anatomyData.regions.filter((r) => regions.has(r.id)),
            refs: anatomyData.refs,
            structures,
          },
          landmarks: Object.fromEntries(
            Object.entries(anatomyLandmarks).filter(([bone]) => structureIds.has(bone)),
          ),
        }
      : null;

  // 3. As lâminas dos temas de histologia.
  const slides = topics.flatMap((t) =>
    t.links.flatMap((link) => {
      if (link.kind !== "ferramenta" || link.tool !== "histologia") return [];
      const href = resolveLink(link)?.href;
      const slide = href?.startsWith("/histologia/")
        ? getSlide(href.slice("/histologia/".length))
        : undefined;
      return slide && slide.structures.some((s) => s.pieces.length) ? [slide] : [];
    }),
  );
  const uniqueSlides = slides.filter((s, i) => slides.findIndex((x) => x.slug === s.slug) === i);

  // 4. As questões objetivas dos eixos do módulo.
  const axes = topics.flatMap((t) => t.questionAxes);
  const available = bankQuestions.filter(
    (q) =>
      q.kind === "objetiva" && axes.some((a) => a.areaId === q.areaId && a.axisId === q.axisId),
  ).length;
  const questions = available
    ? {
        areaIds: [...new Set(axes.map((a) => a.areaId))],
        axisIds: axes.map((a) => a.axisId),
        count: Math.min(10, available),
      }
    : null;

  return { module: mod, exam, anatomy, slides: uniqueSlides, questions };
}
