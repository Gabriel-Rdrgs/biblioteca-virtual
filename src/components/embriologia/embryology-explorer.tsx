"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Columns2,
  Crosshair,
  Film,
  Layers,
  Lightbulb,
  Microscope,
  RotateCcw,
  Route,
  Search,
  Sparkles,
  Stethoscope,
  XCircle,
} from "lucide-react";
import { Embryo3DViewer } from "@/components/embriologia/embryo-3d-viewer";
import { EmbryoTimelapse } from "@/components/embriologia/embryo-timelapse";
import { MorulaBlastocystLab } from "@/components/embriologia/morula-blastocyst-lab";
import { StageDiagram } from "@/components/embriologia/stage-diagram";
import type { ClinicalScenarioId } from "@/lib/data/embriologia/timelapse";
import {
  filterDerivatives,
  pickLayerQuiz,
  stageById,
  type EmbryoStage,
  type EmbryoStageId,
  type GermDerivative,
  type GermLayer,
  type GermLayerId,
} from "@/lib/domain/embryology";
import { recordAnswer } from "@/lib/study-log";
import { cn } from "@/lib/utils";

type Tab = "linha" | "folhetos" | "prova" | "treinar";

const LAYER_LABELS: Record<GermLayerId, string> = {
  ectoderma: "Ectoderma",
  mesoderma: "Mesoderma",
  endoderma: "Endoderma",
};

