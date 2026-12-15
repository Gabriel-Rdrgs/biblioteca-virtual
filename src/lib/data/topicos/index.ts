import { getStructure } from "@/lib/data/anatomia";
import { seedDecks } from "@/lib/data/flashcards";
import { figureUrl, practiceData, TOPIC_ATLAS } from "@/lib/data/pratica";
import { bankQuestions, questionAreas } from "@/lib/data/questions";
import type { PracticeTopic } from "@/lib/domain/practice";
import { deckImageSrc, type CardTip, type FlashDeck } from "@/lib/domain/flashcard-types";
import anatomyPoints from "./anatomia-pontos.json";
import { getLesson } from "./aulas";
import { MUSCLE_PLANS, MUSCLE_SOURCE, muscleSections } from "./musculos";
import type { SummaryBlock, StudyTopic, TopicFigure, TopicLink } from "@/lib/domain/topic-types";
import { toSourceRefs, type ContentReview, type Provenance } from "@/lib/domain/provenance";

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

/**
 * Eixo de anatomia → região do corpo 3D, baralhos próprios (`decks`, com
 * imagens do atlas 3D — os que vão substituir o Netter) e baralhos do Netter.
 * Os próprios vêm primeiro: são eles o passo Cartões do tópico.
 */
const ANATOMY_AXES: Record<
  string,
  { region?: string; decks?: readonly string[]; netter: readonly string[] }
> = {
  referenciais: { decks: ["anatomia-referenciais"], netter: [] },
  "osteologia-geral": {
    decks: ["anatomia-osteologia"],
    netter: ["netter-membro-superior-ossos", "netter-membro-inferior-ossos"],
  },
  cranio: { region: "cabeca-pescoco", netter: ["netter-cabeca-pescoco-cranio"] },
  miologia: {
    region: "cabeca-pescoco",
    netter: ["netter-cabeca-pescoco-face-mastigacao", "netter-cabeca-pescoco-faringe-laringe-pescoco"],
  },
  coluna: { region: "dorso", netter: ["netter-dorso-coluna"] },
  dorso: { region: "dorso", netter: ["netter-dorso-musculos"] },
  "parede-abdominal": { region: "tronco", netter: ["netter-abdome-paredes"] },
  "assoalho-pelvico": { region: "quadril-pelve", netter: ["netter-pelve-ossos-perineo"] },
  // N2 de MAC I: artrologia e membros.
  "artrologia-geral": {
    netter: ["netter-membro-superior-ossos", "netter-membro-inferior-ossos"],
  },
  "esqueleto-ms": { region: "ombro-braco", netter: ["netter-membro-superior-ossos"] },
  "articulacoes-ms": { region: "ombro-braco", netter: ["netter-membro-superior-ossos"] },
  "miologia-ms": {
    region: "ombro-braco",
    netter: [
      "netter-membro-superior-ombro-braco",
      "netter-membro-superior-antebraco",
      "netter-membro-superior-mao",
    ],
  },
  "plexo-braquial-nervos-ms": {
    region: "ombro-braco",
    netter: ["netter-membro-superior-nervos-vasos"],
  },
  "irrigacao-ms": { region: "ombro-braco", netter: ["netter-membro-superior-nervos-vasos"] },
  "esqueleto-mi": { region: "coxa", netter: ["netter-membro-inferior-ossos"] },
  "articulacoes-mi": { region: "coxa", netter: ["netter-membro-inferior-ossos"] },
  "miologia-mi": {
    region: "coxa",
    netter: [
      "netter-membro-inferior-quadril-coxa",
      "netter-membro-inferior-perna",
      "netter-membro-inferior-pe",
    ],
  },
  "nervos-mi-plexo-lombossacral": {
    region: "quadril-pelve",
    netter: ["netter-membro-inferior-nervos-vasos"],
  },
  "pratica-articular": {
    netter: ["netter-membro-superior-ossos", "netter-membro-inferior-ossos"],
  },
};

