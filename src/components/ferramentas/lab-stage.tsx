"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Baby,
  Bone,
  ClipboardCheck,
  Dna,
  FlaskConical,
  HeartPulse,
  Microscope,
  PersonStanding,
  ScanLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { EASE_LUXURY, SPRING_SNAPPY } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export interface ShowroomLab {
  readonly id: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly subject: string;
  readonly description: string;
  readonly image: string;
  readonly status: "ativo" | "em_construcao";
  readonly badge: string;
  readonly icon:
    | "anatomy"
    | "histology"
    | "embryology"
    | "practice"
    | "ausculta"
    | "ecg"
    | "physiology"
    | "biochem"
    | "micro"
    | "radiology";
  readonly specs: readonly { readonly label: string; readonly value: string }[];
  readonly actions: readonly {
    readonly label: string;
    readonly href: string;
    readonly primary?: boolean;
  }[];
}

const ICONS: Record<ShowroomLab["icon"], LucideIcon> = {
  anatomy: PersonStanding,
  histology: Microscope,
  embryology: Baby,
  practice: ClipboardCheck,
  ausculta: HeartPulse,
  ecg: Activity,
  physiology: Bone,
  biochem: Dna,
  micro: FlaskConical,
  radiology: ScanLine,
};

type Filter = "todos" | "ativo" | "em_construcao";

/**
 * Showroom interativo de laboratórios Córtex Studio: substitui grades
 * repetitivas de caixas de texto por um palco cinematográfico split-stage
 * onde cada laboratório ganha arte autoral em tela cheia e acesso em 1 clique.
 */
