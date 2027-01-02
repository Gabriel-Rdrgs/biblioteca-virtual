"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Microscope, Search, X } from "lucide-react";
import { SafeImage } from "@/components/ui/safe-image";
import {
  masteredStructures,
  thumbnailUrl,
  type SlideCategory,
  type SlideSystem,
} from "@/lib/domain/histology";
import { STUDY_EVENT, loadStudyLog } from "@/lib/study-log";
import { cn } from "@/lib/utils";

/**
 * O acervo de lâminas, feito para crescer: uma busca que acha pela lâmina,
 * pelo órgão ou por uma estrutura ("perineuro" acha o nervo), dois jeitos de
 * agrupar — por tecido, como no começo do curso, ou por sistema, como nos
 * órgãos — e cartões compactos que dizem quanto de cada lâmina você já
 * domina no treino de nomear.
 */

export interface LibrarySlide {
  readonly slug: string;
  readonly title: string;
  readonly organ: string;
  readonly category: SlideCategory;
  readonly system: SlideSystem;
  readonly structures: readonly { readonly id: string; readonly name: string }[];
}

type View = "tecido" | "sistema";

/** Sem acento, minúsculo, espaços simples: "Perineuro" acha "perinéuro". */
function fold(text: string): string {
  return text
    .normalize("NFD")
    // Tira os acentos (os sinais combinantes U+0300–U+036F, depois do NFD).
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

  // O que a pessoa já domina, do histórico deste aparelho (e ao vivo).
  useEffect(() => {
    const load = () => {
      const events = loadStudyLog().events;
      setMastery(Object.fromEntries(slides.map((s) => [s.slug, masteredStructures(events, s.slug).size])));
    };
    load();
    window.addEventListener(STUDY_EVENT, load);
    return () => window.removeEventListener(STUDY_EVENT, load);
  }, [slides]);

  const index = useMemo(() => new Map(slides.map((s) => [s.slug, haystack(s)])), [slides]);
  const q = fold(query.trim());
  const found = q ? slides.filter((s) => index.get(s.slug)!.includes(q)) : slides;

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
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="border-line bg-surface focus-within:border-gold-deep flex min-h-11 flex-1 items-center gap-2 rounded-xl border px-3">
          <Search className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar lâmina, órgão ou estrutura (ex.: perineuro)"
            aria-label="Buscar lâmina"
            className="min-w-0 flex-1 rounded-sm bg-transparent text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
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
        <div className="bg-surface-sunken flex shrink-0 rounded-full p-0.5 text-sm" role="group" aria-label="Agrupar">
          {(
            [
              ["tecido", "Por tecido"],
              ["sistema", "Por sistema"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className={cn(
                "min-h-10 rounded-full px-4",
                view === value ? "seg-on font-medium" : "text-ink-muted hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Atalhos para os grupos: com muitas lâminas, pular direto. */}
      {groups.length > 1 ? (
        <nav aria-label="Grupos" className="mt-4 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.key}
              href={`#grupo-${g.key}`}
              className="border-line hover:bg-surface-sunken rounded-full border px-3 py-1.5 text-sm"
            >
              {g.label} <span className="text-ink-faint">{g.slides.length}</span>
            </a>
          ))}
        </nav>
      ) : null}

      {found.length === 0 ? (
        <p className="text-ink-muted mt-10 text-center text-sm">
          Nenhuma lâmina com “{query}”. Tente o nome do órgão ou de uma estrutura.
        </p>
      ) : (
        <div className="mt-6 space-y-8">
          {groups.map((g) => (
            <section key={g.key} id={`grupo-${g.key}`} aria-labelledby={`h-${g.key}`} className="scroll-mt-24">
              <h2 id={`h-${g.key}`} className="mb-3 flex items-baseline gap-2 text-lg font-medium">
                {g.label}
                <span className="text-ink-faint text-sm font-normal">
                  {g.slides.length} {g.slides.length === 1 ? "lâmina" : "lâminas"}
                </span>
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.slides.map((slide) => {
                  const total = slide.structures.length;
                  const done = Math.min(mastery[slide.slug] ?? 0, total);
                  const hits = q
                    ? slide.structures.filter((x) => fold(x.name).includes(q)).map((x) => x.name)
                    : [];
                  return (
                    <li key={slide.slug}>
                      <Link
                        href={`/histologia/${slide.slug}`}
                        className="glass hover:glass-strong group flex h-full items-center gap-3 overflow-hidden rounded-2xl p-2 pr-4"
                      >
                        <span className="bg-domain-histology-soft relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl">
                          <SafeImage
                            src={thumbnailUrl(slide.slug)}
                            alt=""
                            loading="lazy"
                            className="size-full bg-white object-contain p-1 transition-transform group-hover:scale-110"
                            fallback={
                              <Microscope
                                className="text-domain-histology size-7 opacity-75"
                                aria-hidden="true"
                              />
                            }
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block leading-snug font-medium">{slide.title}</span>
                          <span className="text-ink-faint block truncate text-xs">{slide.organ}</span>
                          {hits.length ? (
                            <span className="text-gold-deep mt-1 block truncate text-xs">
                              Tem: {hits.join(", ")}
                            </span>
                          ) : total ? (
                            <span className="mt-1.5 flex items-center gap-2">
                              <span
                                className="bg-surface-sunken-2 h-1.5 flex-1 overflow-hidden rounded-full"
                                aria-hidden="true"
                              >
                                <span
                                  className="bg-gold block h-full rounded-full"
                                  style={{ width: `${(done / total) * 100}%` }}
                                />
                              </span>
                              <span className="text-ink-faint shrink-0 font-mono text-[0.7rem]">
                                {done}/{total}
                              </span>
                            </span>
                          ) : null}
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
