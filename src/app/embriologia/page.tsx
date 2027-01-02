import type { Metadata } from "next";
import Link from "next/link";
import { EmbryologyExplorer } from "@/components/embriologia/embryology-explorer";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { Breadcrumbs } from "@/components/ui/primitives";
import { EMBRYO_STAGES, GERM_DERIVATIVES, GERM_LAYERS } from "@/lib/repository/embriologia";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Embriologia · Linha do tempo do desenvolvimento",
  description:
    "Da foliculogênese à 4ª semana: esquemas interativos com estruturas que acendem, mapa de folhetos e derivados e treino rápido.",
};

export default async function EmbriologiaPage({
  searchParams,
}: {
  searchParams: Promise<{ etapa?: string }>;
}) {
  const { etapa } = await searchParams;
  const activeStageId = etapa ?? EMBRYO_STAGES[0]?.id;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <Breadcrumbs trail={[{ label: "Laboratórios", href: "/ferramentas" }, { label: "Embriologia 2D/3D" }]} />

      <CinematicHero
        image="/visuals/portal-embriologia.jpg"
        eyebrow="CronoLab 4D · Desenvolvimento Humano"
        title="Embriologia Interativa 2D/3D"
        description="Viaje da ovulação à neurulação em um palco interativo: acenda cada estrutura no modelo, simule alterações clínicas ('E se der errado?') e domine todos os derivados dos três folhetos."
        metrics={[
          { value: "D0 → D28", label: "Janela" },
          { value: String(EMBRYO_STAGES.length), label: "Etapas" },
          { value: String(GERM_LAYERS.length), label: "Folhetos" },
          { value: String(GERM_DERIVATIVES.length), label: "Derivados" },
        ]}
        actions={EMBRYO_STAGES.slice(0, 4).map((stage, idx) => ({
          label: `${stage.embryonicAge} · ${stage.title}`,
          href: `/embriologia?etapa=${encodeURIComponent(stage.id)}`,
          primary: idx === 0,
        }))}
      />

      {/* Cronômetro Embrionário Horizontal (4D Time Scrubber) */}
      <Reveal>
        <nav
          aria-label="Linha do tempo embrionária"
          className="rounded-hero relative overflow-hidden border border-white/10 bg-[#09090d] p-4 text-white shadow-[var(--shadow-float)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2dd4bf]/60 to-gold/50"
          />
          <div className="mb-3 flex items-center justify-between gap-2 px-1">
            <span className="font-mono text-[0.68rem] tracking-[0.12em] text-[#2dd4bf] uppercase">
              Linha do Tempo Embrionária · Salto Direto
            </span>
            <span className="font-mono text-[0.68rem] text-white/55">
              {EMBRYO_STAGES.length} marcos do desenvolvimento
            </span>
          </div>

          <ol className="relative flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {EMBRYO_STAGES.map((stage, idx) => {
              const active = stage.id === activeStageId;
              return (
                <li key={stage.id} className="shrink-0">
                  <Link
                    href={`/embriologia?etapa=${encodeURIComponent(stage.id)}`}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition-all duration-200",
                      active
                        ? "border-[#2dd4bf]/60 bg-[#2dd4bf]/15 text-white shadow-[0_0_20px_rgb(45_212_191/0.2)]"
                        : "border-white/10 bg-white/[0.04] text-white/75 hover:border-gold/45 hover:bg-white/[0.08] hover:text-white",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full font-mono text-[0.68rem] font-semibold",
                        active
                          ? "bg-[#2dd4bf] text-[#051a18]"
                          : "bg-white/10 text-gold group-hover:bg-gold group-hover:text-[#1a1204]",
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.65rem] text-white/55 uppercase">
                        {stage.embryonicAge}
                      </span>
                      <span className="block truncate text-xs font-semibold">{stage.title}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      </Reveal>

      {/* Palco do Explorador 2D/3D emoldurado */}
      <Reveal className="bento-card rounded-hero relative overflow-hidden p-4 sm:p-6">
        <EmbryologyExplorer
          stages={EMBRYO_STAGES}
          layers={GERM_LAYERS}
          derivatives={GERM_DERIVATIVES}
          initialStage={etapa}
        />
      </Reveal>
    </div>
  );
}
