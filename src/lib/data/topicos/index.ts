import { seedDecks } from "@/lib/data/flashcards";
import { practiceData } from "@/lib/data/pratica";
import { bankQuestions, questionAreas } from "@/lib/data/questions";
import type { PracticeTopic } from "@/lib/domain/practice";
import type { CardTip } from "@/lib/domain/flashcard-types";
import anatomyPoints from "./anatomia-pontos.json";
import type { SummaryBlock, StudyTopic, TopicLink } from "@/lib/domain/topic-types";

/**
 * Os tópicos de estudo, montados do que o Atlas já tem.
 *
 * Duas fontes hoje:
 *
 * 1. os temas da prova prática de MAC I (embriologia, histologia e
 *    anatomia de membros): já são resumos completos — esquema, os cinco
 *    pontos, a resposta modelo, as pegadinhas e as perguntas de revisão;
 * 2. os eixos do banco de questões com pontos-chave escritos pela turma: o
 *    resumo começa por eles e pelo "como a prova cobra" do eixo, e fica
 *    marcado como rascunho até ganhar o texto corrido. Nas outras matérias
 *    os pontos-chave são os do baralho curado do eixo; na anatomia, onde os
 *    cartões são só do Netter, vêm de anatomia-pontos.json (o texto dos
 *    antigos cartões de anatomia) e o passo dos cartões usa o Netter.
 *
 * As ligações que não dá para deduzir (que região do corpo 3D, que baralhos
 * do Netter) estão escritas à mão nas tabelas abaixo. Um tópico novo de
 * outra matéria entra aqui do mesmo jeito.
 */

/* ---------- ligações escritas à mão ---------- */

/** Eixo de anatomia → região do corpo 3D e baralhos do Netter. */
const ANATOMY_AXES: Record<string, { region?: string; netter: readonly string[] }> = {
  cranio: { region: "cabeca-pescoco", netter: ["netter-cabeca-pescoco-cranio"] },
  miologia: {
    region: "cabeca-pescoco",
    netter: ["netter-cabeca-pescoco-face-mastigacao", "netter-cabeca-pescoco-faringe-laringe-pescoco"],
  },
  coluna: { region: "dorso", netter: ["netter-dorso-coluna"] },
  dorso: { region: "dorso", netter: ["netter-dorso-musculos"] },
  "parede-abdominal": { region: "tronco", netter: ["netter-abdome-paredes"] },
  "assoalho-pelvico": { region: "quadril-pelve", netter: ["netter-pelve-ossos-perineo"] },
};

/** Tema da prova prática → regiões do 3D e baralhos do Netter. */
const PRACTICE_LINKS: Record<string, { regions: readonly string[]; netter: readonly string[] }> = {
  umero: { regions: ["ombro-braco"], netter: ["netter-membro-superior-ossos"] },
  radial: {
    regions: ["ombro-braco", "antebraco-mao"],
    netter: ["netter-membro-superior-nervos-vasos"],
  },
  biceps: {
    regions: ["ombro-braco"],
    netter: ["netter-membro-superior-ombro-braco", "netter-membro-superior-ossos"],
  },
  cotovelo: {
    regions: ["ombro-braco", "antebraco-mao"],
    netter: ["netter-membro-superior-antebraco", "netter-membro-superior-ossos"],
  },
  femur: { regions: ["coxa"], netter: ["netter-membro-inferior-ossos"] },
  joelho: {
    regions: ["coxa", "perna-pe"],
    netter: ["netter-membro-inferior-quadril-coxa", "netter-membro-inferior-ossos"],
  },
};

interface KeyPoint {
  readonly q: string;
  readonly a: string;
  readonly tip?: CardTip;
}

/** Pontos-chave escritos à parte (a anatomia, que não tem mais baralho curado). */
const POINTS = new Map(
  (
    anatomyPoints as unknown as readonly {
      areaId: string;
      axisId: string;
      source: string;
      points: readonly KeyPoint[];
    }[]
  ).map((p) => [`${p.areaId}/${p.axisId}`, p]),
);

const AREA_LABEL: Record<string, string> = {
  anatomia: "Anatomia",
  embriologia: "Embriologia",
  histologia: "Histologia",
};

const deckIds = new Set(seedDecks.map((d) => d.id));
const official = (slug: string) => `oficial:${slug}`;
const existing = (ids: readonly string[]) => ids.filter((id) => deckIds.has(id));

function plain(text: string): string {
  return text.replace(/\*\*/g, "").trim();
}

/* ---------- 1. os temas da prova prática ---------- */

