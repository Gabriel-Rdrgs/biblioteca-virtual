/**
 * Planos, eixos e movimentos do corpo, para o atlas 3D.
 *
 * É o catálogo do modo "Planos e movimentos" do atlas: cada plano com o que
 * ele separa, cada eixo com a sua direção e cada par de movimentos com o
 * plano e o eixo em que acontece, as peças do esqueleto que se movem e a
 * articulação em volta da qual giram. Os textos saem do Moore, cap. 1
 * (Termos de movimento, PDF p. 40, 42 e 43), e trazem a página.
 *
 * O modelo 3D (Z-Anatomy) está na posição anatômica, com Y para cima, a
 * frente em +Z e o lado **esquerdo** do corpo em +X. Os movimentos dos
 * membros são mostrados no lado esquerdo. O sinal dos ângulos segue a regra
 * da mão direita em torno do eixo (como o three.js): `rotateAbout` é a mesma
 * conta, pura, para os testes conferirem que a flexão vai mesmo para a frente
 * e a do joelho, para trás.
 *
 * Tudo aqui é esquemático: o segmento gira inteiro, rígido, em volta de um
 * ponto calculado das próprias peças (`slabCentroid`). Basta para ver plano,
 * eixo e sentido; não é cinemática articular.
 */

import type { Provenance } from "./provenance";

export type Vec3 = readonly [number, number, number];

export type PlaneId = "mediano" | "sagital" | "frontal" | "transverso";
export type AxisId = "laterolateral" | "anteroposterior" | "longitudinal";

export interface BodyPlane {
  readonly id: PlaneId;
  readonly label: string;
  /** Outros nomes: "coronal", "axial". */
  readonly alias?: string;
  /** O que o plano separa. */
  readonly separates: string;
  /** A normal do plano, no espaço do modelo. */
  readonly normal: Vec3;
  /** Onde o plano corta o corpo, na coordenada da normal (m); null = no centro do corpo. */
  readonly at: number | null;
  /** Cor do plano no 3D e no chip (dado, como a cor de um baralho). */
  readonly color: string;
  readonly text: string;
}

export interface BodyAxis {
  readonly id: AxisId;
  readonly label: string;
  readonly alias?: string;
  readonly direction: Vec3;
  readonly color: string;
  /** O plano em que giram os movimentos em torno deste eixo. */
  readonly plane: PlaneId;
  readonly text: string;
}