export function EmbryologyExplorer({
  stages,
  layers,
  derivatives,
  initialStage,
}: {
  readonly stages: readonly EmbryoStage[];
  readonly layers: readonly GermLayer[];
  readonly derivatives: readonly GermDerivative[];
  readonly initialStage?: string;
}) {
  const STAGE_DEFAULT_DAY: Record<EmbryoStageId, number> = {
    ovario: 1,
    luteo: 5,
    extra: 12,
    gastr: 17.5,
    neuro: 25,
  };
  const firstStage = stageById(stages, initialStage) ?? stages[0]!;
  const [tab, setTab] = useState<Tab>("linha");
  const [viewMode, setViewMode] = useState<"timelapse" | "morula" | "3d" | "comparar" | "2d">("timelapse");
  const [timelapseDay, setTimelapseDay] = useState<number>(STAGE_DEFAULT_DAY[firstStage.id]);
  const [scenarioId, setScenarioId] = useState<ClinicalScenarioId>("normal");
  const [stageId, setStageId] = useState<EmbryoStageId>(firstStage.id);
  const [activeStructureId, setActiveStructureId] = useState<string>(
    firstStage.structures[0]?.id ?? "",
  );
  const [hoveredStructureId, setHoveredStructureId] = useState<string | null>(null);

  // Aba Folhetos
  const [layerFilter, setLayerFilter] = useState<GermLayerId | "todos">("todos");
  const [query, setQuery] = useState("");

  // Aba Prova no esquema ("Toque na estrutura")
  const examPool = useMemo(
    () =>
      stages.flatMap((s) =>
        s.structures.map((st) => ({
          stage: s,
          structure: st,
        })),
      ),
    [stages],
  );
  const [examIndex, setExamIndex] = useState(0);
  const [examPicked, setExamPicked] = useState<string | null>(null);
  const [examHits, setExamHits] = useState(0);
  const [examTotal, setExamTotal] = useState(0);
  const currentExam = examPool[examIndex % examPool.length];

  function answerExam(structureId: string) {
    if (examPicked || !currentExam) return;
    const ok = structureId === currentExam.structure.id;
    setExamPicked(structureId);
    setExamTotal((n) => n + 1);
    if (ok) setExamHits((n) => n + 1);
    recordAnswer({
      mode: "pratica",
      ref: `embriologia:esquema:${currentExam.stage.id}:${currentExam.structure.id}`,
      ok,
      t: Date.now(),
      group: "embriologia",
      groupLabel: "Embriologia",
      axis: "embriologia:esquemas",
      axisLabel: "Identificação no esquema",
    });
  }

  function nextExam() {
    setExamPicked(null);
    setExamIndex((i) => (i + 1) % examPool.length);
  }

  // Aba Treinar
  const [quizSeed, setQuizSeed] = useState(1);
  const quizItems = useMemo(() => pickLayerQuiz(derivatives, 10, quizSeed), [derivatives, quizSeed]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [pickedLayer, setPickedLayer] = useState<GermLayerId | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const stage = stageById(stages, stageId) ?? stages[0]!;
  const structure =
    stage.structures.find((s) => s.id === (hoveredStructureId ?? activeStructureId)) ??
    stage.structures[0];

  const filteredDerivatives = useMemo(
    () => filterDerivatives(derivatives, { layer: layerFilter, query }),
    [derivatives, layerFilter, query],
  );

  function selectStage(next: EmbryoStage) {
    setStageId(next.id);
    setTimelapseDay(STAGE_DEFAULT_DAY[next.id]);
    setActiveStructureId(next.structures[0]?.id ?? "");
    setHoveredStructureId(null);
  }

  const handleTimelapseSync = useCallback((nextStageId: EmbryoStageId, structureId: string) => {
    setStageId(nextStageId);
    setActiveStructureId(structureId);
  }, []);

  function answerQuiz(choice: GermLayerId) {
    if (pickedLayer) return;
    const current = quizItems[quizIndex];
    if (!current) return;
    const ok = choice === current.layer;
    setPickedLayer(choice);
    setAnsweredCount((n) => n + 1);
    if (ok) setCorrectCount((n) => n + 1);
    recordAnswer({
      mode: "pratica",
      ref: `embriologia:folheto:${current.id}`,
      ok,
      t: Date.now(),
      group: "embriologia",
      groupLabel: "Embriologia",
      axis: "embriologia:folhetos",
      axisLabel: "Folhetos e derivados",
    });
  }

  function nextQuestion() {
    setPickedLayer(null);
    setQuizIndex((i) => i + 1);
  }

  function restartQuiz() {
    setQuizSeed((s) => s + 17);
    setQuizIndex(0);
    setPickedLayer(null);
    setCorrectCount(0);
    setAnsweredCount(0);
  }

  const currentQuestion = quizItems[quizIndex];
  const quizFinished = quizIndex >= quizItems.length;

  return (
    <div className="space-y-6">
      {/* Navegação por abas */}
      <div
        className="bg-surface-sunken inline-flex flex-wrap rounded-full p-1 text-sm"
        role="tablist"
        aria-label="Modos de embriologia"
      >
        {(
          [
            ["linha", "Animação e linha do tempo", Sparkles],
            ["folhetos", "Folhetos e derivados", Layers],
            ["prova", "Prova no esquema", Crosshair],
            ["treinar", "Treinar folhetos", CheckCircle2],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 font-medium transition-colors",
              tab === id ? "seg-on" : "text-ink-muted hover:text-ink",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {/* ABA 1: LINHA DO TEMPO INTERATIVA */}
      {tab === "linha" ? (
        <div className="space-y-5">
          {/* Seletor das 5 etapas */}
          <nav aria-label="Etapas do desenvolvimento" className="flex flex-wrap gap-2">
            {stages.map((s) => {
              const on = s.id === stage.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => selectStage(s)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors",
                    on
                      ? "bg-night text-white"
                      : "bg-surface-sunken text-ink hover:bg-surface-sunken-2",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded-full font-mono text-xs",
                      on ? "bg-gold text-[#241703]" : "bg-surface text-ink-muted",
                    )}
                  >
                    {s.order}
                  </span>
                  {s.shortLabel}
                </button>
              );
            })}
          </nav>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-ink-faint font-mono text-xs">
                    {stage.embryonicAge} · {stage.gestationalAge}
                  </p>
                  <h2 className="mt-0.5 text-2xl font-medium tracking-[-0.02em]">{stage.title}</h2>
                </div>
                <div
                  className="bg-surface-sunken inline-flex flex-wrap rounded-full p-0.5 text-xs"
                  role="group"
                  aria-label="Modo de visualização"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === "timelapse"}
                    onClick={() => setViewMode("timelapse")}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
                      viewMode === "timelapse" ? "seg-on" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    <Film className="size-3.5" aria-hidden="true" />
                    Progressão 2D (Dia 1–28)
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === "morula"}
                    onClick={() => setViewMode("morula")}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
                      viewMode === "morula" ? "seg-on" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    <Microscope className="size-3.5" aria-hidden="true" />
                    Mórula → Blastocisto (7 etapas)
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === "3d"}
                    onClick={() => setViewMode("3d")}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
                      viewMode === "3d" ? "seg-on" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    <Box className="size-3.5" aria-hidden="true" />
                    Progressão 3D (Dia 1–28)
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === "comparar"}
                    onClick={() => setViewMode("comparar")}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
                      viewMode === "comparar" ? "seg-on" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    <Columns2 className="size-3.5" aria-hidden="true" />
                    2D × 3D
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === "2d"}
                    onClick={() => setViewMode("2d")}
                    className={cn(
                      "inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 font-medium transition-colors",
                      viewMode === "2d" ? "seg-on" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    Esquema 2D
                  </button>
                </div>
              </div>
              <p className="text-ink-muted leading-relaxed">{stage.lead}</p>

              {viewMode === "timelapse" ? (
                <EmbryoTimelapse
                  day={timelapseDay}
                  onDayChange={setTimelapseDay}
                  scenarioId={scenarioId}
                  onScenarioChange={setScenarioId}
                  onStageSync={handleTimelapseSync}
                  onStructurePick={setActiveStructureId}
                />
              ) : viewMode === "morula" ? (
                <MorulaBlastocystLab />
              ) : viewMode === "3d" ? (
                <Embryo3DViewer
                  day={timelapseDay}
                  onDayChange={setTimelapseDay}
                  scenarioId={scenarioId}
                  onScenarioChange={setScenarioId}
                  structures={stage.structures}
                  activeId={activeStructureId}
                  hoveredId={hoveredStructureId}
                  onSelect={setActiveStructureId}
                  onHover={setHoveredStructureId}
                  onStageSync={handleTimelapseSync}
                />
              ) : viewMode === "comparar" ? (
                <div className="grid gap-4 xl:grid-cols-2">
                  <EmbryoTimelapse
                    day={timelapseDay}
                    onDayChange={setTimelapseDay}
                    scenarioId={scenarioId}
                    onScenarioChange={setScenarioId}
                    onStageSync={handleTimelapseSync}
                    onStructurePick={setActiveStructureId}
                  />
                  <Embryo3DViewer
                    day={timelapseDay}
                    onDayChange={setTimelapseDay}
                    scenarioId={scenarioId}
                    onScenarioChange={setScenarioId}
                    structures={stage.structures}
                    activeId={activeStructureId}
                    hoveredId={hoveredStructureId}
                    onSelect={setActiveStructureId}
                    onHover={setHoveredStructureId}
                    onStageSync={handleTimelapseSync}
                  />
                </div>
              ) : (
                <StageDiagram
                  stageId={stage.id}
                  activeId={activeStructureId}
                  hoveredId={hoveredStructureId}
                  onSelect={setActiveStructureId}
                  onHover={setHoveredStructureId}
                />
              )}

              {/* Cartão da estrutura selecionada */}
              {structure ? (
                <section
                  aria-live="polite"
                  className="glass rounded-panel border-gold/40 border p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">{structure.name}</h3>
                    {structure.layer ? (
                      <span className="bg-surface-sunken text-ink-muted rounded-full px-2.5 py-0.5 text-xs font-medium">
                        {LAYER_LABELS[structure.layer]}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">
                    {structure.summary}
                  </p>
                  <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                    {structure.origin ? (
                      <div className="bg-surface-sunken rounded-xl p-3">
                        <dt className="text-ink-faint text-xs font-semibold uppercase">Origem</dt>
                        <dd className="mt-0.5">{structure.origin}</dd>
                      </div>
                    ) : null}
                    {structure.fate ? (
                      <div className="bg-surface-sunken rounded-xl p-3">
                        <dt className="text-ink-faint text-xs font-semibold uppercase">Destino</dt>
                        <dd className="mt-0.5">{structure.fate}</dd>
                      </div>
                    ) : null}
                  </dl>
                </section>
              ) : null}
            </div>

            <aside className="space-y-4">
              <section className="glass rounded-panel p-5" aria-labelledby="estruturas-etapa">
                <h3 id="estruturas-etapa" className="text-base font-semibold">
                  Estruturas desta etapa
                </h3>
                <ul className="mt-3 space-y-1">
                  {stage.structures.map((item) => {
                    const on = item.id === activeStructureId;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setActiveStructureId(item.id)}
                          onMouseEnter={() => setHoveredStructureId(item.id)}
                          onMouseLeave={() => setHoveredStructureId(null)}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors",
                            on ? "bg-night text-white" : "hover:bg-surface-sunken",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-2 shrink-0 rounded-full",
                              on ? "bg-gold" : "bg-gold-deep/50",
                            )}
                          />
                          <span>{item.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section className="bg-night rounded-panel p-5 text-white">
                <h3 className="text-gold flex items-center gap-1.5 text-sm font-semibold">
                  <Lightbulb className="size-4" aria-hidden="true" />
                  Para fixar
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed">{stage.memo}</p>
                <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-relaxed text-white/75">
                  <strong className="text-white">Clínica:</strong> {stage.clinical}
                </p>
              </section>

              <section className="glass rounded-panel p-2" aria-label="Ligações de estudo">
                <Link
                  href={`/topicos/${stage.topicSlug}`}
                  className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-2.5"
                >
                  <Route className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-sm font-medium">Abrir tópico completo</span>
                  <ArrowRight className="text-ink-faint size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/estudar/pratica/tema/${stage.practiceTopicId}`}
                  className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-2.5"
                >
                  <Stethoscope className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-sm font-medium">
                    Estação da prova prática
                  </span>
                  <ArrowRight className="text-ink-faint size-4" aria-hidden="true" />
                </Link>
              </section>

              <p className="text-ink-faint text-xs leading-relaxed">Fonte: {stage.source}</p>
            </aside>
          </div>
        </div>
      ) : null}

      {/* ABA 2: FOLHETOS E DERIVADOS */}
      {tab === "folhetos" ? (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {layers.map((layer) => {
              const on = layerFilter === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setLayerFilter(on ? "todos" : layer.id)}
                  className={cn(
                    "rounded-panel border p-4 text-left transition-colors",
                    on
                      ? "bg-night border-night text-white"
                      : "glass border-line hover:bg-surface-sunken",
                  )}
                >
                  <p className={cn("text-xs font-semibold", on ? "text-gold" : "text-gold-deep")}>
                    {layer.tagline}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold">{layer.name}</h2>
                  <p className={cn("mt-1.5 text-xs leading-relaxed", on ? "text-white/80" : "text-ink-muted")}>
                    {layer.overview}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative min-w-[220px] flex-1">
              <span className="sr-only">Buscar derivado embrionário</span>
              <Search
                className="text-ink-faint pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar órgão ou tecido (ex.: vértebra, melanócito, pulmão, bexiga…)"
                className="bg-surface border-line min-h-11 w-full rounded-xl border pr-4 pl-10 text-sm"
              />
            </label>
            {layerFilter !== "todos" ? (
              <button
                type="button"
                onClick={() => setLayerFilter("todos")}
                className="bg-surface-sunken hover:bg-surface-sunken-2 min-h-11 rounded-xl px-4 text-sm font-medium"
              >
                Mostrar os 3 folhetos
              </button>
            ) : null}
          </div>

          {filteredDerivatives.length === 0 ? (
            <p className="glass rounded-panel text-ink-muted p-6 text-sm">
              Nenhum derivado encontrado para &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDerivatives.map((item) => (
                <li key={item.id} className="glass rounded-panel flex flex-col justify-between p-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="bg-surface-sunken text-ink-muted rounded-full px-2.5 py-0.5 text-xs font-semibold">
                        {LAYER_LABELS[item.layer]}
                      </span>
                      <span className="text-ink-faint text-xs">{item.subdivision}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold">{item.name}</h3>
                    <p className="text-ink-muted mt-1 text-sm leading-relaxed">{item.note}</p>
                    {item.clinical ? (
                      <p className="text-ink-muted mt-2 text-xs leading-relaxed">
                        <strong>Clínica:</strong> {item.clinical}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-ink-faint mt-3 text-[11px]">{item.source}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      {/* ABA 3: PROVA NO ESQUEMA ("TOQUE NA ESTRUTURA") */}
      {tab === "prova" && currentExam ? (
        <section className="space-y-4">
          <div className="glass rounded-panel flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-ink-faint font-mono text-xs">
                {currentExam.stage.shortLabel} · {currentExam.stage.title}
              </p>
              <h2 className="mt-0.5 text-xl font-semibold">
                Toque em: <span className="text-gold-deep">{currentExam.structure.name}</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-ink-muted font-mono">
                Acertos: {examHits}/{examTotal}
              </span>
              {examPicked ? (
                <button
                  type="button"
                  onClick={nextExam}
                  className="btn-gold inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 font-semibold"
                >
                  Próxima estrutura
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <StageDiagram
            stageId={currentExam.stage.id}
            activeId={examPicked ? currentExam.structure.id : null}
            hoveredId={null}
            hideLabels={!examPicked}
            onSelect={answerExam}
            onHover={() => {}}
          />

          {examPicked ? (
            <div
              className={cn(
                "rounded-panel border p-4 text-sm",
                examPicked === currentExam.structure.id
                  ? "border-ok bg-ok-soft"
                  : "border-danger bg-danger-soft",
              )}
            >
              <p className="font-semibold">
                {examPicked === currentExam.structure.id
                  ? "Acertou!"
                  : `Quase — a estrutura pedida (${currentExam.structure.name}) está acesa no esquema acima.`}
              </p>
              <p className="text-ink-muted mt-1 leading-relaxed">{currentExam.structure.summary}</p>
            </div>
          ) : (
            <p className="text-ink-faint text-xs">
              Os rótulos ficam ocultos até você tocar na peça correta — assim como na prova prática.
            </p>
          )}
        </section>
      ) : null}

      {/* ABA 4: TREINAR FOLHETOS */}
      {tab === "treinar" ? (
        <section className="glass rounded-hero mx-auto max-w-2xl p-6">
          {quizFinished ? (
            <div className="space-y-4 text-center">
              <p className="text-gold-deep text-sm font-semibold">Rodada concluída</p>
              <h2 className="text-3xl font-semibold tabular-nums">
                {correctCount} / {answeredCount} acertos
              </h2>
              <p className="text-ink-muted text-sm">
                Suas respostas entraram no painel de Desempenho em Embriologia.
              </p>
              <button
                type="button"
                onClick={restartQuiz}
                className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Nova rodada
              </button>
            </div>
          ) : currentQuestion ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-faint font-mono">
                  Item {quizIndex + 1} de {quizItems.length}
                </span>
                <span className="text-ink-muted font-mono">
                  Acertos: {correctCount}/{answeredCount}
                </span>
              </div>

              <div>
                <p className="text-ink-muted text-sm">De qual folheto germinativo deriva:</p>
                <h2 className="mt-1 text-2xl font-semibold">{currentQuestion.name}</h2>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {layers.map((layer) => {
                  const chosen = pickedLayer === layer.id;
                  const right = pickedLayer !== null && layer.id === currentQuestion.layer;
                  const wrong = chosen && !right;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      disabled={pickedLayer !== null}
                      onClick={() => answerQuiz(layer.id)}
                      className={cn(
                        "flex min-h-14 items-center justify-between rounded-xl border px-4 text-left text-sm font-semibold transition-colors",
                        right
                          ? "border-ok bg-ok-soft text-ok"
                          : wrong
                            ? "border-danger bg-danger-soft text-danger"
                            : "border-line bg-surface hover:bg-surface-sunken",
                      )}
                    >
                      <span>{layer.name}</span>
                      {right ? <CheckCircle2 className="size-4" aria-hidden="true" /> : null}
                      {wrong ? <XCircle className="size-4" aria-hidden="true" /> : null}
                    </button>
                  );
                })}
              </div>

              {pickedLayer ? (
                <div className="bg-surface-sunken space-y-2 rounded-xl p-4 text-sm">
                  <p className="font-semibold">
                    {pickedLayer === currentQuestion.layer ? "Correto!" : "Quase —"}{" "}
                    {LAYER_LABELS[currentQuestion.layer]} ({currentQuestion.subdivision})
                  </p>
                  <p className="text-ink-muted leading-relaxed">{currentQuestion.note}</p>
                  <p className="text-ink-faint text-xs">{currentQuestion.source}</p>
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="btn-gold mt-2 inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold"
                  >
                    {quizIndex + 1 === quizItems.length ? "Ver resultado" : "Próximo"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
