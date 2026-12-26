"use client";

import { useEffect, useRef, useState } from "react";
import { Layers, Pause, Play, RotateCcw } from "lucide-react";
import type * as ThreeNS from "three";
import type { EmbryoStageId } from "@/lib/domain/embryology";
import { cn } from "@/lib/utils";

/**
 * Visualizador 3D interativo de Embriologia (Three.js carregado sob demanda).
 *
 * Gera geometria procedural em tempo real para cada uma das 5 etapas de MAC I:
 * - rotação, zoom e toque/clique em qualquer estrutura (raycasting);
 * - destaque dourado na estrutura ativa ou sob o cursor;
 * - controle de evolução/dobramento (0% → 100%) com Play/Pause para assistir
 *   à gastrulação e ao fechamento do tubo neural em 3D;
 * - botão "Separar camadas" para vista explodida.
 */

interface Embryo3DViewerProps {
  readonly stageId: EmbryoStageId;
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
  readonly update: (progress: number, exploded: boolean) => void;
}

const PROGRESS_LABELS: Record<EmbryoStageId, { title: string; start: string; end: string }> = {
  ovario: { title: "Maturação folicular", start: "Recrutamento", end: "Pré-ovulação" },
  luteo: { title: "Sinalização β-hCG", start: "Implantação", end: "Corpo lúteo ativo" },
  extra: { title: "Corte dos anexos", start: "Fechado", end: "Aberto" },
  gastr: { title: "Gastrulação", start: "Bilaminar", end: "Trilaminar" },
  neuro: { title: "Neurulação", start: "Placa neural", end: "Tubo fechado" },
};

function makeMat(
  THREE: typeof ThreeNS,
  color: number,
  opacity = 1,
  roughness = 0.42,
): ThreeNS.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.08,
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

