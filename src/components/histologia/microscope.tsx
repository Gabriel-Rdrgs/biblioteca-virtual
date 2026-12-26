"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Circle, Expand, Home, Minimize } from "lucide-react";
import {
  imageZoomFor,
  magnificationOf,
  objectivesFor,
  pieceAt,
  scaleBar,
  scaleKnown,
  tilesUrl,
  type StructureRegion,
} from "@/lib/domain/histology";
import { cn } from "@/lib/utils";

/**
 * O microscópio: a lâmina inteira com zoom contínuo (OpenSeadragon, blocos
 * Deep Zoom), um revólver de objetivas, a barra de escala que acompanha o
 * zoom, o mapa da lâmina no canto e a ocular redonda, para quem quer a
 * sensação do laboratório.
 *
 * A descrição da lâmina (tamanho e endereço dos blocos) vai embutida — o
 * navegador só baixa imagens, que podem vir do bucket por redirecionamento
 * sem configuração de CORS. Por isso também o desenho é em canvas 2D: o
 * WebGL recusaria imagens de outra origem.
 */

interface Point {
  readonly x: number;
  readonly y: number;
}

interface Viewport {
  getZoom(current?: boolean): number;
  zoomTo(zoom: number, refPoint?: Point | null, immediately?: boolean): void;
  panTo(center: Point, immediately?: boolean): void;
  imageToViewportZoom(imageZoom: number): number;
  viewportToImageZoom(viewportZoom: number): number;
  imageToViewportCoordinates(x: number, y: number): Point;
  /** Ponto do viewport → pixel do elemento do visualizador. */
  pixelFromPoint(point: Point, current?: boolean): Point;
  goHome(immediately?: boolean): void;
}

/** O que o OpenSeadragon passa nos eventos que usamos. */
interface ViewerEvent {
  /** No clique: verdadeiro se foi um toque rápido, não o fim de um arraste. */
  readonly quick?: boolean;
  /** Onde, em px do elemento do visualizador. */
  readonly position?: Point;
  readonly pointerType?: string;
}

interface Viewer {
  readonly viewport: Viewport;
  addHandler(event: string, handler: (event: ViewerEvent) => void): void;
  setMouseNavEnabled(enabled: boolean): void;
  setFullScreen(full: boolean): void;
  isFullPage(): boolean;
  destroy(): void;
}

type ViewerFactory = (options: Record<string, unknown>) => Viewer;

export interface MicroscopeField {
  /** Centro, de 0 a 1 na largura e na altura da peça. */
  readonly x: number;
  readonly y: number;
  readonly magnification: number;
  /** O tamanho do que precisa caber na tela (px da imagem): limita o aumento. */
  readonly span?: { readonly w: number; readonly h: number };
}

/**
 * Uma estrutura contornada: as peças em px da imagem (em cada peça, o 1º anel
 * é a borda e os seguintes são furos).
 */
export interface MicroscopeRegion {
  readonly id: string;
  readonly pieces: readonly StructureRegion[];
  /** O ponto do rótulo: o nome vai em cima da peça que o contém. */
  readonly anchor?: readonly [number, number];
  /** "ativa": preenchida e com o nome; "contorno": só a linha, discreta. */
  readonly tone: "ativa" | "contorno";
  readonly label?: string | null;
  /** Escurece o resto da lâmina: só esta estrutura fica com a luz. */
  readonly dim?: boolean;
  /** No modo prova: verde no acerto, vermelho onde a pessoa tocou errado. */
  readonly accent?: "certo" | "errado";
}

const ACCENTS = {
  certo: { fill: "rgb(74 190 130 / 0.26)", stroke: "#4abe82", label: "bg-[#4abe82] text-[#062b17]" },
  errado: { fill: "rgb(232 92 92 / 0.28)", stroke: "#e85c5c", label: "bg-[#e85c5c] text-white" },
} as const;

interface Transform {
  readonly s: number;
  readonly tx: number;
  readonly ty: number;
}

/** Da imagem para a tela: sem rotação, é só escala e deslocamento. */
function transformOf(v: Viewer): Transform {
  const a = v.viewport.pixelFromPoint(v.viewport.imageToViewportCoordinates(0, 0), true);
  const b = v.viewport.pixelFromPoint(v.viewport.imageToViewportCoordinates(10000, 0), true);
  return { s: (b.x - a.x) / 10000, tx: a.x, ty: a.y };
}

