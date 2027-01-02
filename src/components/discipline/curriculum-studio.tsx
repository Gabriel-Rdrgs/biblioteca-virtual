"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  BookMarked,
  FileText,
  GraduationCap,
  Layers,
  Route,
  Sparkles,
} from "lucide-react";
import { EASE_LUXURY, SPRING_SNAPPY } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export interface StudioDiscipline {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly summary: string;
  readonly semester: string;
  readonly period: number;
  readonly color: string;
  readonly bookCount: number;
  readonly hasSyllabus: boolean;
}

export interface StudioPeriodGroup {
  readonly period: number;
  readonly label: string;
  readonly current: boolean;
  readonly disciplines: readonly StudioDiscipline[];
}

/**
 * Console Curricular Split-Screen para /disciplinas:
 * substitui a grade comum de caixas por uma espinha dorsal numerada à esquerda
 * e um dossiê obsidiana iluminado pela cor da matéria à direita, com atalhos
 * diretos em 1 clique para tópicos, flashcards, simulados e bibliografia.
 */
export function CurriculumStudio({ groups }: { readonly groups: readonly StudioPeriodGroup[] }) {
  const [periodIdx, setPeriodIdx] = useState(0);
  const activeGroup = groups[periodIdx] ?? groups[0];
  const [selectedId, setSelectedId] = useState<string>(
    activeGroup?.disciplines[0]?.id ?? "",
  );

  if (!activeGroup) return null;

  const active =
    activeGroup.disciplines.find((d) => d.id === selectedId) ?? activeGroup.disciplines[0]!;

  return (
    <div className="space-y-6">
      {/* Seletor de período com pílula elástica */}
      {groups.length > 1 ? (
        <div
          role="tablist"
          aria-label="Períodos do curso"
          className="bg-surface-sunken/90 border-line inline-flex flex-wrap items-center gap-1 rounded-full border p-1 backdrop-blur-md"
        >
          {groups.map((g, idx) => {
            const on = idx === periodIdx;
            return (
              <button
                key={g.period}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setPeriodIdx(idx);
                  setSelectedId(g.disciplines[0]?.id ?? "");
                }}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                  on ? "text-on-primary" : "text-ink-muted hover:text-ink",
                )}
              >
                {on ? (
                  <m.span
                    layoutId="curriculum-period-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="bg-primary absolute inset-0 -z-10 rounded-full shadow-sm"
                  />
                ) : null}
                {g.label}
                {g.current ? " · atual" : ""}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <span className="bg-night text-gold ring-gold/30 rounded-full px-3.5 py-1 font-mono text-xs font-medium ring-1">
            {activeGroup.label} · período atual
          </span>
          <span className="text-ink-faint font-mono text-xs">
            {activeGroup.disciplines.length} unidades curriculares
          </span>
        </div>
      )}

      {/* Split Console */}
      <div className="grid gap-5 lg:grid-cols-[360px_1fr] xl:grid-cols-[400px_1fr]">
        {/* Espinha dorsal numerada de matérias */}
        <div
          aria-label="Lista de matérias"
          className="bento-card rounded-hero divide-line overflow-hidden divide-y"
        >
          {activeGroup.disciplines.map((d, idx) => {
            const isSelected = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedId(d.id)}
                onMouseEnter={() => setSelectedId(d.id)}
                className={cn(
                  "group relative flex w-full items-center gap-3.5 px-4 py-4 text-left transition-all duration-200",
                  isSelected ? "bg-night text-white" : "hover:bg-surface-sunken/80 text-ink",
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-2 left-0 w-1 rounded-r-full transition-opacity"
                  style={{
                    background: d.color,
                    opacity: isSelected ? 1 : 0.45,
                  }}
                />
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums",
                    isSelected ? "text-gold" : "text-ink-faint",
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{d.shortName}</span>
                  <span
                    className={cn(
                      "block truncate text-xs",
                      isSelected ? "text-white/65" : "text-ink-faint",
                    )}
                  >
                    {d.name}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.68rem]",
                    isSelected
                      ? "bg-white/10 text-gold"
                      : "bg-surface-sunken text-ink-faint",
                  )}
                >
                  {d.bookCount} {d.bookCount === 1 ? "livro" : "livros"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dossiê Obsidiana Iluminado da Matéria */}
        <div className="rounded-hero relative flex min-h-[420px] flex-col justify-between overflow-hidden border border-white/10 bg-[#09090c] p-6 text-white shadow-[var(--shadow-float)] sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full opacity-35 blur-3xl transition-colors duration-500"
            style={{
              background: `radial-gradient(circle, ${active.color} 0%, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${active.color}, transparent)`,
            }}
          />

          <AnimatePresence mode="wait">
            <m.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_LUXURY }}
              className="relative z-10 flex h-full flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-xs uppercase backdrop-blur-md"
                    style={{ color: active.color }}
                  >
                    <span
                      className="size-2 rounded-full"
                      style={{ background: active.color }}
                      aria-hidden="true"
                    />
                    {active.shortName}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/6 px-3 py-1 font-mono text-xs text-white/75">
                    {active.semester}
                  </span>
                  {active.hasSyllabus ? (
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-mono text-xs text-gold">
                      Plano de ensino oficial
                    </span>
                  ) : null}
                </div>

                <div>
                  <h2 className="text-on-photo text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
                    {active.name}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                    {active.summary}
                  </p>
                </div>

                <dl className="grid max-w-md grid-cols-2 gap-3 pt-2">
                  <div className="rounded-card border border-white/12 bg-white/5 px-4 py-3">
                    <dt className="font-mono text-[0.68rem] text-white/55 uppercase">
                      Bibliografia
                    </dt>
                    <dd className="mt-0.5 font-mono text-xl font-medium text-white">
                      {active.bookCount} {active.bookCount === 1 ? "título" : "títulos"}
                    </dd>
                  </div>
                  <div className="rounded-card border border-white/12 bg-white/5 px-4 py-3">
                    <dt className="font-mono text-[0.68rem] text-white/55 uppercase">Período</dt>
                    <dd className="mt-0.5 font-mono text-xl font-medium text-white">
                      {active.period}º semestre
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Ações diretas em 1 clique */}
              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="font-mono text-[0.68rem] tracking-wider text-white/55 uppercase">
                  Acesso direto nesta matéria
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/disciplinas/${active.slug}`}
                    className="btn-gold inline-flex min-h-11 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  >
                    Abrir painel da matéria
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/topicos?materia=${encodeURIComponent(active.id)}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-4 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:bg-white/15"
                  >
                    <Route className="size-3.5 text-gold" aria-hidden="true" />
                    Tópicos
                  </Link>
                  <Link
                    href={`/flashcards?materia=${encodeURIComponent(active.id)}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-4 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:bg-white/15"
                  >
                    <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
                    Flashcards
                  </Link>
                  <Link
                    href="/simulados"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-4 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:bg-white/15"
                  >
                    <GraduationCap className="size-3.5 text-gold" aria-hidden="true" />
                    Simulados
                  </Link>
                  <Link
                    href="/livros"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-4 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:bg-white/15"
                  >
                    <BookMarked className="size-3.5 text-gold" aria-hidden="true" />
                    Livros
                  </Link>
                  <Link
                    href="/resumos"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/18 bg-white/8 px-4 text-sm font-medium text-white transition-colors hover:border-gold/50 hover:bg-white/15"
                  >
                    <FileText className="size-3.5 text-gold" aria-hidden="true" />
                    Resumos
                  </Link>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Acesso rápido compacto (mobile/atalho) */}
      <div className="text-ink-faint flex items-center gap-2 text-xs">
        <Layers className="size-3.5" aria-hidden="true" />
        <span>
          Passe o mouse ou toque em qualquer matéria na coluna à esquerda para inspecionar o dossiê e
          abrir trilhas, flashcards ou livros em 1 clique.
        </span>
      </div>
    </div>
  );
}
