"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Crosshair, Eye, EyeOff, PenLine } from "lucide-react";
import {
  Microscope,
  type MicroscopeField,
  type MicroscopeMarker,
} from "@/components/histologia/microscope";
import {
  DrillPanel,
  useStructureDrill,
  type DrillItem,
  type DrillSlide,
} from "@/components/histologia/structure-drill";
import { structureField, type SlideStructure } from "@/lib/domain/histology";
import { cn } from "@/lib/utils";

/**
 * A lâmina com as estruturas marcadas.
 *
 * Explorar: tocar no nome leva o microscópio até a estrutura, no aumento em
 * que ela se vê, com a seta apontando. Treinar: só a seta, sem nome — a
 * pessoa escreve. É o "apontar e nomear" da prova prática, na lâmina inteira.
 */

type Mode = "explorar" | "treinar";

export function SlideExplorer({
  slide,
  structures,
  caption,
  children,
}: {
  slide: DrillSlide;
  structures: readonly SlideStructure[];
  /** A linha de ajuda e crédito sob o microscópio. */
  caption: ReactNode;
  /** O resto da coluna lateral (o que procurar, como reconhecer…). */
  children: ReactNode;
}) {
  const [mode, setMode] = useState<Mode>("explorar");
  const [active, setActive] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [field, setField] = useState<MicroscopeField | null>(null);

  const items = useMemo<readonly DrillItem[]>(
    () => structures.map((structure) => ({ slide, structure })),
    [slide, structures],
  );
  const drill = useStructureDrill(mode === "treinar" ? items : EMPTY);

  const exploreMarkers = useMemo<readonly MicroscopeMarker[]>(
    () =>
      structures
        .filter((s) => showAll || s.id === active)
        .map((s) => ({ id: s.id, x: s.x, y: s.y, label: s.name, active: s.id === active })),
    [structures, showAll, active],
  );

  function show(structure: SlideStructure) {
    setActive(structure.id);
    // Um objeto novo a cada toque: voltar à mesma estrutura também move.
    setField({ ...structureField(slide, structure) });
  }

  const training = mode === "treinar";
  const current = structures.find((s) => s.id === active);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <Microscope
          slug={slide.slug}
          width={slide.width}
          height={slide.height}
          mpp={slide.mpp}
          field={training ? drill.field : field}
          markers={training ? drill.markers : exploreMarkers}
          onMarkerSelect={
            training
              ? undefined
              : (id) => {
                  const s = structures.find((x) => x.id === id);
                  if (s) show(s);
                }
          }
          className="h-[62vh] min-h-[420px] lg:h-[74vh]"
        />
        {caption}
      </div>

      <aside className="space-y-4">
        {structures.length > 0 ? (
          <section className="glass rounded-panel p-5" aria-labelledby="estruturas">
            <div className="flex items-center justify-between gap-2">
              <h2 id="estruturas" className="text-lg font-medium">
                Estruturas
              </h2>
              <div className="bg-surface-sunken flex rounded-full p-0.5 text-sm" role="group" aria-label="Modo">
                {(
                  [
                    ["explorar", "Explorar", Crosshair],
                    ["treinar", "Treinar", PenLine],
                  ] as const
                ).map(([value, label, Icon]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={mode === value}
                    onClick={() => setMode(value)}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3",
                      mode === value ? "seg-on font-medium" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {training ? (
              <div className="mt-4">
                <DrillPanel drill={drill} />
              </div>
            ) : (
              <>
                <p className="text-ink-faint mt-1 text-xs">
                  Toque num nome: o microscópio vai até ela, no aumento certo.
                </p>
                <ul className="mt-3 space-y-1">
                  {structures.map((s) => {
                    const on = s.id === active;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => show(s)}
                          aria-pressed={on}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors",
                            on ? "bg-night text-white" : "hover:bg-surface-sunken",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn("size-2 shrink-0 rounded-full", on ? "bg-gold" : "bg-gold-deep/50")}
                          />
                          <span className="min-w-0 flex-1 font-medium">{s.name}</span>
                          <span className={cn("font-mono text-xs", on ? "text-gold" : "text-ink-faint")}>
                            {s.magnification}×
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {current ? (
                  <p className="text-ink-muted mt-3 text-sm leading-relaxed">{current.hint}</p>
                ) : null}
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  aria-pressed={showAll}
                  className="text-ink-muted hover:text-ink mt-3 inline-flex items-center gap-1.5 text-sm"
                >
                  {showAll ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                  {showAll ? "Esconder as outras setas" : "Mostrar todas as setas"}
                </button>
              </>
            )}
          </section>
        ) : null}

        {children}
      </aside>
    </div>
  );
}

const EMPTY: readonly DrillItem[] = [];