/** Folga em px de tela em volta das bordas: o dedo é largo; o mouse, preciso. */
const TOUCH_SLOP = 16;
const MOUSE_SLOP = 6;

/**
 * O centro do nome (que é centrado com translate -50%), empurrado para dentro
 * do visor: a largura sai de uma estimativa por caractere (texto xs).
 */
function labelLeft(x: number, label: string, width: number): number {
  const half = (label.length * 6.6 + 24) / 2;
  if (!width || width < half * 2 + 16) return x;
  return Math.min(Math.max(x, half + 8), width - half - 8);
}

/** Um retângulo muito maior que qualquer lâmina, para a máscara que escurece. */
const OUTSIDE = 1_000_000;

/** Todas as peças num caminho só; o evenodd abre os furos. */
function regionPath(pieces: MicroscopeRegion["pieces"]): string {
  return pieces
    .flatMap((rings) => rings.map((ring) => `M${ring.map(([x, y]) => `${x} ${y}`).join("L")}Z`))
    .join("");
}

/** As regiões, num SVG que cobre o visor e segue a lâmina pela transformação. */
function RegionLayer({
  regions,
  xf,
  width,
}: {
  regions: readonly MicroscopeRegion[];
  xf: Transform;
  /** Largura do visor em px, para o nome não sair pela borda. */
  width: number;
}) {
  // A ativa por cima das outras.
  const ordered = [...regions].sort(
    (a, b) => Number(a.tone === "ativa") - Number(b.tone === "ativa"),
  );
  const labels = ordered.filter((r) => r.label && r.tone === "ativa");
  // A máscara: um retângulo enorme com as estruturas acesas vazadas (evenodd).
  const dimmed = ordered.filter((r) => r.tone === "ativa" && r.dim);
  const mask = dimmed.length
    ? `M${-OUTSIDE} ${-OUTSIDE}H${OUTSIDE}V${OUTSIDE}H${-OUTSIDE}Z${dimmed.map((r) => regionPath(r.pieces)).join("")}`
    : null;
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <g transform={`matrix(${xf.s} 0 0 ${xf.s} ${xf.tx} ${xf.ty})`}>
          {mask ? (
            <path d={mask} fillRule="evenodd" data-mascara="" style={{ fill: "rgb(10 12 24 / 0.55)" }} />
          ) : null}
          {ordered.map((r) => {
            const on = r.tone === "ativa";
            return (
              <path
                key={r.id}
                d={regionPath(r.pieces)}
                fillRule="evenodd"
                vectorEffect="non-scaling-stroke"
                data-estrutura={r.id}
                style={{
                  fill: r.accent
                    ? ACCENTS[r.accent].fill
                    : on
                      ? r.dim
                        ? "rgb(255 236 180 / 0.12)"
                        : "rgb(226 181 82 / 0.30)"
                      : "rgb(255 244 214 / 0.10)",
                  stroke: r.accent ? ACCENTS[r.accent].stroke : on ? "#e2b552" : "rgb(255 244 214 / 0.95)",
                  strokeWidth: on ? 2.5 : 2,
                  strokeDasharray: on ? undefined : "7 5",
                  filter: "drop-shadow(0 0 1px rgb(0 0 0 / 0.9)) drop-shadow(0 0 3px rgb(0 0 0 / 0.5))",
                }}
              />
            );
          })}
        </g>
      </svg>
      {labels.map((r) => {
        // O nome em cima da região, no ponto mais alto do contorno.
        const piece = r.anchor ? pieceAt(r.pieces, r.anchor[0], r.anchor[1]) : r.pieces[0];
        const outer = piece?.[0] ?? [];
        const top = outer.reduce((best, p) => (p[1] < best[1] ? p : best), outer[0] ?? [0, 0]);
        const xs = outer.map((p) => p[0]);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        return (
          <span
            key={r.id}
            className={cn(
              "pointer-events-none absolute rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap shadow-lg",
              r.accent ? ACCENTS[r.accent].label : "bg-gold text-[#241703]",
            )}
            style={{
              // Dentro do visor: uma peça grande pode ter o topo fora da tela.
              left: labelLeft(xf.tx + cx * xf.s, r.label ?? "", width),
              top: `clamp(5.25rem, ${xf.ty + top[1] * xf.s}px, calc(100% - 1rem))`,
              transform: "translate(-50%, calc(-100% - 8px))",
            }}
          >
            {r.label}
          </span>
        );
      })}
    </>
  );
}