/** Eixo de anatomia → fichas de nervos (/anatomia/nervo/…) na lateral do tópico. */
const ANATOMY_NERVES: Record<string, readonly string[]> = {
  "plexo-braquial-nervos-ms": ["axilar", "musculocutaneo", "radial", "mediano", "ulnar", "toracico-longo"],
  // Os nervos que andam com as artérias da aula.
  "irrigacao-ms": ["axilar", "radial", "ulnar", "mediano", "toracodorsal", "supraescapular"],
  "miologia-ms": ["musculocutaneo", "radial", "mediano", "ulnar"],
  "nervos-mi-plexo-lombossacral": [
    "femoral",
    "obturatorio",
    "gluteo-superior",
    "isquiatico",
    "tibial",
    "fibular-comum",
  ],
  "miologia-mi": ["femoral", "obturatorio", "gluteo-superior", "fibular-comum"],
};

/** Tema da prova prática → fichas de nervos. */
const PRACTICE_NERVES: Record<string, readonly string[]> = {
  radial: ["radial"],
  // Moore, Fraturas do úmero: colo cirúrgico, sulco, extremidade distal, epicôndilo medial.
  umero: ["axilar", "radial", "mediano", "ulnar"],
};

/**
 * Como os eixos da N2 aparecem no conteúdo da prova ("Anatomia: artrologia,
 * membro superior e membro inferior"): é por essas palavras que o plano até
 * a prova acha os tópicos.
 */
const ANATOMY_KEYWORDS: Record<string, readonly string[]> = {
  "artrologia-geral": ["artrologia", "articulações"],
  "esqueleto-ms": ["membro superior"],
  "articulacoes-ms": ["membro superior", "artrologia"],
  "miologia-ms": ["membro superior"],
  "plexo-braquial-nervos-ms": ["membro superior", "plexo braquial"],
  "irrigacao-ms": ["membro superior", "artéria axilar", "artéria braquial", "irrigação"],
  "esqueleto-mi": ["membro inferior"],
  "articulacoes-mi": ["membro inferior", "artrologia"],
  "miologia-mi": ["membro inferior"],
  "nervos-mi-plexo-lombossacral": ["membro inferior", "plexo lombossacral"],
  "pratica-articular": ["artrologia", "amplitude de movimento", "planos e eixos"],
};

/** Eixo de anatomia → estruturas acesas no corpo 3D dentro do resumo. */
const ANATOMY_3D: Record<string, readonly string[]> = {
  cranio: ["frontal", "parietal", "occipital", "temporal-osso", "esfenoide", "etmoide", "maxila", "mandibula"],
  miologia: [
    "masseter",
    "temporal",
    "orbicular-do-olho",
    "orbicular-da-boca",
    "occipitofrontal-ventre-frontal",
    "esternocleidomastoideo",
  ],
  coluna: [
    "vertebras-cervicais",
    "atlas",
    "axis",
    "vertebras-toracicas",
    "vertebras-lombares",
    "sacro",
    "discos-intervertebrais",
  ],
  dorso: ["trapezio", "latissimo-do-dorso", "romboide-maior", "romboide-menor", "levantador-da-escapula"],
  "parede-abdominal": [
    "reto-do-abdome",
    "obliquo-externo-do-abdome",
    "obliquo-interno-do-abdome",
    "transverso-do-abdome",
  ],
  // Um osso de cada forma (longo, curto, plano, irregular, sesamoide).
  "osteologia-geral": [
    "umero",
    "femur",
    "capitato",
    "calcaneo",
    "parietal",
    "esterno",
    "escapula",
    "vertebras-lombares",
    "maxila",
    "patela",
  ],
  "artrologia-geral": ["escapula", "umero", "osso-do-quadril", "femur"],
  "esqueleto-ms": ["clavicula", "escapula", "umero", "radio", "ulna", "escafoide", "capitato", "hamato"],
  "articulacoes-ms": [
    "escapula",
    "umero",
    "radio",
    "ulna",
    "supraespinal",
    "infraespinal",
    "redondo-menor",
    "subescapular",
  ],
  "miologia-ms": [
    "supraespinal",
    "infraespinal",
    "deltoide",
    "biceps-braquial",
    "braquial",
    "coracobraquial",
    "triceps-braquial",
    "braquiorradial",
    "abdutor-curto-do-polegar",
    "interosseos-dorsais-da-mao",
  ],
  // O que as artérias da aula irrigam (as figuras do Netter procuram por estes nomes).
  "irrigacao-ms": [
    "deltoide",
    "redondo-maior",
    "redondo-menor",
    "latissimo-do-dorso",
    "peitoral-menor",
    "triceps-braquial",
  ],
  // Um músculo de cada nervo: o 3D mostra o território motor.
  "plexo-braquial-nervos-ms": [
    "deltoide",
    "biceps-braquial",
    "triceps-braquial",
    "extensor-dos-dedos",
    "flexor-ulnar-do-carpo",
    "oponente-do-polegar",
    "interosseos-dorsais-da-mao",
  ],
  "esqueleto-mi": ["osso-do-quadril", "femur", "patela", "tibia", "fibula", "talus", "calcaneo"],
  "articulacoes-mi": ["osso-do-quadril", "femur", "patela", "tibia", "fibula", "talus"],
  "miologia-mi": [
    "reto-femoral",
    "vasto-lateral",
    "vasto-medial",
    "adutor-longo",
    "biceps-femoral",
    "semitendineo",
    "gluteo-medio",
    "tibial-anterior",
    "fibular-longo",
    "gastrocnemio",
    "soleo",
  ],
  "nervos-mi-plexo-lombossacral": [
    "reto-femoral",
    "adutor-longo",
    "gluteo-medio",
    "gluteo-maximo",
    "biceps-femoral",
    "tibial-anterior",
    "fibular-longo",
    "gastrocnemio",
  ],
  "pratica-articular": ["umero", "radio", "ulna", "femur", "tibia", "talus"],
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
  /** De onde veio (obrigatório no conteúdo novo: tests/anatomia-n2.test.ts). */
  readonly provenance?: readonly Provenance[];
}

