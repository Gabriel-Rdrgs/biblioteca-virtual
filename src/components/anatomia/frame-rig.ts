import type * as ThreeModule from "three";
import type { Box3, Group, Matrix4, Mesh, PerspectiveCamera, Scene, Vector3 } from "three";
import { type AnatomyLayer } from "@/lib/domain/anatomy-types";
import {
  BODY_AXES,
  BODY_PLANES,
  inSegments,
  motionAt,
  movementById,
  planeById,
  slabCentroid,
  axisDirection,
  type AxisId,
  type BodyMovement,
  type PivotSpec,
  type PlaneId,
  type RotationAxis,
  type SegmentId,
  type Vec3,
} from "@/lib/domain/body-frames";

/**
 * Planos, eixos e movimentos desenhados sobre o modelo do atlas.
 *
 * Fica fora do `anatomy-viewer.tsx` para não engordar o componente: o viewer
 * cria o "rig" depois de carregar o modelo, chama `tick` no laço de desenho
 * (devolve true quando algo mexeu) e `placeLabels` depois de cada quadro.
 *
 * - **Planos e eixos** (`setFrames`): placas translúcidas do tamanho do corpo,
 *   com a borda acesa, e eixos como hastes com ponta, cada um com o nome.
 * - **Movimento** (`setMotion`): as peças do esqueleto do segmento giram
 *   rígidas, no espaço do mundo, em volta da articulação (`body-frames.ts`).
 *   A matriz original de cada peça fica guardada e volta ao trocar.
 *
 * As cores vêm do catálogo (dado), como as cores dos materiais do viewer.
 */

type Three = typeof ThreeModule;

export interface RigEntry {
  readonly mesh: Mesh;
  readonly key: string;
  readonly layer: AnatomyLayer;
  readonly side: "left" | "right" | "midline";
  readonly box: Box3;
}

export interface FramesSpec {
  readonly planes: readonly PlaneId[];
  readonly axes: readonly AxisId[];
}

export interface MotionSpec {
  readonly id: string;
  /** Em vaivém sozinho; parado, fica em `angle`. */
  readonly playing: boolean;
  readonly angle: number;
}

export interface MotionReport {
  readonly id: string;
  readonly angle: number;
  readonly phase: string | null;
}

interface Mover {
  readonly mesh: Mesh;
  readonly origLocal: Matrix4;
  readonly parentWorld: Matrix4;
  readonly parentInv: Matrix4;
  readonly autoUpdate: boolean;
  readonly inMain: boolean;
  readonly inPose: boolean;
  readonly box: Box3;
}

interface Label {
  readonly el: HTMLElement;
  readonly at: Vector3;
}

interface ActiveMotion {
  readonly movement: BodyMovement;
  readonly movers: Mover[];
  readonly pivot: Vector3;
  readonly axis: Vector3;
  readonly pose: { readonly pivot: Vector3; readonly axis: Vector3; readonly angle: number } | null;
  readonly t0: number;
  spec: MotionSpec;
  last: number | null;
  lastReport: number;
  lastPhase: string | null;
}

export interface FrameRig {
  setFrames: (spec: FramesSpec | null) => void;
  /** Liga um movimento; devolve a caixa que ele varre e de onde olhar, para a câmera. */
  setMotion: (spec: MotionSpec | null) => { box: Box3; dir: Vector3 } | null;
  tick: (now: number) => boolean;
  /** Sem etiquetas: as imagens do baralho não podem trazer a resposta escrita. */
  setLabels: (on: boolean) => void;
  placeLabels: (camera: PerspectiveCamera, width: number, height: number) => void;
  dispose: () => void;
}

const MAX_POINTS = 4000;

const VIEW_DIRS: Readonly<Record<BodyMovement["view"], Vec3>> = {
  front: [0.3, 0.16, 1],
  left: [1, 0.16, 0.3],
  back: [0.3, 0.16, -1],
  perspective: [0.62, 0.45, 0.72],
};

