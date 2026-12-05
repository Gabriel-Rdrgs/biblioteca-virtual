"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { Crosshair, Eye, EyeOff, Hand, Lightbulb, LocateFixed, PenLine, X } from "lucide-react";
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
import { ExamPanel, useStructureExam } from "@/components/histologia/structure-exam";
import { scaleKnown, structureAt, structureField, type SlideStructure } from "@/lib/domain/histology";
import { cn } from "@/lib/utils";

/**
 * A lâmina com as estruturas marcadas.
 *
 * Explorar, como num atlas: tocar na própria lâmina escolhe a estrutura que
 * está ali (a menor, se uma estiver dentro da outra); ela acende inteira —
 * todas as peças — e o resto da lâmina escurece. O cartão embaixo diz o nome,
 * o que é e como reconhecer. Com mouse, passar por cima já mostra a prévia.
 * A lista de nomes faz o caminho inverso: tocar num nome leva até ele.
 * "Contornar todas" mostra o contorno de todas de uma vez.
 *
 * Prova: os nomes somem e o app pede "toque no perineuro"; a correção vem na
 * hora (structure-exam).
 *
 * Nomear: só a seta, sem nome — o "apontar e nomear" da prova prática. Ao
 * responder, a região acende.
 */

type Mode = "explorar" | "prova" | "treinar";

