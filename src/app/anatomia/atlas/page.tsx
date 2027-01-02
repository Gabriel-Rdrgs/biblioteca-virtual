import type { Metadata } from "next";
import Link from "next/link";
import { Bone, Cable, Compass, GraduationCap, PersonStanding, Target } from "lucide-react";
import { AnatomyAtlas, type AtlasSystem } from "@/components/anatomia/anatomy-atlas";
import { ReferenceFrames } from "@/components/anatomia/reference-frames";
import { type ViewName } from "@/components/anatomia/anatomy-viewer";
import { Breadcrumbs } from "@/components/ui/primitives";
import { anatomyData, anatomyLandmarks } from "@/lib/repository/anatomia";
import { atlasNerves } from "@/lib/repository/anatomia";
import { MODEL_CREDIT } from "@/lib/domain/anatomy-types";
import { axisById, movementById, planeById, type AxisId, type PlaneId } from "@/lib/domain/body-frames";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Atlas 3D",
  description:
    "O corpo em 3D por sistema e por região: fichas de músculos, ossos e nervos, os acidentes ósseos marcados no modelo e o trajeto dos nervos dos membros.",
};

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{
    estrutura?: string;
    sistema?: string;
    regiao?: string;
    acidente?: string;
    lado?: string;
    nervo?: string;
    modo?: string;
    plano?: string;
    eixo?: string;
    movimento?: string;
    fase?: string;
    vista?: string;
    captura?: string;
  }>;
}) {
  const params = await searchParams;
  const { estrutura, sistema, regiao, acidente, nervo, lado } = params;
  const side = lado === "esquerdo" ? "left" : lado === "direito" ? "right" : undefined;
  if (params.modo === "planos") return <FramesMode {...params} />;
  const system: AtlasSystem | undefined =
    sistema === "ossos" || sistema === "musculos" || sistema === "nervos" ? sistema : undefined;
  const regionName = regiao ? anatomyData.regions.find((r) => r.id === regiao)?.name : undefined;

  const quickSystems = [
    { id: "musculos", label: "Músculos", href: "/anatomia/atlas?sistema=musculos", icon: PersonStanding },
    { id: "ossos", label: "Esqueleto", href: "/anatomia/atlas?sistema=ossos", icon: Bone },
    { id: "nervos", label: "Nervos", href: "/anatomia/atlas?sistema=nervos", icon: Cable },
    { id: "planos", label: "Planos & Eixos", href: "/anatomia/atlas?modo=planos", icon: Compass },
  ] as const;

  return (
    <div className="mx-auto max-w-[96rem] space-y-3 px-2 py-2 sm:px-5 sm:py-4">
      <div className="hidden sm:block">
        <Breadcrumbs
          trail={[
            { label: "Atlas de anatomia", href: "/anatomia" },
            ...(regionName && regiao ? [{ label: regionName, href: `/anatomia/regiao/${regiao}` }] : []),
            { label: "Estúdio 3D" },
          ]}
        />
      </div>

      {/* Spatial Glass Telemetry HUD */}
      <div className="rounded-hero relative flex flex-wrap items-center justify-between gap-3 overflow-hidden border border-white/10 bg-[#0a0a0d] px-4 py-3 text-white shadow-[var(--shadow-float)] sm:px-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        />
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/12 px-3 py-1 font-mono text-[0.7rem] tracking-wider text-gold uppercase">
            <span className="cortex-breathe size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Estúdio 3D Interativo
          </span>
          <h1 className="hidden text-sm font-semibold text-white md:block">
            {regionName ? `Região: ${regionName}` : "Corpo Humano Completo · Z-Anatomy"}
          </h1>
        </div>

        <nav aria-label="Sistemas e modos do Atlas 3D" className="flex flex-wrap items-center gap-1.5">
          {quickSystems.map((item) => {
            const Icon = item.icon;
            const active = system === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                  active
                    ? "bg-[linear-gradient(#f5d47d,#d29b30)] font-semibold text-[#1a1204]"
                    : "border border-white/15 bg-white/6 text-white/85 hover:border-gold/45 hover:bg-white/12",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
          <span className="mx-1 hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
          <Link
            href="/anatomia/licoes"
            className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-black/40 px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-gold/40 hover:text-white sm:inline-flex"
          >
            <GraduationCap className="size-3.5 text-gold" aria-hidden="true" />
            Lições
          </Link>
          <Link
            href="/anatomia/quiz"
            className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-black/40 px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-gold/40 hover:text-white sm:inline-flex"
          >
            <Target className="size-3.5 text-gold" aria-hidden="true" />
            Quiz
          </Link>
        </nav>
      </div>

      <AnatomyAtlas
        data={anatomyData}
        landmarks={anatomyLandmarks}
        nerves={atlasNerves()}
        {...(estrutura ? { initialId: estrutura } : {})}
        {...(nervo ? { initialNerve: nervo } : {})}
        {...(system ? { initialSystem: system } : {})}
        {...(regiao ? { initialRegion: regiao } : {})}
        {...(acidente ? { initialLandmark: acidente } : {})}
        {...(side ? { initialSide: side } : {})}
      />
      <p className="text-ink-faint mt-4 text-xs leading-relaxed">{MODEL_CREDIT}</p>
    </div>
  );
}

const VIEWS: readonly ViewName[] = ["front", "back", "left", "right", "perspective"];

/** Só valores do catálogo passam: o resto do endereço é ignorado. */
function FramesMode(params: {
  plano?: string;
  eixo?: string;
  movimento?: string;
  fase?: string;
  vista?: string;
  captura?: string;
}) {
  const list = (value: string | undefined) => (value ?? "").split(",").filter(Boolean);
  const planes = list(params.plano).flatMap((id): PlaneId[] => {
    const p = planeById(id);
    return p ? [p.id] : [];
  });
  const axes = list(params.eixo).flatMap((id): AxisId[] => {
    const a = axisById(id);
    return a ? [a.id] : [];
  });
  const movement = params.movimento ? movementById(params.movimento) : undefined;
  const view = VIEWS.find((v) => v === params.vista);
  const capture = params.captura === "1";
  return (
    <div className="mx-auto max-w-[96rem] px-2 py-2 sm:px-5 sm:py-4">
      <div className="hidden sm:block">
        <Breadcrumbs
          trail={[
            { label: "Atlas de anatomia", href: "/anatomia" },
            { label: "3D", href: "/anatomia/atlas" },
            { label: "Planos e movimentos" },
          ]}
        />
      </div>
      <h1 className="sr-only">Planos, eixos e movimentos</h1>
      <ReferenceFrames
        {...(planes.length || axes.length ? { initialPlanes: planes, initialAxes: axes } : {})}
        {...(movement ? { initialMovement: movement.id } : {})}
        {...(params.fase === "a" || params.fase === "b" ? { phase: params.fase } : {})}
        {...(view ? { view } : {})}
        {...(movement ? {} : planes.length || axes.length ? { initialTab: "planos" as const } : {})}
        capture={capture}
      />
      <p className="text-ink-faint mt-4 text-xs leading-relaxed">{MODEL_CREDIT}</p>
    </div>
  );
}
