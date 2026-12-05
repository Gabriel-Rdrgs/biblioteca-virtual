"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { Crosshair, Eye, EyeOff, PenLine } from "lucide-react";
import {
  Microscope,
  type MicroscopeField,
  type MicroscopeMarker,
  type MicroscopeRegion,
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
 * Explorar: cada estrutura acende inteira — contorno e preenchimento —, como
 * num atlas: passar sobre o nome mostra onde ela está, tocar leva o
 * microscópio até lá, do tamanho certo para caber na tela. "Mostrar todas"
 * contorna todas, e tocar num contorno também o escolhe.
 *
 * Treinar: só a seta, sem nome — o "apontar e nomear" da prova prática. Ao
 * responder, a região acende.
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
  const [hover, setHover] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [field, setField] = useState<MicroscopeField | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  const items = useMemo<readonly DrillItem[]>(
    () => structures.map((structure) => ({ slide, structure })),
    [slide, structures],
  );
  const training = mode === "treinar";
  const drill = useStructureDrill(training ? items : EMPTY);

  // Em destaque: a que está sob o mouse (prévia) ou, sem ela, a escolhida.
  const lit = hover ?? active;

  const exploreRegions = useMemo<readonly MicroscopeRegion[]>(
    () =>
      structures.flatMap((s) => {
        if (!s.pieces.length) return [];
        const on = s.id === lit;
        if (!on && !showAll) return [];
        return [{ id: s.id, pieces: s.pieces, anchor: [s.x, s.y] as const, tone: on ? "ativa" : "contorno", label: on ? s.name : null }];
      }),
    [structures, lit, showAll],
  );

  // Estrutura sem contorno ainda: fica com a seta.
  const exploreMarkers = useMemo<readonly MicroscopeMarker[]>(
    () =>
      structures
        .filter((s) => !s.pieces.length && (showAll || s.id === lit))
        .map((s) => ({ id: s.id, x: s.x, y: s.y, label: s.name, active: s.id === lit })),
    [structures, showAll, lit],
  );

  function show(structure: SlideStructure) {
    setActive(structure.id);
    // Um objeto novo a cada toque: voltar à mesma estrutura também move.
    setField({ ...structureField(slide, structure) });
    // No celular a lista fica embaixo do microscópio: sobe até ele.
    const box = stage.current?.getBoundingClientRect();
    if (box && (box.bottom < 80 || box.top < 0)) {
      stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function pick(id: string) {
    const s = structures.find((x) => x.id === id);
    if (s) show(s);
  }

  const current = structures.find((s) => s.id === lit);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div ref={stage} className="scroll-mt-20">
        <Microscope
          slug={slide.slug}
          width={slide.width}
          height={slide.height}
          mpp={slide.mpp}
          field={training ? drill.field : field}
          markers={training ? drill.markers : exploreMarkers}
          regions={training ? drill.regions : exploreRegions}
          onMarkerSelect={training ? undefined : pick}
          onRegionSelect={training || !showAll ? undefined : pick}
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
                    onClick={() => {
                      setMode(value);
                      setHover(null);
                    }}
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
                  Passe sobre um nome para ver onde fica; toque para ir até lá.
                </p>
                <ul className="mt-3 space-y-1" onMouseLeave={() => setHover(null)}>
                  {structures.map((s) => {
                    const on = s.id === active;
                    const preview = s.id === hover && !on;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => show(s)}
                          onMouseEnter={() => setHover(s.id)}
                          onFocus={() => setHover(s.id)}
                          onBlur={() => setHover(null)}
                          aria-pressed={on}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors",
                            on ? "bg-night text-white" : preview ? "bg-gold/15" : "hover:bg-surface-sunken",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-2.5 shrink-0 rounded-[3px] border",
                              on || preview ? "border-gold bg-gold/60" : "border-gold-deep/60",
                            )}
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
                  <p className="text-ink-muted mt-3 text-sm leading-relaxed">
                    <span className="text-ink font-medium">{current.name}:</span> {current.description}
                  </p>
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
                  {showAll ? "Esconder os contornos" : "Contornar todas"}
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