function fromPractice(t: PracticeTopic): StudyTopic {
  const links = PRACTICE_LINKS[t.id];
  const decks = existing((links?.netter ?? []).map(official));
  const summary: SummaryBlock[] = [
    { type: "secao", title: "O esquema" },
    { type: "fluxo", steps: t.schema.split("\n").map((s) => s.trim()).filter(Boolean) },
    { type: "secao", title: "Os cinco pontos" },
    {
      type: "ficha",
      rows: [
        { label: "Identificação", text: t.five.identification },
        { label: "Localização", text: t.five.location },
        { label: "Função", text: t.five.function },
        { label: t.area === "embriologia" ? "Origem e derivados" : "Origem", text: t.five.origin },
        { label: "Correlação clínica", text: t.five.clinical },
      ],
    },
    { type: "destaque", tone: "memorize", title: "Para memorizar", text: t.memo },
    { type: "secao", title: "O que a prova pede" },
    { type: "lista", items: t.asks },
    { type: "destaque", tone: "prova", title: "Resposta modelo", text: t.model },
  ];
  if (t.traps.length) {
    summary.push({ type: "secao", title: "Pegadinhas" }, { type: "lista", items: t.traps });
  }
  if (t.review.length) {
    summary.push({ type: "secao", title: "Perguntas de revisão" }, { type: "perguntas", items: t.review });
  }
  summary.push({ type: "ligacao", link: { kind: "pratica", topicId: t.id } });

  const extra: TopicLink[] = [
    ...(links?.regions ?? []).map((regionId) => ({ kind: "corpo3d" as const, regionId })),
    ...(t.area === "histologia" || t.area === "embriologia"
      ? [{ kind: "ferramenta" as const, tool: t.area, ref: t.id }]
      : []),
  ];

  return {
    slug: `${t.area}-${t.id}`,
    disciplineId: "mac-1",
    area: AREA_LABEL[t.area] ?? t.area,
    title: t.title,
    lead: plain(t.five.identification),
    summary,
    decks,
    questionAxes: [],
    practiceTopic: t.id,
    links: [{ kind: "pratica", topicId: t.id }, ...decks.map((deckId) => ({ kind: "baralho" as const, deckId })), ...extra],
    sources: ["Roteiro da prova prática de MAC I (N2), escrito a partir do caso da prova"],
  };
}

/* ---------- 2. os eixos do banco com baralho curado ---------- */

const TIP_TONE: Record<string, "memorize" | "atencao" | "clinica" | "prova"> = {
  Atenção: "atencao",
  "Correlação clínica": "clinica",
  "Para memorizar": "memorize",
};

function fromAxes(): StudyTopic[] {
  const out: StudyTopic[] = [];
  for (const area of questionAreas) {
    for (const axis of area.axes) {
      const deck = seedDecks.find(
        (d) =>
          d.areaId === area.id &&
          d.cards.length > 0 &&
          d.cards.every((c) => c.kind === "texto" && c.axisId === axis.id),
      );
      const written = POINTS.get(`${area.id}/${axis.id}`);
      const keyPoints: readonly KeyPoint[] | undefined = written
        ? written.points
        : deck?.cards.flatMap((c) =>
            c.kind === "texto" ? [{ q: c.front, a: c.back, ...(c.tip ? { tip: c.tip } : {}) }] : [],
          );
      if (!keyPoints?.length) continue;
      const objetivas = bankQuestions.filter(
        (q) => q.areaId === area.id && q.axisId === axis.id && q.kind === "objetiva",
      ).length;
      const extra = area.id === "anatomia" ? ANATOMY_AXES[axis.id] : undefined;
      const decks = [...(deck ? [deck.id] : []), ...existing((extra?.netter ?? []).map(official))];

      const summary: SummaryBlock[] = [];
      if (axis.remedy) {
        summary.push({ type: "destaque", tone: "prova", title: "Como a prova cobra", text: axis.remedy });
      }
      summary.push(
        { type: "secao", title: "Pontos-chave" },
        { type: "perguntas", items: keyPoints.map((p) => ({ q: p.q, a: p.a })) },
      );
      const tips = keyPoints.flatMap((p) => (p.tip ? [p.tip] : []));
      if (tips.length) {
        summary.push({ type: "secao", title: "Não esqueça" });
        for (const tip of tips.slice(0, 6)) {
          summary.push({
            type: "destaque",
            tone: TIP_TONE[tip.label] ?? "prova",
            title: tip.label,
            text: tip.text,
          });
        }
      }
      if (decks[0]) summary.push({ type: "ligacao", link: { kind: "baralho", deckId: decks[0] } });
      if (objetivas > 0) {
        summary.push({ type: "ligacao", link: { kind: "questoes", areaId: area.id, axisId: axis.id } });
      }

      out.push({
        slug: `${area.id}-${axis.id}`,
        disciplineId: area.disciplineId,
        area: area.shortLabel,
        title: axis.label,
        lead: axis.remedy ? plain(axis.remedy) : `${axis.label}: o essencial para a prova.`,
        summary,
        decks,
        questionAxes: objetivas > 0 ? [{ areaId: area.id, axisId: axis.id }] : [],
        links: [
          ...decks.map((deckId) => ({ kind: "baralho" as const, deckId })),
          ...(objetivas > 0
            ? [{ kind: "questoes" as const, areaId: area.id, axisId: axis.id }]
            : []),
          ...(extra?.region ? [{ kind: "corpo3d" as const, regionId: extra.region }] : []),
        ],
        sources: [written?.source ?? deck?.sourceNote ?? area.sourceNote].filter(
          (x): x is string => Boolean(x),
        ),
        draft: true,
      });
    }
  }
  return out;
}

export const studyTopics: readonly StudyTopic[] = [
  ...practiceData.topics.map(fromPractice),
  ...fromAxes(),
];