export function SlideExplorer({
  slide,
  structures,
  caption,
  initialMode = "explorar",
  children,
}: {
  slide: DrillSlide;
  structures: readonly SlideStructure[];
  /** A linha de ajuda e crédito sob o microscópio. */
  caption: ReactNode;
  /** Começar no estudo (a página da lâmina) ou na prova (o passo da trilha). */
  initialMode?: Mode;
  /** O resto da coluna lateral (o que procurar, como reconhecer…). */
  children?: ReactNode;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [active, setActive] = useState<string | null>(null);
  // Onde a pessoa tocou: o nome vai em cima da peça tocada, não da primeira.
  const [anchor, setAnchor] = useState<readonly [number, number] | null>(null);
  // Prévia: o nome sob o mouse na lista, ou a estrutura sob o mouse na lâmina.
  const [hover, setHover] = useState<string | null>(null);
  const [slideHover, setSlideHover] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [field, setField] = useState<MicroscopeField | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  const items = useMemo<readonly DrillItem[]>(
    () => structures.map((structure) => ({ slide, structure })),
    [slide, structures],
  );
  const training = mode === "treinar";
  const testing = mode === "prova";
  const drill = useStructureDrill(training ? items : EMPTY);
  const exam = useStructureExam(slide, structures, testing);

  // Em destaque: a prévia, se houver; senão, a escolhida.
  const lit = hover ?? slideHover ?? active;

  const exploreRegions = useMemo<readonly MicroscopeRegion[]>(
    () =>
      structures.flatMap((s) => {
        if (!s.pieces.length) return [];
        const on = s.id === lit;
        if (!on && !showAll) return [];
        // Só a escolhida escurece o resto; a prévia só acende.
        const chosen = on && s.id === active;
        return [
          {
            id: s.id,
            pieces: s.pieces,
            anchor: chosen && anchor ? anchor : ([s.x, s.y] as const),
            tone: on ? ("ativa" as const) : ("contorno" as const),
            label: on ? s.name : null,
            dim: chosen,
          },
        ];
      }),
    [structures, lit, active, anchor, showAll],
  );

  function tap(x: number, y: number, tolerance: number) {
    const hit = structureAt(structures, x, y, tolerance);
    setActive(hit?.id ?? null);
    setAnchor(hit ? [x, y] : null);
    setSlideHover(null);
  }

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
    setAnchor(null);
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

  const chosen = structures.find((s) => s.id === active) ?? null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div ref={stage} className="scroll-mt-20">
        <Microscope
          slug={slide.slug}
          width={slide.width}
          height={slide.height}
          mpp={slide.mpp}
          field={training ? drill.field : testing ? exam.field : field}
          markers={training ? drill.markers : testing ? EMPTY_MARKERS : exploreMarkers}
          regions={training ? drill.regions : testing ? exam.regions : exploreRegions}
          onMarkerSelect={training || testing ? undefined : pick}
          onTap={training ? undefined : testing ? exam.tap : tap}
          onHover={
            training || testing
              ? undefined
              : (p) => setSlideHover(p ? (structureAt(structures, p.x, p.y, p.tolerance)?.id ?? null) : null)
          }
          className="h-[62vh] min-h-[420px] lg:h-[74vh]"
        />
        {training || testing ? null : (
          <StructureCard
            structure={chosen}
            withScale={scaleKnown(slide.mpp)}
            onCenter={chosen ? () => show(chosen) : undefined}
            onClose={() => {
              setActive(null);
              setAnchor(null);
            }}
          />
        )}
        {caption}
      </div>

      <aside className="space-y-4">
        {structures.length > 0 ? (
          <section className="glass rounded-panel p-5" aria-labelledby="estruturas">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="estruturas" className="text-lg font-medium">
                Estruturas
              </h2>
              <div className="bg-surface-sunken flex rounded-full p-0.5 text-sm" role="group" aria-label="Modo">
                {(
                  [
                    ["explorar", "Estudo", Crosshair],
                    ["prova", "Prova", Hand],
                    ["treinar", "Nomear", PenLine],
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
                      "inline-flex min-h-9 items-center gap-1.5 rounded-full px-2.5",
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
            ) : testing ? (
              <div className="mt-4">
                <ExamPanel exam={exam} />
              </div>
            ) : (
              <>
                <p className="text-ink-faint mt-1 text-xs">
                  Toque numa estrutura na lâmina para saber o que é, ou num nome para ir até ela.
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
                          {scaleKnown(slide.mpp) ? (
                            <span className={cn("font-mono text-xs", on ? "text-gold" : "text-ink-faint")}>
                              {s.magnification}×
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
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
const EMPTY_MARKERS: readonly MicroscopeMarker[] = [];

/**
 * O cartão da estrutura escolhida, logo abaixo do microscópio: no celular
 * fica à vista sem cobrir a lâmina. Anuncia a troca para leitores de tela.
 */
function StructureCard({
  structure,
  onCenter,
  onClose,
  withScale = true,
}: {
  structure: SlideStructure | null;
  onCenter?: () => void;
  onClose: () => void;
  /** Sem escala (imagem estática), o botão não fala em objetiva. */
  withScale?: boolean;
}) {
  const zoomLabel = structure && withScale ? `Ver a ${structure.magnification}×` : "Ver de perto";
  return (
    <section
      aria-live="polite"
      aria-label="Estrutura escolhida"
      className={cn(
        "rounded-panel mt-3 border p-4 transition-colors",
        structure ? "border-gold/50 bg-gold/10" : "border-line border-dashed",
      )}
    >
      {structure ? (
        <>
          <div className="flex items-start gap-3">
            <h3 className="min-w-0 flex-1 text-lg font-semibold">{structure.name}</h3>
            {onCenter ? (
              <button
                type="button"
                onClick={onCenter}
                className="text-ink-muted hover:text-ink hover:bg-surface-sunken inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm"
              >
                <LocateFixed className="size-4" aria-hidden="true" />
                {zoomLabel}
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="text-ink-muted hover:text-ink hover:bg-surface-sunken grid size-9 shrink-0 place-items-center rounded-full"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-ink mt-1 leading-relaxed">{structure.description}</p>
          {structure.hint ? (
            <p className="text-ink-muted mt-2 flex gap-2 text-sm leading-relaxed">
              <Lightbulb className="text-gold-deep mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="text-ink font-medium">Como reconhecer: </span>
                {structure.hint}
              </span>
            </p>
          ) : null}
        </>
      ) : (
        <p className="text-ink-muted text-sm">
          Toque numa estrutura da lâmina — ela acende e o resto escurece — ou escolha um nome na lista.
        </p>
      )}
    </section>
  );
}
