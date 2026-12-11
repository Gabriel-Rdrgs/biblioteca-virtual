import { anatomyData } from "@/lib/data/anatomia";
import { nervesOfInnervation } from "@/lib/data/anatomia/nervos";
import { BODY_MOVEMENTS, JOINT_LABELS, type JointId } from "@/lib/domain/body-frames";
import { toSourceRefs } from "@/lib/domain/provenance";
import type { AnatomyStructure } from "@/lib/domain/anatomy-types";
import type { SummaryBlock, TopicLink } from "@/lib/domain/topic-types";

/**
 * A parte de músculos de cada módulo fica completa sem depender do módulo de
 * nervos: ação e inervação de cada músculo, o território de cada nervo e os
 * movimentos das articulações da região, com plano e eixo. Os módulos de
 * nervos aprofundam (trajeto, lesões), mas o essencial já está aqui.
 *
 * Nada é escrito de novo: a ação e a inervação vêm das fichas do atlas 3D
 * (MioLab, com Moore e Gray), os movimentos de lib/domain/body-frames (Moore,
 * com página). Mudou uma ficha, muda a tabela.
 */

interface MuscleGroup {
  readonly title: string;
  /** As regiões do atlas cujos músculos entram (todos). */
  readonly regions?: readonly string[];
  /** Ou só estes músculos, na ordem. */
  readonly ids?: readonly string[];
}

interface MusclePlan {
  readonly groups: readonly MuscleGroup[];
  /** As articulações cujos movimentos a região faz. */
  readonly joints: readonly JointId[];
  /** O tópico que aprofunda os nervos. */
  readonly deeper?: string;
}

/** Os músculos que prendem o membro superior ao tronco (Moore: toracoapendiculares). */
const TORACOAPENDICULARES = [
  "peitoral-maior",
  "peitoral-menor",
  "subclavio",
  "serratil-anterior",
  "trapezio",
  "latissimo-do-dorso",
  "levantador-da-escapula",
  "romboide-maior",
  "romboide-menor",
];

/** Eixo de anatomia → os músculos e as articulações da parte de músculos. */
export const MUSCLE_PLANS: Readonly<Record<string, MusclePlan>> = {
  miologia: {
    groups: [{ title: "Cabeça e pescoço", regions: ["cabeca-pescoco"] }],
    joints: ["cabeca"],
  },
  dorso: {
    groups: [
      {
        title: "Músculos próprios do dorso",
        ids: [
          "esplenio-da-cabeca",
          "esplenio-do-pescoco",
          "iliocostal",
          "longuissimo",
          "espinal-do-torax",
          "semiespinal",
          "multifido",
          "rotadores",
        ],
      },
      {
        title: "Do dorso ao membro superior e às costelas",
        ids: [
          "trapezio",
          "latissimo-do-dorso",
          "levantador-da-escapula",
          "romboide-maior",
          "romboide-menor",
          "serratil-posterior-superior",
          "serratil-posterior-inferior",
        ],
      },
    ],
    joints: ["cabeca"],
  },
  "parede-abdominal": {
    groups: [
      {
        title: "Parede anterolateral e posterior do abdome",
        ids: [
          "reto-do-abdome",
          "obliquo-externo-do-abdome",
          "obliquo-interno-do-abdome",
          "transverso-do-abdome",
          "quadrado-do-lombo",
        ],
      },
    ],
    joints: [],
  },
  "miologia-ms": {
    groups: [
      { title: "Do tronco ao membro superior", ids: TORACOAPENDICULARES },
      { title: "Ombro e braço", regions: ["ombro-braco"] },
      { title: "Antebraço e mão", regions: ["antebraco-mao"] },
    ],
    joints: ["ombro", "cotovelo", "antebraco"],
    deeper: "anatomia-plexo-braquial-nervos-ms",
  },
  "miologia-mi": {
    groups: [
      { title: "Quadril", regions: ["quadril-pelve"] },
      { title: "Coxa", regions: ["coxa"] },
      { title: "Perna e pé", regions: ["perna-pe"] },
    ],
    joints: ["quadril", "joelho", "tornozelo", "pe"],
    deeper: "anatomia-nervos-mi-plexo-lombossacral",
  },
};

