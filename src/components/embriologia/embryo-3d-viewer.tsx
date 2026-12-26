"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Tag,
} from "lucide-react";
import type * as ThreeNS from "three";
import { AnatomicalLocationMap } from "@/components/embriologia/anatomical-location-map";
import {
  createBlastocoelFluidMaterial,
  createFlagellumGeometry,
  createZonaCorticalMaterial,
  updateFlagellumGeometry,
} from "@/components/embriologia/embryo-3d-shaders";
import { journeyStateAtDay } from "@/lib/data/embriologia/anatomical-journey";
import {
  CLINICAL_SCENARIOS,
  PLAYBACK_SPEEDS,
  TIMELAPSE_MILESTONES,
  WEEK_MARKS,
  advanceDayByPace,
  formatSpeedLabel,
  gestationalWeekLabel,
  milestoneAtDay,
  scenarioById,
  type ClinicalScenarioId,
  type PlaybackSpeed,
} from "@/lib/data/embriologia/timelapse";
import type { EmbryoStageId } from "@/lib/domain/embryology";
import { cn } from "@/lib/utils";

/**
 * Progressão Contínua em 3D (Dia 1 → Dia 28 pós-fecundação, Three.js sob demanda).
 *
 * Espelha integralmente a progressão contínua do 2D em uma única cena 3D
 * girável e com zoom:
 * - Dias 1 → 9,2: clivagem (blastômeros 3D) → blastocisto em corte → implantação + β-hCG;
 * - Dias 7,8 → 15,4: transição suave para disco bilaminar, âmnio, saco vitelino e córion;
 * - Dias 14,0 → 21,6: gastrulação 3D com fluxo contínuo de células invaginando pela linha primitiva;
 * - Dias 20,4 → 28,0: neurulação 3D com malha deformável contínua, crista neural migrando,
 *   notocorda indutora, somitos e dobramento do intestino primitivo;
 * - Inclui simulador clínico ("E se der errado?"), rótulos 3D flutuantes, fluxos e vista explodida.
 */

export interface StageLabelItem {
  readonly id: string;
  readonly name: string;
}

interface Embryo3DViewerProps {
  readonly day: number;
  readonly onDayChange: (day: number) => void;
  readonly scenarioId: ClinicalScenarioId;
  readonly onScenarioChange: (id: ClinicalScenarioId) => void;
  readonly structures: readonly StageLabelItem[];
  readonly activeId: string | null;
  readonly hoveredId: string | null;
  readonly onSelect: (id: string) => void;
  readonly onHover: (id: string | null) => void;
  readonly onStageSync?: (stageId: EmbryoStageId, structureId: string) => void;
}

interface TaggedMesh {
  readonly phase: "A" | "B" | "C" | "D";
  readonly structureId: string;
  readonly mesh: ThreeNS.Mesh;
  readonly baseColor: number;
  readonly baseOpacity: number;
  readonly transparent: boolean;
}

interface ContinuousRig {
  readonly root: ThreeNS.Group;
  readonly tagged: TaggedMesh[];
  readonly anchors: Record<string, { phase: "A" | "B" | "C" | "D"; obj: ThreeNS.Object3D }>;
  readonly update: (
    day: number,
    exploded: boolean,
    showFlows: boolean,
    scenario: ClinicalScenarioId,
    elapsed: number,
  ) => { wA: number; wB: number; wC: number; wD: number };
}

type Viewer3DMode = "relief" | "volumetric";

interface ReliefStageSpec {
  readonly id: string;
  readonly minDay: number;
  readonly maxDay: number;
  readonly plateUrl: string;
  readonly depthUrl: string;
  readonly glbUrl: string;
}

const RELIEF_STAGES: readonly ReliefStageSpec[] = [
  {
    id: "morula",
    minDay: 0,
    maxDay: 4.4,
    plateUrl: "/assets/embriologia/pranchas/01-morula.jpg",
    depthUrl: "/assets/embriologia/depth/01-morula-depth.png",
    glbUrl: "/assets/embriologia/models/01-morula.glb",
  },
  {
    id: "blastocisto",
    minDay: 4.4,
    maxDay: 6.4,
    plateUrl: "/assets/embriologia/pranchas/02-blastocisto.jpg",
    depthUrl: "/assets/embriologia/depth/02-blastocisto-depth.png",
    glbUrl: "/assets/embriologia/models/02-blastocisto.glb",
  },
  {
    id: "implantacao",
    minDay: 6.4,
    maxDay: 9.0,
    plateUrl: "/assets/embriologia/pranchas/03-implantacao.jpg",
    depthUrl: "/assets/embriologia/depth/03-implantacao-depth.png",
    glbUrl: "/assets/embriologia/models/03-implantacao.glb",
  },
  {
    id: "bilaminar",
    minDay: 9.0,
    maxDay: 14.8,
    plateUrl: "/assets/embriologia/pranchas/04-disco-bilaminar.jpg",
    depthUrl: "/assets/embriologia/depth/04-disco-bilaminar-depth.png",
    glbUrl: "/assets/embriologia/models/04-disco-bilaminar.glb",
  },
  {
    id: "gastrulacao",
    minDay: 14.8,
    maxDay: 21.0,
    plateUrl: "/assets/embriologia/pranchas/05-gastrulacao.jpg",
    depthUrl: "/assets/embriologia/depth/05-gastrulacao-depth.png",
    glbUrl: "/assets/embriologia/models/05-gastrulacao.glb",
  },
  {
    id: "neurulacao",
    minDay: 21.0,
    maxDay: 28.1,
    plateUrl: "/assets/embriologia/pranchas/06-neurulacao.jpg",
    depthUrl: "/assets/embriologia/depth/06-neurulacao-depth.png",
    glbUrl: "/assets/embriologia/models/06-neurulacao.glb",
  },
];

function reliefStageIndexAtDay(day: number): number {
  const idx = RELIEF_STAGES.findIndex((s) => day >= s.minDay && day < s.maxDay);
  return idx >= 0 ? idx : RELIEF_STAGES.length - 1;
}

/** Gera um mapa de relevo anatômico suave diretamente da prancha médica (fallback imediato
 *  enquanto o mapa de profundidade do Depth-Anything-V2 do Colab não foi baixado). */
function buildReliefDepthFromImage(THREE: typeof ThreeNS, img: HTMLImageElement): ThreeNS.CanvasTexture | null {
  if (typeof document === "undefined" || !img.naturalWidth) return null;
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  ctx.filter = "blur(2.5px)";
  ctx.drawImage(img, 0, 0, size, size);
  ctx.filter = "none";
  const data = ctx.getImageData(0, 0, size, size);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i] ?? 245;
    const g = px[i + 1] ?? 240;
    const b = px[i + 2] ?? 230;
    // Fundo escuro (#0b101b) fica em Z = 0; estruturas biológicas iluminadas sobem em relevo 3D!
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const chroma = (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
    const elevation = lum < 0.12 && chroma < 0.12 ? 0 : Math.max(0, Math.min(255, Math.round(lum * 210 + chroma * 75)));
    px[i] = elevation;
    px[i + 1] = elevation;
    px[i + 2] = elevation;
    px[i + 3] = 255;
  }
  ctx.putImageData(data, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const range = (v: number, a: number, b: number) => smooth((v - a) / (b - a));

function createCellBumpTexture(THREE: typeof ThreeNS): ThreeNS.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 7 + rand() * 14;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, "rgba(235, 235, 235, 0.45)");
    g.addColorStop(0.75, "rgba(150, 150, 150, 0.2)");
    g.addColorStop(1, "rgba(65, 65, 65, 0.35)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function makeBioMat(
  THREE: typeof ThreeNS,
  color: number,
  bump: ThreeNS.Texture | null,
  opacity = 1,
  roughness = 0.44,
): ThreeNS.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness: 0.04,
    clearcoat: 0.28,
    clearcoatRoughness: 0.35,
    bumpMap: bump ?? undefined,
    bumpScale: bump ? 0.035 : 0,
    transparent: opacity < 1,
    opacity,
    side: opacity < 1 ? THREE.DoubleSide : THREE.FrontSide,
  });
}

function makeAnchor(THREE: typeof ThreeNS, parent: ThreeNS.Object3D, x: number, y: number, z: number) {
  const a = new THREE.Object3D();
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}

