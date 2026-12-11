"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Pause, Play, TriangleAlert } from "lucide-react";
import { type AnatomyLayer } from "@/lib/domain/anatomy-types";
import {
  BODY_AXES,
  BODY_MOVEMENTS,
  BODY_PLANES,
  FRAME_SOURCES,
  JOINT_LABELS,
  movementById,
  type AxisId,
  type BodyMovement,
  type JointId,
  type PlaneId,
} from "@/lib/domain/body-frames";
import { sourceHref, sourceLabel, type Provenance } from "@/lib/domain/provenance";
import { cn } from "@/lib/utils";
import { AnatomyViewer, type ViewName } from "./anatomy-viewer";
import { type MotionReport } from "./frame-rig";

/**
 * O modo "Planos e movimentos" do atlas 3D (`/anatomia/atlas?modo=planos`).
 *
 * Duas abas: **planos e eixos** (placas e hastes sobre o corpo inteiro) e
 * **movimentos** (só o esqueleto, com o segmento indo e voltando em volta da
 * articulação, o plano do movimento e o eixo acesos). Cada ficha traz a
 * página do Moore e, quando há, a armadilha de prova.
 *
 * `capture` esconde a interface e congela o movimento: é o que o
 * `tools/render-referenciais.mjs` fotografa para o baralho.
 */

export type ReferenceTab = "planos" | "movimentos";

interface Props {
  readonly initialTab?: ReferenceTab;
  readonly initialPlanes?: readonly PlaneId[];
  readonly initialAxes?: readonly AxisId[];
  readonly initialMovement?: string;
  /** Na captura: em qual ponta do movimento parar ("a" = range[0], "b" = range[1]). */
  readonly phase?: "a" | "b";
  readonly view?: ViewName;
  readonly capture?: boolean;
}

const ALL_LAYERS: Readonly<Record<AnatomyLayer, boolean>> = {
  skeleton: true,
  "deep muscles": true,
  "superficial muscles": true,
};
const BONES_ONLY: Readonly<Record<AnatomyLayer, boolean>> = {
  skeleton: true,
  "deep muscles": false,
  "superficial muscles": false,
};

const STAGE =
  "rounded-panel relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#1b2333,#0a0d14_70%)]";

const JOINTS = Object.keys(JOINT_LABELS) as JointId[];

function Source({ source }: { source: Provenance }) {
  return (
    <p className="text-ink-faint mt-3 text-xs">
      <Link href={sourceHref(source)} className="hover:text-ink underline underline-offset-2">
        {sourceLabel(source)}
      </Link>
    </p>
  );
}