/** Um eixo de pontos-chave escritos à parte, como está em anatomia-pontos.json. */
export interface WrittenPoints {
  readonly areaId: string;
  readonly axisId: string;
  readonly title: string;
  readonly source: string;
  /** Estado de revisão do eixo; "ok" desde a revisão de 05/12/2026. */
  readonly reviewStatus?: ContentReview;
  readonly points: readonly KeyPoint[];
}

export const writtenPoints = anatomyPoints as unknown as readonly WrittenPoints[];

/** Pontos-chave escritos à parte (a anatomia, que não tem mais baralho curado). */
const POINTS = new Map(writtenPoints.map((p) => [`${p.areaId}/${p.axisId}`, p]));

/** Como cada tema da prova prática aparece num texto ("membro superior"). */
/**
 * Tema da prova prática que ganhou tema próprio na histologia (lâmina, aula,
 * cartões e questões): o tópico da histologia absorve o da prática — leva as
 * palavras-chave e o passo das estações —, para não haver dois tópicos do
 * mesmo assunto.
 */
const PRACTICE_TO_HISTOLOGY: Record<string, string> = { nervo: "nervo-periferico" };
const HISTOLOGY_TO_PRACTICE: Record<string, string> = Object.fromEntries(
  Object.entries(PRACTICE_TO_HISTOLOGY).map(([practice, axis]) => [axis, practice]),
);

const PRACTICE_KEYWORDS: Record<string, readonly string[]> = {
  umero: ["membro superior", "braço", "artrologia"],
  radial: ["membro superior", "plexo braquial"],
  biceps: ["membro superior", "braço", "antebraço"],
  cotovelo: ["membro superior", "antebraço", "artrologia"],
  femur: ["membro inferior", "coxa", "artrologia"],
  joelho: ["membro inferior", "coxa", "artrologia"],
  compacto: ["ósseo"],
  esponjoso: ["ósseo"],
  denso: ["conjuntivo", "tendão"],
  nervo: ["nervoso"],
  gastr: ["gastrulação", "folhetos", "terceira semana", "primeiras semanas"],
  neuro: ["neurulação", "notocorda", "primeiras semanas"],
  extra: ["extraembrionárias", "anexos", "primeiras semanas"],
  ovario: ["gametogênese", "folículos", "ovogênese"],
  luteo: ["corpo lúteo", "implantação", "hcg", "primeiras semanas"],
};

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