function buildContinuousRig(THREE: typeof ThreeNS, bump: ThreeNS.Texture | null): ContinuousRig {
  const root = new THREE.Group();
  const tagged: TaggedMesh[] = [];
  const anchors: Record<string, { phase: "A" | "B" | "C" | "D"; obj: ThreeNS.Object3D }> = {};

  const tag = (
    phase: "A" | "B" | "C" | "D",
    parent: ThreeNS.Object3D,
    mesh: ThreeNS.Mesh,
    structureId: string,
    baseColor: number,
    baseOpacity = 1,
  ) => {
    mesh.userData.structureId = structureId;
    parent.add(mesh);
    tagged.push({ phase, structureId, mesh, baseColor, baseOpacity, transparent: baseOpacity < 1 });
  };

  // =========================================================================
  // FASE A (Dias 1 → 9,2): Clivagem → Blastocisto → Implantação e β-hCG
  // =========================================================================
  const groupA = new THREE.Group();
  root.add(groupA);

  // Zona pelúcida com SHADER GLSL real (Fresnel translúcido + onda de Ca²⁺ na reação cortical!)
  const { material: zpShaderMat, uniforms: zpUniforms } = createZonaCorticalMaterial(THREE);
  const zp = new THREE.Mesh(new THREE.SphereGeometry(1.76, 40, 28), zpShaderMat);
  groupA.add(zp);

  const blastocyst = new THREE.Group();
  groupA.add(blastocyst);

  const trophoShell = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 34, 24, 0, Math.PI * 1.38),
    makeBioMat(THREE, 0xf472b6, bump, 0.42, 0.3),
  );
  tag("A", blastocyst, trophoShell, "trofoblasto", 0xf472b6, 0.42);

  // Blastocele com SHADER GLSL de fluido osmótico vivo (infla de 0 -> 1 na cavitação!)
  const { material: blastFluidMat, uniforms: blastFluidUniforms } = createBlastocoelFluidMaterial(THREE);
  const blastocoelMesh = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 24), blastFluidMat);
  blastocoelMesh.position.set(0, -0.22, 0);
  blastocyst.add(blastocoelMesh);

  // 90 partículas 3D de fluido uterino entrando por osmose na mórula -> blastocele!
  const FLUID_COUNT = 90;
  const fluidPositions = new Float32Array(FLUID_COUNT * 3);
  const fluidSeeds: { dirX: number; dirY: number; dirZ: number; phase: number }[] = [];
  for (let i = 0; i < FLUID_COUNT; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / FLUID_COUNT);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    fluidSeeds.push({
      dirX: Math.sin(phi) * Math.cos(theta),
      dirY: Math.cos(phi),
      dirZ: Math.sin(phi) * Math.sin(theta),
      phase: (i * 0.6180339) % 1,
    });
  }
  const fluidGeo = new THREE.BufferGeometry();
  fluidGeo.setAttribute("position", new THREE.BufferAttribute(fluidPositions, 3));
  const fluidParticles = new THREE.Points(
    fluidGeo,
    new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.085,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    }),
  );
  blastocyst.add(fluidParticles);

  // 16 células que começam agrupadas como clivagem/mórula e migram para o polo (embrioblasto)
  const blastomeres: { mesh: ThreeNS.Mesh; morulaPos: [number, number, number]; icmPos: [number, number, number] }[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const ring = i < 6 ? 0.52 : 0.9;
    const my = i < 6 ? 0.25 * (i % 2 === 0 ? 1 : -1) : 0;
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 18, 14),
      makeBioMat(THREE, 0x60a5fa, bump, 1, 0.28),
    );
    tag("A", blastocyst, m, "embrioblasto", 0x60a5fa, 1);
    blastomeres.push({
      mesh: m,
      morulaPos: [Math.cos(a) * ring, my, Math.sin(a) * ring * 0.7],
      icmPos: [Math.cos(a) * (i < 6 ? 0.28 : 0.56), i < 6 ? 0.68 : 0.46, Math.sin(a) * 0.32],
    });
  }

  // ---- Dia 0–1,6: Corona radiata, 8 espermatozoides 3D nadando e pró-núcleos fundindo ----
  const coronaGroup = new THREE.Group();
  groupA.add(coronaGroup);
  for (let i = 0; i < 14; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 14);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const cell = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 14, 12),
      makeBioMat(THREE, 0xd8b4fe, bump, 0.72, 0.35),
    );
    cell.position.set(
      Math.sin(phi) * Math.cos(theta) * 2.05,
      Math.cos(phi) * 2.05,
      Math.sin(phi) * Math.sin(theta) * 2.05,
    );
    coronaGroup.add(cell);
  }

  const spermList: {
    group: ThreeNS.Group;
    tailGeo: ThreeNS.BufferGeometry;
    yOff: number;
    zOff: number;
    phase: number;
    isWinner: boolean;
  }[] = [];
  const spermGroup = new THREE.Group();
  groupA.add(spermGroup);
  const tailMat = new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 12; i++) {
    const sg = new THREE.Group();
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 14, 10),
      makeBioMat(THREE, 0x94a3b8, null, 1, 0.22),
    );
    head.scale.set(1.55, 0.88, 0.88);
    sg.add(head);
    const acro = new THREE.Mesh(
      new THREE.SphereGeometry(0.082, 10, 8),
      makeBioMat(THREE, 0xfde68a, null, 0.96, 0.18),
    );
    acro.position.set(-0.11, 0, 0);
    sg.add(acro);
    const midpiece = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.025, 0.14, 8),
      makeBioMat(THREE, 0xd97706, null, 1, 0.3),
    );
    midpiece.rotation.z = Math.PI / 2;
    midpiece.position.set(0.14, 0, 0);
    sg.add(midpiece);

    const tailGeo = createFlagellumGeometry(THREE, 16);
    const tailLine = new THREE.Line(tailGeo, tailMat);
    sg.add(tailLine);

    spermGroup.add(sg);
    spermList.push({
      group: sg,
      tailGeo,
      yOff: ((i % 4) - 1.5) * 0.62,
      zOff: (i % 3 - 1) * 0.55,
      phase: i * 1.17,
      isWinner: i === 1,
    });
  }

  const pronucleusFemale = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 18, 14),
    makeBioMat(THREE, 0xfb7185, bump, 0.95, 0.25),
  );
  const pronucleusMale = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 18, 14),
    makeBioMat(THREE, 0x60a5fa, bump, 0.95, 0.25),
  );
  groupA.add(pronucleusFemale, pronucleusMale);

  const corticalWave = new THREE.Mesh(
    new THREE.SphereGeometry(1.78, 28, 20),
    makeBioMat(THREE, 0x38bdf8, null, 0.25, 0.15),
  );
  groupA.add(corticalWave);

  // ---- Projeções orgânicas ramificadas do sinciciotrofoblasto em 3D (CatmullRomCurve3) ----
  const syncGroup = new THREE.Group();
  blastocyst.add(syncGroup);
  const branchDefs: [number, number, number][][] = [
    [[-0.5, -0.9, 0.1], [-0.85, -1.4, 0.3], [-1.1, -1.85, 0.45]],
    [[-0.15, -1.0, -0.2], [-0.28, -1.55, -0.45], [-0.4, -2.0, -0.65]],
    [[0.22, -1.0, 0.25], [0.38, -1.55, 0.5], [0.55, -1.98, 0.72]],
    [[0.55, -0.88, -0.15], [0.95, -1.38, -0.35], [1.22, -1.8, -0.48]],
    [[0.0, -1.05, 0.0], [0.08, -1.6, 0.12], [-0.08, -2.05, 0.22]],
  ];
  for (const pts of branchDefs) {
    const curve = new THREE.CatmullRomCurve3(pts.map(([px, py, pz]) => new THREE.Vector3(px, py, pz)));
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 16, 0.16, 10, false),
      makeBioMat(THREE, 0xbe185d, bump, 0.96, 0.42),
    );
    tag("A", syncGroup, tube, "trofoblasto", 0xbe185d, 0.96);
  }

  // Endométrio curvo abaixo do blastocisto
  const endoGeo = new THREE.PlaneGeometry(5.6, 3.2, 24, 16);
  const ePos = endoGeo.attributes.position as ThreeNS.BufferAttribute;
  for (let i = 0; i < ePos.count; i++) {
    const x = ePos.getX(i);
    const y = ePos.getY(i);
    ePos.setZ(i, Math.sin(x * 1.4) * 0.12 - Math.exp(-(x * x + y * y) * 0.25) * 0.35);
  }
  endoGeo.computeVertexNormals();
  const endoMesh = new THREE.Mesh(endoGeo, makeBioMat(THREE, 0xfb7185, bump, 0.92, 0.52));
  endoMesh.rotation.x = -Math.PI / 2;
  endoMesh.position.set(0, -1.75, 0);
  tag("A", groupA, endoMesh, "endometrio", 0xfb7185, 0.92);

  // Pulsos dourados de β-hCG + alerta clínico se hcg-baixo
  const hcgDots: ThreeNS.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const d = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 10, 8),
      makeBioMat(THREE, 0xfacc15, null, 0.95, 0.2),
    );
    groupA.add(d);
    hcgDots.push(d);
  }
  const hcgAlert = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.06, 12, 32),
    makeBioMat(THREE, 0xef4444, null, 0.85, 0.2),
  );
  hcgAlert.rotation.x = Math.PI / 2;
  hcgAlert.position.set(0, -1.2, 0);
  groupA.add(hcgAlert);

  anchors.embrioblasto = { phase: "A", obj: makeAnchor(THREE, blastocyst, 0, 1.2, 0.3) };
  anchors.trofoblasto = { phase: "A", obj: makeAnchor(THREE, blastocyst, -1.55, 0.1, 0.2) };
  anchors.endometrio = { phase: "A", obj: makeAnchor(THREE, groupA, 1.7, -1.35, 0.4) };

  // =========================================================================
  // FASE B (Dias 7,8 → 15,4): 2ª semana — Disco Bilaminar, Âmnio, Vitelino, Córion
  // =========================================================================
  const groupB = new THREE.Group();
  root.add(groupB);

  const chorionGroup = new THREE.Group();
  const chorion = new THREE.Mesh(
    new THREE.SphereGeometry(2.4, 38, 26, 0, Math.PI * 1.35),
    makeBioMat(THREE, 0xf472b6, bump, 0.22, 0.35),
  );
  tag("B", chorionGroup, chorion, "corion", 0xf472b6, 0.22);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 1.35;
    const v = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.08, 0.36, 6, 10),
      makeBioMat(THREE, 0xf472b6, bump, 0.65, 0.4),
    );
    v.position.set(Math.cos(a) * 2.5, Math.sin(i * 1.6) * 0.7, Math.sin(a) * 2.5);
    v.lookAt(v.position.x * 2, v.position.y * 1.5, v.position.z * 2);
    tag("B", chorionGroup, v, "corion", 0xf472b6, 0.65);
  }
  groupB.add(chorionGroup);

  const amnio = new THREE.Mesh(
    new THREE.SphereGeometry(1.22, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
    makeBioMat(THREE, 0x38bdf8, null, 0.42, 0.18),
  );
  tag("B", groupB, amnio, "amnio", 0x38bdf8, 0.42);

  const yolkGroup = new THREE.Group();
  const yolk = new THREE.Mesh(
    new THREE.SphereGeometry(1.22, 32, 20, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    makeBioMat(THREE, 0xfbbf24, bump, 0.44, 0.3),
  );
  tag("B", yolkGroup, yolk, "saco-vitelino", 0xfbbf24, 0.44);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const isl = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8),
      makeBioMat(THREE, 0xef4444, null, 0.9, 0.3),
    );
    isl.position.set(Math.cos(a) * 1.05, -0.58 - (i % 2) * 0.22, Math.sin(a) * 1.05);
    tag("B", yolkGroup, isl, "saco-vitelino", 0xef4444, 0.9);
  }
  groupB.add(yolkGroup);

  const epi = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2, 1.2, 0.2, 36),
    makeBioMat(THREE, 0x60a5fa, bump, 1, 0.34),
  );
  tag("B", groupB, epi, "epiblasto", 0x60a5fa, 1);

  const hipo = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2, 1.2, 0.17, 36),
    makeBioMat(THREE, 0xfbbf24, bump, 1, 0.38),
  );
  tag("B", groupB, hipo, "hipoblasto", 0xfbbf24, 1);

  anchors.corion = { phase: "B", obj: makeAnchor(THREE, chorionGroup, -2.0, -1.6, 0.4) };
  anchors.amnio = { phase: "B", obj: makeAnchor(THREE, amnio, 0, 1.25, 0) };
  anchors["saco-vitelino"] = { phase: "B", obj: makeAnchor(THREE, yolkGroup, 0, -1.35, 0) };
  anchors.epiblasto = { phase: "B", obj: makeAnchor(THREE, epi, 1.4, 0.2, 0) };
  anchors.hipoblasto = { phase: "B", obj: makeAnchor(THREE, hipo, -1.4, -0.15, 0) };

  // =========================================================================
  // FASE C (Dias 14,0 → 21,6): 3ª semana — Gastrulação com fluxo celular 3D
  // =========================================================================
  const groupC = new THREE.Group();
  root.add(groupC);

  const mkDisc = (color: number, h: number, op = 0.95) => {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(2.15, 2.2, h, 48, 1),
      makeBioMat(THREE, color, bump, op, 0.38),
    );
    m.scale.set(1.18, 1, 0.82);
    return m;
  };

  const ectoC = mkDisc(0x60a5fa, 0.28, 0.92);
  tag("C", groupC, ectoC, "ectoderma", 0x60a5fa, 0.92);

  const streakGroup = new THREE.Group();
  const streak = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.13, 1.45, 10, 18),
    makeBioMat(THREE, 0xe2b552, bump, 1, 0.25),
  );
  streak.rotation.x = Math.PI / 2;
  streak.position.set(0, 0, 0.35);
  tag("C", streakGroup, streak, "linha-primitiva", 0xe2b552, 1);

  const node = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 18, 14),
    makeBioMat(THREE, 0xfde047, bump, 1, 0.22),
  );
  node.position.set(0, 0.04, -0.45);
  tag("C", streakGroup, node, "linha-primitiva", 0xfde047, 1);
  groupC.add(streakGroup);

  const mesoC = mkDisc(0xf87171, 0.3, 0.94);
  tag("C", groupC, mesoC, "mesoderma", 0xf87171, 0.94);

  const endoC = mkDisc(0xfbbf24, 0.26, 0.96);
  tag("C", groupC, endoC, "endoderma", 0xfbbf24, 0.96);

  // 20 células migrando pela linha primitiva em 3D
  const migCells: { mesh: ThreeNS.Mesh; side: number; phase: number; z: number }[] = [];
  for (let i = 0; i < 20; i++) {
    const c = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 10, 8),
      makeBioMat(THREE, i < 10 ? 0xfbbf24 : 0xf87171, null, 0.95, 0.25),
    );
    groupC.add(c);
    migCells.push({
      mesh: c,
      side: i % 2 === 0 ? 1 : -1,
      phase: (i % 10) / 10,
      z: -0.3 + ((i * 37) % 100) / 85,
    });
  }

  // Massa teratoma (cenário clínico "teratoma")
  const teratomaCluster = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const col = i % 3 === 0 ? 0x60a5fa : i % 3 === 1 ? 0xf87171 : 0xfbbf24;
    const cell = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 14, 12),
      makeBioMat(THREE, col, bump, 0.95, 0.3),
    );
    cell.position.set(Math.cos(a) * 0.28, 0.16 + (i % 2) * 0.14, 0.85 + Math.sin(a) * 0.28);
    teratomaCluster.add(cell);
  }
  const teratomaRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.045, 10, 28),
    makeBioMat(THREE, 0xef4444, null, 0.9, 0.2),
  );
  teratomaRing.rotation.x = Math.PI / 2;
  teratomaRing.position.set(0, 0.2, 0.85);
  teratomaCluster.add(teratomaRing);
  groupC.add(teratomaCluster);

  anchors["linha-primitiva"] = { phase: "C", obj: makeAnchor(THREE, streakGroup, 0, 0.55, 0) };
  anchors.ectoderma = { phase: "C", obj: makeAnchor(THREE, ectoC, -1.6, 0.4, 0) };
  anchors.mesoderma = { phase: "C", obj: makeAnchor(THREE, mesoC, 1.85, 0, 0) };
  anchors.endoderma = { phase: "C", obj: makeAnchor(THREE, endoC, 0, -0.5, 1.4) };

  // =========================================================================
  // FASE D (Dias 20,4 → 28,0): 4ª semana — Neurulação contínua, Somitos, Dobramento
  // =========================================================================
  const groupD = new THREE.Group();
  root.add(groupD);

  const neuralGeo = new THREE.PlaneGeometry(3.2, 3.2, 40, 14);
  const neuralMesh = new THREE.Mesh(neuralGeo, makeBioMat(THREE, 0x60a5fa, bump, 0.98, 0.32));
  tag("D", groupD, neuralMesh, "tubo-neural", 0x60a5fa, 0.98);

  const openAlertRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.05, 10, 32),
    makeBioMat(THREE, 0xef4444, null, 0.9, 0.2),
  );
  openAlertRing.position.set(0, 1.35, 0);
  groupD.add(openAlertRing);

  const crestCells: { mesh: ThreeNS.Mesh; side: number; z: number; idx: number }[] = [];
  for (let i = 0; i < 16; i++) {
    const c = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 14, 12),
      makeBioMat(THREE, 0xc084fc, bump, 1, 0.26),
    );
    tag("D", groupD, c, "crista-neural", 0xc084fc, 1);
    crestCells.push({ mesh: c, side: i % 2 === 0 ? -1 : 1, z: -1.25 + Math.floor(i / 2) * 0.36, idx: i });
  }

  const notochord = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 2.85, 12, 20),
    makeBioMat(THREE, 0xe2b552, bump, 1, 0.26),
  );
  notochord.rotation.x = Math.PI / 2;
  tag("D", groupD, notochord, "notocorda", 0xe2b552, 1);

  const signalDots: ThreeNS.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const d = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 8),
      makeBioMat(THREE, 0xfde047, null, 0.95, 0.2),
    );
    groupD.add(d);
    signalDots.push(d);
  }

  const somites: { left: ThreeNS.Mesh; right: ThreeNS.Mesh; z: number; i: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const z = -1.15 + i * 0.76;
    const mk = () => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 20, 16),
        makeBioMat(THREE, 0xf87171, bump, 0.96, 0.38),
      );
      m.scale.set(1.15, 0.85, 0.82);
      return m;
    };
    const left = mk();
    const right = mk();
    tag("D", groupD, left, "somitos", 0xf87171, 0.96);
    tag("D", groupD, right, "somitos", 0xf87171, 0.96);
    somites.push({ left, right, z, i });
  }

  const latLeft = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 2.7, 10, 16),
    makeBioMat(THREE, 0xfb7185, bump, 0.82, 0.42),
  );
  latLeft.rotation.x = Math.PI / 2;
  latLeft.scale.set(2.1, 1, 0.75);
  const latRight = latLeft.clone();
  tag("D", groupD, latLeft, "mesoderma-lateral", 0xfb7185, 0.82);
  tag("D", groupD, latRight, "mesoderma-lateral", 0xfb7185, 0.82);

  const gutGeo = new THREE.PlaneGeometry(4.2, 3.1, 32, 10);
  const gutMesh = new THREE.Mesh(gutGeo, makeBioMat(THREE, 0xfbbf24, bump, 0.94, 0.38));
  tag("D", groupD, gutMesh, "intestino-primitivo", 0xfbbf24, 0.94);

  anchors["tubo-neural"] = { phase: "D", obj: makeAnchor(THREE, groupD, 0, 1.95, 0) };
  anchors["crista-neural"] = { phase: "D", obj: makeAnchor(THREE, groupD, 1.08, 1.62, 0.3) };
  anchors.notocorda = { phase: "D", obj: makeAnchor(THREE, notochord, 0, 0, 1.65) };
  anchors.somitos = { phase: "D", obj: makeAnchor(THREE, groupD, -1.25, 0.55, 0.6) };
  anchors["mesoderma-lateral"] = { phase: "D", obj: makeAnchor(THREE, groupD, 2.35, 0.35, 0.3) };
  anchors["intestino-primitivo"] = { phase: "D", obj: makeAnchor(THREE, groupD, 0, -1.25, 1.35) };

  return {
    root,
    tagged,
    anchors,
    update: (day, exploded, showFlows, scenario, elapsed) => {
      const wA = 1 - range(day, 7.8, 9.2);
      const wB = range(day, 7.8, 9.2) * (1 - range(day, 14.0, 15.4));
      const wC = range(day, 14.0, 15.4) * (1 - range(day, 20.4, 21.6));
      const wD = range(day, 20.4, 21.6);

      groupA.visible = wA > 0.01;
      groupB.visible = wB > 0.01;
      groupC.visible = wC > 0.01;
      groupD.visible = wD > 0.01;

      // Escalas suaves nas transições para evitar cortes secos
      groupA.scale.setScalar(0.92 + 0.08 * wA);
      groupB.scale.setScalar(0.88 + 0.12 * wB + range(day, 13.6, 15.2) * 0.25);
      groupC.scale.setScalar(0.9 + 0.1 * wC);
      groupD.scale.setScalar(0.9 + 0.1 * wD);

      // ---- Fase A: Ovulação (Dia 0) → Fecundação → Clivagem → Blastocisto → Implantação ----
      if (groupA.visible) {
        const fertT = range(day, 0.55, 1.45);
        const cleavStart = range(day, 1.45, 2.05);
        const compactT = range(day, 3.0, 4.0);
        const cavitT = range(day, 3.8, 6.0);
        const implantT = range(day, 5.8, 8.2);
        const zpFade = 1 - range(day, 5.2, 6.5);

        // Shader GLSL da zona pelúcida + onda cortical real de Ca²⁺!
        zp.visible = zpFade > 0.02;
        zpUniforms.uTime.value = elapsed;
        zpUniforms.uOpacity.value = 0.78 * zpFade * wA;
        zpUniforms.uCorticalWave.value = range(day, 0.72, 1.35);
        zpUniforms.uHardened.value = range(day, 0.9, 1.5);

        blastocyst.position.y = 0.35 - implantT * 0.45;
        trophoShell.scale.setScalar(0.7 + cavitT * 0.34);
        trophoShell.visible = day >= 2.6;

        // Shader GLSL da blastocele inflando + 90 partículas 3D de fluido uterino fluindo para dentro!
        blastocoelMesh.visible = cavitT > 0.04;
        blastocoelMesh.scale.setScalar(0.15 + cavitT * 0.92);
        blastFluidUniforms.uTime.value = elapsed;
        blastFluidUniforms.uOpacity.value = Math.min(0.65, cavitT * 0.72) * wA;

        const showFluidFlow = showFlows && day >= 3.4 && day <= 6.2;
        fluidParticles.visible = showFluidFlow;
        if (showFluidFlow) {
          const fAttr = fluidGeo.attributes.position as ThreeNS.BufferAttribute;
          for (let i = 0; i < FLUID_COUNT; i++) {
            const seed = fluidSeeds[i]!;
            const u = (elapsed * 0.48 + seed.phase) % 1;
            const rad = 2.2 * (1 - u) + 0.35 * u;
            fAttr.setXYZ(i, seed.dirX * rad, seed.dirY * rad - 0.12, seed.dirZ * rad);
          }
          fAttr.needsUpdate = true;
        }

        // Corona radiata (visível na ovulação/fecundação, dispersa na clivagem)
        const coronaOp = (1 - cleavStart) * wA;
        coronaGroup.visible = coronaOp > 0.03;
        coronaGroup.rotation.y = elapsed * 0.15;
        coronaGroup.scale.setScalar(1 + cleavStart * 0.28);

        // 12 Espermatozoides 3D com batimento flagelar senoidal real!
        const spermVis = day < 1.85;
        spermGroup.visible = spermVis;
        if (spermVis) {
          const blockedRecoil = range(day, 0.85, 1.35);
          spermList.forEach((sp, idx) => {
            const targetDist = sp.isWinner
              ? 1.85 - fertT * 0.95
              : 2.75 - fertT * 0.75 + blockedRecoil * 0.42;
            const swim = Math.sin(elapsed * 3.1 + idx) * 0.1;
            sp.group.position.set(targetDist + swim, sp.yOff * (1 - fertT * 0.3), sp.zOff);
            updateFlagellumGeometry(sp.tailGeo, elapsed, sp.phase, 1.05);
            sp.group.visible = showFlows || sp.isWinner;
          });
        }

        // Pró-núcleos masculino e feminino convergindo e fundindo-se na anfimixia (Dia 0,6 → 1,6)
        const showPN = day >= 0.4 && day < 1.85;
        pronucleusFemale.visible = showPN;
        pronucleusMale.visible = showPN;
        if (showPN) {
          const fuseT = range(day, 0.85, 1.55);
          const pnSep = (1 - fuseT) * 0.68;
          pronucleusFemale.position.set(-pnSep, 0.35, 0);
          pronucleusMale.position.set(pnSep, 0.35, 0);
          const pnScale = 1 + fuseT * 0.18;
          pronucleusFemale.scale.setScalar(pnScale);
          pronucleusMale.scale.setScalar(pnScale);
        }

        // Onda cortical 3D externa complementar (sutil)
        corticalWave.visible = false;

        // Projeções orgânicas ramificadas do sinciciotrofoblasto crescendo sobre o endométrio
        syncGroup.visible = implantT > 0.12;
        syncGroup.scale.set(0.8 + implantT * 0.25, Math.max(0.08, implantT * 1.1), 0.8 + implantT * 0.25);

        // Citocinese real (alongamento + divisão 1 -> 2 -> 4 -> 8 -> 16) + compactação por E-caderina!
        const d1 = range(day, 1.55, 2.05);
        const d2 = range(day, 2.05, 2.55);
        const d3 = range(day, 2.55, 3.25);
        const furrowPulse = Math.sin(d1 * Math.PI) * 0.26 + Math.sin(d2 * Math.PI) * 0.22;
        const compactPull = 1 - compactT * 0.16;
        blastomeres.forEach(({ mesh, morulaPos, icmPos }, i) => {
          mesh.visible = day >= 1.55;
          const s1 = i < 6 ? -1 : 1;
          const s2 = i % 6 < 3 ? -1 : 1;
          const splitX = s1 * 0.44 * d1;
          const splitY = s2 * 0.34 * d2;
          const mx = (splitX * (1 - d3) + morulaPos[0] * d3) * compactPull;
          const my = (splitY * (1 - d3) + morulaPos[1] * d3) * compactPull;
          const mz = morulaPos[2] * d3 * compactPull;
          const x = mx * (1 - cavitT) + icmPos[0] * cavitT;
          const y = my * (1 - cavitT) + icmPos[1] * cavitT;
          const z = mz * (1 - cavitT) + icmPos[2] * cavitT;
          mesh.position.set(x, y, z);
          const rScale = (1.65 * (1 - d1) + (1.2 * (1 - d3) + 0.94 * d3) * d1) * (1 - cavitT * 0.18);
          mesh.scale.set(rScale * (1 + furrowPulse), rScale * (1 - furrowPulse * 0.45), rScale);
        });

        endoMesh.position.y = -2.6 + implantT * 1.0 - (exploded ? 0.4 : 0);
        const showHcg = showFlows && implantT > 0.3 && scenario !== "hcg-baixo";
        hcgDots.forEach((d, i) => {
          const u = (elapsed * 0.55 + i / hcgDots.length) % 1;
          d.position.set(Math.sin(i * 1.9) * 0.9, -0.95 - u * 0.75, Math.cos(i * 1.3) * 0.6);
          d.visible = showHcg;
        });
        hcgAlert.visible = scenario === "hcg-baixo" && implantT > 0.2;
        hcgAlert.scale.setScalar(1 + Math.sin(elapsed * 4) * 0.08);
      }

      // ---- Fase B: Disco Bilaminar e Anexos ----
      if (groupB.visible) {
        const openT = range(day, 8.0, 12.2);
        const gap = (exploded ? 0.72 : 0.08) + openT * 0.22;
        amnio.position.y = 0.16 + gap;
        epi.position.y = 0.1 + gap * 0.32;
        hipo.position.y = -0.1 - gap * 0.32;
        yolkGroup.position.y = -0.16 - gap;
        chorionGroup.rotation.y = openT * 0.6 + Math.sin(elapsed * 0.35) * 0.06;
      }

      // ---- Fase C: Gastrulação ----
      if (groupC.visible) {
        const streakT = range(day, 14.5, 16.5);
        const endoWave = range(day, 16.2, 18.6);
        const mesoWave = range(day, 18.2, 20.8);
        const gap = exploded ? 0.68 : 0.14;

        ectoC.position.y = 0.36 + gap;
        streakGroup.position.y = ectoC.position.y + 0.17;
        streakGroup.scale.setScalar(0.45 + streakT * 0.58);
        mesoC.scale.set(1.18 * Math.max(0.06, mesoWave), 1, 0.82 * (0.35 + mesoWave * 0.65));
        mesoC.visible = mesoWave > 0.04;
        endoC.position.y = -0.36 - gap;

        migCells.forEach(({ mesh, side, phase, z }, idx) => {
          const isEndo = idx < 10;
          const u = (elapsed * 0.38 + phase) % 1;
          const targetY = isEndo ? endoC.position.y + 0.14 : 0;
          if (u < 0.35) {
            const k = u / 0.35;
            mesh.position.set(side * (1.25 * (1 - k)), ectoC.position.y + 0.18, z);
          } else if (u < 0.55) {
            const k = (u - 0.35) / 0.2;
            mesh.position.set(0, ectoC.position.y + 0.18 + (targetY - (ectoC.position.y + 0.18)) * k, z);
          } else {
            const k = (u - 0.55) / 0.45;
            mesh.position.set(side * k * 1.75, targetY, z);
          }
          mesh.visible = showFlows && (isEndo ? endoWave > 0.08 : mesoWave > 0.08);
        });

        teratomaCluster.visible = scenario === "teratoma";
        teratomaCluster.position.y = ectoC.position.y;
        teratomaRing.scale.setScalar(1 + Math.sin(elapsed * 4) * 0.1);
      }

      // ---- Fase D: Neurulação, Somitos e Dobramento ----
      if (groupD.visible) {
        const rawNeuroT = range(day, 21.5, 26.8);
        const neuroT = scenario === "tubo-aberto" ? Math.min(rawNeuroT, 0.55) : rawNeuroT;
        const somiteT = range(day, 22.8, 26.2);
        const crestT = range(day, 25.8, 28.0);
        const foldT = range(day, 23.5, 28.0);
        const gap = exploded ? 0.58 : 0;
        const baseY = 0.88 + gap;
        const radius = 0.54;

        const nPos = neuralGeo.attributes.position as ThreeNS.BufferAttribute;
        for (let i = 0; i < nPos.count; i++) {
          const col = i % 41;
          const row = Math.floor(i / 41);
          const u = col / 40 - 0.5;
          const z = (row / 14 - 0.5) * 3.1;
          const flatX = u * 2.9;
          const flatY = baseY + Math.cos(u * Math.PI) * 0.08;
          const angle = -Math.PI / 2 + u * Math.PI * 1.98;
          const tubeX = Math.cos(angle) * radius;
          const tubeY = baseY + 0.22 + Math.sin(angle) * radius;
          const grooveDip = Math.sin(neuroT * Math.PI) * Math.cos(u * Math.PI * 2) * 0.14;
          nPos.setXYZ(
            i,
            flatX * (1 - neuroT) + tubeX * neuroT,
            flatY * (1 - neuroT) + tubeY * neuroT - grooveDip,
            z,
          );
        }
        nPos.needsUpdate = true;
        neuralGeo.computeVertexNormals();

        openAlertRing.visible = scenario === "tubo-aberto";
        openAlertRing.position.y = baseY + 0.4;
        openAlertRing.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.1);

        crestCells.forEach(({ mesh, side, z, idx }) => {
          const bx = 1.38 * (1 - neuroT) + (0.42 + crestT * 0.52) * neuroT;
          const by = baseY + 0.18 + 0.58 * neuroT - crestT * 0.25;
          mesh.position.set(side * bx, by + Math.sin(elapsed * 2.5 + idx) * 0.03, z);
          mesh.scale.setScalar(0.65 + neuroT * 0.45);
        });

        notochord.position.set(0, -0.08, 0);
        signalDots.forEach((dot, i) => {
          const u = (elapsed * 0.65 + i / signalDots.length) % 1;
          dot.position.set(Math.sin(i * 2.1) * 0.12, 0.08 + u * (baseY - 0.15), -1.0 + (i / 5) * 2.0);
          dot.visible = showFlows && neuroT < 0.6;
        });

        somites.forEach(({ left, right, z, i }) => {
          const appear = Math.max(0.25, Math.min(1, somiteT * 1.3 - i * 0.12));
          left.position.set(-1.18 - gap * 0.45, 0.02, z);
          right.position.set(1.18 + gap * 0.45, 0.02, z);
          left.scale.set(1.15 * appear, 0.85 * appear, 0.82 * appear);
          right.scale.set(1.15 * appear, 0.85 * appear, 0.82 * appear);
        });

        latLeft.position.set(-2.35 - gap * 0.8, -0.1, 0);
        latRight.position.set(2.35 + gap * 0.8, -0.1, 0);

        const gPos = gutGeo.attributes.position as ThreeNS.BufferAttribute;
        for (let i = 0; i < gPos.count; i++) {
          const col = i % 33;
          const row = Math.floor(i / 33);
          const u = col / 32 - 0.5;
          const z = (row / 10 - 0.5) * 3.0;
          const x = u * (4.1 - foldT * 1.1);
          const arch = -0.82 - gap - Math.pow(u * 2, 2) * (0.15 + foldT * 0.55);
          gPos.setXYZ(i, x, arch, z);
        }
        gPos.needsUpdate = true;
        gutGeo.computeVertexNormals();
      }

      return { wA, wB, wC, wD };
    },
  };
}

