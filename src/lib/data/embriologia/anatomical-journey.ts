import type { ClinicalScenarioId } from "@/lib/data/embriologia/timelapse";

/**
 * Mapa anatômico de localização da jornada embrionária no sistema genital feminino.
 *
 * Referência: Moore, Persaud & Torchia — Embriologia Clínica (cap. 2 e 3);
 * Sadler — Langman Embriologia Médica (cap. 3).
 *
 * Sistema de coordenadas do mini-mapa SVG: viewBox `0 0 360 175`.
 * - Ovário esquerdo: (48, 118)
 * - Fímbrias: (52, 76)
 * - Infundíbulo: (72, 54)
 * - Ampola da tuba uterina (local da fecundação!): (118, 38)
 * - Istmo da tuba uterina (clivagem / mórula): (176, 56)
 * - Cavidade uterina (blastocisto livre): (234, 72)
 * - Endométrio da parede superior/posterior (implantação Dia 6–7): (256, 48)
 */

export type AnatomicalZoneId =
  | "ovario"
  | "fimbrias"
  | "infundibulo"
  | "ampola"
  | "istmo"
  | "cavidade-uterina"
  | "endometrio";

export interface AnatomicalZoneMeta {
  readonly id: AnatomicalZoneId;
  readonly label: string;
  readonly shortLabel: string;
  readonly x: number;
  readonly y: number;
  readonly jumpDay: number;
}

export const ANATOMICAL_ZONES: readonly AnatomicalZoneMeta[] = [
  { id: "ovario", label: "Ovário (folículo de Graaf)", shortLabel: "Ovário", x: 48, y: 118, jumpDay: 0 },
  { id: "fimbrias", label: "Fímbrias da tuba", shortLabel: "Fímbrias", x: 54, y: 74, jumpDay: 0.35 },
  { id: "infundibulo", label: "Infundíbulo tubário", shortLabel: "Infundíbulo", x: 74, y: 52, jumpDay: 0.55 },
  { id: "ampola", label: "Ampola da tuba uterina", shortLabel: "Ampola", x: 120, y: 38, jumpDay: 1.0 },
  { id: "istmo", label: "Istmo da tuba uterina", shortLabel: "Istmo", x: 178, y: 56, jumpDay: 2.6 },
  { id: "cavidade-uterina", label: "Cavidade uterina", shortLabel: "Útero", x: 234, y: 74, jumpDay: 4.8 },
  { id: "endometrio", label: "Endométrio (parede uterina)", shortLabel: "Endométrio", x: 256, y: 48, jumpDay: 6.8 },
] as const;

interface JourneyKeyframe {
  readonly day: number;
  readonly x: number;
  readonly y: number;
  readonly zoneId: AnatomicalZoneId;
  readonly where: string;
  readonly whenLabel: string;
  readonly what: string;
  readonly clinical?: string;
  /** Foco suave de câmera 3D [x, y, z] para acompanhar cada etapa sem saltos. */
  readonly cameraPos: readonly [number, number, number];
  /** Foco suave de enquadramento 2D (zoom relativo). */
  readonly zoom2d: number;
}

const JOURNEY_KEYFRAMES: readonly JourneyKeyframe[] = [
  {
    day: 0,
    x: 48,
    y: 114,
    zoneId: "ovario",
    where: "Ovário → Fímbrias da tuba uterina",
    whenLabel: "Dia 0 (Ovulação)",
    what: "Rompimento do folículo de Graaf e liberação do oócito II captado pelas fímbrias.",
    clinical: "O oócito II permanece viável por ~12–24 h após a ovulação (Moore, cap. 2).",
    cameraPos: [0.3, 1.3, 7.2],
    zoom2d: 0.96,
  },
  {
    day: 0.45,
    x: 68,
    y: 56,
    zoneId: "infundibulo",
    where: "Infundíbulo → Ampola da tuba uterina",
    whenLabel: "Dia 0,5",
    what: "Transporte ciliar do complexo cúmulo-oócito em direção à ampola tubária.",
    cameraPos: [0.25, 1.35, 6.9],
    zoom2d: 1.0,
  },
  {
    day: 1.0,
    x: 120,
    y: 38,
    zoneId: "ampola",
    where: "Ampola da tuba uterina",
    whenLabel: "Dia 1 (Fecundação)",
    what: "Encontro dos gametas, reação acrossômica/cortical e fusão dos pró-núcleos (zigoto).",
    clinical: "A ampola é o local fisiológico da fecundação — e também o sítio mais comum de gestação ectópica (~95%).",
    cameraPos: [0.15, 1.25, 6.5],
    zoom2d: 1.04,
  },
  {
    day: 2.3,
    x: 158,
    y: 48,
    zoneId: "istmo",
    where: "Ampola → Istmo da tuba uterina",
    whenLabel: "Dia 2 (Clivagem)",
    what: "Divisões mitóticas (2 → 4 → 8 blastômeros) dentro da zona pelúcida durante o trajeto tubário.",
    cameraPos: [0.2, 1.4, 6.7],
    zoom2d: 1.0,
  },
  {
    day: 3.5,
    x: 192,
    y: 62,
    zoneId: "istmo",
    where: "Istmo → entrada da cavidade uterina",
    whenLabel: "Dia 3–4 (Mórula)",
    what: "Compactação de 16 blastômeros (E-caderina) e entrada da mórula na cavidade uterina.",
    cameraPos: [0.25, 1.5, 6.8],
    zoom2d: 1.02,
  },
  {
    day: 5.0,
    x: 234,
    y: 74,
    zoneId: "cavidade-uterina",
    where: "Cavidade uterina (livre)",
    whenLabel: "Dia 5 (Blastocisto)",
    what: "Entrada de líquido uterino, formação da blastocele e eclosão da zona pelúcida.",
    cameraPos: [0.3, 1.55, 6.7],
    zoom2d: 1.04,
  },
  {
    day: 6.5,
    x: 256,
    y: 48,
    zoneId: "endometrio",
    where: "Endométrio (parede superior/posterior do útero)",
    whenLabel: "Dia 6–7 (Implantação)",
    what: "Adesão e invasão pelo sinciciotrofoblasto (secreção de β-hCG) no endométrio vascular.",
    clinical: "A implantação fisiológica ocorre na porção superior da parede posterior ou anterior do corpo uterino (Moore, cap. 3).",
    cameraPos: [0.4, 1.7, 7.0],
    zoom2d: 1.05,
  },
  {
    day: 11.5,
    x: 258,
    y: 44,
    zoneId: "endometrio",
    where: "Endométrio decidualizado (útero)",
    whenLabel: "2ª semana (Dias 8–14)",
    what: "Concepto totalmente imerso no endométrio; formação do disco bilaminar, âmnio, saco vitelino e córion.",
    cameraPos: [0.65, 2.0, 7.8],
    zoom2d: 1.06,
  },
  {
    day: 17.5,
    x: 258,
    y: 44,
    zoneId: "endometrio",
    where: "Saco gestacional intrauterino (endométrio)",
    whenLabel: "3ª semana (Dias 15–21)",
    what: "Gastrulação no interior da cavidade coriônica: linha primitiva e origem dos 3 folhetos germinativos.",
    cameraPos: [0.5, 2.9, 7.0],
    zoom2d: 1.04,
  },
  {
    day: 25.0,
    x: 258,
    y: 44,
    zoneId: "endometrio",
    where: "Saco gestacional intrauterino (endométrio)",
    whenLabel: "4ª semana (Dias 21–28)",
    what: "Neurulação, formação dos somitos e dobramento embrionário dentro da cavidade amniótica.",
    cameraPos: [0.4, 2.5, 7.3],
    zoom2d: 1.03,
  },
] as const;

