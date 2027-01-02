"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Baby,
  FlaskConical,
  Microscope,
  PersonStanding,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SpotlightCard, StaggerGroup, StaggerItem } from "@/components/motion/primitives";

interface VisualPortal {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly image: string;
  readonly glow: "anatomy" | "histology" | "embryology" | "clinical";
  readonly icon: LucideIcon;
  readonly shortcuts: readonly { readonly label: string; readonly href: string }[];
}

const PORTALS: readonly VisualPortal[] = [
  {
    id: "anatomia",
    kicker: "205 estruturas · 44 nervos",
    title: "Atlas de Anatomia 3D",
    description: "Explore músculos, ossos, acidentes ósseos com shader e trajetos nervosos em tempo real.",
    href: "/anatomia/atlas",
    image: "/visuals/portal-anatomia.jpg",
    glow: "anatomy",
    icon: PersonStanding,
    shortcuts: [
      { label: "Abrir 3D", href: "/anatomia/atlas" },
      { label: "Lições", href: "/anatomia/licoes" },
      { label: "Nervos", href: "/anatomia/nervos" },
      { label: "Quiz", href: "/anatomia/quiz" },
    ],
  },
  {
    id: "histologia",
    kicker: "26 lâminas · 4× a 100×",
    title: "Microscópio Virtual",
    description: "Zoom contínuo de alta resolução, contornos destacados e treino direto da prova prática.",
    href: "/histologia",
    image: "/visuals/portal-histologia.jpg",
    glow: "histology",
    icon: Microscope,
    shortcuts: [
      { label: "Lâminas", href: "/histologia" },
      { label: "Nomear", href: "/histologia/nomear" },
      { label: "Quiz", href: "/histologia/quiz" },
    ],
  },
  {
    id: "embriologia",
    kicker: "Dia 0 → Dia 28 · 2D/3D",
    title: "Embriologia Interativa",
    description: "Da ovulação à neurulação com modelo 3D, derivados dos folhetos e simulador clínico.",
    href: "/embriologia",
    image: "/visuals/portal-embriologia.jpg",
    glow: "embryology",
    icon: Baby,
    shortcuts: [
      { label: "Explorar 3D", href: "/embriologia" },
      { label: "Laboratórios", href: "/ferramentas" },
    ],
  },
  {
    id: "treino",
    kicker: "604+ questões · FSRS",
    title: "Arena de Estudo Ativo",
    description: "Questões comentadas, flashcards com repetição espaçada, caderno de erros e gincana.",
    href: "/estudar/agora",
    image: "/visuals/portal-treino.jpg",
    glow: "clinical",
    icon: Zap,
    shortcuts: [
      { label: "Estudar Agora", href: "/estudar/agora" },
      { label: "Rápido", href: "/estudar/rapido" },
      { label: "Erros", href: "/estudar/erros" },
      { label: "Prática", href: "/estudar/pratica" },
      { label: "Flashcards", href: "/flashcards" },
    ],
  },
];

/**
 * Vitrine visual de acesso direto em 1 clique na Home: substitui a navegação
 * em "caça ao tesouro" por 4 portais cinematográficos com atalhos diretos.
 */
export function PortalShowcase() {
  return (
    <section aria-labelledby="acesso-direto-titulo" className="col-span-12 space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-3 px-0.5">
        <div>
          <p className="text-ink-faint font-mono text-[0.7rem] uppercase tracking-[0.08em]">
            Acesso direto · 1 clique
          </p>
          <h2 id="acesso-direto-titulo" className="text-ink text-xl font-semibold tracking-[-0.02em]">
            Estúdio de Laboratórios & Treino
          </h2>
        </div>
        <Link
          href="/ferramentas"
          className="text-ink-muted hover:text-ink inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
        >
          <FlaskConical className="size-4 text-accent" aria-hidden="true" />
          Ver todos os 14 laboratórios
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <StaggerGroup className="grid gap-4 md:grid-cols-2">
        {PORTALS.map((portal) => {
          const Icon = portal.icon;
          return (
            <StaggerItem key={portal.id}>
              <SpotlightCard
                glow={portal.glow}
                className="rounded-hero relative flex min-h-[240px] flex-col justify-between border border-white/10 bg-[#0b0b0d] p-5 text-white shadow-[var(--shadow-float)] sm:min-h-[260px] sm:p-6"
              >
                <Image
                  src={portal.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgb(8 8 10 / 0.35) 0%, rgb(8 8 10 / 0.62) 48%, rgb(6 6 8 / 0.94) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[0.7rem] text-white/90 backdrop-blur-md">
                    <Icon className="text-gold size-3.5" aria-hidden="true" />
                    {portal.kicker}
                  </span>
                  <Link
                    href={portal.href}
                    aria-label={`Abrir ${portal.title}`}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-gold/60 hover:bg-gold hover:text-[#1a1204]"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="relative z-10 mt-10 space-y-3">
                  <Link href={portal.href} className="block">
                    <h3 className="text-on-photo text-2xl font-semibold tracking-[-0.025em] text-white transition-colors group-hover:text-gold">
                      {portal.title}
                    </h3>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-white/80">
                      {portal.description}
                    </p>
                  </Link>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {portal.shortcuts.map((sc, idx) => (
                      <Link
                        key={sc.href}
                        href={sc.href}
                        className={
                          idx === 0
                            ? "rounded-full bg-[linear-gradient(#f5d47d,#d29b30)] px-3 py-1 text-xs font-semibold text-[#241703] shadow-sm transition-transform hover:-translate-y-0.5"
                            : "rounded-full border border-white/18 bg-black/50 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-md transition-all hover:border-gold/50 hover:bg-white/15"
                        }
                      >
                        {sc.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