export function Embryo3DViewer({
  day,
  onDayChange,
  scenarioId,
  onScenarioChange,
  structures,
  activeId,
  hoveredId,
  onSelect,
  onHover,
  onStageSync,
}: Embryo3DViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const [exploded, setExploded] = useState(false);
  const [sliceOn, setSliceOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(0.75);
  const [autoPause, setAutoPause] = useState(false);
  const [pausedAtStepEnd, setPausedAtStepEnd] = useState(false);
  const [showWhatHappens, setShowWhatHappens] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [showFlows, setShowFlows] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<"auto" | "frontal" | "lateral" | "superior">("auto");
  // Padrão Fase 3: 3D com animação real contínua (shaders GLSL, partículas 3D, citocinese e AnimationMixer)
  const [renderMode, setRenderMode] = useState<Viewer3DMode>("volumetric");
  const [hasColabGlb, setHasColabGlb] = useState(false);

  const milestone = milestoneAtDay(day);
  const milestoneIdx = TIMELAPSE_MILESTONES.findIndex((m) => m.id === milestone.id);
  const scenario = scenarioById(scenarioId);
  const journey = journeyStateAtDay(day, scenarioId);

  const stateRef = useRef({
    day,
    activeId,
    hoveredId,
    exploded,
    sliceOn,
    showLabels,
    showFlows,
    scenarioId,
    renderMode,
    cameraPreset,
    onSelect,
    onHover,
  });
  stateRef.current = {
    day,
    activeId,
    hoveredId,
    exploded,
    sliceOn,
    showLabels,
    showFlows,
    scenarioId,
    renderMode,
    cameraPreset,
    onSelect,
    onHover,
  };

  useEffect(() => {
    onStageSync?.(milestone.stageId, milestone.focusStructureId);
  }, [milestone.stageId, milestone.focusStructureId, onStageSync]);

  // Avança respeitando a duração mínima didática (6–10s por etapa em 1×) + pausa automática opcional
  const dayRef = useRef(day);
  dayRef.current = day;
  const autoPauseRef = useRef(autoPause);
  autoPauseRef.current = autoPause;
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const res = advanceDayByPace(dayRef.current, dt, speed);
      onDayChange(res.nextDay);
      if (res.ended) {
        setPlaying(false);
        return;
      }
      if (res.crossedMilestone && autoPauseRef.current) {
        setPlaying(false);
        setPausedAtStepEnd(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, onDayChange]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import("three");
        const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
        if (disposed) return;

        const width = container.clientWidth || 640;
        const height = container.clientHeight || 410;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          preserveDrawingBuffer: true,
        });
        renderer.localClippingEnabled = true;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x0b101b, 1);
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.15);
        let userOrbited = false;
        let lastCamDay = -1;
        const desiredCamPos = new THREE.Vector3(0.4, 2.8, 7.8);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
        camera.position.copy(desiredCamPos);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minDistance = 3.2;
        controls.maxDistance = 15;
        controls.target.set(0, 0.1, 0);
        controls.addEventListener("start", () => {
          userOrbited = true;
        });

        scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.1));
        const key = new THREE.DirectionalLight(0xfffbeb, 1.45);
        key.position.set(5, 8, 6);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x93c5fd, 0.75);
        rim.position.set(-6, 3, -5);
        scene.add(rim);
        const fill = new THREE.DirectionalLight(0xfda4af, 0.35);
        fill.position.set(0, -5, 4);
        scene.add(fill);

        const bump = createCellBumpTexture(THREE);
        const rig = buildContinuousRig(THREE, bump);
        scene.add(rig.root);

        // =====================================================================
        // MODO RELEVO 3D + MODELOS GLB GERADOS PELO COLAB A PARTIR DAS PRANCHAS
        // =====================================================================
        const reliefRoot = new THREE.Group();
        scene.add(reliefRoot);

        const reliefGeo = new THREE.PlaneGeometry(6.6, 4.6, 96, 96);
        const reliefMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.48,
          metalness: 0.05,
          displacementScale: 0.85,
          displacementBias: -0.15,
          side: THREE.DoubleSide,
        });
        const reliefMesh = new THREE.Mesh(reliefGeo, reliefMat);
        reliefRoot.add(reliefMesh);

        // Moldura discreta de lâmina anatômica em 3D
        const frameGeo = new THREE.BoxGeometry(6.85, 4.85, 0.16);
        const frameMat = new THREE.MeshStandardMaterial({
          color: 0x161f33,
          roughness: 0.65,
          metalness: 0.2,
        });
        const frameMesh = new THREE.Mesh(frameGeo, frameMat);
        frameMesh.position.z = -0.22;
        reliefRoot.add(frameMesh);

        const glbContainer = new THREE.Group();
        reliefRoot.add(glbContainer);

        const texLoader = new THREE.TextureLoader();
        const plateTexCache = new Map<string, ThreeNS.Texture>();
        const depthTexCache = new Map<string, ThreeNS.Texture>();
        const glbCache = new Map<
          string,
          { model: ThreeNS.Object3D; mixer: ThreeNS.AnimationMixer | null; duration: number } | null
        >();
        let activeReliefIdx = -1;
        let activeGlbEntry: {
          model: ThreeNS.Object3D;
          mixer: ThreeNS.AnimationMixer | null;
          duration: number;
          minDay: number;
          maxDay: number;
        } | null = null;

        const applyReliefStage = (idx: number) => {
          const spec = RELIEF_STAGES[idx];
          if (!spec) return;

          // 1) Carrega textura da prancha médica
          const cachedPlate = plateTexCache.get(spec.id);
          if (cachedPlate) {
            reliefMat.map = cachedPlate;
            reliefMat.needsUpdate = true;
          } else {
            texLoader.load(spec.plateUrl, (tex) => {
              if (disposed) {
                tex.dispose();
                return;
              }
              tex.colorSpace = THREE.SRGBColorSpace;
              plateTexCache.set(spec.id, tex);
              if (reliefStageIndexAtDay(stateRef.current.day) === idx) {
                reliefMat.map = tex;
                reliefMat.needsUpdate = true;
              }
              // Fallback imediato de relevo 3D caso o Depth-Anything-V2 ainda não tenha sido baixado
              if (!depthTexCache.has(spec.id) && tex.image instanceof HTMLImageElement) {
                const autoDepth = buildReliefDepthFromImage(THREE, tex.image);
                if (autoDepth) {
                  depthTexCache.set(spec.id, autoDepth);
                  if (reliefStageIndexAtDay(stateRef.current.day) === idx) {
                    reliefMat.displacementMap = autoDepth;
                    reliefMat.needsUpdate = true;
                  }
                }
              }
            });
          }

          // 2) Tenta carregar mapa de profundidade real do Depth-Anything-V2 (Colab GPU)
          const cachedDepth = depthTexCache.get(spec.id);
          if (cachedDepth) {
            reliefMat.displacementMap = cachedDepth;
            reliefMat.needsUpdate = true;
          }
          fetch(spec.depthUrl, { method: "HEAD" })
            .then((res) => {
              if (!res.ok || disposed) return;
              texLoader.load(spec.depthUrl, (dTex) => {
                if (disposed) {
                  dTex.dispose();
                  return;
                }
                depthTexCache.set(spec.id, dTex);
                if (reliefStageIndexAtDay(stateRef.current.day) === idx) {
                  reliefMat.displacementMap = dTex;
                  reliefMat.displacementScale = 1.05;
                  reliefMat.needsUpdate = true;
                }
              });
            })
            .catch(() => {
              // Sem depth map do Colab ainda — mantém relevo automático
            });

          // 3) Carrega modelo 3D .glb 360° do Colab com suporte nativo a AnimationMixer (clips/shape keys do Blender!)
          glbContainer.clear();
          activeGlbEntry = null;
          const cachedGlb = glbCache.get(spec.id);
          if (cachedGlb) {
            glbContainer.add(cachedGlb.model);
            activeGlbEntry = { ...cachedGlb, minDay: spec.minDay, maxDay: spec.maxDay };
            reliefMesh.visible = false;
            frameMesh.visible = false;
            return;
          }
          reliefMesh.visible = true;
          frameMesh.visible = true;
          if (!glbCache.has(spec.id)) {
            glbCache.set(spec.id, null);
            fetch(spec.glbUrl, { method: "HEAD" })
              .then(async (res) => {
                if (!res.ok || disposed) return;
                const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
                const { DRACOLoader } = await import("three/examples/jsm/loaders/DRACOLoader.js");
                const loader = new GLTFLoader();
                const draco = new DRACOLoader();
                draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
                loader.setDRACOLoader(draco);
                loader.load(spec.glbUrl, (gltf) => {
                  if (disposed) return;
                  const model = gltf.scene;
                  const box = new THREE.Box3().setFromObject(model);
                  const size = box.getSize(new THREE.Vector3());
                  const maxDim = Math.max(size.x, size.y, size.z) || 1;
                  const scale = 3.8 / maxDim;
                  model.scale.setScalar(scale);
                  const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
                  model.position.sub(center);
                  model.traverse((obj) => {
                    if (obj instanceof THREE.Mesh && obj.material) {
                      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                      mats.forEach((m) => {
                        if ("roughness" in m) (m as ThreeNS.MeshStandardMaterial).roughness = 0.42;
                        if ("metalness" in m) (m as ThreeNS.MeshStandardMaterial).metalness = 0.06;
                        m.side = THREE.DoubleSide;
                      });
                    }
                  });
                  let mixer: ThreeNS.AnimationMixer | null = null;
                  let duration = 0;
                  if (gltf.animations && gltf.animations.length > 0) {
                    mixer = new THREE.AnimationMixer(model);
                    const clip = gltf.animations[0]!;
                    duration = clip.duration;
                    const action = mixer.clipAction(clip);
                    action.play();
                  }
                  const entry = { model, mixer, duration };
                  glbCache.set(spec.id, entry);
                  setHasColabGlb(true);
                  if (reliefStageIndexAtDay(stateRef.current.day) === idx) {
                    glbContainer.clear();
                    glbContainer.add(model);
                    activeGlbEntry = { ...entry, minDay: spec.minDay, maxDay: spec.maxDay };
                    reliefMesh.visible = false;
                    frameMesh.visible = false;
                  }
                });
              })
              .catch(() => {
                // Sem GLB do Colab ainda — mantém fallback
              });
          }
        };

        // Vetores de explosão anatômica para cada tecido nomeado nos .glb 360° do Colab!
        const GLB_EXPLODE_VECTORS: Record<string, [number, number, number]> = {
          zona_pelucida: [0, 0.55, 0.35],
          trofoblasto: [0.35, 0.25, 0],
          embrioblasto: [0, 0.55, 0],
          blastocele: [0, -0.45, 0],
          endometrio: [0, -0.65, 0],
          sinciciotrofoblasto: [0, -0.25, 0.2],
          citotrofoblasto: [0, 0.2, 0.15],
          corion: [0, 0.45, -0.35],
          amnio: [0, 0.72, 0],
          saco_vitelino: [0, -0.72, 0],
          epiblasto: [0, 0.22, 0],
          hipoblasto: [0, -0.22, 0],
          ectoderma: [0, 0.65, 0],
          mesoderma: [0, 0, 0],
          endoderma: [0, -0.65, 0],
          tubo_neural: [0, 0.78, 0],
          crista_neural: [0.35, 0.65, 0],
          notocorda: [0, 0.08, 0.25],
          somitos: [0.52, 0.05, 0],
          intestino: [0, -0.78, 0],
        };

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        const proj = new THREE.Vector3();
        let downX = 0;
        let downY = 0;
        const t0 = performance.now();

        const hitStructure = (clientX: number, clientY: number): string | null => {
          const rect = renderer.domElement.getBoundingClientRect();
          pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const visibleMeshes = rig.tagged.filter((t) => t.mesh.parent?.visible).map((t) => t.mesh);
          const hits = raycaster.intersectObjects(visibleMeshes, false);
          const id = hits[0]?.object.userData.structureId;
          return typeof id === "string" ? id : null;
        };

        const onPointerDown = (e: PointerEvent) => {
          downX = e.clientX;
          downY = e.clientY;
        };
        const onPointerUp = (e: PointerEvent) => {
          if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
          const id = hitStructure(e.clientX, e.clientY);
          if (id) stateRef.current.onSelect(id);
        };
        const onPointerMove = (e: PointerEvent) => {
          const id = hitStructure(e.clientX, e.clientY);
          renderer.domElement.style.cursor = id ? "pointer" : "grab";
          if (id !== stateRef.current.hoveredId) stateRef.current.onHover(id);
        };
        const onPointerLeave = () => {
          if (stateRef.current.hoveredId !== null) stateRef.current.onHover(null);
        };

        renderer.domElement.addEventListener("pointerdown", onPointerDown);
        renderer.domElement.addEventListener("pointerup", onPointerUp);
        renderer.domElement.addEventListener("pointermove", onPointerMove);
        renderer.domElement.addEventListener("pointerleave", onPointerLeave);

        const onResize = () => {
          const w = container.clientWidth || 640;
          const h = container.clientHeight || 410;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        const renderLoop = (now: number) => {
          if (disposed) return;
          const {
            day: d,
            activeId: act,
            hoveredId: hov,
            exploded: exp,
            sliceOn: slc,
            showLabels: labelsOn,
            showFlows: flowsOn,
            scenarioId: sc,
            renderMode: mode,
            cameraPreset: preset,
          } = stateRef.current;
          const elapsed = (now - t0) / 1000;
          const isRelief = mode === "relief";
          reliefRoot.visible = isRelief;
          rig.root.visible = !isRelief;

          if (isRelief) {
            const idx = reliefStageIndexAtDay(d);
            if (idx !== activeReliefIdx) {
              activeReliefIdx = idx;
              applyReliefStage(idx);
            }
            // Respiração orgânica e animação por tecido nos modelos 3D .glb 360° do Colab!
            const pulse = 1 + Math.sin(elapsed * 1.5) * 0.025;
            reliefRoot.rotation.y = Math.sin(elapsed * 0.45) * 0.18;
            reliefRoot.rotation.x = Math.cos(elapsed * 0.35) * 0.05;
            reliefMat.displacementScale = (exp ? 1.35 : 0.85) * (1 + Math.sin(elapsed * 1.4) * 0.06);
            // Se o .glb tiver AnimationClip real do Blender (Fase 4), faz scrub sincronizado ao `day`!
            if (activeGlbEntry?.mixer && activeGlbEntry.duration > 0) {
              const span = Math.max(0.01, activeGlbEntry.maxDay - activeGlbEntry.minDay);
              const u = clamp01((d - activeGlbEntry.minDay) / span);
              activeGlbEntry.mixer.setTime(u * activeGlbEntry.duration);
            }
            glbContainer.scale.setScalar(pulse);
            glbContainer.traverse((obj) => {
              const key = obj.name.toLowerCase();
              const vec = GLB_EXPLODE_VECTORS[key];
              if (vec) {
                const factor = exp ? 1 : 0;
                obj.position.x += (vec[0] * factor - obj.position.x) * 0.1;
                obj.position.y += (vec[1] * factor - obj.position.y) * 0.1;
                obj.position.z += (vec[2] * factor - obj.position.z) * 0.1;
              }
            });
          }

          const weights = rig.update(d, exp, flowsOn, sc, elapsed);
          const weightOf = { A: weights.wA, B: weights.wB, C: weights.wC, D: weights.wD };

          // Câmera guiada por semana ou por ângulo escolhido pelo aluno (Frontal / Lateral / Superior)
          if (preset !== "auto") {
            userOrbited = false;
            if (preset === "frontal") desiredCamPos.set(0, 0.8, 7.2);
            else if (preset === "lateral") desiredCamPos.set(7.2, 1.1, 0.4);
            else if (preset === "superior") desiredCamPos.set(0, 7.4, 1.4);
          } else if (!userOrbited && Math.abs(d - lastCamDay) > 0.02) {
            lastCamDay = d;
            const [cx, cy, cz] = journeyStateAtDay(d, sc).cameraPos;
            if (isRelief) desiredCamPos.set(cx * 0.7, cy * 0.45, Math.max(6.8, cz));
            else desiredCamPos.set(cx, cy, cz);
          }
          if (!userOrbited) camera.position.lerp(desiredCamPos, 0.06);

          renderer.clippingPlanes = slc ? [clipPlane] : [];

          const focus = hov ?? act;
          for (const item of rig.tagged) {
            const pw = weightOf[item.phase];
            if (pw <= 0.01) continue;
            const mat = item.mesh.material as ThreeNS.MeshPhysicalMaterial;
            const isLit = focus === item.structureId;
            const isDim = Boolean(focus && !isLit);
            mat.color.setHex(item.baseColor);
            mat.emissive.setHex(isLit ? 0xe2b552 : 0x000000);
            mat.emissiveIntensity = isLit ? 0.34 : 0;
            const baseOp = isDim ? Math.min(item.baseOpacity, 0.28) : item.baseOpacity;
            const finalOp = baseOp * pw;
            mat.transparent = item.transparent || finalOp < 0.99;
            mat.opacity = finalOp;
          }

          controls.update();
          renderer.render(scene, camera);

          if (labelsOn) {
            const w = container.clientWidth || 640;
            const h = container.clientHeight || 410;
            for (const [id, entry] of Object.entries(rig.anchors)) {
              const el = labelElsRef.current[id];
              if (!el) continue;
              const pw = weightOf[entry.phase];
              if (pw < 0.5) {
                el.style.opacity = "0";
                el.style.pointerEvents = "none";
                continue;
              }
              entry.obj.getWorldPosition(proj);
              proj.project(camera);
              if (proj.z > 1) {
                el.style.opacity = "0";
                el.style.pointerEvents = "none";
                continue;
              }
              const x = Math.max(54, Math.min(w - 54, (proj.x * 0.5 + 0.5) * w));
              const y = Math.max(46, Math.min(h - 22, (-proj.y * 0.5 + 0.5) * h));
              el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
              el.style.opacity = "1";
              el.style.pointerEvents = "auto";
            }
          }

          frameId = requestAnimationFrame(renderLoop);
        };
        frameId = requestAnimationFrame(renderLoop);

        cleanup = () => {
          cancelAnimationFrame(frameId);
          window.removeEventListener("resize", onResize);
          renderer.domElement.removeEventListener("pointerdown", onPointerDown);
          renderer.domElement.removeEventListener("pointerup", onPointerUp);
          renderer.domElement.removeEventListener("pointermove", onPointerMove);
          renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
          controls.dispose();
          bump?.dispose();
          reliefGeo.dispose();
          reliefMat.dispose();
          frameGeo.dispose();
          frameMat.dispose();
          plateTexCache.forEach((t) => t.dispose());
          depthTexCache.forEach((t) => t.dispose());
          rig.tagged.forEach((t) => {
            t.mesh.geometry.dispose();
            (t.mesh.material as ThreeNS.Material).dispose();
          });
          renderer.dispose();
        };
      } catch {
        if (!disposed) setWebglError(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [resetTick]);

  function jumpToMilestone(index: number) {
    const target = TIMELAPSE_MILESTONES[Math.max(0, Math.min(TIMELAPSE_MILESTONES.length - 1, index))];
    if (!target) return;
    setPlaying(false);
    onDayChange(target.dayStart + (target.dayEnd - target.dayStart) * 0.55);
  }

  function selectScenario(id: ClinicalScenarioId) {
    onScenarioChange(id);
    if (id !== "normal") {
      setPlaying(false);
      onDayChange(scenarioById(id).day);
    }
  }

  return (
    <div className="bg-night rounded-panel overflow-hidden text-white">
      {/* Cabeçalho do dia atual (idêntico ao 2D!) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="bg-gold rounded-full px-2.5 py-0.5 font-mono font-semibold text-[#241703]">
            {day < 0.5 ? "Dia 0 · Ovulação" : `Dia ${Math.round(day)}`}
          </span>
          <span className="font-mono text-white/75">{gestationalWeekLabel(day)}</span>
          <span className="text-white/40">·</span>
          <span className="font-medium text-white/90">
            {milestone.week === 0 ? "Ovulação e gametas" : `${milestone.week}ª semana embrionária`}
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {WEEK_MARKS.map((w) => (
            <button
              key={w.week}
              type="button"
              onClick={() => {
                setPlaying(false);
                onDayChange(w.day);
              }}
              aria-pressed={milestone.week === w.week}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                milestone.week === w.week
                  ? "bg-white text-[#0b101b]"
                  : "bg-white/10 text-white/75 hover:bg-white/20",
              )}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      {/* Palco 3D contínuo + rótulos flutuantes */}
      <div className="relative h-[360px] w-full overflow-hidden sm:h-[420px]">
        {webglError ? (
          <div className="grid h-full place-items-center p-6 text-center text-sm text-white/75">
            Visualizador 3D indisponível neste navegador — alterne para Progressão 2D acima.
          </div>
        ) : (
          <div
            ref={hostRef}
            className="size-full"
            aria-label={`Progressão 3D contínua — Dia ${Math.round(day)}`}
          />
        )}

        {!webglError && showLabels ? (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {structures.map((s) => {
              const isFocus = (hoveredId ?? activeId) === s.id;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    labelElsRef.current[s.id] = el;
                  }}
                  type="button"
                  onClick={() => onSelect(s.id)}
                  onMouseEnter={() => onHover(s.id)}
                  onMouseLeave={() => onHover(null)}
                  style={{ opacity: 0 }}
                  className={cn(
                    "absolute top-0 left-0 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shadow-lg backdrop-blur transition-colors",
                    isFocus
                      ? "bg-gold text-[#241703]"
                      : "border border-white/20 bg-black/65 text-white/90 hover:bg-black/85",
                  )}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[11px] text-white/80 backdrop-blur">
          {renderMode === "volumetric"
            ? "Peças 3D reais em 360° · arraste para girar · role para zoom · Corte para fatiar"
            : hasColabGlb
              ? "Modelo 3D GLB (Colab GPU) · arraste para girar em 360°"
              : "Prancha em relevo 3D (aguardando .glb do Colab) · arraste para girar"}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/70 p-1 backdrop-blur">
          <button
            type="button"
            aria-pressed={renderMode === "volumetric"}
            onClick={() => setRenderMode("volumetric")}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
              renderMode === "volumetric" ? "bg-gold text-[#241703]" : "text-white/80 hover:text-white",
            )}
          >
            Peças 3D (360°)
          </button>
          <button
            type="button"
            aria-pressed={renderMode === "relief"}
            onClick={() => setRenderMode("relief")}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
              renderMode === "relief" ? "bg-white text-[#0b101b]" : "text-white/80 hover:text-white",
            )}
          >
            {hasColabGlb ? "Modelos GLB (Colab)" : "GLB / Prancha 3D"}
          </button>
        </div>
        <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/70 p-1 backdrop-blur">
          {(
            [
              ["auto", "Livre 360°"],
              ["frontal", "Frontal"],
              ["lateral", "Lateral"],
              ["superior", "Superior"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={cameraPreset === id}
              onClick={() => setCameraPreset(id)}
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors",
                cameraPreset === id ? "bg-white text-[#0b101b]" : "text-white/75 hover:text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Mini-mapa anatômico sincronizado à câmera 3D */}
      <AnatomicalLocationMap
        state={journey}
        onJumpDay={(targetDay) => {
          setPlaying(false);
          onDayChange(targetDay);
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-4 py-2 text-[11px] text-white/75">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#60a5fa]" aria-hidden="true" />
            Epiblasto / Ectoderma
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#f87171]" aria-hidden="true" />
            Mesoderma
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#fbbf24]" aria-hidden="true" />
            Hipoblasto / Endoderma
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#c084fc]" aria-hidden="true" />
            Crista neural
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#f472b6]" aria-hidden="true" />
            Trofoblasto / Córion
          </span>
        </div>
      </div>

      {/* Barra contínua de desenvolvimento (Dia 1 → Dia 28) + controles 3D */}
      <div className="space-y-3 border-t border-white/10 px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPausedAtStepEnd(false);
              if (!playing && day >= 27.8) onDayChange(0);
              else if (!playing && pausedAtStepEnd) onDayChange(Math.min(28, day + 0.02));
              setPlaying((p) => !p);
            }}
            aria-label={playing ? "Pausar progressão 3D" : "Assistir progressão 3D"}
            className="bg-gold inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[#241703]"
          >
            {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
            {playing ? "Pausar" : pausedAtStepEnd ? "Continuar" : "Assistir 3D"}
          </button>

          <button
            type="button"
            onClick={() => {
              const idx = PLAYBACK_SPEEDS.indexOf(speed);
              setSpeed(PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length]!);
            }}
            aria-label="Velocidade da progressão 3D"
            title="Alternar velocidade (0,25× a 2×)"
            className="min-h-9 rounded-full bg-white/10 px-2.5 font-mono text-xs text-white/85 hover:bg-white/20"
          >
            {formatSpeedLabel(speed)}
          </button>

          <button
            type="button"
            aria-pressed={autoPause}
            onClick={() => {
              setAutoPause((v) => !v);
              setPausedAtStepEnd(false);
            }}
            className={cn(
              "inline-flex min-h-9 items-center rounded-full px-2.5 text-xs font-medium",
              autoPause ? "bg-gold/25 text-gold ring-1 ring-gold/50" : "bg-white/10 text-white/70 hover:bg-white/20",
            )}
          >
            Pausar por etapa
          </button>

          <div className="flex min-w-[160px] flex-1 flex-col gap-1">
            <input
              type="range"
              min={0}
              max={28}
              step={0.05}
              value={day}
              onChange={(e) => {
                setPlaying(false);
                onDayChange(Number(e.target.value));
              }}
              aria-label="Barra de desenvolvimento 3D (Dia 0 a Dia 28)"
              className="accent-gold h-2 w-full cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-white/55">
              <span>Dia 0</span>
              <span>Dia 5</span>
              <span>Dia 11</span>
              <span>Dia 17</span>
              <span>Dia 28</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-pressed={showLabels}
              onClick={() => setShowLabels((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                showLabels ? "bg-white/20 text-white" : "bg-white/10 text-white/60",
              )}
            >
              <Tag className="size-3.5" aria-hidden="true" />
              Rótulos
            </button>
            <button
              type="button"
              aria-pressed={showFlows}
              onClick={() => setShowFlows((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                showFlows ? "bg-white/20 text-white" : "bg-white/10 text-white/60",
              )}
            >
              <Compass className="size-3.5" aria-hidden="true" />
              Fluxos
            </button>
            <button
              type="button"
              aria-pressed={sliceOn}
              onClick={() => setSliceOn((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                sliceOn ? "bg-white text-[#0b101b]" : "bg-white/10 text-white hover:bg-white/20",
              )}
            >
              <Scissors className="size-3.5" aria-hidden="true" />
              Corte
            </button>
            <button
              type="button"
              aria-pressed={exploded}
              onClick={() => setExploded((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                exploded ? "bg-white text-[#0b101b]" : "bg-white/10 text-white hover:bg-white/20",
              )}
            >
              <Layers className="size-3.5" aria-hidden="true" />
              Separar camadas
            </button>
            <button
              type="button"
              onClick={() => {
                const c = hostRef.current?.querySelector("canvas");
                if (!c) return;
                const a = document.createElement("a");
                a.href = c.toDataURL("image/png");
                a.download = `atlas-embriologia-3d-dia-${Math.round(day)}.png`;
                a.click();
              }}
              aria-label="Exportar captura 3D para seminário"
              title="Exportar captura 3D (PNG)"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <Camera className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setResetTick((n) => n + 1)}
              aria-label="Recentralizar câmera 3D"
              title="Recentralizar câmera"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Narração detalhada do marco atual */}
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] text-white/60">
                Marco {milestoneIdx + 1} de {TIMELAPSE_MILESTONES.length} · ~{milestone.minDurationSec}s · {milestone.process}
              </p>
              <h3 className="text-gold mt-0.5 text-sm font-semibold">{milestone.title}</h3>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-expanded={showWhatHappens}
                onClick={() => setShowWhatHappens((v) => !v)}
                className={cn(
                  "inline-flex min-h-8 items-center gap-1 rounded-full px-3 text-xs font-medium transition-colors",
                  showWhatHappens
                    ? "bg-white text-[#0b101b]"
                    : "bg-white/10 text-white/85 hover:bg-white/20",
                )}
              >
                <HelpCircle className="size-3.5" aria-hidden="true" />
                O que está acontecendo?
              </button>
              <button
                type="button"
                onClick={() => jumpToMilestone(milestoneIdx - 1)}
                disabled={milestoneIdx <= 0}
                aria-label="Marco anterior"
                className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => jumpToMilestone(milestoneIdx + 1)}
                disabled={milestoneIdx >= TIMELAPSE_MILESTONES.length - 1}
                aria-label="Próximo marco"
                className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          {pausedAtStepEnd ? (
            <p className="mt-2 rounded-lg bg-gold/15 px-3 py-1.5 text-xs font-medium text-gold">
              Etapa concluída (pausa automática) — clique em &ldquo;Continuar&rdquo; ou na seta &ldquo;Próximo&rdquo;.
            </p>
          ) : null}
          <p className="mt-1.5 text-xs leading-relaxed text-white/85">{milestone.explanation}</p>
          {showWhatHappens ? (
            <div className="mt-2.5 rounded-lg border border-white/10 bg-black/30 p-3 text-xs leading-relaxed text-white/85">
              <p>{milestone.mechanismDetail}</p>
              <p className="mt-1.5 font-mono text-[11px] text-white/55">Fonte: {milestone.source}</p>
            </div>
          ) : null}
          {milestone.clinical ? (
            <p className="mt-2 border-t border-white/10 pt-2 text-xs text-white/75">
              <strong className="text-white">Correlação clínica:</strong> {milestone.clinical}
            </p>
          ) : null}
        </div>

        {/* Simulador clínico: "E se der errado?" também no 3D! */}
        <div className="rounded-xl border border-white/10 bg-black/25 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
              <AlertTriangle className="text-gold size-3.5" aria-hidden="true" />
              E se der errado? (Simulador clínico 3D)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CLINICAL_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  aria-pressed={scenarioId === sc.id}
                  onClick={() => selectScenario(sc.id)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    scenarioId === sc.id
                      ? sc.id === "normal"
                        ? "bg-white text-[#0b101b]"
                        : "bg-[#ef4444] text-white"
                      : "bg-white/10 text-white/75 hover:bg-white/20",
                  )}
                >
                  {sc.shortLabel}
                </button>
              ))}
            </div>
          </div>
          {scenarioId !== "normal" ? (
            <div className="mt-2.5 space-y-1 text-xs leading-relaxed text-white/85">
              <p className="font-semibold text-[#fca5a5]">{scenario.label}</p>
              <p>
                {scenario.summary} {scenario.mechanism}
              </p>
              <p className="text-white/70">
                <strong className="text-white">Na prática:</strong> {scenario.preventionOrNote}{" "}
                <span className="text-white/50">({scenario.source})</span>
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
