"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Tag,
} from "lucide-react";
import type * as ThreeNS from "three";
import { STAGE_CHAPTERS, chapterAt } from "@/lib/data/embriologia/animation-steps";
import type { EmbryoStageId } from "@/lib/domain/embryology";
import { cn } from "@/lib/utils";

/**
 * Visualizador 3D orgânico e narrado de Embriologia (Three.js sob demanda).
 *
 * Diferenciais didáticos:
 * - Superfícies orgânicas contínuas com textura celular procedural (bumpMap)
 *   e iluminação de estúdio — nada de caixas retas;
 * - Morphing real-time de vértices (placa neural → sulco → tubo neural fechado,
 *   fluxo de células migrando na gastrulação, pulsos de β-hCG e progesterona);
 * - Animação longa (~16s em 1×, ~32s em 0,5×) dividida em 4 capítulos narrados
 *   passo a passo;
 * - Rótulos 3D flutuantes projetados em tempo real sobre cada estrutura,
 *   clicáveis para focar a ficha correspondente.
 */

export interface StageLabelItem {
  readonly id: string;
  readonly name: string;
}

interface Embryo3DViewerProps {
  readonly stageId: EmbryoStageId;
  readonly structures: readonly StageLabelItem[];
  readonly activeId: string | null;
  readonly hoveredId: string | null;
  readonly onSelect: (id: string) => void;
  readonly onHover: (id: string | null) => void;
}

interface TaggedMesh {
  readonly structureId: string;
  readonly mesh: ThreeNS.Mesh;
  readonly baseColor: number;
  readonly baseOpacity: number;
  readonly transparent: boolean;
}

interface StageRig {
  readonly root: ThreeNS.Group;
  readonly tagged: TaggedMesh[];
  readonly anchors: Record<string, ThreeNS.Object3D>;
  readonly update: (progress: number, exploded: boolean, elapsed: number) => void;
  readonly disposeExtra?: () => void;
}

/** Gera textura celular orgânica em Canvas para dar relevo biológico às malhas. */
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

  // Células orgânicas determinísticas para relevo sutil de tecido vivo.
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

function addTagged(
  tagged: TaggedMesh[],
  parent: ThreeNS.Object3D,
  mesh: ThreeNS.Mesh,
  structureId: string,
  baseColor: number,
  baseOpacity = 1,
) {
  mesh.userData.structureId = structureId;
  parent.add(mesh);
  tagged.push({
    structureId,
    mesh,
    baseColor,
    baseOpacity,
    transparent: baseOpacity < 1,
  });
}

function makeAnchor(THREE: typeof ThreeNS, parent: ThreeNS.Object3D, x: number, y: number, z: number) {
  const a = new THREE.Object3D();
  a.position.set(x, y, z);
  parent.add(a);
  return a;
}

