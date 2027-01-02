"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Microscope, PenLine, Search, X } from "lucide-react";
import { EASE_LUXURY, SPRING_SNAPPY } from "@/components/motion/primitives";
import { SafeImage } from "@/components/ui/safe-image";
import {
  masteredStructures,
  thumbnailUrl,
  type SlideCategory,
  type SlideSystem,
} from "@/lib/domain/histology";
import { STUDY_EVENT, loadStudyLog } from "@/lib/study-log";
import { cn } from "@/lib/utils";

export interface LibrarySlide {
  readonly slug: string;
  readonly title: string;
  readonly organ: string;
  readonly category: SlideCategory;
  readonly system: SlideSystem;
  readonly structures: readonly { readonly id: string; readonly name: string }[];
}

type View = "tecido" | "sistema";

function fold(text: string): string {
  return text
    .normalize("NFD")
    .split("")
    .filter((c) => c.charCodeAt(0) < 0x300 || c.charCodeAt(0) > 0x36f)
    .join("")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function haystack(s: LibrarySlide): string {
  return fold([s.title, s.organ, ...s.structures.map((x) => x.name)].join(" "));
}

/**
 * Mesa Óptica de Microscopia + Bandeja de Lâminas de Vidro:
 * substitui a grade comum de cartões por uma ocular circular iluminada ao vivo
 * (campo escuro com retículo óptico e ficha das estruturas) + lâminas
 * estilizadas como lâminas físicas de vidro de laboratório (etiqueta fosca +
 * lamínula montada).
 */
export function SlideLibrary({
  slides,
  categoryLabels,
  systemLabels,
}: {
  slides: readonly LibrarySlide[];
  categoryLabels: Record<SlideCategory, string>;
  systemLabels: Record<SlideSystem, string>;
}) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("tecido");
  const [mastery, setMastery] = useState<Record<string, number>>({});
  const [activeSlug, setActiveSlug] = useState<string>(slides[0]?.slug ?? "");

  useEffect(() => {
    const load = () => {
      const events = loadStudyLog().events;
      setMastery(
        Object.fromEntries(slides.map((s) => [s.slug, masteredStructures(events, s.slug).size])),
      );
    };
    load();
    window.addEventListener(STUDY_EVENT, load);
    return () => window.removeEventListener(STUDY_EVENT, load);
  }, [slides]);

  const index = useMemo(() => new Map(slides.map((s) => [s.slug, haystack(s)])), [slides]);
  const q = fold(query.trim());
  const found = q ? slides.filter((s) => index.get(s.slug)!.includes(q)) : slides;

  const activeSlide = found.find((s) => s.slug === activeSlug) ?? found[0] ?? slides[0];
  const activeTotal = activeSlide?.structures.length ?? 0;
  const activeDone = activeSlide ? Math.min(mastery[activeSlide.slug] ?? 0, activeTotal) : 0;

  const groups = useMemo(() => {
    const labels: Record<string, string> = view === "tecido" ? categoryLabels : systemLabels;
    return Object.keys(labels)
      .map((key) => ({
        key,
        label: labels[key]!,
        slides: found.filter((s) => (view === "tecido" ? s.category : s.system) === key),
      }))
      .filter((g) => g.slides.length > 0);
  }, [found, view, categoryLabels, systemLabels]);

  return (
    <div className="space-y-8">
      {/* Mesa Óptica com Ocular Circular ao Vivo */}
      {activeSlide ? (
        <section
          aria-label="Ocular de pré-visualização da lâmina"
          className="rounded-hero relative overflow-hidden border border-white/10 bg-[#09090c] p-5 text-white shadow-[var(--shadow-float)] sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgb(192 132 252 / 0.55) 0%, rgb(226 181 82 / 0.25) 55%, transparent 75%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          />

          <AnimatePresence mode="wait">
            <m.div
              key={activeSlide.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              className="relative z-10 grid items-center gap-6 md:grid-cols-[220px_1fr]"
            >
              {/* Ocular circular com retículo óptico */}
              <div className="mx-auto flex flex-col items-center gap-2.5">
                <Link
                  href={`/histologia/${activeSlide.slug}`}
                  aria-label={`Abrir lâmina ${activeSlide.title} no microscópio`}
                  className="group relative flex size-44 items-center justify-center overflow-hidden rounded-full border-2 border-gold/50 bg-[#121218] shadow-[0_0_40px_rgb(192_132_252/0.22),inset_0_0_24px_rgb(0_0_0/0.8)] sm:size-48"
                >
                  <SafeImage
                    src={thumbnailUrl(activeSlide.slug)}
                    alt=""
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                    fallback={
                      <Microscope className="text-gold/60 size-12" aria-hidden="true" />
                    }
                  />
                  {/* Retículo óptico sutil */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-white/15"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-gold/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-6 left-1/2 w-px bg-gold/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute size-10 rounded-full border border-gold/45"
                  />
                </Link>
                <span className="font-mono text-[0.68rem] tracking-widest text-gold uppercase">
                  Ocular · 4× a 100×
                </span>
              </div>

              {/* Dossiê óptico da lâmina selecionada */}
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-white/8 px-3 py-0.5 font-mono text-[0.7rem] text-gold uppercase">
                    {categoryLabels[activeSlide.category]}
                  </span>
                  <span className="rounded-full border border-white/12 bg-black/40 px-3 py-0.5 font-mono text-[0.7rem] text-white/75">
                    {systemLabels[activeSlide.system]}
                  </span>
                  {activeTotal > 0 ? (
                    <span className="ml-auto font-mono text-xs text-white/75">
                      Domínio:{" "}
                      <strong className="text-gold">
                        {activeDone}/{activeTotal}
                      </strong>{" "}
                      estruturas
                    </span>
                  ) : null}
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                    {activeSlide.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-white/70">{activeSlide.organ}</p>
                </div>

                {activeSlide.structures.length > 0 ? (
                  <div className="space-y-1.5">
                    <p className="font-mono text-[0.68rem] tracking-wider text-white/50 uppercase">
                      Estruturas mapeadas nesta lâmina
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSlide.structures.slice(0, 8).map((st) => (
                        <span
                          key={st.id}
                          className="rounded-full border border-white/12 bg-white/6 px-2.5 py-0.5 text-xs text-white/85"
                        >
                          {st.name}
                        </span>
                      ))}
                      {activeSlide.structures.length > 8 ? (
                        <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-xs text-gold">
                          +{activeSlide.structures.length - 8}
                        </span>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href={`/histologia/${activeSlide.slug}`}
                    className="btn-gold inline-flex min-h-10 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  >
                    Abrir no Microscópio
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/histologia/nomear?lamina=${encodeURIComponent(activeSlide.slug)}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-gold/50 hover:bg-white/15"
                  >
                    <PenLine className="size-3.5" aria-hidden="true" />
                    Treinar nesta lâmina
                  </Link>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </section>
      ) : null}

      {/* Barra de busca e alternância com física de mola */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="border-line bg-surface/90 focus-within:border-gold-deep flex min-h-11 flex-1 items-center gap-2 rounded-full border px-4 backdrop-blur-md">
          <Search className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar lâmina, órgão ou estrutura (ex.: perineuro, glomérulo)…"
            aria-label="Buscar lâmina"
            className="min-w-0 flex-1 bg-transparent text-sm focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpar a busca"
              className="text-ink-faint hover:text-ink"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </label>

        <div
          className="bg-surface-sunken/90 border-line inline-flex shrink-0 rounded-full border p-1 text-sm"
          role="group"
          aria-label="Agrupar"
        >
          {(
            [
              ["tecido", "Por tecido"],
              ["sistema", "Por sistema"],
            ] as const
          ).map(([value, label]) => {
            const on = view === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={on}
                onClick={() => setView(value)}
                className={cn(
                  "relative min-h-9 rounded-full px-4 text-xs font-medium transition-colors sm:text-sm",
                  on ? "text-on-primary" : "text-ink-muted hover:text-ink",
                )}
              >
                {on ? (
                  <m.span
                    layoutId="histo-group-pill"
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
      </div>

      {groups.length > 1 ? (
        <nav aria-label="Grupos" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.key}
              href={`#grupo-${g.key}`}
              className="border-line bg-surface/80 hover:border-gold/50 hover:bg-surface-sunken rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm"
            >
              {g.label}{" "}
              <span className="text-ink-faint ml-1 font-mono text-xs">{g.slides.length}</span>
            </a>
          ))}
        </nav>
      ) : null}

      {/* Bandeja de Lâminas Físicas de Vidro */}
      {found.length === 0 ? (
        <p className="text-ink-muted py-10 text-center text-sm">
          Nenhuma lâmina com “{query}”. Tente o nome do órgão ou de uma estrutura.
        </p>
      ) : (
        <div className="space-y-10">
          {groups.map((g) => (
            <section
              key={g.key}
              id={`grupo-${g.key}`}
              aria-labelledby={`h-${g.key}`}
              className="scroll-mt-24 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2 id={`h-${g.key}`} className="text-ink text-lg font-semibold tracking-tight">
                  {g.label}
                </h2>
                <span className="text-ink-faint font-mono text-xs">
                  {g.slides.length} {g.slides.length === 1 ? "lâmina" : "lâminas"}
                </span>
              </div>

              <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {g.slides.map((slide, idx) => {
                  const total = slide.structures.length;
                  const done = Math.min(mastery[slide.slug] ?? 0, total);
                  const isActive = activeSlide?.slug === slide.slug;
                  const hits = q
                    ? slide.structures.filter((x) => fold(x.name).includes(q)).map((x) => x.name)
                    : [];

                  return (
                    <li key={slide.slug}>
                      {/* Lâmina física de microscopia: etiqueta fosca + vidro + lamínula */}
                      <Link
                        href={`/histologia/${slide.slug}`}
                        onMouseEnter={() => setActiveSlug(slide.slug)}
                        onFocus={() => setActiveSlug(slide.slug)}
                        className={cn(
                          "group relative flex h-full items-stretch overflow-hidden rounded-xl border transition-all duration-200",
                          isActive
                            ? "border-gold/70 bg-surface-elevated shadow-[0_10px_28px_rgb(226_181_82/0.16)] -translate-y-0.5"
                            : "border-line bg-surface/85 hover:border-line-strong hover:-translate-y-0.5",
                        )}
                      >
                        {/* Extremidade fosca da lâmina (etiqueta de laboratório) */}
                        <span className="bg-surface-sunken border-line flex w-10 shrink-0 flex-col items-center justify-between border-r py-2.5">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-2 rounded-full transition-colors",
                              isActive ? "bg-gold" : "bg-domain-histology/60",
                            )}
                          />
                          <span className="text-ink-faint font-mono text-[0.62rem] tracking-widest uppercase [writing-mode:vertical-rl]">
                            SL-{String(idx + 1).padStart(2, "0")}
                          </span>
                        </span>

                        {/* Corpo translúcido da lâmina com lamínula redonda */}
                        <span className="flex min-w-0 flex-1 items-center gap-3 p-3">
                          <span className="bg-domain-histology-soft border-line/80 relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-inner">
                            <SafeImage
                              src={thumbnailUrl(slide.slug)}
                              alt=""
                              loading="lazy"
                              className="size-full bg-white object-cover transition-transform duration-500 group-hover:scale-110"
                              fallback={
                                <Microscope
                                  className="text-domain-histology size-6 opacity-80"
                                  aria-hidden="true"
                                />
                              }
                            />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="text-ink block truncate text-sm font-semibold leading-snug">
                              {slide.title}
                            </span>
                            <span className="text-ink-faint block truncate text-xs">
                              {slide.organ}
                            </span>

                            {hits.length ? (
                              <span className="text-accent mt-1 block truncate text-xs font-medium">
                                Contém: {hits.join(", ")}
                              </span>
                            ) : total ? (
                              <span className="mt-2 flex items-center gap-2">
                                <span
                                  className="bg-surface-sunken-2 h-1.5 flex-1 overflow-hidden rounded-full"
                                  aria-hidden="true"
                                >
                                  <span
                                    className="bg-gold block h-full rounded-full transition-all"
                                    style={{ width: `${(done / total) * 100}%` }}
                                  />
                                </span>
                                <span className="text-ink-faint shrink-0 font-mono text-[0.68rem]">
                                  {done}/{total}
                                </span>
                              </span>
                            ) : null}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