function Swatch({ color }: { color: string }) {
  // A cor é dado do catálogo (a mesma do 3D), não um tom da interface.
  return (
    <span
      aria-hidden="true"
      className="inline-block size-3 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}

function angleText(angle: number): string {
  const v = Math.round(Math.abs(angle));
  return `${v}°`;
}

export function ReferenceFrames({
  initialTab,
  initialPlanes,
  initialAxes,
  initialMovement,
  phase,
  view,
  capture = false,
}: Props) {
  const startMovement = (initialMovement && movementById(initialMovement)) || BODY_MOVEMENTS[0];
  const [tab, setTab] = useState<ReferenceTab>(
    initialTab ?? (initialMovement ? "movimentos" : "planos"),
  );
  const [planes, setPlanes] = useState<readonly PlaneId[]>(
    initialPlanes ?? ["mediano", "frontal", "transverso"],
  );
  const [axes, setAxes] = useState<readonly AxisId[]>(initialAxes ?? []);
  const [last, setLast] = useState<PlaneId | AxisId>(
    initialAxes?.[0] ?? initialPlanes?.[0] ?? "mediano",
  );
  const [movementId, setMovementId] = useState(startMovement?.id ?? "");
  const movement: BodyMovement | undefined = movementById(movementId);
  const frozen =
    phase && movement ? (phase === "a" ? movement.range[0] : movement.range[1]) : undefined;
  const [playing, setPlaying] = useState(!capture && frozen === undefined);
  const [angle, setAngle] = useState(frozen ?? 0);
  const [report, setReport] = useState<MotionReport | null>(null);
  // Nos planos, a vista 3/4 mostra os três ao mesmo tempo; de frente, o frontal some.
  const [viewReq, setViewReq] = useState<{ name: ViewName; nonce: number }>(() => ({
    name: view ?? "perspective",
    nonce: 1,
  }));

  const toggle = <T extends string>(list: readonly T[], id: T) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  const motion = tab === "movimentos" && movement ? { id: movement.id, playing, angle } : null;
  const frames = tab === "planos" ? { planes, axes } : null;

  const showTab = (next: ReferenceTab) => {
    if (next === tab) return;
    setTab(next);
    if (next === "planos") setViewReq((v) => ({ name: "perspective", nonce: v.nonce + 1 }));
  };

  const selectMovement = (m: BodyMovement) => {
    setMovementId(m.id);
    setAngle(0);
    setReport(null);
    setPlaying(true);
  };

  const shown =
    report && movement && report.id === movement.id
      ? report
      : {
          angle,
          phase: angle < 0 ? movement?.decreasing : angle > 0 ? movement?.increasing : null,
        };

  const lastPlane = BODY_PLANES.find((p) => p.id === last);
  const lastAxis = BODY_AXES.find((a) => a.id === last);
  const movementPlane = movement?.plane
    ? BODY_PLANES.find((p) => p.id === movement.plane)
    : undefined;
  const movementAxis =
    movement?.rotation.kind === "body"
      ? BODY_AXES.find((a) => movement.rotation.kind === "body" && a.id === movement.rotation.axis)
      : undefined;

  const grouped = useMemo(
    () =>
      JOINTS.map((joint) => ({
        joint,
        items: BODY_MOVEMENTS.filter((m) => m.joint === joint),
      })).filter((g) => g.items.length),
    [],
  );

  const viewer = (
    <AnatomyViewer
      layers={tab === "movimentos" ? BONES_ONLY : ALL_LAYERS}
      frames={frames}
      motion={motion}
      onMotion={setReport}
      frameLabels={!capture}
      view={viewReq}
    />
  );

  if (capture) {
    return (
      <section aria-label="Corpo em 3D" className={cn(STAGE, "fixed inset-0 z-50 rounded-none")}>
        {viewer}
      </section>
    );
  }

  const tabButton = (id: ReferenceTab, label: string) => (
    <button
      key={id}
      type="button"
      role="tab"
      aria-selected={tab === id}
      onClick={() => showTab(id)}
      className={cn(
        "inline-flex min-h-9 items-center rounded-full px-3.5 text-sm font-semibold transition-colors",
        tab === id ? "bg-primary text-on-primary" : "text-white/75 hover:text-white",
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col gap-4 lg:grid lg:h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(0,1fr)_26rem]">
      <section aria-label="Corpo em 3D" className={cn(STAGE, "h-[62dvh] min-h-[22rem] lg:h-auto")}>
        {viewer}
        <div className="absolute inset-x-2 top-2 flex flex-wrap items-center gap-2">
          <Link
            href="/anatomia/atlas"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-black/55 px-3 text-sm font-medium text-white/85 backdrop-blur hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Atlas
          </Link>
          <div
            role="tablist"
            aria-label="O que mostrar"
            className="inline-flex gap-0.5 rounded-full bg-black/55 p-0.5 backdrop-blur"
          >
            {tabButton("planos", "Planos e eixos")}
            {tabButton("movimentos", "Movimentos")}
          </div>
        </div>
        {tab === "movimentos" && movement ? (
          <div className="pointer-events-none absolute inset-x-2 bottom-3 flex justify-center">
            <p
              className="rounded-full bg-black/70 px-4 py-1.5 text-sm font-semibold text-white shadow-lg"
              aria-live="polite"
            >
              {shown.phase ?? "Posição anatômica"}
              <span className="ml-2 font-normal text-white/70 tabular-nums">
                {angleText(shown.angle)}
              </span>
            </p>
          </div>
        ) : null}
      </section>

      <aside className="glass rounded-panel min-h-0 overflow-y-auto p-5" aria-live="polite">
        {tab === "planos" ? (
          <>
            <h2 className="font-display text-lg font-semibold">Planos e eixos</h2>
            <p className="text-ink-muted mt-1 text-sm">
              Sempre a partir da posição anatômica. Toque para acender ou apagar.
            </p>
            <h3 className="text-ink-muted mt-4 text-xs font-semibold tracking-wide uppercase">
              Planos
            </h3>
            <div className="mt-2 grid gap-1.5" role="group" aria-label="Planos">
              {BODY_PLANES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={planes.includes(p.id)}
                  onClick={() => {
                    setPlanes((list) => toggle(list, p.id));
                    setLast(p.id);
                  }}
                  className={cn(
                    "border-line flex min-h-11 items-center gap-2.5 rounded-xl border px-3 text-left text-sm transition-colors",
                    planes.includes(p.id)
                      ? "bg-surface-sunken text-ink"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <Swatch color={p.color} />
                  <span className="font-semibold">{p.label}</span>
                  <span className="text-ink-faint ml-auto text-xs">separa {p.separates}</span>
                </button>
              ))}
            </div>
            <h3 className="text-ink-muted mt-4 text-xs font-semibold tracking-wide uppercase">
              Eixos
            </h3>
            <div className="mt-2 grid gap-1.5" role="group" aria-label="Eixos">
              {BODY_AXES.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={axes.includes(a.id)}
                  onClick={() => {
                    setAxes((list) => toggle(list, a.id));
                    setLast(a.id);
                  }}
                  className={cn(
                    "border-line flex min-h-11 items-center gap-2.5 rounded-xl border px-3 text-left text-sm transition-colors",
                    axes.includes(a.id)
                      ? "bg-surface-sunken text-ink"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  <Swatch color={a.color} />
                  <span className="font-semibold">{a.label}</span>
                  {a.alias ? (
                    <span className="text-ink-faint ml-auto text-xs">ou {a.alias}</span>
                  ) : null}
                </button>
              ))}
            </div>
            {lastPlane || lastAxis ? (
              <div className="bg-surface-sunken mt-4 rounded-xl p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold">
                  <Swatch color={(lastPlane ?? lastAxis)?.color ?? ""} />
                  {(lastPlane ?? lastAxis)?.label}
                  {(lastPlane ?? lastAxis)?.alias ? (
                    <span className="text-ink-faint font-normal">
                      · {(lastPlane ?? lastAxis)?.alias}
                    </span>
                  ) : null}
                </p>
                <p className="text-ink-muted mt-2 leading-relaxed">
                  {(lastPlane ?? lastAxis)?.text}
                </p>
                <Source source={lastPlane ? FRAME_SOURCES.planos : FRAME_SOURCES.movimentos} />
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => showTab("movimentos")}
              className="bg-primary text-on-primary mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-full text-sm font-semibold"
            >
              Ver os movimentos
            </button>
          </>
        ) : movement ? (
          <>
            <h2 className="font-display text-lg font-semibold">
              {JOINT_LABELS[movement.joint]}: {movement.label.toLowerCase()}
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-medium">
              {movementPlane ? (
                <span className="bg-surface-sunken inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
                  <Swatch color={movementPlane.color} />
                  {movementPlane.label}
                </span>
              ) : null}
              <span className="bg-surface-sunken inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
                <Swatch color={movementAxis?.color ?? BODY_AXES[2]?.color ?? ""} />
                Eixo {movement.axisLabel}
              </span>
            </div>
            <p className="text-ink-muted mt-3 text-sm leading-relaxed">{movement.text}</p>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pausar" : "Tocar"}
                className="bg-primary text-on-primary inline-grid size-10 shrink-0 place-items-center rounded-full"
              >
                {playing ? (
                  <Pause className="size-4" aria-hidden="true" />
                ) : (
                  <Play className="size-4" aria-hidden="true" />
                )}
              </button>
              <label className="min-w-0 flex-1 text-xs">
                <span className="text-ink-muted flex justify-between">
                  <span>{movement.range[0] < 0 ? movement.decreasing : ""}</span>
                  <span>{movement.range[1] > 0 ? movement.increasing : ""}</span>
                </span>
                <input
                  type="range"
                  min={movement.range[0]}
                  max={movement.range[1]}
                  step={1}
                  value={Math.round(playing ? shown.angle : angle)}
                  onChange={(e) => {
                    setPlaying(false);
                    setAngle(Number(e.target.value));
                  }}
                  className="w-full accent-[var(--primary)]"
                  aria-label="Ângulo do movimento"
                />
              </label>
            </div>

            {movement.trap ? (
              <div className="bg-surface-sunken mt-4 flex gap-2.5 rounded-xl p-3 text-sm">
                <TriangleAlert className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p>
                  <span className="font-semibold">Na prova: </span>
                  {movement.trap}
                </p>
              </div>
            ) : null}
            <Source source={movement.source} />
            <p className="text-ink-faint mt-1 text-xs">
              Esquemático: o segmento gira inteiro em volta da articulação, no lado esquerdo.
            </p>

            <div className="mt-5 grid gap-3">
              {grouped.map(({ joint, items }) => (
                <div key={joint}>
                  <h3 className="text-ink-muted text-xs font-semibold tracking-wide uppercase">
                    {JOINT_LABELS[joint]}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {items.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        aria-pressed={m.id === movement.id}
                        onClick={() => selectMovement(m)}
                        className={cn(
                          "border-line inline-flex min-h-9 items-center rounded-full border px-3 text-sm transition-colors",
                          m.id === movement.id
                            ? "bg-primary text-on-primary border-transparent"
                            : "text-ink-muted hover:text-ink",
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </aside>
    </div>
  );
}