/* ---------- as figuras e o corpo 3D de cada resumo ---------- */

function fold(text: string): string {
  return text
    .normalize("NFD")
    .split("")
    .filter((c) => c.charCodeAt(0) < 0x300 || c.charCodeAt(0) > 0x36f)
    .join("")
    .toLowerCase();
}

/** As estruturas do corpo 3D, com as peças do modelo; as que não existem caem. */
function body3d(ids: readonly string[]): SummaryBlock | null {
  const structures = ids.flatMap((id) => {
    const s = getStructure(id);
    return s && s.parts.length
      ? [{ id, label: s.namePt, keys: s.parts.map((k) => k.toLowerCase()) }]
      : [];
  });
  return structures.length ? { type: "corpo3d", structures } : null;
}

/**
 * Pranchas do Netter que mostram o assunto: as que citam no título uma das
 * palavras (o nome da estrutura); sem nenhuma, as primeiras do baralho.
 */
function netterFigures(deckIds: readonly string[], words: readonly string[], max = 3): TopicFigure[] {
  const decks = deckIds.flatMap((id) => seedDecks.filter((d) => d.id === id && d.slug.startsWith("netter-")));
  const plates = decks.flatMap((deck) =>
    deck.cards.flatMap((card) => (card.kind === "prancha" ? [{ deck, card }] : [])),
  );
  const wanted = words.map(fold).filter((w) => w.length >= 4);
  const hits = plates.filter(({ card }) => wanted.some((w) => fold(card.answer).includes(w)));
  const chosen = (hits.length ? hits : plates).slice(0, max);
  return chosen.flatMap(({ deck, card }) => {
    const image = deck.images.find((i) => i.id === card.imageId);
    return image
      ? [
          {
            src: deckImageSrc(image),
            width: image.width,
            height: image.height,
            caption: `Netter ${card.code} · ${card.answer}`,
          },
        ]
      : [];
  });
}

/** As figuras dos cartões de um baralho curado (Wikimedia Commons, com crédito). */
function deckFigures(deck: FlashDeck | undefined, max = 3): TopicFigure[] {
  if (!deck) return [];
  return deck.images.slice(0, max).map((image) => ({
    src: deckImageSrc(image),
    width: image.width,
    height: image.height,
    caption: image.caption ?? deck.title,
  }));
}

/** Esquemas, lâminas e fotos do modelo usados nas estações do tema. */
function practiceFigures(topicId: string, max = 3): TopicFigure[] {
  const ids = [
    ...practiceData.stations.filter((st) => st.topic === topicId).map((st) => st.figure),
    ...Object.entries(practiceData.figures)
      .filter(([, f]) => f.topics.includes(topicId))
      .map(([id]) => id),
  ];
  return [...new Set(ids)].slice(0, max).flatMap((id) => {
    const f = practiceData.figures[id];
    return f
      ? [{ src: figureUrl(f.file), width: f.width, height: f.height, caption: `${f.caption} · ${f.source}` }]
      : [];
  });
}

/* ---------- 1. os temas da prova prática ---------- */