function buildStageRig(
  THREE: typeof ThreeNS,
  stageId: EmbryoStageId,
  bump: ThreeNS.Texture | null,
): StageRig {
  const root = new THREE.Group();
  const tagged: TaggedMesh[] = [];
  const anchors: Record<string, ThreeNS.Object3D> = {};

  if (stageId === "ovario") {
    // Leito curvo do córtex ovariano
    const stroma = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 4.9, 0.35, 48, 1, false, 0, Math.PI * 2),
      makeBioMat(THREE, 0x3b2638, bump, 0.65, 0.7),
    );
    stroma.position.set(0, -1.25, 0);
    root.add(stroma);

    const configs = [
      { id: "primordial", x: -3.2, z: 0.4, r: 0.36, color: 0xe2b552, cells: 8 },
      { id: "primario", x: -1.85, z: -0.2, r: 0.52, color: 0x60a5fa, cells: 12 },
      { id: "secundario", x: -0.25, z: 0.35, r: 0.72, color: 0xf472b6, cells: 18 },
      { id: "antral", x: 1.5, z: -0.15, r: 0.9, color: 0xa78bfa, cells: 22 },
      { id: "graaf", x: 3.35, z: 0.1, r: 1.15, color: 0xe2b552, cells: 26 },
    ] as const;

    const groups: ThreeNS.Group[] = [];
    for (const cfg of configs) {
      const g = new THREE.Group();
      g.position.set(cfg.x, -0.1, cfg.z);

      // Cápsula / teca em corte translúcido
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(cfg.r, 32, 24, 0, Math.PI * 1.45),
        makeBioMat(THREE, cfg.color, bump, 0.42, 0.35),
      );
      addTagged(tagged, g, shell, cfg.id, cfg.color, 0.42);

      // Coroa de células foliculares/granulosa em torno do folículo
      const ringR = cfg.r * 0.76;
      for (let i = 0; i < cfg.cells; i++) {
        const ang = (i / cfg.cells) * Math.PI * 1.65;
        const cell = new THREE.Mesh(
          new THREE.SphereGeometry(cfg.r * 0.14, 12, 10),
          makeBioMat(THREE, cfg.color, bump, 0.92, 0.4),
        );
        cell.position.set(Math.cos(ang) * ringR, Math.sin(ang) * ringR * 0.65, Math.sin(ang) * 0.15);
        addTagged(tagged, g, cell, cfg.id, cfg.color, 0.92);
      }

      // Antro líquido translúcido nos estágios antral e maduro
      if (cfg.id === "antral" || cfg.id === "graaf") {
        const antrumR = cfg.id === "graaf" ? cfg.r * 0.68 : cfg.r * 0.44;
        const antrum = new THREE.Mesh(
          new THREE.SphereGeometry(antrumR, 24, 18),
          makeBioMat(THREE, 0x38bdf8, null, 0.55, 0.15),
        );
        antrum.position.set(cfg.r * 0.16, cfg.r * 0.14, 0.05);
        addTagged(tagged, g, antrum, cfg.id, 0x38bdf8, 0.55);
      }

      // Ovócito com zona pelúcida
      const oocyte = new THREE.Mesh(
        new THREE.SphereGeometry(cfg.r * 0.28, 22, 16),
        makeBioMat(THREE, 0xfef08a, bump, 1, 0.25),
      );
      if (cfg.id === "graaf" || cfg.id === "antral") {
        oocyte.position.set(-cfg.r * 0.34, -cfg.r * 0.24, 0.14);
      }
      addTagged(tagged, g, oocyte, cfg.id, 0xfef08a, 1);

      anchors[cfg.id] = makeAnchor(THREE, g, 0, cfg.r + 0.32, 0);
      root.add(g);
      groups.push(g);
    }

    return {
      root,
      tagged,
      anchors,
      update: (progress, exploded, elapsed) => {
        groups.forEach((g, idx) => {
          const threshold = idx * 0.2;
          const local = Math.max(0, Math.min(1, (progress - threshold + 0.25) / 0.35));
          const pulse = 1 + Math.sin(elapsed * 2 + idx) * 0.025;
          g.scale.setScalar((0.55 + local * 0.48) * pulse);
          g.position.y = -0.1 + (exploded ? (idx % 2 === 0 ? 0.55 : -0.25) : 0);
        });
      },
    };
  }

  if (stageId === "luteo") {
    const blastocyst = new THREE.Group();
    blastocyst.position.set(-2.0, 0.25, 0);

    // Membrana translúcida do trofoblasto + anel de células trofoblásticas
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1.38, 36, 26, 0, Math.PI * 1.38),
      makeBioMat(THREE, 0xf472b6, bump, 0.38, 0.3),
    );
    addTagged(tagged, blastocyst, shell, "trofoblasto", 0xf472b6, 0.38);

    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const cell = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 12, 10),
        makeBioMat(THREE, 0xf472b6, bump, 0.9, 0.38),
      );
      cell.position.set(Math.cos(a) * 1.32, Math.sin(a) * 1.32, Math.sin(a * 2) * 0.25);
      addTagged(tagged, blastocyst, cell, "trofoblasto", 0xf472b6, 0.9);
    }

    // Massa celular interna (embrioblasto) agrupada no polo superior
    const icm = new THREE.Group();
    const pts: readonly [number, number, number][] = [
      [0, 0.62, 0],
      [-0.32, 0.52, 0.16],
      [0.32, 0.52, -0.12],
      [0.14, 0.34, 0.24],
      [-0.2, 0.34, -0.2],
      [0.02, 0.78, -0.12],
      [-0.18, 0.68, 0.22],
    ];
    for (const [x, y, z] of pts) {
      const c = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 18, 14),
        makeBioMat(THREE, 0x60a5fa, bump, 1, 0.28),
      );
      c.position.set(x, y, z);
      addTagged(tagged, icm, c, "embrioblasto", 0x60a5fa, 1);
    }
    blastocyst.add(icm);
    anchors.embrioblasto = makeAnchor(THREE, blastocyst, 0, 1.15, 0.3);
    anchors.trofoblasto = makeAnchor(THREE, blastocyst, -1.25, -0.95, 0.3);
    root.add(blastocyst);

    // Corpo lúteo lobulado orgânico (aglomerado de lóbulos dourados)
    const luteum = new THREE.Group();
    luteum.position.set(2.1, 0.75, 0);
    const core = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.56, 0.24, 72, 16, 2, 3),
      makeBioMat(THREE, 0xe2b552, bump, 1, 0.38),
    );
    addTagged(tagged, luteum, core, "corpo-luteo", 0xe2b552, 1);
    anchors["corpo-luteo"] = makeAnchor(THREE, luteum, 0, 1.1, 0);
    root.add(luteum);

    // Endométrio decidualizado ondulado com vasos
    const endoGeo = new THREE.PlaneGeometry(2.8, 1.8, 24, 16);
    const pos = endoGeo.attributes.position as ThreeNS.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 2.2) * 0.1 + Math.cos(y * 2.5) * 0.08);
    }
    endoGeo.computeVertexNormals();
    const endo = new THREE.Mesh(endoGeo, makeBioMat(THREE, 0xfb7185, bump, 0.94, 0.5));
    endo.rotation.x = -Math.PI / 2;
    endo.position.set(2.1, -1.15, 0);
    addTagged(tagged, root, endo, "endometrio", 0xfb7185, 0.94);
    anchors.endometrio = makeAnchor(THREE, root, 2.1, -0.65, 0.4);

    // Fluxo animado de β-hCG (dourado) e Progesterona (verde)
    const hcgParticles: ThreeNS.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 12, 10),
        makeBioMat(THREE, 0xfacc15, null, 0.95, 0.2),
      );
      root.add(p);
      hcgParticles.push(p);
    }
    const progParticles: ThreeNS.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 12, 10),
        makeBioMat(THREE, 0x4ade80, null, 0.95, 0.2),
      );
      root.add(p);
      progParticles.push(p);
    }

    return {
      root,
      tagged,
      anchors,
      update: (progress, exploded, elapsed) => {
        const spread = exploded ? 0.55 : 0;
        blastocyst.position.x = -2.0 - spread;
        luteum.position.set(2.1 + spread, 0.75 + spread * 0.35, 0);
        luteum.rotation.y = elapsed * 0.35;
        luteum.scale.setScalar(0.75 + progress * 0.32);
        endo.position.set(2.1 + spread, -1.15 - spread * 0.35, 0);
        endo.scale.set(1, 1, 0.7 + progress * 0.8);

        hcgParticles.forEach((p, i) => {
          const u = ((elapsed * 0.45 + i / hcgParticles.length) % 1) * Math.min(1, progress * 1.8);
          p.position.set(-0.55 + u * 2.1, 0.4 + Math.sin(u * Math.PI) * 0.55, Math.sin(i) * 0.18);
          p.visible = progress > 0.15;
        });
        progParticles.forEach((p, i) => {
          const u = (elapsed * 0.5 + i / progParticles.length) % 1;
          p.position.set(2.1 + spread + Math.sin(u * 4 + i) * 0.2, 0.2 - u * 1.2, 0.2);
          p.visible = progress > 0.45;
        });
      },
    };
  }

  if (stageId === "extra") {
    // Córion translúcido com vilosidades coriônicas orgânicas na borda
    const chorionGroup = new THREE.Group();
    const chorion = new THREE.Mesh(
      new THREE.SphereGeometry(2.45, 40, 28, 0, Math.PI * 1.35),
      makeBioMat(THREE, 0xf472b6, bump, 0.22, 0.35),
    );
    addTagged(tagged, chorionGroup, chorion, "corion", 0xf472b6, 0.22);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 1.35;
      const villus = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.08, 0.38, 6, 10),
        makeBioMat(THREE, 0xf472b6, bump, 0.65, 0.4),
      );
      const vx = Math.cos(a) * 2.55;
      const vz = Math.sin(a) * 2.55;
      villus.position.set(vx, Math.sin(i * 1.7) * 0.7, vz);
      villus.lookAt(vx * 2, villus.position.y * 1.5, vz * 2);
      addTagged(tagged, chorionGroup, villus, "corion", 0xf472b6, 0.65);
    }
    anchors.corion = makeAnchor(THREE, chorionGroup, -2.0, -1.65, 0.4);
    root.add(chorionGroup);

    const amnio = new THREE.Mesh(
      new THREE.SphereGeometry(1.22, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
      makeBioMat(THREE, 0x38bdf8, null, 0.42, 0.18),
    );
    addTagged(tagged, root, amnio, "amnio", 0x38bdf8, 0.42);
    anchors.amnio = makeAnchor(THREE, amnio, 0, 1.25, 0);

    const yolkGroup = new THREE.Group();
    const yolk = new THREE.Mesh(
      new THREE.SphereGeometry(1.22, 32, 20, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      makeBioMat(THREE, 0xfbbf24, bump, 0.44, 0.3),
    );
    addTagged(tagged, yolkGroup, yolk, "saco-vitelino", 0xfbbf24, 0.44);
    // Ilhotas sanguíneas (hematopoiese primitiva) na parede do saco vitelino
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const island = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 8),
        makeBioMat(THREE, 0xef4444, null, 0.9, 0.3),
      );
      island.position.set(Math.cos(a) * 1.05, -0.58 - (i % 2) * 0.22, Math.sin(a) * 1.05);
      addTagged(tagged, yolkGroup, island, "saco-vitelino", 0xef4444, 0.9);
    }
    anchors["saco-vitelino"] = makeAnchor(THREE, yolkGroup, 0, -1.35, 0);
    root.add(yolkGroup);

    const epi = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.2, 0.2, 36),
      makeBioMat(THREE, 0x60a5fa, bump, 1, 0.35),
    );
    addTagged(tagged, root, epi, "epiblasto", 0x60a5fa, 1);
    anchors.epiblasto = makeAnchor(THREE, epi, 1.35, 0.2, 0);

    const hipo = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.2, 0.17, 36),
      makeBioMat(THREE, 0xfbbf24, bump, 1, 0.38),
    );
    addTagged(tagged, root, hipo, "hipoblasto", 0xfbbf24, 1);
    anchors.hipoblasto = makeAnchor(THREE, hipo, -1.35, -0.15, 0);

    return {
      root,
      tagged,
      anchors,
      update: (progress, exploded, elapsed) => {
        const gap = (exploded ? 0.72 : 0.08) + progress * 0.25;
        amnio.position.y = 0.18 + gap;
        epi.position.y = 0.11 + gap * 0.32;
        hipo.position.y = -0.11 - gap * 0.32;
        yolkGroup.position.y = -0.18 - gap;
        chorionGroup.rotation.y = progress * 0.7 + Math.sin(elapsed * 0.4) * 0.06;
      },
    };
  }

  if (stageId === "gastr") {
    // Disco oval orgânico (escala elíptica em cilindro suave)
    const makeDisc = (color: number, h: number, op = 0.96) => {
      const m = new THREE.Mesh(
        new THREE.CylinderGeometry(2.15, 2.2, h, 48, 1),
        makeBioMat(THREE, color, bump, op, 0.38),
      );
      m.scale.set(1.18, 1, 0.82);
      return m;
    };

    const ecto = makeDisc(0x60a5fa, 0.28, 0.92);
    addTagged(tagged, root, ecto, "ectoderma", 0x60a5fa, 0.92);
    anchors.ectoderma = makeAnchor(THREE, ecto, -1.5, 0.35, 0);

    const streakGroup = new THREE.Group();
    const streak = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.13, 1.45, 10, 18),
      makeBioMat(THREE, 0xe2b552, bump, 1, 0.25),
    );
    streak.rotation.x = Math.PI / 2;
    streak.position.set(0, 0, 0.35);
    addTagged(tagged, streakGroup, streak, "linha-primitiva", 0xe2b552, 1);

    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 18, 14),
      makeBioMat(THREE, 0xfde047, bump, 1, 0.22),
    );
    node.position.set(0, 0.04, -0.45);
    addTagged(tagged, streakGroup, node, "linha-primitiva", 0xfde047, 1);
    anchors["linha-primitiva"] = makeAnchor(THREE, streakGroup, 0, 0.45, 0);
    root.add(streakGroup);

    const meso = makeDisc(0xf87171, 0.3, 0.94);
    addTagged(tagged, root, meso, "mesoderma", 0xf87171, 0.94);
    anchors.mesoderma = makeAnchor(THREE, meso, 1.75, 0, 0);

    const endo = makeDisc(0xfbbf24, 0.26, 0.96);
    addTagged(tagged, root, endo, "endoderma", 0xfbbf24, 0.96);
    anchors.endoderma = makeAnchor(THREE, endo, 0, -0.45, 1.35);

    // Fluxo contínuo de 24 células do epiblasto invaginando pela linha primitiva!
    const migratingCells: { mesh: ThreeNS.Mesh; side: number; phase: number; z: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const cell = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 10, 8),
        makeBioMat(THREE, i < 12 ? 0xfbbf24 : 0xf87171, null, 0.95, 0.25),
      );
      root.add(cell);
      migratingCells.push({
        mesh: cell,
        side,
        phase: (i % 12) / 12,
        z: -0.3 + ((i * 37) % 100) / 85,
      });
    }

    return {
      root,
      tagged,
      anchors,
      update: (progress, exploded, elapsed) => {
        const gap = exploded ? 0.68 : 0.14;
        ecto.position.y = 0.36 + gap;
        streakGroup.position.y = ecto.position.y + 0.17;
        streakGroup.scale.setScalar(0.45 + Math.min(1, progress * 1.4) * 0.58);

        const mesoGrow = Math.max(0.06, Math.min(1, (progress - 0.35) / 0.55));
        meso.scale.set(1.18 * mesoGrow, 1, 0.82 * (0.35 + mesoGrow * 0.65));
        meso.position.y = 0;
        meso.visible = progress > 0.28;

        endo.position.y = -0.36 - gap;

        migratingCells.forEach(({ mesh, side, phase, z }, idx) => {
          const isEndoWave = idx < 12;
          const u = (elapsed * 0.35 + phase) % 1;
          const targetY = isEndoWave ? endo.position.y + 0.14 : 0;
          if (u < 0.35) {
            // Desliza na superfície do epiblasto em direção à linha primitiva
            const k = u / 0.35;
            mesh.position.set(side * (1.25 * (1 - k)), ecto.position.y + 0.18, z);
          } else if (u < 0.55) {
            // Mergulha (invagina) pela linha primitiva
            const k = (u - 0.35) / 0.2;
            mesh.position.set(0, ecto.position.y + 0.18 + (targetY - (ecto.position.y + 0.18)) * k, z);
          } else {
            // Espalha-se lateralmente na nova camada
            const k = (u - 0.55) / 0.45;
            mesh.position.set(side * k * 1.75, targetY, z);
          }
          mesh.visible = isEndoWave ? progress > 0.2 : progress > 0.48;
        });
      },
    };
  }

  // stageId === "neuro" (4ª semana: SUPERFÍCIE ORGÂNICA DEFORMÁVEL EM TEMPO REAL!)
  const neuralGeo = new THREE.PlaneGeometry(3.2, 3.2, 40, 14);
  const neuralMesh = new THREE.Mesh(
    neuralGeo,
    makeBioMat(THREE, 0x60a5fa, bump, 0.98, 0.32),
  );
  addTagged(tagged, root, neuralMesh, "tubo-neural", 0x60a5fa, 0.98);
  anchors["tubo-neural"] = makeAnchor(THREE, root, 0, 1.95, 0);

  // Células individuais da crista neural migrando das bordas das pregas
  const crestCells: { mesh: ThreeNS.Mesh; side: number; z: number; idx: number }[] = [];
  for (let i = 0; i < 16; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -1.25 + Math.floor(i / 2) * 0.36;
    const cell = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 14, 12),
      makeBioMat(THREE, 0xc084fc, bump, 1, 0.26),
    );
    addTagged(tagged, root, cell, "crista-neural", 0xc084fc, 1);
    crestCells.push({ mesh: cell, side, z, idx: i });
  }
  anchors["crista-neural"] = makeAnchor(THREE, root, 1.05, 1.65, 0.3);

  // Notocorda orgânica + pulsos indutores subindo para a placa neural
  const notochord = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 2.85, 12, 20),
    makeBioMat(THREE, 0xe2b552, bump, 1, 0.26),
  );
  notochord.rotation.x = Math.PI / 2;
  addTagged(tagged, root, notochord, "notocorda", 0xe2b552, 1);
  anchors.notocorda = makeAnchor(THREE, notochord, 0, 0, 1.65);

  const signalDots: ThreeNS.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const d = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 8),
      makeBioMat(THREE, 0xfde047, null, 0.95, 0.2),
    );
    root.add(d);
    signalDots.push(d);
  }

  // 4 pares de somitos arredondados (elipsoides orgânicos)
  const somites: { left: ThreeNS.Mesh; right: ThreeNS.Mesh; z: number; i: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const z = -1.15 + i * 0.76;
    const mkSomite = () => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 20, 16),
        makeBioMat(THREE, 0xf87171, bump, 0.96, 0.38),
      );
      m.scale.set(1.15, 0.85, 0.82);
      return m;
    };
    const left = mkSomite();
    const right = mkSomite();
    addTagged(tagged, root, left, "somitos", 0xf87171, 0.96);
    addTagged(tagged, root, right, "somitos", 0xf87171, 0.96);
    somites.push({ left, right, z, i });
  }
  anchors.somitos = makeAnchor(THREE, root, -1.25, 0.55, 0.6);

  // Mesoderma intermediário e lateral como lâminas orgânicas arredondadas
  const latLeft = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 2.7, 10, 16),
    makeBioMat(THREE, 0xfb7185, bump, 0.82, 0.42),
  );
  latLeft.rotation.x = Math.PI / 2;
  latLeft.scale.set(2.1, 1, 0.75);
  const latRight = latLeft.clone();
  addTagged(tagged, root, latLeft, "mesoderma-lateral", 0xfb7185, 0.82);
  addTagged(tagged, root, latRight, "mesoderma-lateral", 0xfb7185, 0.82);
  anchors["mesoderma-lateral"] = makeAnchor(THREE, root, 2.35, 0.35, 0.3);

  // Intestino primitivo (endoderma) como superfície deformável encurvando-se em calha!
  const gutGeo = new THREE.PlaneGeometry(4.2, 3.1, 32, 10);
  const gutMesh = new THREE.Mesh(
    gutGeo,
    makeBioMat(THREE, 0xfbbf24, bump, 0.94, 0.38),
  );
  addTagged(tagged, root, gutMesh, "intestino-primitivo", 0xfbbf24, 0.94);
  anchors["intestino-primitivo"] = makeAnchor(THREE, root, 0, -1.25, 1.35);

  return {
    root,
    tagged,
    anchors,
    update: (progress, exploded, elapsed) => {
      const gap = exploded ? 0.58 : 0;
      const t = Math.max(0, Math.min(1, progress));

      // 1. Deforma continuamente a placa neural → sulco → tubo neural fechado!
      const nPos = neuralGeo.attributes.position as ThreeNS.BufferAttribute;
      const radius = 0.54;
      const baseY = 0.88 + gap;
      for (let i = 0; i < nPos.count; i++) {
        // PlaneGeometry original: x em [-1.6, 1.6], y em [-1.6, 1.6] (usaremos y como eixo Z)
        const col = i % 41;
        const row = Math.floor(i / 41);
        const u = col / 40 - 0.5; // -0.5 .. 0.5
        const z = (row / 14 - 0.5) * 3.1;

        const flatX = u * 2.9;
        const flatY = baseY + Math.cos(u * Math.PI) * 0.08;

        // Curva fechada do tubo neural (círculo contínuo suave)
        const angle = -Math.PI / 2 + u * Math.PI * 1.98;
        const tubeX = Math.cos(angle) * radius;
        const tubeY = baseY + 0.22 + Math.sin(angle) * radius;

        // Curva intermediária de sulco neural (t em 0..0.5) + fechamento (0.5..1)
        const fold = t * t * (3 - 2 * t);
        const grooveDip = Math.sin(t * Math.PI) * Math.cos(u * Math.PI * 2) * 0.14;
        nPos.setXYZ(
          i,
          flatX * (1 - fold) + tubeX * fold,
          flatY * (1 - fold) + tubeY * fold - grooveDip,
          z,
        );
      }
      nPos.needsUpdate = true;
      neuralGeo.computeVertexNormals();

      // 2. Migração da crista neural a partir das bordas das pregas
      const migrate = Math.max(0, (t - 0.65) / 0.35);
      crestCells.forEach(({ mesh, side, z, idx }) => {
        const bx = 1.38 * (1 - t) + (0.42 + migrate * 0.52) * t;
        const by = baseY + 0.18 + 0.58 * t - migrate * 0.25;
        mesh.position.set(side * bx, by + Math.sin(elapsed * 2.5 + idx) * 0.03, z);
        mesh.scale.setScalar(0.65 + t * 0.45);
      });

      // 3. Notocorda e sinais indutores subindo para a placa neural
      notochord.position.set(0, -0.08, 0);
      signalDots.forEach((dot, i) => {
        const u = (elapsed * 0.65 + i / signalDots.length) % 1;
        dot.position.set(
          Math.sin(i * 2.1) * 0.12,
          0.08 + u * (baseY - 0.15),
          -1.0 + (i / 5) * 2.0,
        );
        dot.visible = t < 0.55;
      });

      // 4. Somitos surgindo sequencialmente (craniocaudal)
      somites.forEach(({ left, right, z, i }) => {
        const appear = Math.max(0.25, Math.min(1, (t - i * 0.1) / 0.45));
        left.position.set(-1.18 - gap * 0.45, 0.02, z);
        right.position.set(1.18 + gap * 0.45, 0.02, z);
        left.scale.set(1.15 * appear, 0.85 * appear, 0.82 * appear);
        right.scale.set(1.15 * appear, 0.85 * appear, 0.82 * appear);
      });

      latLeft.position.set(-2.35 - gap * 0.8, -0.1, 0);
      latRight.position.set(2.35 + gap * 0.8, -0.1, 0);

      // 5. Dobramento ventral do intestino primitivo (endoderma)
      const gPos = gutGeo.attributes.position as ThreeNS.BufferAttribute;
      for (let i = 0; i < gPos.count; i++) {
        const col = i % 33;
        const row = Math.floor(i / 33);
        const u = col / 32 - 0.5;
        const z = (row / 10 - 0.5) * 3.0;
        const x = u * (4.1 - t * 1.1);
        const arch = -0.82 - gap - Math.pow(u * 2, 2) * (0.15 + t * 0.55);
        gPos.setXYZ(i, x, arch, z);
      }
      gPos.needsUpdate = true;
      gutGeo.computeVertexNormals();
    },
  };
}