function buildStageRig(THREE: typeof ThreeNS, stageId: EmbryoStageId): StageRig {
  const root = new THREE.Group();
  const tagged: TaggedMesh[] = [];

  if (stageId === "ovario") {
    const configs = [
      { id: "primordial", x: -3.2, r: 0.34, color: 0xe2b552, inner: 0xfde68a },
      { id: "primario", x: -1.8, r: 0.48, color: 0x60a5fa, inner: 0xfde68a },
      { id: "secundario", x: -0.2, r: 0.66, color: 0xf472b6, inner: 0xfde68a },
      { id: "antral", x: 1.5, r: 0.82, color: 0xa78bfa, inner: 0x38bdf8 },
      { id: "graaf", x: 3.4, r: 1.05, color: 0xe2b552, inner: 0x38bdf8 },
    ] as const;

    const groups: ThreeNS.Group[] = [];
    for (const cfg of configs) {
      const g = new THREE.Group();
      g.position.set(cfg.x, 0, 0);
      const outer = new THREE.Mesh(
        new THREE.SphereGeometry(cfg.r, 28, 20, 0, Math.PI * 1.45),
        makeMat(THREE, cfg.color, 0.52, 0.35),
      );
      addTagged(tagged, g, outer, cfg.id, cfg.color, 0.52);

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(cfg.r * 0.45, 22, 16),
        makeMat(THREE, cfg.inner, 0.95, 0.3),
      );
      if (cfg.id === "graaf" || cfg.id === "antral") {
        core.position.set(0.12 * cfg.r, 0.1 * cfg.r, 0);
        const oocyte = new THREE.Mesh(
          new THREE.SphereGeometry(cfg.r * 0.24, 18, 14),
          makeMat(THREE, 0xfef08a, 1, 0.25),
        );
        oocyte.position.set(-0.28 * cfg.r, -0.22 * cfg.r, 0.15 * cfg.r);
        addTagged(tagged, g, oocyte, cfg.id, 0xfef08a, 1);
      }
      addTagged(tagged, g, core, cfg.id, cfg.inner, 0.95);
      root.add(g);
      groups.push(g);
    }

    return {
      root,
      tagged,
      update: (progress, exploded) => {
        groups.forEach((g, idx) => {
          const factor = 0.78 + 0.22 * Math.min(1, progress * 1.4 - idx * 0.12 + 0.35);
          g.scale.setScalar(Math.max(0.65, factor));
          g.position.y = exploded ? (idx % 2 === 0 ? 0.35 : -0.35) : 0;
        });
      },
    };
  }

  if (stageId === "luteo") {
    const blastocyst = new THREE.Group();
    blastocyst.position.set(-1.9, 0.2, 0);

    const tropho = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 32, 24, 0, Math.PI * 1.4),
      makeMat(THREE, 0xf472b6, 0.48, 0.32),
    );
    addTagged(tagged, blastocyst, tropho, "trofoblasto", 0xf472b6, 0.48);

    const icmGroup = new THREE.Group();
    const icmOffsets: readonly [number, number, number][] = [
      [0, 0.55, 0],
      [-0.3, 0.45, 0.15],
      [0.3, 0.45, -0.1],
      [0.12, 0.28, 0.22],
      [-0.18, 0.28, -0.18],
    ];
    for (const [x, y, z] of icmOffsets) {
      const cell = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 18, 14),
        makeMat(THREE, 0x60a5fa, 1, 0.3),
      );
      cell.position.set(x, y, z);
      addTagged(tagged, icmGroup, cell, "embrioblasto", 0x60a5fa, 1);
    }
    blastocyst.add(icmGroup);
    root.add(blastocyst);

    const luteum = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.68, 0.24, 64, 12, 2, 3),
      makeMat(THREE, 0xe2b552, 1, 0.38),
    );
    luteum.position.set(2.0, 0.65, 0);
    addTagged(tagged, root, luteum, "corpo-luteo", 0xe2b552, 1);

    const endo = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.55, 1.6),
      makeMat(THREE, 0xfb7185, 0.92, 0.55),
    );
    endo.position.set(2.0, -1.1, 0);
    addTagged(tagged, root, endo, "endometrio", 0xfb7185, 0.92);

    // Partículas de sinalização β-hCG entre trofoblasto e corpo lúteo
    const hcgDots: ThreeNS.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 10),
        makeMat(THREE, 0xe2b552, 0.95, 0.2),
      );
      root.add(dot);
      hcgDots.push(dot);
    }

    return {
      root,
      tagged,
      update: (progress, exploded) => {
        const spread = exploded ? 0.55 : 0;
        blastocyst.position.x = -1.9 - spread;
        luteum.position.set(2.0 + spread, 0.65 + spread * 0.4, 0);
        luteum.scale.setScalar(0.82 + progress * 0.28);
        endo.position.y = -1.1 - spread * 0.4;
        endo.scale.y = 0.75 + progress * 0.55;
        hcgDots.forEach((dot, i) => {
          const t = (i / 3) * (0.35 + progress * 0.65);
          dot.position.set(-0.45 + t * 1.85, 0.35 + Math.sin(t * Math.PI) * 0.4, 0);
        });
      },
    };
  }

  if (stageId === "extra") {
    const chorion = new THREE.Mesh(
      new THREE.SphereGeometry(2.35, 36, 24, 0, Math.PI * 1.35),
      makeMat(THREE, 0xf472b6, 0.24, 0.35),
    );
    addTagged(tagged, root, chorion, "corion", 0xf472b6, 0.24);

    const amnio = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5),
      makeMat(THREE, 0x38bdf8, 0.42, 0.25),
    );
    amnio.position.set(0, 0.16, 0);
    addTagged(tagged, root, amnio, "amnio", 0x38bdf8, 0.42);

    const yolk = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 28, 18, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      makeMat(THREE, 0xfbbf24, 0.42, 0.3),
    );
    yolk.position.set(0, -0.16, 0);
    addTagged(tagged, root, yolk, "saco-vitelino", 0xfbbf24, 0.42);

    const epi = new THREE.Mesh(
      new THREE.CylinderGeometry(1.14, 1.14, 0.18, 32),
      makeMat(THREE, 0x60a5fa, 1, 0.35),
    );
    epi.position.set(0, 0.1, 0);
    addTagged(tagged, root, epi, "epiblasto", 0x60a5fa, 1);

    const hipo = new THREE.Mesh(
      new THREE.CylinderGeometry(1.14, 1.14, 0.16, 32),
      makeMat(THREE, 0xfbbf24, 1, 0.35),
    );
    hipo.position.set(0, -0.1, 0);
    addTagged(tagged, root, hipo, "hipoblasto", 0xfbbf24, 1);

    return {
      root,
      tagged,
      update: (progress, exploded) => {
        const gap = (exploded ? 0.65 : 0) + progress * 0.35;
        amnio.position.y = 0.16 + gap * 0.9;
        epi.position.y = 0.1 + gap * 0.35;
        hipo.position.y = -0.1 - gap * 0.35;
        yolk.position.y = -0.16 - gap * 0.9;
        chorion.rotation.y = progress * 0.8;
      },
    };
  }

  if (stageId === "gastr") {
    const ecto = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 0.32, 2.8),
      makeMat(THREE, 0x60a5fa, 0.94, 0.35),
    );
    addTagged(tagged, root, ecto, "ectoderma", 0x60a5fa, 0.94);

    const streak = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.14, 1.35, 8, 16),
      makeMat(THREE, 0xe2b552, 1, 0.25),
    );
    streak.rotation.x = Math.PI / 2;
    streak.position.set(0, 0.22, 0.35);
    addTagged(tagged, root, streak, "linha-primitiva", 0xe2b552, 1);

    const meso = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 0.36, 2.6),
      makeMat(THREE, 0xf87171, 0.94, 0.4),
    );
    addTagged(tagged, root, meso, "mesoderma", 0xf87171, 0.94);

    const endo = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 0.3, 2.8),
      makeMat(THREE, 0xfbbf24, 0.96, 0.4),
    );
    addTagged(tagged, root, endo, "endoderma", 0xfbbf24, 0.96);

    return {
      root,
      tagged,
      update: (progress, exploded) => {
        const gap = exploded ? 0.62 : 0.08;
        ecto.position.y = 0.38 + gap;
        streak.position.y = ecto.position.y + 0.18;
        streak.scale.setScalar(0.5 + progress * 0.55);
        meso.scale.x = Math.max(0.08, progress);
        meso.scale.z = Math.max(0.2, 0.35 + progress * 0.65);
        meso.position.y = 0;
        endo.position.y = -0.38 - gap;
      },
    };
  }

  // stageId === "neuro" (4ª semana: neurulação animada em 3D!)
  const neuralSegments: ThreeNS.Mesh[] = [];
  const segCount = 14;
  for (let i = 0; i < segCount; i++) {
    const seg = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.16, 3.2),
      makeMat(THREE, 0x60a5fa, 1, 0.32),
    );
    addTagged(tagged, root, seg, "tubo-neural", 0x60a5fa, 1);
    neuralSegments.push(seg);
  }

  const crestLeft = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.13, 2.8, 8, 12),
    makeMat(THREE, 0xc084fc, 1, 0.3),
  );
  crestLeft.rotation.x = Math.PI / 2;
  addTagged(tagged, root, crestLeft, "crista-neural", 0xc084fc, 1);

  const crestRight = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.13, 2.8, 8, 12),
    makeMat(THREE, 0xc084fc, 1, 0.3),
  );
  crestRight.rotation.x = Math.PI / 2;
  addTagged(tagged, root, crestRight, "crista-neural", 0xc084fc, 1);

  const notochord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 3.2, 20),
    makeMat(THREE, 0xe2b552, 1, 0.28),
  );
  notochord.rotation.x = Math.PI / 2;
  addTagged(tagged, root, notochord, "notocorda", 0xe2b552, 1);

  // 4 pares de somitos ao longo do eixo craniocaudal
  const somites: { left: ThreeNS.Mesh; right: ThreeNS.Mesh; z: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const z = -1.1 + i * 0.73;
    const left = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.56, 0.56),
      makeMat(THREE, 0xf87171, 0.96, 0.4),
    );
    const right = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.56, 0.56),
      makeMat(THREE, 0xf87171, 0.96, 0.4),
    );
    addTagged(tagged, root, left, "somitos", 0xf87171, 0.96);
    addTagged(tagged, root, right, "somitos", 0xf87171, 0.96);
    somites.push({ left, right, z });
  }

  const latLeft = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.34, 3.0),
    makeMat(THREE, 0xfb7185, 0.78, 0.42),
  );
  const latRight = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.34, 3.0),
    makeMat(THREE, 0xfb7185, 0.78, 0.42),
  );
  addTagged(tagged, root, latLeft, "mesoderma-lateral", 0xfb7185, 0.78);
  addTagged(tagged, root, latRight, "mesoderma-lateral", 0xfb7185, 0.78);

  const gut = new THREE.Mesh(
    new THREE.BoxGeometry(4.1, 0.28, 3.1),
    makeMat(THREE, 0xfbbf24, 0.92, 0.4),
  );
  addTagged(tagged, root, gut, "intestino-primitivo", 0xfbbf24, 0.92);

  return {
    root,
    tagged,
    update: (progress, exploded) => {
      const gap = exploded ? 0.5 : 0;
      const t = Math.max(0, Math.min(1, progress));

      // Morphing real-time: placa plana (t=0) → sulco (t=0.5) → tubo fechado (t=1)
      const radius = 0.52;
      const span = 2.6;
      const baseY = 0.92 + gap;
      neuralSegments.forEach((seg, i) => {
        const u = i / (segCount - 1) - 0.5; // -0.5 .. 0.5
        const flatX = u * span;
        const flatY = baseY;
        const angle = -Math.PI / 2 + u * Math.PI * 1.92;
        const tubeX = Math.cos(angle) * radius;
        const tubeY = baseY + 0.18 + Math.sin(angle) * radius;
        seg.position.set(flatX * (1 - t) + tubeX * t, flatY * (1 - t) + tubeY * t, 0);
        seg.rotation.z = (angle + Math.PI / 2) * t;
      });

      // Crista neural destaca-se na borda dorsal ao fechar o tubo
      const crestX = 1.25 * (1 - t) + 0.52 * t;
      const crestY = baseY + 0.14 + 0.52 * t;
      crestLeft.position.set(-crestX, crestY, 0);
      crestRight.position.set(crestX, crestY, 0);

      notochord.position.set(0, -0.05, 0);

      somites.forEach(({ left, right, z }) => {
        left.position.set(-1.1 - gap * 0.45, 0.02, z);
        right.position.set(1.1 + gap * 0.45, 0.02, z);
        const s = 0.65 + t * 0.35;
        left.scale.setScalar(s);
        right.scale.setScalar(s);
      });

      latLeft.position.set(-2.2 - gap * 0.8, -0.08, 0);
      latRight.position.set(2.2 + gap * 0.8, -0.08, 0);

      gut.position.set(0, -0.82 - gap, 0);
    },
  };
}

