"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Circle, Expand, Home, Minimize } from "lucide-react";
import {
  OBJECTIVES,
  imageZoomFor,
  magnificationOf,
  scaleBar,
  tilesUrl,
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
  goHome(immediately?: boolean): void;
}

interface Viewer {
  readonly viewport: Viewport;
  addHandler(event: string, handler: () => void): void;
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
}

export function Microscope({
  slug,
  width,
  height,
  mpp,
  field,
  locked = false,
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
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [zoom, setZoom] = useState(0);
  const [ready, setReady] = useState(false);
  const [ocular, setOcular] = useState(false);
  const [full, setFull] = useState(false);

  const goTo = useCallback(
    (f: MicroscopeField, immediately = false) => {
      const v = viewer.current;
      if (!v) return;
      v.viewport.zoomTo(v.viewport.imageToViewportZoom(imageZoomFor(f.magnification)), null, immediately);
      v.viewport.panTo(v.viewport.imageToViewportCoordinates(f.x * width, f.y * height), immediately);
    },
    [width, height],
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
        maxZoomPixelRatio: 2.2,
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
      });
      instance.addHandler("animation", update);
      instance.addHandler("zoom", update);
      instance.addHandler("full-page", () => setFull(Boolean(viewer.current?.isFullPage())));
    })();
    return () => {
      cancelled = true;
      instance?.destroy();
      viewer.current = null;
      setReady(false);
    };
  }, [slug, width, height]);

  // O campo pedido (quiz, waypoint), assim que a lâmina abre ou quando muda.
  useEffect(() => {
    if (ready && field) goTo(field, true);
  }, [ready, field, goTo]);

  useEffect(() => {
    viewer.current?.setMouseNavEnabled(!locked);
  }, [locked, ready]);

  const magnification = magnificationOf(zoom);
  const bar = scaleBar(mpp, zoom || 0.01);

  return (
    <div
      ref={frame}
      className={cn("bg-night relative overflow-hidden rounded-panel select-none", className)}
    >
      <div ref={host} className="absolute inset-0 bg-white" aria-label="Lâmina no microscópio" />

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
          {OBJECTIVES.map((m) => {
            const on = Math.abs(magnification - m) < m * 0.12;
            return (
              <button
                key={m}
                type="button"
                onClick={() => {
                  const v = viewer.current;
                  if (v) v.viewport.zoomTo(v.viewport.imageToViewportZoom(imageZoomFor(m)));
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

      {ready ? (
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