export function Embryo3DViewer({
  stageId,
  structures,
  activeId,
  hoveredId,
  onSelect,
  onHover,
}: Embryo3DViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const [progress, setProgress] = useState(0.85);
  const [exploded, setExploded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1>(1);
  const [showLabels, setShowLabels] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const chapters = STAGE_CHAPTERS[stageId];
  const currentChapter = chapterAt(stageId, progress);

  const stateRef = useRef({
    activeId,
    hoveredId,
    progress,
    exploded,
    showLabels,
    onSelect,
    onHover,
  });
  stateRef.current = {
    activeId,
    hoveredId,
    progress,
    exploded,
    showLabels,
    onSelect,
    onHover,
  };

  useEffect(() => {
    setProgress(0.85);
    setExploded(false);
    setPlaying(false);
  }, [stageId]);

  // Enquanto anima, acompanha o capítulo destacando a estrutura protagonista.
  useEffect(() => {
    if (!playing) return;
    onSelect(currentChapter.focusStructureId);
  }, [playing, currentChapter.focusStructureId, onSelect]);

  // Ciclo confortável (~16s em 1×, ~32s em 0,5×) para acompanhar a explicação.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.0625 * speed;
        return next > 1 ? 0 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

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
        const height = container.clientHeight || 400;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x0b0f19, 1);
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
        camera.position.set(0.4, 2.8, 7.6);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minDistance = 3.2;
        controls.maxDistance = 15;
        controls.target.set(0, 0.1, 0);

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
        const rig = buildStageRig(THREE, stageId, bump);
        scene.add(rig.root);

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
          const hits = raycaster.intersectObjects(
            rig.tagged.map((t) => t.mesh),
            false,
          );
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
          const h = container.clientHeight || 400;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        const renderLoop = (now: number) => {
          if (disposed) return;
          const {
            activeId: act,
            hoveredId: hov,
            progress: prog,
            exploded: exp,
            showLabels: labelsOn,
          } = stateRef.current;
          const elapsed = (now - t0) / 1000;
          rig.update(prog, exp, elapsed);

          const focus = hov ?? act;
          for (const item of rig.tagged) {
            const mat = item.mesh.material as ThreeNS.MeshPhysicalMaterial;
            const isLit = focus === item.structureId;
            const isDim = Boolean(focus && !isLit);
            mat.color.setHex(item.baseColor);
            mat.emissive.setHex(isLit ? 0xe2b552 : 0x000000);
            mat.emissiveIntensity = isLit ? 0.34 : 0;
            const targetOpacity = isDim ? Math.min(item.baseOpacity, 0.24) : item.baseOpacity;
            mat.transparent = item.transparent || targetOpacity < 1;
            mat.opacity = targetOpacity;
          }

          controls.update();
          renderer.render(scene, camera);

          // Projeta rótulos 3D flutuantes para coordenadas da tela
          if (labelsOn) {
            const w = container.clientWidth || 640;
            const h = container.clientHeight || 400;
            for (const [id, anchor] of Object.entries(rig.anchors)) {
              const el = labelElsRef.current[id];
              if (!el) continue;
              anchor.getWorldPosition(proj);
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
          rig.disposeExtra?.();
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
  }, [stageId, resetTick]);

  function goToChapter(index: number) {
    const ch = chapters[Math.max(0, Math.min(chapters.length - 1, index))];
    if (!ch) return;
    setPlaying(false);
    setProgress(Math.min(1, ch.start + (ch.end - ch.start) * 0.65));
    onSelect(ch.focusStructureId);
  }

  return (
    <div className="bg-night rounded-panel overflow-hidden text-white">
      {/* Palco 3D + rótulos flutuantes projetados */}
      <div className="relative h-[360px] w-full overflow-hidden sm:h-[430px]">
        {webglError ? (
          <div className="grid h-full place-items-center p-6 text-center text-sm text-white/75">
            Visualizador 3D indisponível neste navegador — alterne para o modo Esquema 2D acima.
          </div>
        ) : (
          <div
            ref={hostRef}
            className="size-full"
            aria-label={`Modelo 3D interativo da etapa ${stageId}`}
          />
        )}

        {/* Etiquetas 3D flutuantes */}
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
          Arraste para girar · role para zoom · toque numa peça ou rótulo
        </div>
      </div>

      {/* Narração passo a passo ao vivo */}
      <div className="border-t border-white/10 bg-white/[0.03] px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {chapters.map((ch) => {
              const active = ch.index === currentChapter.index;
              return (
                <button
                  key={ch.index}
                  type="button"
                  aria-pressed={active}
                  onClick={() => goToChapter(ch.index)}
                  className={cn(
                    "inline-flex min-h-7 items-center rounded-full px-2.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-gold text-[#241703]"
                      : "bg-white/10 text-white/75 hover:bg-white/20",
                  )}
                >
                  Passo {ch.index + 1}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => goToChapter(currentChapter.index - 1)}
              disabled={currentChapter.index === 0}
              aria-label="Passo anterior"
              className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToChapter(currentChapter.index + 1)}
              disabled={currentChapter.index === chapters.length - 1}
              aria-label="Próximo passo"
              className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="text-gold mt-2 text-sm font-semibold">{currentChapter.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-white/80">{currentChapter.description}</p>
      </div>

      {/* Barra de controles de animação e visualização */}
      <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 px-4 py-3 text-xs">
        <button
          type="button"
          onClick={() => {
            if (!playing && progress >= 0.98) setProgress(0);
            setPlaying((p) => !p);
          }}
          aria-label={playing ? "Pausar animação 3D" : "Animar passo a passo"}
          className="bg-gold inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 font-semibold text-[#241703]"
        >
          {playing ? (
            <Pause className="size-3.5" aria-hidden="true" />
          ) : (
            <Play className="size-3.5" aria-hidden="true" />
          )}
          {playing ? "Pausar" : "Animar"}
        </button>

        <button
          type="button"
          onClick={() => setSpeed((s) => (s === 1 ? 0.5 : 1))}
          aria-label="Velocidade da animação"
          className="min-h-9 rounded-full bg-white/10 px-2.5 font-mono text-white/85 hover:bg-white/20"
        >
          {speed === 1 ? "1×" : "0,5×"}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => {
            setPlaying(false);
            setProgress(Number(e.target.value) / 100);
          }}
          aria-label="Linha do tempo da animação 3D"
          className="accent-gold h-1.5 min-w-[120px] flex-1 cursor-pointer"
        />

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={showLabels}
            onClick={() => setShowLabels((v) => !v)}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
              showLabels ? "bg-white/20 text-white" : "bg-white/10 text-white/65 hover:bg-white/20",
            )}
          >
            <Tag className="size-3.5" aria-hidden="true" />
            Rótulos
          </button>
          <button
            type="button"
            aria-pressed={exploded}
            onClick={() => setExploded((v) => !v)}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
              exploded ? "bg-white text-[#0d111a]" : "bg-white/10 text-white hover:bg-white/20",
            )}
          >
            <Layers className="size-3.5" aria-hidden="true" />
            Separar camadas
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
    </div>
  );
}