export function createFrameRig(
  THREE: Three,
  opts: {
    readonly scene: Scene;
    readonly entries: readonly RigEntry[];
    readonly bounds: Box3;
    readonly host: HTMLElement;
    readonly reducedMotion: MediaQueryList;
    readonly onReport: (report: MotionReport) => void;
  },
): FrameRig {
  const { scene, entries, bounds, host, reducedMotion, onReport } = opts;
  const framesGroup: Group = new THREE.Group();
  const motionGroup: Group = new THREE.Group();
  scene.add(framesGroup, motionGroup);

  const labelLayer = document.createElement("div");
  labelLayer.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;";
  host.appendChild(labelLayer);
  let frameLabels: Label[] = [];
  let motionLabels: Label[] = [];

  const makeLabel = (text: string, color: string, at: Vector3): Label => {
    const el = document.createElement("span");
    el.textContent = text;
    el.style.cssText =
      "position:absolute;left:0;top:0;display:none;white-space:nowrap;padding:3px 9px;border-radius:9999px;" +
      "background:rgba(10,13,20,.8);color:#fff;font:600 11px/1.2 system-ui,sans-serif;" +
      `border:1.5px solid ${color};box-shadow:0 3px 12px rgba(0,0,0,.4);will-change:transform;`;
    labelLayer.appendChild(el);
    return { el, at };
  };
  const clearLabels = (list: Label[]) => list.forEach((l) => l.el.remove());

  const disposeGroup = (group: Group) => {
    group.traverse((object) => {
      const mesh = object as Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = (mesh as { material?: { dispose: () => void } }).material;
      mat?.dispose();
    });
    group.clear();
  };

  /* ------------------------------------------------- peças e malhas */

  const planeMesh = (color: string, w: number, h: number, normal: Vector3, center: Vector3) => {
    const group = new THREE.Group();
    const geometry = new THREE.PlaneGeometry(w, h);
    const fill = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.17,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    fill.renderOrder = 5;
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.95,
        toneMapped: false,
      }),
    );
    edge.renderOrder = 6;
    group.add(fill, edge);
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal.clone().normalize());
    group.position.copy(center);
    return group;
  };

  /** Uma haste com ponta nos dois lados, vista através do corpo. */
  const axisMesh = (color: string, from: Vector3, to: Vector3, scale = 1) => {
    const group = new THREE.Group();
    const dir = to.clone().sub(from);
    const length = dir.length();
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      depthTest: false,
      depthWrite: false,
      transparent: true,
      opacity: 0.95,
      toneMapped: false,
    });
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0035 * scale, 0.0035 * scale, length, 10),
      mat,
    );
    shaft.renderOrder = 30;
    group.add(shaft);
    for (const sign of [1, -1]) {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.011 * scale, 0.032 * scale, 14), mat);
      tip.position.y = (sign * length) / 2;
      if (sign < 0) tip.rotation.x = Math.PI;
      tip.renderOrder = 30;
      group.add(tip);
    }
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.position.copy(from.clone().add(to).multiplyScalar(0.5));
    return group;
  };

  /* --------------------------------------------- planos e eixos (corpo) */

  const setFrames = (spec: FramesSpec | null) => {
    disposeGroup(framesGroup);
    clearLabels(frameLabels);
    frameLabels = [];
    if (!spec) return;
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const tall = size.y + 0.12;
    const wide = size.x + 0.25;
    const deep = 0.7;
    for (const id of spec.planes) {
      const plane = planeById(id);
      if (!plane) continue;
      const n = new THREE.Vector3(...plane.normal);
      const c = center.clone();
      // Onde o plano corta: na coordenada da normal.
      const axis = plane.normal[0] ? "x" : plane.normal[1] ? "y" : "z";
      if (plane.at !== null) c[axis] = plane.at;
      const [w, h] = axis === "x" ? [deep, tall] : axis === "z" ? [wide, tall] : [wide, deep];
      framesGroup.add(planeMesh(plane.color, w, h, n, c));
      // O nome num canto de cada plano, sem um cobrir o outro: o frontal em cima,
      // os sagitais embaixo, na frente, e o transverso no canto da frente.
      const corner =
        axis === "y"
          ? c.clone().add(new THREE.Vector3(wide / 2 - 0.08, 0, deep / 2))
          : axis === "x"
            ? c.clone().add(new THREE.Vector3(0, -tall / 2 + 0.06, deep / 2 - 0.08))
            : c.clone().add(new THREE.Vector3(-wide / 2 + 0.1, tall / 2 - 0.03, 0));
      frameLabels.push(makeLabel(plane.label, plane.color, corner));
    }
    for (const id of spec.axes) {
      const axis = BODY_AXES.find((a) => a.id === id);
      if (!axis) continue;
      const d = new THREE.Vector3(...axis.direction);
      const half =
        id === "longitudinal" ? tall / 2 + 0.04 : id === "laterolateral" ? wide / 2 : 0.38;
      const from = center.clone().addScaledVector(d, -half);
      const to = center.clone().addScaledVector(d, half);
      // Com o corpo inteiro no quadro, a haste precisa ser mais grossa.
      framesGroup.add(axisMesh(axis.color, from, to, 1.8));
      frameLabels.push(makeLabel(axis.label, axis.color, to.clone().addScaledVector(d, 0.04)));
    }
  };

  /* ------------------------------------------------------- movimento */

  const pointsOf = (keys: readonly string[]): Vec3[] => {
    const wanted = new Set(keys);
    const out: Vec3[] = [];
    const v = new THREE.Vector3();
    for (const e of entries) {
      if (!wanted.has(e.key) || e.side === "right" || e.layer !== "skeleton") continue;
      const attr = e.mesh.geometry.getAttribute("position");
      if (!attr) continue;
      e.mesh.updateWorldMatrix(true, false);
      const step = Math.max(1, Math.floor(attr.count / MAX_POINTS));
      for (let i = 0; i < attr.count; i += step) {
        v.fromBufferAttribute(attr, i).applyMatrix4(e.mesh.matrixWorld);
        out.push([v.x, v.y, v.z]);
      }
    }
    return out;
  };
  const pivotOf = (spec: PivotSpec): Vector3 | null => {
    const p = slabCentroid(pointsOf(spec.keys), spec);
    return p ? new THREE.Vector3(...p) : null;
  };
  /** O ponto e a direção do eixo de giro. Na reta (antebraço), o pivô é a origem dela. */
  const axisOf = (rotation: RotationAxis, pivot: PivotSpec) => {
    if (rotation.kind === "body") {
      const at = pivotOf(pivot);
      return at ? { at, dir: new THREE.Vector3(...axisDirection(rotation.axis)) } : null;
    }
    const from = pivotOf(rotation.from);
    const to = pivotOf(rotation.to);
    if (!from || !to || from.distanceToSquared(to) < 1e-8) return null;
    return { at: from, dir: to.clone().sub(from).normalize() };
  };

  let active: ActiveMotion | null = null;
  const w = new THREE.Matrix4();
  const wPose = new THREE.Matrix4();
  const tmp = new THREE.Matrix4();

  /** A transformação, no mundo, de girar `deg` graus em volta do eixo que passa pelo pivô. */
  const turn = (out: Matrix4, pivot: Vector3, axis: Vector3, deg: number) =>
    out
      .makeTranslation(pivot.x, pivot.y, pivot.z)
      .multiply(tmp.makeRotationAxis(axis, THREE.MathUtils.degToRad(deg)))
      .multiply(tmp.makeTranslation(-pivot.x, -pivot.y, -pivot.z));

  const apply = (m: ActiveMotion, angle: number) => {
    turn(w, m.pivot, m.axis, angle);
    if (m.pose) turn(wPose, m.pose.pivot, m.pose.axis, m.pose.angle);
    const world = new THREE.Matrix4();
    for (const mv of m.movers) {
      world.identity();
      if (mv.inMain) world.multiply(w);
      if (mv.inPose && m.pose) world.multiply(wPose);
      mv.mesh.matrix
        .copy(mv.parentInv)
        .multiply(world)
        .multiply(mv.parentWorld)
        .multiply(mv.origLocal);
      mv.mesh.matrixWorldNeedsUpdate = true;
    }
    host.dataset.motion = `${m.movement.id}:${Math.round(angle)}`;
  };

  const restore = () => {
    if (!active) return;
    for (const mv of active.movers) {
      mv.mesh.matrix.copy(mv.origLocal);
      mv.mesh.matrixAutoUpdate = mv.autoUpdate;
      if (mv.autoUpdate) mv.mesh.updateMatrix();
      mv.mesh.matrixWorldNeedsUpdate = true;
    }
    active = null;
    delete host.dataset.motion;
    disposeGroup(motionGroup);
    clearLabels(motionLabels);
    motionLabels = [];
  };

  const setMotion: FrameRig["setMotion"] = (spec) => {
    if (active && spec && spec.id === active.movement.id) {
      active.spec = spec;
      active.last = null;
      return null;
    }
    restore();
    if (!spec) return null;
    const movement = movementById(spec.id);
    if (!movement) return null;
    const main = axisOf(movement.rotation, movement.pivot);
    if (!main) return null;
    const pose = movement.pose ? axisOf(movement.pose.rotation, movement.pose.pivot) : null;

    // A cabeça gira inteira; nos membros, só o lado esquerdo.
    const sided = (e: RigEntry) => movement.joint === "cabeca" || e.side !== "right";
    const inAny = (key: string, segs: readonly SegmentId[]) => inSegments(key, segs);
    const movers: Mover[] = [];
    for (const e of entries) {
      if (e.layer !== "skeleton" || !sided(e)) continue;
      const inMain = inAny(e.key, movement.segments);
      const inPose = !!movement.pose && inAny(e.key, movement.pose.segments);
      if (!inMain && !inPose) continue;
      const parentWorld = e.mesh.parent ? e.mesh.parent.matrixWorld.clone() : new THREE.Matrix4();
      movers.push({
        mesh: e.mesh,
        origLocal: e.mesh.matrix.clone(),
        parentWorld,
        parentInv: parentWorld.clone().invert(),
        autoUpdate: e.mesh.matrixAutoUpdate,
        inMain,
        inPose,
        box: e.box,
      });
      e.mesh.matrixAutoUpdate = false;
    }

    active = {
      movement,
      movers,
      pivot: main.at,
      axis: main.dir,
      pose:
        pose && movement.pose
          ? { pivot: pose.at, axis: pose.dir, angle: movement.pose.angle }
          : null,
      t0: performance.now(),
      spec,
      last: null,
      lastReport: 0,
      lastPhase: null,
    };

    // A caixa varrida: as peças nas pontas e no meio do caminho, mais o pivô.
    const swept = new THREE.Box3().expandByPoint(main.at);
    const [lo, hi] = movement.range;
    const corner = new THREE.Vector3();
    for (const angle of [lo, lo / 2, 0, hi / 2, hi]) {
      turn(w, main.at, main.dir, angle);
      if (active.pose) turn(wPose, active.pose.pivot, active.pose.axis, active.pose.angle);
      for (const mv of movers) {
        for (let i = 0; i < 8; i++) {
          corner.set(
            i & 1 ? mv.box.max.x : mv.box.min.x,
            i & 2 ? mv.box.max.y : mv.box.min.y,
            i & 4 ? mv.box.max.z : mv.box.min.z,
          );
          if (mv.inPose && active.pose) corner.applyMatrix4(wPose);
          if (mv.inMain) corner.applyMatrix4(w);
          swept.expandByPoint(corner);
        }
      }
    }

    // O plano do movimento, no pivô, e o eixo atravessando-o.
    const size = swept.getSize(new THREE.Vector3());
    const span = Math.max(0.22, Math.max(size.x, size.y, size.z) * 1.12);
    const plane = movement.plane ? BODY_PLANES.find((p) => p.id === movement.plane) : undefined;
    const sweptCenter = swept.getCenter(new THREE.Vector3());
    if (plane) {
      const n = main.dir.clone();
      const c = sweptCenter.clone().addScaledVector(n, -n.dot(sweptCenter.clone().sub(main.at)));
      motionGroup.add(planeMesh(plane.color, span, span, n, c));
      const up = new THREE.Vector3(0, 1, 0);
      const side = Math.abs(n.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : up;
      motionLabels.push(
        makeLabel(plane.label, plane.color, c.clone().addScaledVector(side, span / 2 - 0.02)),
      );
    }
    const rotation = movement.rotation;
    const bodyAxis =
      rotation.kind === "body" ? BODY_AXES.find((x) => x.id === rotation.axis) : undefined;
    const axisColor = bodyAxis?.color ?? BODY_AXES[2]?.color ?? "#30c27c";
    const reach =
      movement.rotation.kind === "line"
        ? (pivotOf(movement.rotation.to)?.distanceTo(main.at) ?? 0.25) + 0.06
        : Math.max(0.1, span * 0.32);
    const back = movement.rotation.kind === "line" ? 0.06 : reach;
    const a = main.at.clone().addScaledVector(main.dir, -back);
    const b = main.at.clone().addScaledVector(main.dir, reach);
    // De perto (pé, cabeça), a haste afina: a ponta não pode cobrir a articulação.
    motionGroup.add(axisMesh(axisColor, a, b, THREE.MathUtils.clamp(span / 0.6, 0.45, 1)));
    motionLabels.push(
      makeLabel(`Eixo ${movement.axisLabel}`, axisColor, b.clone().addScaledVector(main.dir, 0.03)),
    );

    // Um pouco de lado e de cima: o eixo, de ponta para a câmera, viraria só um disco.
    const dir = new THREE.Vector3(...VIEW_DIRS[movement.view]).normalize();
    return { box: swept, dir };
  };

  /** Parado com movimento reduzido: fica na ponta mais longe da posição anatômica. */
  const extreme = (m: BodyMovement) =>
    Math.abs(m.range[0]) >= Math.abs(m.range[1]) ? m.range[0] : m.range[1];

  const tick = (now: number) => {
    const m = active;
    if (!m) return false;
    const { movement, spec } = m;
    let angle: number;
    let phase: string | null;
    if (spec.playing && !reducedMotion.matches) {
      ({ angle, phase } = motionAt(movement, (now - m.t0) / 1000));
    } else {
      angle = spec.playing ? extreme(movement) : spec.angle;
      angle = Math.min(movement.range[1], Math.max(movement.range[0], angle));
      phase = angle < 0 ? movement.decreasing : angle > 0 ? movement.increasing : null;
    }
    if (m.last !== null && Math.abs(angle - m.last) < 1e-3) return false;
    m.last = angle;
    apply(m, angle);
    if (phase !== m.lastPhase || now - m.lastReport > 120) {
      m.lastPhase = phase;
      m.lastReport = now;
      onReport({ id: movement.id, angle, phase });
    }
    return true;
  };

  const projected = new THREE.Vector3();
  const placeLabels = (camera: PerspectiveCamera, width: number, height: number) => {
    for (const { el, at } of [...frameLabels, ...motionLabels]) {
      projected.copy(at).project(camera);
      const inside =
        projected.z < 1 && Math.abs(projected.x) < 1.02 && Math.abs(projected.y) < 1.02;
      el.style.display = inside ? "block" : "none";
      if (!inside) continue;
      // Sem sair da tela: a etiqueta encosta na borda.
      const hw = el.offsetWidth / 2 + 6;
      const x = Math.min(width - hw, Math.max(hw, ((projected.x + 1) / 2) * width));
      const y = Math.min(height - 14, Math.max(14, ((1 - projected.y) / 2) * height));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    }
  };

  return {
    setFrames,
    setMotion,
    tick,
    setLabels: (on) => {
      labelLayer.style.display = on ? "" : "none";
    },
    placeLabels,
    dispose: () => {
      restore();
      setFrames(null);
      scene.remove(framesGroup, motionGroup);
      labelLayer.remove();
    },
  };
}