export interface AnatomicalJourneyState {
  readonly x: number;
  readonly y: number;
  readonly zoneId: AnatomicalZoneId;
  readonly where: string;
  readonly when: string;
  readonly what: string;
  readonly clinical?: string;
  readonly isEctopicAlert: boolean;
  readonly progress01: number;
  readonly cameraPos: readonly [number, number, number];
  readonly zoom2d: number;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Calcula a posição exata do marcador no sistema genital feminino e a legenda contextual
 *  ("Onde | Quando | O que acontece") para qualquer dia em [0..28]. */
export function journeyStateAtDay(
  day: number,
  scenarioId: ClinicalScenarioId = "normal",
): AnatomicalJourneyState {
  const clamped = Math.max(0, Math.min(28, day));

  // Cenário clínico de gestação ectópica: o blastocisto fica retido e implanta na AMPOLA tubária!
  if (scenarioId === "ectopica" && clamped >= 3.5) {
    return {
      x: 120,
      y: 38,
      zoneId: "ampola",
      where: "ALERTA · Ampola da tuba uterina (implantação ectópica!)",
      when: `Dia ${Math.round(clamped)}`,
      what: "Atraso no transporte tubário faz o blastocisto eclodir e implantar na parede da tuba uterina.",
      clinical:
        "~95% das gestações ectópicas ocorrem na tuba uterina (principalmente na ampola), com risco de ruptura e hemorragia (Moore, cap. 3).",
      isEctopicAlert: true,
      progress01: 0.45,
      cameraPos: [0.2, 1.45, 6.6],
      zoom2d: 1.05,
    };
  }

  let k0 = JOURNEY_KEYFRAMES[0]!;
  let k1 = JOURNEY_KEYFRAMES[JOURNEY_KEYFRAMES.length - 1]!;
  for (let i = 0; i < JOURNEY_KEYFRAMES.length - 1; i++) {
    const a = JOURNEY_KEYFRAMES[i]!;
    const b = JOURNEY_KEYFRAMES[i + 1]!;
    if (clamped >= a.day && clamped <= b.day) {
      k0 = a;
      k1 = b;
      break;
    }
    if (clamped > b.day) {
      k0 = b;
      k1 = b;
    }
  }

  const span = Math.max(0.001, k1.day - k0.day);
  const t = k0 === k1 ? 0 : smooth((clamped - k0.day) / span);
  const active = t < 0.5 ? k0 : k1;

  return {
    x: lerp(k0.x, k1.x, t),
    y: lerp(k0.y, k1.y, t),
    zoneId: active.zoneId,
    where: active.where,
    when: clamped < 0.4 ? "Dia 0 (Ovulação)" : `Dia ${Math.round(clamped)} · ${active.whenLabel}`,
    what: active.what,
    clinical: active.clinical,
    isEctopicAlert: false,
    progress01: clamp01(clamped / 7.0),
    cameraPos: [
      lerp(k0.cameraPos[0], k1.cameraPos[0], t),
      lerp(k0.cameraPos[1], k1.cameraPos[1], t),
      lerp(k0.cameraPos[2], k1.cameraPos[2], t),
    ],
    zoom2d: lerp(k0.zoom2d, k1.zoom2d, t),
  };
}

/** Mapeia o progresso 0..6 da animação dedicada Mórula → Blastocisto (Dias 3 → 6)
 *  para o mini-mapa anatômico (Istmo da tuba → Cavidade uterina → proximidade do endométrio). */
export function journeyStateForMorulaStep(progress: number): AnatomicalJourneyState {
  const day = 3.2 + clamp01(progress / 6) * 2.8; // Dia 3,2 (mórula no istmo) → Dia 6,0 (blastocisto no útero)
  return journeyStateAtDay(day, "normal");
}