const moore = (section: string, page: number, locator?: string): Provenance => ({
  book: "moore-anatomia-clinica",
  chapter: "1",
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const FRAME_SOURCES = {
  planos: moore("Terminologia anatômica — Planos anatômicos", 37, "Figura 1.2"),
  movimentos: moore("Terminologia anatômica — Termos de movimento", 40, "Figura 1.5"),
  polegar: moore("Terminologia anatômica — Termos de movimento", 42, "Figura 1.5F"),
  especiais: moore("Terminologia anatômica — Termos de movimento", 43, "Figura 1.5"),
} as const;

export const BODY_PLANES: readonly BodyPlane[] = [
  {
    id: "mediano",
    label: "Plano mediano",
    alias: "sagital mediano",
    separates: "metades direita e esquerda",
    normal: [1, 0, 0],
    at: 0,
    color: "#e5484d",
    text: 'Vertical e anteroposterior, pela linha média da cabeça, do pescoço e do tronco. "Linha mediana" é só onde ele toca a pele.',
  },
  {
    id: "sagital",
    label: "Plano sagital",
    alias: "paramediano, se perto do mediano",
    separates: "partes direita e esquerda, desiguais",
    normal: [1, 0, 0],
    at: 0.1,
    color: "#f5a524",
    text: 'Qualquer plano vertical paralelo ao mediano — por isso "parassagital" é redundante. Este passa pelo membro inferior esquerdo.',
  },
  {
    id: "frontal",
    label: "Plano frontal",
    alias: "coronal",
    separates: "partes anterior e posterior",
    normal: [0, 0, 1],
    at: null,
    color: "#3e8bff",
    text: "Vertical, em ângulo reto com o mediano. Nas imagens, os cortes coronais.",
  },
  {
    id: "transverso",
    label: "Plano transverso",
    alias: "axial, transaxial",
    separates: "partes superior e inferior",
    normal: [0, 1, 0],
    at: 1.03,
    color: "#30c27c",
    text: "Horizontal, em ângulo reto com o mediano e o frontal. Há infinitos: este passa perto do umbigo — sempre se diz por onde passa.",
  },
];

export const BODY_AXES: readonly BodyAxis[] = [
  {
    id: "laterolateral",
    label: "Eixo laterolateral",
    alias: "transverso",
    direction: [1, 0, 0],
    color: "#e5484d",
    plane: "sagital",
    text: "Atravessa o corpo de um lado ao outro. Em torno dele, no plano sagital: flexão e extensão.",
  },
  {
    id: "anteroposterior",
    label: "Eixo anteroposterior",
    alias: "sagital",
    direction: [0, 0, 1],
    color: "#3e8bff",
    plane: "frontal",
    text: "Vai da frente para trás. Em torno dele, no plano frontal: abdução, adução e flexão lateral.",
  },
  {
    id: "longitudinal",
    label: "Eixo longitudinal",
    alias: "vertical",
    direction: [0, 1, 0],
    color: "#30c27c",
    plane: "transverso",
    text: "Ao longo do corpo ou da parte. Em torno dele, no plano transverso: as rotações.",
  },
];

/* ------------------------------------------------------------ segmentos */

export type SegmentId =
  "braco" | "antebraco" | "radio" | "mao" | "coxa" | "perna" | "pe" | "cabeca";

/**
 * As peças do esqueleto de cada segmento, pelo nome da malha do Z-Anatomy
 * (sem lado, minúsculo: `meshKey`). A ulna fica fora de "radio": na pronação
 * só o rádio e a mão giram.
 */
export const SEGMENTS: Readonly<Record<SegmentId, RegExp>> = {
  braco: /^humerus$/,
  antebraco: /^(radius|ulna)$/,
  radio: /^radius$/,
  mao: /^((scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate) bone|.* metacarpal bone|.* phalanx of .* finger of hand)$/,
  coxa: /^(femur|patella)$/,
  perna: /^(tibia|fibula)$/,
  pe: /^(talus|calcaneus|navicular bone|cuboid bone|.* cuneiform bone|.* metatarsal bone|.* phalanx of .* finger of foot|sesamoid bones of foot)$/,
  cabeca:
    /^(frontal bone|parietal bone|occipital bone|temporal bone|sphenoid bone|ethmoid bone|nasal bone|lacrimal bone|maxilla|zygomatic bone|palatine bone|vomer|inferior nasal concha bone|mandible|sinus of .*|(upper|lower) .*(incisor|canine|premolar|molar).*|malleus|incus|stapes|cornea|sclera|helix|antihelix|crura of antihelix|tragus|antitragus|intertragic incisure|concha of auricle|cavity of concha|cymba conchae|scapha|triangular fossa|lobule of auricle|apex of auricle|major alar cartilage|nasal septal cartilage|lateral process of nasal septal cartilage)$/,
};

export function inSegments(key: string, segments: readonly SegmentId[]): boolean {
  return segments.some((s) => SEGMENTS[s].test(key));
}

/* ------------------------------------------------------- pivôs e eixos */

/**
 * Um ponto tirado das próprias peças: o centro dos vértices de uma ponta do
 * osso (a "fatia" de `depth` metros no alto ou embaixo), opcionalmente só da
 * metade medial — a cabeça do fêmur, e não o trocânter maior.
 */
export interface PivotSpec {
  readonly keys: readonly string[];
  readonly end: "top" | "bottom" | "center";
  readonly depth: number;
  readonly half?: "medial" | "lateral";
  readonly offset?: Vec3;
}

/** O eixo do movimento: um eixo do corpo ou uma reta entre dois pontos (o do antebraço). */
export type RotationAxis =
  | { readonly kind: "body"; readonly axis: AxisId }
  | { readonly kind: "line"; readonly from: PivotSpec; readonly to: PivotSpec };

/** O centro de uma ponta do osso. Os pontos já vêm no espaço do modelo, lado esquerdo. */
export function slabCentroid(points: readonly Vec3[], spec: PivotSpec): Vec3 | null {
  if (points.length === 0) return null;
  let slab: readonly Vec3[] = points;
  if (spec.end !== "center") {
    const ys = points.map((p) => p[1]);
    const edge = spec.end === "top" ? Math.max(...ys) : Math.min(...ys);
    slab = points.filter((p) =>
      spec.end === "top" ? p[1] >= edge - spec.depth : p[1] <= edge + spec.depth,
    );
  }
  if (spec.half) {
    // No lado esquerdo (+X), medial é o x menor.
    const xs = [...slab.map((p) => p[0])].sort((a, b) => a - b);
    const mid = xs[Math.floor(xs.length / 2)] ?? 0;
    slab = slab.filter((p) => (spec.half === "medial" ? p[0] <= mid : p[0] >= mid));
  }
  if (slab.length === 0) return null;
  const sum = slab.reduce<[number, number, number]>(
    (acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]],
    [0, 0, 0],
  );
  const o = spec.offset ?? [0, 0, 0];
  return [sum[0] / slab.length + o[0], sum[1] / slab.length + o[1], sum[2] / slab.length + o[2]];
}

export function axisDirection(id: AxisId): Vec3 {
  return BODY_AXES.find((a) => a.id === id)?.direction ?? [1, 0, 0];
}

/** Gira um ponto em volta de um eixo (unitário) que passa pelo pivô — Rodrigues, mão direita. */
export function rotateAbout(point: Vec3, pivot: Vec3, axis: Vec3, degrees: number): Vec3 {
  const len = Math.hypot(axis[0], axis[1], axis[2]) || 1;
  const k: Vec3 = [axis[0] / len, axis[1] / len, axis[2] / len];
  const v: Vec3 = [point[0] - pivot[0], point[1] - pivot[1], point[2] - pivot[2]];
  const t = (degrees * Math.PI) / 180;
  const c = Math.cos(t);
  const s = Math.sin(t);
  const dot = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
  const cross: Vec3 = [
    k[1] * v[2] - k[2] * v[1],
    k[2] * v[0] - k[0] * v[2],
    k[0] * v[1] - k[1] * v[0],
  ];
  return [
    pivot[0] + v[0] * c + cross[0] * s + k[0] * dot * (1 - c),
    pivot[1] + v[1] * c + cross[1] * s + k[1] * dot * (1 - c),
    pivot[2] + v[2] * c + cross[2] * s + k[2] * dot * (1 - c),
  ];
}

/* ----------------------------------------------------------- movimentos */

export type JointId =
  "ombro" | "cotovelo" | "antebraco" | "quadril" | "joelho" | "tornozelo" | "pe" | "cabeca";

export const JOINT_LABELS: Readonly<Record<JointId, string>> = {
  ombro: "Ombro",
  cotovelo: "Cotovelo",
  antebraco: "Antebraço",
  quadril: "Quadril",
  joelho: "Joelho",
  tornozelo: "Tornozelo",
  pe: "Pé",
  cabeca: "Cabeça e pescoço",
};

/** Uma pose fixa antes do movimento (o cotovelo fletido para ver a rotação do ombro). */
export interface MotionPose {
  readonly segments: readonly SegmentId[];
  readonly pivot: PivotSpec;
  readonly rotation: RotationAxis;
  readonly angle: number;
}

/**
 * Um par de movimentos antagônicos (o Moore os estuda assim): o segmento vai
 * de `range[0]` a `range[1]` graus, passando pela posição anatômica (0). Enquanto o
 * ângulo diminui, o nome é `decreasing`; enquanto aumenta, `increasing`.
 */
export interface BodyMovement {
  readonly id: string;
  readonly joint: JointId;
  /** "Flexão e extensão". */
  readonly label: string;
  readonly decreasing: string;
  readonly increasing: string;
  /** O plano do movimento; null quando o eixo é o do próprio segmento. */
  readonly plane: PlaneId | null;
  /** O eixo, em palavras: "laterolateral", "longitudinal do úmero". */
  readonly axisLabel: string;
  readonly segments: readonly SegmentId[];
  readonly pivot: PivotSpec;
  readonly rotation: RotationAxis;
  readonly range: readonly [number, number];
  readonly pose?: MotionPose;
  /** De onde olhar. */
  readonly view: "front" | "left" | "back" | "perspective";
  readonly text: string;
  /** A armadilha de prova, quando há. */
  readonly trap?: string;
  readonly source: Provenance;
}

const OMBRO: PivotSpec = { keys: ["humerus"], end: "top", depth: 0.035, half: "medial" };
const COTOVELO: PivotSpec = { keys: ["humerus"], end: "bottom", depth: 0.02, offset: [0, 0.01, 0] };
const QUADRIL: PivotSpec = { keys: ["femur"], end: "top", depth: 0.05, half: "medial" };
const JOELHO: PivotSpec = { keys: ["femur"], end: "bottom", depth: 0.03, offset: [0, 0.015, 0] };
const TORNOZELO: PivotSpec = { keys: ["talus"], end: "top", depth: 0.015 };
const ATLAS: PivotSpec = { keys: ["atlas (c1)"], end: "top", depth: 0.01 };

const X = { kind: "body", axis: "laterolateral" } as const;
const Z = { kind: "body", axis: "anteroposterior" } as const;
const Y = { kind: "body", axis: "longitudinal" } as const;

export const BODY_MOVEMENTS: readonly BodyMovement[] = [
  {
    id: "ombro-flexao-extensao",
    joint: "ombro",
    label: "Flexão e extensão",
    decreasing: "Flexão",
    increasing: "Extensão",
    plane: "sagital",
    axisLabel: "laterolateral (transverso)",
    segments: ["braco", "antebraco", "mao"],
    pivot: OMBRO,
    rotation: X,
    range: [-90, 40],
    view: "left",
    text: "No plano sagital, em torno de um eixo laterolateral. Acima do joelho, a flexão leva o segmento para a frente; a extensão, para trás.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "ombro-abducao-aducao",
    joint: "ombro",
    label: "Abdução e adução",
    decreasing: "Adução",
    increasing: "Abdução",
    plane: "frontal",
    axisLabel: "anteroposterior",
    segments: ["braco", "antebraco", "mao"],
    pivot: OMBRO,
    rotation: Z,
    range: [0, 90],
    view: "front",
    text: "No plano frontal, em torno de um eixo anteroposterior: abdução afasta do plano mediano; adução aproxima.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "ombro-rotacao",
    joint: "ombro",
    label: "Rotação medial e lateral",
    decreasing: "Rotação lateral",
    increasing: "Rotação medial",
    plane: null,
    axisLabel: "longitudinal do úmero",
    segments: ["braco", "antebraco", "mao"],
    pivot: OMBRO,
    rotation: { kind: "line", from: OMBRO, to: COTOVELO },
    range: [-45, 70],
    pose: { segments: ["antebraco", "mao"], pivot: COTOVELO, rotation: X, angle: -90 },
    view: "front",
    text: "Em torno do eixo longitudinal do úmero. Na medial (interna), a face anterior do braço gira em direção ao plano mediano; na lateral (externa), para longe dele. O cotovelo fletido deixa a rotação à vista.",
    source: FRAME_SOURCES.especiais,
  },
  {
    id: "cotovelo-flexao-extensao",
    joint: "cotovelo",
    label: "Flexão e extensão",
    decreasing: "Flexão",
    increasing: "Extensão",
    plane: "sagital",
    axisLabel: "laterolateral (transverso)",
    segments: ["antebraco", "mao"],
    pivot: COTOVELO,
    rotation: X,
    range: [-135, 0],
    view: "left",
    text: "Flexão diminui o ângulo entre braço e antebraço; extensão aumenta (retifica). Plano sagital, eixo laterolateral.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "antebraco-pronacao-supinacao",
    joint: "antebraco",
    label: "Pronação e supinação",
    decreasing: "Supinação",
    increasing: "Pronação",
    plane: null,
    axisLabel: "da cabeça do rádio à cabeça da ulna",
    segments: ["radio", "mao"],
    pivot: { keys: ["radius"], end: "top", depth: 0.015 },
    rotation: {
      kind: "line",
      from: { keys: ["radius"], end: "top", depth: 0.015 },
      to: { keys: ["ulna"], end: "bottom", depth: 0.015 },
    },
    range: [0, 150],
    view: "front",
    text: "O rádio gira sobre a ulna: na pronação, cruza-a pela frente e a palma vai para trás; na supinação, descruza e volta à posição anatômica. A ulna fica parada.",
    trap: '"Pronação" do pé é outra coisa: eversão com abdução.',
    source: FRAME_SOURCES.especiais,
  },
  {
    id: "quadril-flexao-extensao",
    joint: "quadril",
    label: "Flexão e extensão",
    decreasing: "Flexão",
    increasing: "Extensão",
    plane: "sagital",
    axisLabel: "laterolateral (transverso)",
    segments: ["coxa", "perna", "pe"],
    pivot: QUADRIL,
    rotation: X,
    range: [-80, 20],
    view: "left",
    text: "No plano sagital, em torno de um eixo laterolateral: a flexão leva a coxa para a frente.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "quadril-abducao-aducao",
    joint: "quadril",
    label: "Abdução e adução",
    decreasing: "Adução",
    increasing: "Abdução",
    plane: "frontal",
    axisLabel: "anteroposterior",
    segments: ["coxa", "perna", "pe"],
    pivot: QUADRIL,
    rotation: Z,
    range: [0, 40],
    view: "front",
    text: "No plano frontal, em torno de um eixo anteroposterior: afastar e aproximar a coxa do plano mediano.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "joelho-flexao-extensao",
    joint: "joelho",
    label: "Flexão e extensão",
    decreasing: "Extensão",
    increasing: "Flexão",
    plane: "sagital",
    axisLabel: "laterolateral (transverso)",
    segments: ["perna", "pe"],
    pivot: JOELHO,
    rotation: X,
    range: [0, 120],
    view: "left",
    text: "O joelho é girado 180° em relação às articulações de cima: a flexão leva a perna para trás, e a extensão, para a frente.",
    trap: '"Flexão é sempre para a frente" — no joelho, não.',
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "tornozelo-dorsiflexao-plantar",
    joint: "tornozelo",
    label: "Flexão dorsal e flexão plantar",
    decreasing: "Flexão dorsal",
    increasing: "Flexão plantar",
    plane: "sagital",
    axisLabel: "laterolateral (transverso)",
    segments: ["pe"],
    pivot: TORNOZELO,
    rotation: X,
    range: [-20, 45],
    view: "left",
    text: "Flexão dorsal levanta o dorso do pé, como ao subir uma ladeira; flexão plantar aponta o pé para o chão, como na ponta dos pés.",
    trap: "Levantar o pé é flexão (dorsal), não extensão.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "pe-inversao-eversao",
    joint: "pe",
    label: "Inversão e eversão",
    decreasing: "Inversão",
    increasing: "Eversão",
    plane: "frontal",
    axisLabel: "anteroposterior (esquemático)",
    segments: ["pe"],
    pivot: { keys: ["talus"], end: "center", depth: 0 },
    rotation: Z,
    range: [-25, 15],
    view: "front",
    text: "Na inversão, a planta gira para dentro, em direção ao plano mediano; na eversão, para fora. Aqui o pé gira inteiro, de forma esquemática.",
    trap: "Pronação do pé = eversão + abdução (pé plano); supinação do pé = inversão + adução.",
    source: FRAME_SOURCES.especiais,
  },
  {
    id: "cabeca-flexao-extensao",
    joint: "cabeca",
    label: "Flexão e extensão",
    decreasing: "Extensão",
    increasing: "Flexão",
    plane: "sagital",
    axisLabel: "laterolateral (transverso)",
    segments: ["cabeca"],
    pivot: ATLAS,
    rotation: X,
    range: [-30, 35],
    view: "left",
    text: "Olhar para o chão é flexão; para o teto, extensão. Passar do limite é hiperextensão — a lesão em chicotada.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "cabeca-flexao-lateral",
    joint: "cabeca",
    label: "Flexão lateral",
    decreasing: "Flexão lateral esquerda",
    increasing: "Flexão lateral direita",
    plane: "frontal",
    axisLabel: "anteroposterior",
    segments: ["cabeca"],
    pivot: ATLAS,
    rotation: Z,
    range: [-30, 30],
    view: "front",
    text: "Forma especial de abdução, só do pescoço e do tronco: inclinar a cabeça para um lado, com a face voltada para a frente.",
    source: FRAME_SOURCES.movimentos,
  },
  {
    id: "cabeca-rotacao",
    joint: "cabeca",
    label: "Rotação",
    decreasing: "Rotação para a direita",
    increasing: "Rotação para a esquerda",
    plane: "transverso",
    axisLabel: "longitudinal",
    segments: ["cabeca"],
    pivot: ATLAS,
    rotation: Y,
    range: [-60, 60],
    view: "perspective",
    text: "Girar a cabeça para o lado: rotação em torno do eixo longitudinal, no plano transverso.",
    source: FRAME_SOURCES.especiais,
  },
];

export function movementById(id: string): BodyMovement | undefined {
  return BODY_MOVEMENTS.find((m) => m.id === id);
}

export function planeById(id: string): BodyPlane | undefined {
  return BODY_PLANES.find((p) => p.id === id);
}

export function axisById(id: string): BodyAxis | undefined {
  return BODY_AXES.find((a) => a.id === id);
}

/**
 * O ângulo no tempo `t` (s): vai e volta pelo intervalo, passando pela
 * posição anatômica — 0 → range[0] → 0 → range[1] → 0 —, devagar nas pontas.
 * Devolve também o nome do movimento da vez, pelo sentido.
 */
export function motionAt(
  movement: BodyMovement,
  t: number,
  period = 6,
): { readonly angle: number; readonly phase: string | null } {
  const [lo, hi] = movement.range;
  const legs = [lo, 0, hi, 0].filter((v, i, a) => i === 0 || v !== a[i - 1]);
  // Os trechos: de 0 até cada parada, uma depois da outra.
  const stops = [0, ...legs];
  const moves = stops.slice(1).map((to, i) => ({ from: stops[i] ?? 0, to }));
  const active = moves.filter((m) => m.from !== m.to);
  if (active.length === 0) return { angle: 0, phase: null };
  const leg = period / active.length;
  const local = ((t % period) + period) % period;
  const i = Math.min(active.length - 1, Math.floor(local / leg));
  const m = active[i] ?? { from: 0, to: 0 };
  const k = (local - i * leg) / leg;
  const eased = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  const angle = m.from + (m.to - m.from) * eased;
  return { angle, phase: m.to < m.from ? movement.decreasing : movement.increasing };
}