export function LabStage({ labs }: { readonly labs: readonly ShowroomLab[] }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const visible = filter === "todos" ? labs : labs.filter((l) => l.status === filter);
  const [selectedId, setSelectedId] = useState<string>(labs[0]?.id ?? "");

  const current = visible.find((l) => l.id === selectedId) ?? visible[0] ?? labs[0]!;
  const CurrentIcon = ICONS[current.icon];

  const activeCount = labs.filter((l) => l.status === "ativo").length;
  const upcomingCount = labs.length - activeCount;

  return (
    <div className="space-y-6">
      {/* Filtro flutuante com pílula elástica */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filtrar laboratórios"
          className="bg-surface-sunken/90 border-line inline-flex items-center gap-1 rounded-full border p-1 backdrop-blur-md"
        >
          {(
            [
              ["todos", `Todos (${labs.length})`],
              ["ativo", `Ativos agora (${activeCount})`],
              ["em_construcao", `Próximas ondas (${upcomingCount})`],
            ] as const
          ).map(([value, label]) => {
            const on = filter === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(value)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                  on ? "text-on-primary" : "text-ink-muted hover:text-ink",
                )}
              >
                {on ? (
                  <m.span
                    layoutId="lab-stage-filter"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="bg-primary absolute inset-0 -z-10 rounded-full shadow-sm"
                  />
                ) : null}
                {label}
              </button>
            );
          })}
        </div>

        <p className="text-ink-faint hidden font-mono text-xs md:block">
          Selecione um laboratório para inspecionar o palco
        </p>
      </div>

      {/* Palco principal Split-Stage */}
      <div className="grid gap-4 lg:grid-cols-[310px_1fr] xl:grid-cols-[340px_1fr]">
        {/* Trilho seletor à esquerda */}
        <div
          aria-label="Lista de laboratórios"
          className="bento-card rounded-hero flex gap-2 overflow-x-auto p-2.5 [scrollbar-width:none] lg:max-h-[540px] lg:flex-col lg:overflow-y-auto"
        >
          {visible.map((lab) => {
            const Icon = ICONS[lab.icon];
            const isSelected = lab.id === current.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setSelectedId(lab.id)}
                onMouseEnter={() => setSelectedId(lab.id)}
                className={cn(
                  "relative flex shrink-0 items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-all duration-200 lg:w-full",
                  isSelected
                    ? "bg-night text-white shadow-md"
                    : "text-ink hover:bg-surface-sunken",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                    isSelected
                      ? "bg-gold/18 text-gold"
                      : "bg-surface-sunken text-ink-muted",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{lab.shortTitle}</span>
                  <span
                    className={cn(
                      "block truncate font-mono text-[0.68rem]",
                      isSelected ? "text-white/65" : "text-ink-faint",
                    )}
                  >
                    {lab.subject}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    lab.status === "ativo"
                      ? "bg-gold shadow-[0_0_8px_rgb(226_181_82/0.8)]"
                      : isSelected
                        ? "bg-white/30"
                        : "bg-line-strong",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Palco cinematográfico em tela cheia */}
        <div className="rounded-hero relative min-h-[440px] overflow-hidden border border-white/10 bg-[#08080a] text-white shadow-[var(--shadow-float)] lg:min-h-[540px]">
          <AnimatePresence mode="wait">
            <m.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.36, ease: EASE_LUXURY }}
              className="relative flex h-full min-h-[440px] flex-col justify-between p-6 sm:p-8 lg:min-h-[540px] lg:p-10"
            >
              <Image
                src={current.image}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 72vw, 100vw"
                className="ken-burns object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(6 6 8 / 0.38) 0%, rgb(6 6 8 / 0.54) 45%, rgb(5 5 7 / 0.96) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
              />

              {/* Topo do palco */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1 font-mono text-xs text-gold backdrop-blur-md">
                  <CurrentIcon className="size-3.5" aria-hidden="true" />
                  {current.subject}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.7rem] uppercase backdrop-blur-md",
                    current.status === "ativo"
                      ? "border border-gold/40 bg-gold/15 text-gold"
                      : "border border-white/15 bg-black/50 text-white/75",
                  )}
                >
                  {current.status === "ativo" ? (
                    <span className="cortex-breathe size-1.5 rounded-full bg-gold" aria-hidden="true" />
                  ) : (
                    <Sparkles className="size-3" aria-hidden="true" />
                  )}
                  {current.badge}
                </span>
              </div>

              {/* Base do palco: título, descrição, telemetria e ações em 1 clique */}
              <div className="relative z-10 mt-auto space-y-5 pt-16">
                <div className="max-w-2xl space-y-2">
                  <h2 className="text-on-photo text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                    {current.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-white/82 sm:text-base">
                    {current.description}
                  </p>
                </div>

                <dl className="flex flex-wrap gap-2.5">
                  {current.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-card border border-white/12 bg-black/50 px-3.5 py-2 backdrop-blur-md"
                    >
                      <dt className="font-mono text-[0.65rem] text-white/55 uppercase">
                        {spec.label}
                      </dt>
                      <dd className="font-mono text-sm font-medium text-white">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                {current.actions.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {current.actions.map((action) => (
                      <Link
                        key={action.href}
                        href={action.href}
                        className={
                          action.primary
                            ? "btn-gold inline-flex min-h-11 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                            : "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-4 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-gold/50 hover:bg-white/15"
                        }
                      >
                        {action.label}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs text-white/80 backdrop-blur-md">
                    <Sparkles className="text-gold size-3.5" aria-hidden="true" />
                    Em desenvolvimento na trilha comercial limpa (100% próprio / bases CC0 & CC BY).
                  </p>
                )}
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Galeria Filmstrip em tela cheia: todos os 10 laboratórios com arte própria */}
      <div className="space-y-3 pt-2">
        <p className="text-ink-faint font-mono text-[0.7rem] tracking-[0.08em] uppercase">
          Galeria visual completa ({labs.length} laboratórios)
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {labs.map((lab) => {
            const isSelected = lab.id === current.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setSelectedId(lab.id)}
                className={cn(
                  "rounded-card group relative isolate flex aspect-[16/10] flex-col justify-end overflow-hidden border p-3 text-left transition-all duration-300",
                  isSelected
                    ? "border-gold ring-2 ring-gold/40 shadow-lg"
                    : "border-white/10 opacity-85 hover:-translate-y-0.5 hover:opacity-100",
                )}
              >
                <Image
                  src={lab.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="z-0 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 z-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                />
                <span className="relative z-10 font-mono text-[0.65rem] text-gold uppercase">
                  {lab.badge}
                </span>
                <span className="relative z-10 text-sm font-semibold leading-tight text-white">
                  {lab.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