export function Embryo3DViewer({
  stageId,
  activeId,
  hoveredId,
  onSelect,
  onHover,
}: Embryo3DViewerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  const [exploded, setExploded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const stateRef = useRef({ activeId, hoveredId, progress, exploded, onSelect, onHover });
  stateRef.current = { activeId, hoveredId, progress, exploded, onSelect, onHover };

  // Ao trocar de etapa, começa no estado final (100%) e pausa a animação.
  useEffect(() => {
    setProgress(1);
    setExploded(false);
    setPlaying(false);
  }, [stageId]);

  // Loop de Play/Pause para assistir à evolução (ex.: neurulação).
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.38;
        return next > 1 ? 0 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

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
        const height = container.clientHeight || 360;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x0d111a, 1);
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.set(0, 2.7, 7.2);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minDistance = 3.2;
        controls.maxDistance = 14;
        controls.target.set(0, 0.1, 0);

        scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.05));
        const key = new THREE.DirectionalLight(0xffffff, 1.35);
        key.position.set(5, 8, 6);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x93c5fd, 0.65);
        rim.position.set(-6, 3, -5);
        scene.add(rim);

        const rig = buildStageRig(THREE, stageId);
        scene.add(rig.root);

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        let downX = 0;
        let downY = 0;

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
          const h = container.clientHeight || 360;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", onResize);

        const renderLoop = () => {
          if (disposed) return;
          const { activeId: act, hoveredId: hov, progress: prog, exploded: exp } = stateRef.current;
          rig.update(prog, exp);

          const focus = hov ?? act;
          for (const item of rig.tagged) {
            const mat = item.mesh.material as ThreeNS.MeshStandardMaterial;
            const isLit = focus === item.structureId;
            const isDim = Boolean(focus && !isLit);
            mat.color.setHex(item.baseColor);
            mat.emissive.setHex(isLit ? 0xe2b552 : 0x000000);
            mat.emissiveIntensity = isLit ? 0.38 : 0;
            const targetOpacity = isDim ? Math.min(item.baseOpacity, 0.25) : item.baseOpacity;
            mat.transparent = item.transparent || targetOpacity < 1;
            mat.opacity = targetOpacity;
          }

          controls.update();
          renderer.render(scene, camera);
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

  const meta = PROGRESS_LABELS[stageId];

  return (
    <div className="bg-night rounded-panel overflow-hidden text-white">
      <div className="relative h-[340px] w-full sm:h-[400px]">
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

        <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white/80 backdrop-blur">
          Arraste para girar · role ou pince para zoom · toque numa peça
        </div>
      </div>

      {/* Barra didática de controle da etapa 3D */}
      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-3 text-xs">
        <button
          type="button"
          onClick={() => {
            if (!playing && progress >= 0.99) setProgress(0);
            setPlaying((p) => !p);
          }}
          aria-label={playing ? "Pausar evolução 3D" : "Animar evolução 3D"}
          className="bg-gold inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 font-semibold text-[#241703]"
        >
          {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
          {playing ? "Pausar" : "Animar"}
        </button>

        <label className="flex min-w-[180px] flex-1 items-center gap-2.5">
          <span className="text-white/75">{meta.title}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(progress * 100)}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value) / 100);
            }}
            aria-label={meta.title}
            className="accent-gold h-1.5 flex-1 cursor-pointer"
          />
          <span className="w-24 text-right font-mono text-[11px] text-white/70">
            {progress < 0.35 ? meta.start : progress > 0.75 ? meta.end : `${Math.round(progress * 100)}%`}
          </span>
        </label>

        <div className="flex items-center gap-2">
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