function fromPractice(t: PracticeTopic): StudyTopic {
  const links = PRACTICE_LINKS[t.id];
  const decks = existing((links?.netter ?? []).map(official));
  const summary: SummaryBlock[] = [];
  summary.push(
    { type: "secao", title: "O esquema" },
    { type: "fluxo", steps: t.schema.split("\n").map((s) => s.trim()).filter(Boolean) },
  );
  const atlas = TOPIC_ATLAS[t.id] ?? [];
  const figures = [
    ...practiceFigures(t.id, 2),
    ...netterFigures(decks, [...atlas.map((a) => a.label), t.title], 2),
  ];
  if (figures.length) summary.push({ type: "figuras", items: figures });
  const model3d = body3d(atlas.map((a) => a.id));
  if (model3d) summary.push({ type: "secao", title: "No corpo 3D" }, model3d);
  summary.push(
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
  );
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
    ...(PRACTICE_NERVES[t.id] ?? []).map((nerveId) => ({ kind: "nervo" as const, nerveId })),
  ];

  return {
    slug: `${t.area}-${t.id}`,
    disciplineId: "mac-1",
    area: AREA_LABEL[t.area] ?? t.area,
    title: t.title,
    lead: plain(t.five.identification),
    keywords: PRACTICE_KEYWORDS[t.id] ?? [],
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

/**
 * O resumo-esqueleto de um eixo sem aula: o corpo 3D, as figuras, os
 * pontos-chave e as dicas. Fica marcado como rascunho.
 */
function skeleton(
  areaId: string,
  axisId: string,
  label: string,
  decks: readonly string[],
  deck: FlashDeck | undefined,
  keyPoints: readonly KeyPoint[],
): SummaryBlock[] {
  const out: SummaryBlock[] = [];
  const model3d = areaId === "anatomia" ? body3d(ANATOMY_3D[axisId] ?? []) : null;
  if (model3d) out.push({ type: "secao", title: "No corpo 3D" }, model3d);
  const figures =
    areaId === "anatomia"
      ? netterFigures(decks, [
          ...(ANATOMY_3D[axisId] ?? []).map((id) => getStructure(id)?.namePt ?? id),
          label,
        ])
      : deckFigures(deck);
  if (figures.length) out.push({ type: "figuras", items: figures });
  out.push(...keyPointBlocks("Pontos-chave", keyPoints));
  return out;
}

/**
 * Os pontos-chave como perguntas (com a fonte de cada um) e as dicas como
 * destaques. Servem ao esqueleto e, depois de uma aula, à revisão rápida:
 * na anatomia, onde não há baralho curado, são eles os cartões do eixo.
 */
function keyPointBlocks(title: string, keyPoints: readonly KeyPoint[]): SummaryBlock[] {
  const out: SummaryBlock[] = [
    { type: "secao", title },
    {
      type: "perguntas",
      items: keyPoints.map((p) => {
        const sources = toSourceRefs(p.provenance);
        return { q: p.q, a: p.a, ...(sources.length ? { sources } : {}) };
      }),
    },
  ];
  const tips = keyPoints.flatMap((p) => (p.tip ? [p.tip] : []));
  if (tips.length) {
    out.push({ type: "secao", title: "Não esqueça" });
    for (const tip of tips.slice(0, 6)) {
      out.push({
        type: "destaque",
        tone: TIP_TONE[tip.label] ?? "prova",
        title: tip.label,
        text: tip.text,
      });
    }
  }
  return out;
}

const LESSON_SOURCE: Record<string, string> = {
  anatomia: "Aula escrita a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed.; cada trecho traz as páginas.",
  histologia:
    "Aula escrita a partir de Gartner, Tratado de Histologia em Cores; cada trecho traz as páginas. Figuras: recortes das lâminas do GTEx (CC BY 4.0).",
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
      const lesson = getLesson(area.id, axis.id);
      const keyPoints: readonly KeyPoint[] | undefined = written
        ? written.points
        : deck?.cards.flatMap((c) =>
            c.kind === "texto" ? [{ q: c.front, a: c.back, ...(c.tip ? { tip: c.tip } : {}) }] : [],
          );
      if (!keyPoints?.length && !lesson) continue;
      const objetivas = bankQuestions.filter(
        (q) => q.areaId === area.id && q.axisId === axis.id && q.kind === "objetiva",
      ).length;
      const extra = area.id === "anatomia" ? ANATOMY_AXES[axis.id] : undefined;
      // Histologia: o tema é uma lâmina; herda o tema da prova prática que absorveu.
      const practice = area.id === "histologia" ? HISTOLOGY_TO_PRACTICE[axis.id] : undefined;
      const decks = [
        ...(deck ? [deck.id] : []),
        ...existing([...(extra?.decks ?? []), ...(extra?.netter ?? [])].map(official)),
      ];

      const summary: SummaryBlock[] = [];
      if (lesson) {
        // A aula substitui o esqueleto: explicação, figuras do Netter no fim e
        // o caminho para os vizinhos.
        summary.push(...lesson.blocks);
        // Pontos-chave escritos à parte continuam valendo: viram a revisão
        // rápida depois da aula (e entram no quiz do tópico).
        if (written?.points.length) summary.push(...keyPointBlocks("Revisão rápida", written.points));
        if (axis.remedy) {
          summary.push({ type: "destaque", tone: "prova", title: "Como a prova cobra", text: axis.remedy });
        }
        const lessonFigures = netterFigures(
          existing((extra?.netter ?? []).map(official)),
          (ANATOMY_3D[axis.id] ?? []).map((id) => getStructure(id)?.namePt ?? id),
        );
        if (lessonFigures.length) {
          summary.push({ type: "secao", title: "No atlas do Netter" }, { type: "figuras", items: lessonFigures });
        }
        summary.push({ type: "secao", title: "Continue por aqui" });
        for (const link of lesson.next) summary.push({ type: "ligacao", link });
      } else if (keyPoints?.length) {
        if (axis.remedy) {
          summary.push({ type: "destaque", tone: "prova", title: "Como a prova cobra", text: axis.remedy });
        }
        summary.push(...skeleton(area.id, axis.id, axis.label, decks, deck, keyPoints));
      }
      // Músculos: ação, inervação e movimentos, para o módulo ficar completo.
      if (area.id === "anatomia") summary.push(...muscleSections(axis.id));
      if (decks[0]) summary.push({ type: "ligacao", link: { kind: "baralho", deckId: decks[0] } });
      if (objetivas > 0) {
        summary.push({ type: "ligacao", link: { kind: "questoes", areaId: area.id, axisId: axis.id } });
      }

      out.push({
        slug: `${area.id}-${axis.id}`,
        disciplineId: area.disciplineId,
        area: area.shortLabel,
        title: axis.label,
        lead: lesson
          ? lesson.lead
          : axis.remedy
            ? plain(axis.remedy)
            : `${axis.label}: o essencial para a prova.`,
        ...(area.id === "anatomia" && ANATOMY_KEYWORDS[axis.id]
          ? { keywords: ANATOMY_KEYWORDS[axis.id] }
          : {}),
        ...(practice ? { keywords: PRACTICE_KEYWORDS[practice] ?? [], practiceTopic: practice } : {}),
        summary,
        decks,
        questionAxes: objetivas > 0 ? [{ areaId: area.id, axisId: axis.id }] : [],
        links: [
          ...decks.map((deckId) => ({ kind: "baralho" as const, deckId })),
          ...(objetivas > 0
            ? [{ kind: "questoes" as const, areaId: area.id, axisId: axis.id }]
            : []),
          ...(extra?.region ? [{ kind: "corpo3d" as const, regionId: extra.region }] : []),
          ...(area.id === "anatomia" ? (ANATOMY_NERVES[axis.id] ?? []) : []).map((nerveId) => ({
            kind: "nervo" as const,
            nerveId,
          })),
          ...(area.id === "histologia"
            ? [
                { kind: "ferramenta" as const, tool: "histologia", ref: axis.id },
                ...(practice ? [{ kind: "pratica" as const, topicId: practice }] : []),
                ...(practice ? (PRACTICE_NERVES[practice] ?? []) : []).map((nerveId) => ({
                  kind: "nervo" as const,
                  nerveId,
                })),
              ]
            : []),
          ...(lesson?.next ?? []),
        ],
        sources: [
          ...(lesson
            ? [LESSON_SOURCE[area.id] ?? "Aula escrita a partir da bibliografia da unidade; cada trecho traz as páginas."]
            : [written?.source ?? deck?.sourceNote ?? area.sourceNote].filter(
                (x): x is string => Boolean(x),
              )),
          ...(area.id === "anatomia" && MUSCLE_PLANS[axis.id] ? [MUSCLE_SOURCE] : []),
        ],
        ...(lesson ? {} : { draft: true }),
        ...(lesson
          ? { review: lesson.reviewStatus }
          : written?.reviewStatus
            ? { review: written.reviewStatus }
            : {}),
      });
    }
  }
  return out;
}

export const studyTopics: readonly StudyTopic[] = [
  ...practiceData.topics
    .filter((t) => !(t.area === "histologia" && PRACTICE_TO_HISTOLOGY[t.id]))
    .map(fromPractice),
  ...fromAxes(),
];
