import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Peças comuns dos esquemas próprios (components/topics/esquemas e
 * esquemas-celula): a seta e o rótulo, sempre com as cores do tema.
 */

const FONT = 13;

/** Seta com ponta (a ponta é um triângulo desenhado, sem `<marker>`). */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  className = "stroke-ink-muted fill-ink-muted",
  both = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  className?: string;
  both?: boolean;
}) {
  const head = (fx: number, fy: number, tx: number, ty: number) => {
    const a = Math.atan2(ty - fy, tx - fx);
    const l = 7;
    const w = 4;
    const bx = tx - l * Math.cos(a);
    const by = ty - l * Math.sin(a);
    const px = w * Math.sin(a);
    const py = -w * Math.cos(a);
    return `${tx},${ty} ${bx + px},${by + py} ${bx - px},${by - py}`;
  };
  return (
    <g className={className}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1.8} fill="none" />
      <polygon points={head(x1, y1, x2, y2)} stroke="none" />
      {both ? <polygon points={head(x2, y2, x1, y1)} stroke="none" /> : null}
    </g>
  );
}

export function Label({
  x,
  y,
  children,
  anchor = "start",
  strong = false,
  muted = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={FONT}
      textAnchor={anchor}
      className={cn(muted ? "fill-ink-muted" : "fill-ink", strong && "font-semibold")}
    >
      {children}
    </text>
  );
}