/** Uma seta sobre a lâmina, apontando um ponto em pixels da resolução cheia. */
export interface MicroscopeMarker {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  /** O nome ao lado da seta; sem nome, só a seta (o treino). */
  readonly label?: string | null;
  /** A seta em destaque (dourada e maior); as outras ficam discretas. */
  readonly active?: boolean;
}

/** A seta: a ponta fica exatamente no ponto; o corpo vem de cima, à esquerda. */
function MarkerArrow({
  marker,
  at,
  onSelect,
}: {
  marker: MicroscopeMarker;
  at: Point;
  onSelect?: (id: string) => void;
}) {
  const size = marker.active ? 56 : 38;
  const color = marker.active ? "var(--gold)" : "rgb(255 255 255 / 0.92)";
  return (
    <div
      className="absolute"
      style={{ left: at.x, top: at.y, transform: `translate(-${size}px, -${size}px)` }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="block overflow-visible drop-shadow-[0_1px_2px_rgb(0_0_0/0.8)]"
      >
        <line x1="4" y1="4" x2="36" y2="36" stroke="rgb(0 0 0 / 0.55)" strokeWidth="6" strokeLinecap="round" />
        <line x1="4" y1="4" x2="36" y2="36" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M40 40 L24 35 L35 24 Z" fill={color} stroke="rgb(0 0 0 / 0.55)" strokeWidth="1.2" />
      </svg>
      {marker.label ? (
        <button
          type="button"
          onClick={() => onSelect?.(marker.id)}
          className={cn(
            "pointer-events-auto absolute right-full bottom-full translate-x-3 translate-y-2 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap shadow-lg",
            marker.active ? "bg-gold text-[#241703]" : "bg-black/75 text-white hover:bg-black/90",
          )}
        >
          {marker.label}
        </button>
      ) : null}
    </div>
  );
}

export function Microscope({
  slug,
  width,
  height,
  mpp,
  field,
  locked = false,
  markers,
  onMarkerSelect,
  regions,
  onTap,
  onHover,
  className,
}: {
  slug: string;
  width: number;
  height: number;
  mpp: number;
  /** Abrir já num campo (quiz, waypoint); muda o campo quando muda. */
  field?: MicroscopeField | null;
  /** Sem arrastar nem dar zoom (o campo do quiz antes da resposta). */
  locked?: boolean;
  /** Setas sobre a lâmina, que acompanham o zoom e o arraste. */
  markers?: readonly MicroscopeMarker[];
  /** Tocar no nome de uma seta. */
  onMarkerSelect?: (id: string) => void;
  /** Regiões contornadas sobre a lâmina (o destaque das estruturas). */
  regions?: readonly MicroscopeRegion[];
  /**
   * Um toque na lâmina (não um arraste), em px da imagem, com a folga para o
   * dedo já convertida para px da imagem.
   */
  onTap?: (x: number, y: number, tolerance: number) => void;
  /** O mouse sobre a lâmina, em px da imagem; `null` ao sair. Só mouse: no toque não há "passar por cima". */
  onHover?: (point: { readonly x: number; readonly y: number; readonly tolerance: number } | null) => void;
  className?: string;
}) {
  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;
  const onHoverRef = useRef(onHover);
  onHoverRef.current = onHover;
  const hoverFrame = useRef(0);
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [zoom, setZoom] = useState(0);
  const [ready, setReady] = useState(false);
  const [ocular, setOcular] = useState(false);
  const [full, setFull] = useState(false);
  // Da imagem para a tela: sem rotação, é só escala e deslocamento.
  // Recalculado a cada quadro do visualizador; setas e regiões usam o mesmo.
  const [xf, setXf] = useState<Transform | null>(null);
  const overlays = Boolean(markers?.length || regions?.length);
  const overlaysRef = useRef(overlays);
  overlaysRef.current = overlays;

  const project = useCallback(() => {
    const v = viewer.current;
    if (!v || !overlaysRef.current) return;
    const t = transformOf(v);
    setXf((prev) => (prev && prev.s === t.s && prev.tx === t.tx && prev.ty === t.ty ? prev : t));
  }, []);

  // O mouse sobre a lâmina: um cálculo por quadro, e nada enquanto arrasta.
  const hoverAt = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !onHoverRef.current) return;
    if (e.buttons) {
      onHoverRef.current(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    cancelAnimationFrame(hoverFrame.current);
    hoverFrame.current = requestAnimationFrame(() => {
      const v = viewer.current;
      if (!v) return;
      const t = transformOf(v);
      onHoverRef.current?.({ x: (px - t.tx) / t.s, y: (py - t.ty) / t.s, tolerance: MOUSE_SLOP / t.s });
    });
  }, []);
  const hoverOut = useCallback(() => {
    cancelAnimationFrame(hoverFrame.current);
    onHoverRef.current?.(null);
  }, []);

  useEffect(() => {
    project();
  }, [overlays, project]);

  const goTo = useCallback(
    (f: MicroscopeField, immediately = false) => {
      const v = viewer.current;
      if (!v) return;
      let imageZoom = imageZoomFor(f.magnification, mpp);
      // Uma região grande pede menos aumento para caber inteira na tela.
      if (f.span && host.current) {
        const fit = Math.min(
          host.current.clientWidth / (f.span.w * 1.5),
          host.current.clientHeight / (f.span.h * 1.5),
        );
        imageZoom = Math.min(imageZoom, fit);
      }
      v.viewport.zoomTo(v.viewport.imageToViewportZoom(imageZoom), null, immediately);
      v.viewport.panTo(v.viewport.imageToViewportCoordinates(f.x * width, f.y * height), immediately);
    },
    [width, height, mpp],
  );

  // Monta o visualizador uma vez por lâmina.
  useEffect(() => {
    let cancelled = false;
    let instance: Viewer | null = null;
    (async () => {
      const mod = (await import("openseadragon")) as { default?: ViewerFactory } & ViewerFactory;
      const OpenSeadragon = (mod.default ?? mod) as ViewerFactory;
      if (cancelled || !host.current) return;
      instance = OpenSeadragon({
        element: host.current,
        prefixUrl: "",
        drawer: "canvas",
        crossOriginPolicy: false,
        showNavigationControl: false,
        showNavigator: true,
        navigatorPosition: "BOTTOM_RIGHT",
        navigatorSizeRatio: 0.17,
        navigatorAutoFade: false,
        navigatorBackground: "#fff",
        navigatorBorderColor: "#b8862a",
        navigatorDisplayRegionColor: "#b8862a",
        animationTime: 0.7,
        maxZoomPixelRatio: Math.max(2.2, imageZoomFor(Math.max(40, ...objectivesFor(mpp)), mpp) * 1.1),
        minZoomImageRatio: 0.7,
        visibilityRatio: 0.5,
        gestureSettingsMouse: { clickToZoom: false, dblClickToZoom: true },
        gestureSettingsTouch: { pinchRotate: false },
        // Fonte de blocos com o endereço montado aqui, no padrão Deep Zoom
        // (nível máximo = ceil(log2(maior lado)), igual ao do script). Não
        // usar a descrição DZI embutida: no build de produção o OpenSeadragon
        // emenda um `queryParams` indefinido e pede "0_0.jpgundefined".
        tileSources: {
          width,
          height,
          tileSize: 512,
          tileOverlap: 0,
          getTileUrl: (level: number, x: number, y: number) =>
            `${tilesUrl(slug)}${level}/${x}_${y}.jpg`,
        },
      });
      viewer.current = instance;
      const update = () => {
        const v = viewer.current;
        if (v) setZoom(v.viewport.viewportToImageZoom(v.viewport.getZoom(true)));
      };
      instance.addHandler("open", () => {
        setReady(true);
        update();
        project();
      });
      // Toque rápido = escolher; arrastar continua sendo mover a lâmina.
      instance.addHandler("canvas-click", (e) => {
        const v = viewer.current;
        if (!v || !e.quick || !e.position || !onTapRef.current) return;
        const t = transformOf(v);
        const slop = e.pointerType === "mouse" ? MOUSE_SLOP : TOUCH_SLOP;
        onTapRef.current((e.position.x - t.tx) / t.s, (e.position.y - t.ty) / t.s, slop / t.s);
      });
      instance.addHandler("animation", update);
      instance.addHandler("zoom", update);
      instance.addHandler("update-viewport", project);
      instance.addHandler("resize", project);
      instance.addHandler("full-page", () => setFull(Boolean(viewer.current?.isFullPage())));
    })();
    return () => {
      cancelled = true;
      instance?.destroy();
      viewer.current = null;
      setReady(false);
    };
  }, [slug, width, height, mpp, project]);

  // O campo pedido (quiz, estrutura), assim que a lâmina abre ou quando muda.
  // Travado (o quiz), salta; solto, voa até lá — dá para ver de onde veio.
  useEffect(() => {
    if (ready && field) goTo(field, locked);
    // `locked` muda depois da resposta do quiz; isso não deve mover a lâmina.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, field, goTo]);

  useEffect(() => {
    viewer.current?.setMouseNavEnabled(!locked);
  }, [locked, ready]);

  const magnification = magnificationOf(zoom, mpp);
  const bar = scaleBar(mpp, zoom || 0.01);

  return (
    <div
      ref={frame}
      className={cn("bg-night relative overflow-hidden rounded-panel select-none", className)}
    >
      <div
        ref={host}
        className={cn("absolute inset-0 bg-white", onTap && "cursor-crosshair")}
        aria-label="Lâmina no microscópio"
        onPointerMove={onHover ? hoverAt : undefined}
        onPointerLeave={onHover ? hoverOut : undefined}
      />

      {ready && xf && (regions?.length || markers?.length) ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {regions?.length ? (
            <RegionLayer regions={regions} xf={xf} width={host.current?.clientWidth ?? 0} />
          ) : null}
          {/* A seta ativa por último, para ficar por cima das outras. */}
          {[...(markers ?? [])]
            .sort((a, b) => Number(Boolean(a.active)) - Number(Boolean(b.active)))
            .map((m) => (
              <MarkerArrow
                key={m.id}
                marker={m}
                at={{ x: xf.tx + m.x * xf.s, y: xf.ty + m.y * xf.s }}
                onSelect={onMarkerSelect}
              />
            ))}
        </div>
      ) : null}

      {ocular ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, transparent 0 44%, rgb(0 0 0 / 0.55) 46%, rgb(0 0 0 / 0.94) 50%)",
          }}
        />
      ) : null}

      {!locked ? (
        <div className="absolute top-3 left-3 flex flex-wrap gap-1 rounded-full bg-black/70 p-1 backdrop-blur">
          <button
            type="button"
            onClick={() => viewer.current?.viewport.goHome()}
            aria-label="Lâmina inteira"
            title="Lâmina inteira"
            className="grid size-9 place-items-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
          >
            <Home className="size-4" aria-hidden="true" />
          </button>
          {objectivesFor(mpp).map((m) => {
            const on = Math.abs(magnification - m) < m * 0.12;
            return (
              <button
                key={m}
                type="button"
                onClick={() => {
                  const v = viewer.current;
                  if (v) v.viewport.zoomTo(v.viewport.imageToViewportZoom(imageZoomFor(m, mpp)));
                }}
                aria-pressed={on}
                aria-label={`Objetiva de ${m} vezes`}
                className={cn(
                  "min-w-11 rounded-full px-2.5 py-1.5 font-mono text-sm transition-colors",
                  on ? "bg-gold text-[#241703]" : "text-white/85 hover:bg-white/15",
                )}
              >
                {m}×
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="absolute top-3 right-3 flex gap-1 rounded-full bg-black/70 p-1 backdrop-blur">
        <button
          type="button"
          onClick={() => setOcular((o) => !o)}
          aria-pressed={ocular}
          aria-label="Ocular redonda"
          title="Ocular redonda"
          className={cn(
            "grid size-9 place-items-center rounded-full",
            ocular ? "bg-gold text-[#241703]" : "text-white/80 hover:bg-white/15",
          )}
        >
          <Circle className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => viewer.current?.setFullScreen(!full)}
          aria-label={full ? "Sair da tela cheia" : "Tela cheia"}
          title={full ? "Sair da tela cheia" : "Tela cheia"}
          className="grid size-9 place-items-center rounded-full text-white/80 hover:bg-white/15"
        >
          {full ? (
            <Minimize className="size-4" aria-hidden="true" />
          ) : (
            <Expand className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {ready && !scaleKnown(mpp) ? (
        <p className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-lg bg-black/70 px-3 py-2 text-xs text-white backdrop-blur">
          Foto sem escala registrada — sem objetivas, mas o zoom continua livre.
        </p>
      ) : ready ? (
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-2 text-white backdrop-blur">
          <div className="h-1.5 rounded-full bg-white" style={{ width: `${bar.px}px` }} />
          <p className="mt-1 font-mono text-xs">
            {bar.label}
            {!locked ? ` · ≈ ${magnification >= 10 ? Math.round(magnification) : magnification.toFixed(1)}×` : ""}
          </p>
        </div>
      ) : (
        <p className="absolute inset-0 grid place-items-center text-sm text-white/70">
          Preparando a lâmina…
        </p>
      )}
    </div>
  );
}