/** De onde vêm as tabelas, para a linha de fonte do tópico. */
export const MUSCLE_SOURCE =
  "Ação e inervação: fichas do atlas 3D (MioLab, a partir de Moore e Gray); movimentos: Moore, cap. 1, com a página em cada trecho.";

const muscleById = new Map(
  anatomyData.structures.filter((s) => s.kind === "muscle").map((s) => [s.id, s]),
);

/** Os músculos de um grupo, só os que têm ficha. */
export function groupMuscles(group: MuscleGroup): AnatomyStructure[] {
  const list = group.ids
    ? group.ids.flatMap((id) => {
        const s = muscleById.get(id);
        return s ? [s] : [];
      })
    : anatomyData.structures.filter(
        (s) =>
          s.kind === "muscle" &&
          (group.regions ?? []).includes(s.region) &&
          // Os toracoapendiculares já têm grupo próprio no membro superior.
          !TORACOAPENDICULARES.includes(s.id),
      );
  return list.filter((s) => s.ficha);
}

const plain = (text: string) => text.replace(/\s+/g, " ").trim();

/** A seção "Ação, inervação e movimentos" de um eixo; vazia se o eixo não é de músculos. */
export function muscleSections(axisId: string): SummaryBlock[] {
  const plan = MUSCLE_PLANS[axisId];
  if (!plan) return [];
  const out: SummaryBlock[] = [{ type: "secao", title: "Ação e inervação de cada músculo" }];

  const territory = new Map<string, { name: string; muscles: string[] }>();
  for (const group of plan.groups) {
    const muscles = groupMuscles(group);
    if (!muscles.length) continue;
    out.push({
      type: "tabela",
      caption: group.title,
      head: ["Músculo", "Ação", "Inervação"],
      rows: muscles.map((m) => [
        `[${m.namePt}](musculo:${m.id})`,
        plain(m.ficha!.action),
        plain(m.ficha!.innervation),
      ]),
    });
    for (const m of muscles) {
      for (const nerve of nervesOfInnervation(m.ficha!.innervation)) {
        const entry = territory.get(nerve.id) ?? { name: nerve.name, muscles: [] };
        entry.muscles.push(m.namePt);
        territory.set(nerve.id, entry);
      }
    }
  }

  if (territory.size) {
    out.push(
      { type: "subsecao", title: "O território de cada nervo" },
      {
        type: "tabela",
        caption: "Os músculos que cada nervo comanda nesta região",
        head: ["Nervo", "Músculos"],
        rows: [...territory]
          .sort((a, b) => b[1].muscles.length - a[1].muscles.length)
          .map(([id, { name, muscles }]) => [`[${name}](nervo:${id})`, muscles.join(", ")]),
      },
    );
  }

  const movements = BODY_MOVEMENTS.filter((m) => plan.joints.includes(m.joint));
  if (movements.length) {
    out.push(
      { type: "secao", title: "Os movimentos da região" },
      {
        type: "tabela",
        caption: "Cada par de movimentos, com o plano e o eixo",
        head: ["Articulação", "Movimento", "Plano", "Eixo"],
        rows: movements.map((m) => [
          JOINT_LABELS[m.joint],
          `${m.decreasing} e ${m.increasing.toLowerCase()}`,
          m.plane ?? "o do próprio segmento",
          m.axisLabel,
        ]),
      },
    );
    const sources = toSourceRefs(movements.map((m) => m.source));
    if (sources.length) out.push({ type: "fontes", sources });
    out.push(
      ...movements.slice(0, 3).map((m): SummaryBlock => ({
        type: "ligacao",
        link: { kind: "ferramenta", tool: "anatomia-3d", ref: m.id },
      })),
    );
  }

  if (plan.deeper) {
    const link: TopicLink = {
      kind: "topico",
      slug: plan.deeper,
      why: "Para aprofundar: trajeto e lesões",
    };
    out.push({ type: "ligacao", link });
  }
  return out;
}
