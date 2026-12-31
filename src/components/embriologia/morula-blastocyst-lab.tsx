"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { AnatomicalLocationMap } from "@/components/embriologia/anatomical-location-map";
import { journeyStateForMorulaStep } from "@/lib/data/embriologia/anatomical-journey";
import { MORULA_BLASTOCYST_STEPS, morulaStepAt } from "@/lib/data/embriologia/morula-blastocisto";
import {
  PLAYBACK_SPEEDS,
  formatSpeedLabel,
  type PlaybackSpeed,
} from "@/lib/data/embriologia/timelapse";
import { cn } from "@/lib/utils";

/**
 * Animação dedicada e embriologicamente rigorosa da transição
 * Mórula → Blastocisto em 7 etapas controláveis (Fase 4).
 *
 * - Interpolação contínua com easing cúbico (0 → 6) sem saltos;
 * - Mostra compactação + junções celulares (E-caderina), entrada de fluido
 *   uterino com partículas e setas de fluxo, crescimento progressivo da
 *   blastocele, deslocamento periférico do trofoblasto e agrupamento do
 *   embrioblasto no polo embrionário;
 * - Botão "O que está acontecendo?" e exportação PNG para seminários.
 */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (p: number, start: number, end: number) => ease((p - start) / (end - start));

function drawCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  angle: number,
  light: string,
  dark: string,
  stroke: string,
  nuc: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const grad = ctx.createRadialGradient(-rx * 0.28, -ry * 0.28, 2, 0, 0, Math.max(rx, ry));
  grad.addColorStop(0, light);
  grad.addColorStop(1, dark);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(rx * 0.06, ry * 0.05, Math.max(3, rx * 0.28), Math.max(3, ry * 0.28), 0, 0, Math.PI * 2);
  ctx.fillStyle = nuc;
  ctx.fill();
  ctx.restore();
}

function drawCallout(
  ctx: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  lx: number,
  ly: number,
  text: string,
  accent: string,
  alpha: number,
) {
  if (alpha < 0.04) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(lx, ly);
  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(tx, ty, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.font = "600 12px system-ui, -apple-system, sans-serif";
  const tw = ctx.measureText(text).width;
  const bw = tw + 20;
  const bh = 24;
  const bx = Math.max(8, Math.min(720 - bw - 8, lx - bw / 2));
  const by = Math.max(8, Math.min(390 - bh - 8, ly - bh / 2));
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 999);
  ctx.fillStyle = "rgba(11,15,25,0.9)";
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
  ctx.restore();
}

function drawCurvedArrow(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  color: string,
  alpha: number,
) {
  if (alpha < 0.04) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  const ang = Math.atan2(y1 - cy, x1 - cx);
  ctx.translate(x1, y1);
  ctx.rotate(ang);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-9, -4.5);
  ctx.lineTo(-9, 4.5);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

interface SpriteSheetMeta {
  readonly sheetUrl: string;
  readonly frames: number;
  readonly cols: number;
  readonly rows: number;
  readonly cellWidth: number;
  readonly cellHeight: number;
}

interface SpriteSheetAsset {
  meta: SpriteSheetMeta | null;
  image: HTMLImageElement | null;
}

function renderMorulaFrame(
  ctx: CanvasRenderingContext2D,
  progress: number,
  elapsed: number,
  morulaImg?: HTMLImageElement,
  blastImg?: HTMLImageElement,
  spriteAsset?: SpriteSheetAsset,
) {
  const W = 720;
  const H = 390;
  const cx = W / 2;
  const cy = H / 2;

  ctx.fillStyle = "#0b101b";
  ctx.fillRect(0, 0, W, H);

  // 0. MODO PRIORITÁRIO: Sprite Sheet 2D animado gerado na GPU do Colab (32 sprites estilo jogo!)
  if (
    spriteAsset?.meta &&
    spriteAsset.image?.complete &&
    spriteAsset.image.naturalWidth > 0 &&
    spriteAsset.meta.frames > 1
  ) {
    const m = spriteAsset.meta;
    const t = clamp01(progress / 6);
    const exactF = t * (m.frames - 1);
    const f0 = Math.floor(exactF);
    const f1 = Math.min(m.frames - 1, f0 + 1);
    const frac = exactF - f0;
    const drawSize = Math.min(W, H) * 0.96;
    const dx = (W - drawSize) / 2;
    const dy = (H - drawSize) / 2;
    const drawAt = (idx: number, alpha: number) => {
      const col = idx % m.cols;
      const row = Math.floor(idx / m.cols);
      ctx.save();
      ctx.globalAlpha = clamp01(alpha);
      ctx.drawImage(
        spriteAsset.image!,
        col * m.cellWidth,
        row * m.cellHeight,
        m.cellWidth,
        m.cellHeight,
        dx,
        dy,
        drawSize,
        drawSize,
      );
      ctx.restore();
    };
    drawAt(f0, 1);
    if (frac > 0.01 && f1 !== f0) drawAt(f1, frac);

    const compactT = seg(progress, 0.5, 1.5);
    const fluidInT = seg(progress, 1.5, 2.6);
    const cavityT = seg(progress, 2.2, 4.6);
    const trophoT = seg(progress, 3.4, 4.8);
    const icmT = seg(progress, 4.3, 5.5);
    const finalT = seg(progress, 5.3, 6.0);
    const flowAlpha = fluidInT * (1 - finalT * 0.72);
    if (flowAlpha > 0.05) {
      const angles = [0.45, 1.1, 2.05, 2.7, 3.6, 5.8];
      for (let i = 0; i < angles.length; i++) {
        const a = angles[i]!;
        const x0 = cx + Math.cos(a) * 195;
        const y0 = cy + Math.sin(a) * 195;
        const x1 = cx + Math.cos(a) * 102;
        const y1 = cy + Math.sin(a) * 102;
        drawCurvedArrow(ctx, x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - 8, x1, y1, "#38bdf8", flowAlpha * 0.9);
      }
    }
    drawCallout(ctx, cx + 148, cy - 35, 606, 94, "Zona pelúcida", "#e2b552", 0.95);
    if (compactT > 0.35 && cavityT < 0.45) {
      drawCallout(ctx, cx - 95, cy - 28, 128, 108, "Junções celulares (E-caderina)", "#facc15", compactT);
    }
    if (cavityT > 0.25) drawCallout(ctx, cx, cy + 45, 128, 294, "Blastocele", "#38bdf8", cavityT);
    if (trophoT > 0.25) drawCallout(ctx, cx + 128, cy + 8, 604, 210, "Trofoblasto", "#f472b6", trophoT);
    if (icmT > 0.25) drawCallout(ctx, cx, cy - 82, 134, 86, "Embrioblasto (massa interna)", "#60a5fa", icmT);
    return;
  }

  // Se as ilustrações médicas reais carregaram, faz cross-dissolve suave de 01-morula → 02-blastocisto
  // sobrepondo partículas/setas de entrada de fluido uterino, junções e rótulos sincronizados!
  if (morulaImg?.complete && blastImg?.complete && morulaImg.naturalWidth > 0 && blastImg.naturalWidth > 0) {
    const compactT = seg(progress, 0.5, 1.5);
    const fluidInT = seg(progress, 1.5, 2.6);
    const cavityT = seg(progress, 2.2, 4.6);
    const trophoT = seg(progress, 3.4, 4.8);
    const icmT = seg(progress, 4.3, 5.5);
    const finalT = seg(progress, 5.3, 6.0);

    const drawCentered = (img: HTMLImageElement, alpha: number, zoom: number) => {
      if (alpha < 0.01) return;
      const sc = Math.min(W / img.naturalWidth, H / img.naturalHeight) * zoom;
      const dw = img.naturalWidth * sc;
      const dh = img.naturalHeight * sc;
      ctx.save();
      ctx.globalAlpha = clamp01(alpha);
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.restore();
    };

    drawCentered(morulaImg, 1 - cavityT, lerp(0.92, 1.0, compactT));
    drawCentered(blastImg, cavityT, lerp(0.94, 1.02, finalT));

    if (fluidInT > 0.02) {
      ctx.save();
      ctx.font = "600 11px ui-monospace, SFMono-Regular, monospace";
      ctx.fillStyle = `rgba(125, 211, 252, ${fluidInT * 0.75})`;
      ctx.textAlign = "left";
      ctx.fillText("Fluido da cavidade uterina (H₂O + Na⁺)", 20, 26);
      ctx.restore();
    }

    const flowAlpha = fluidInT * (1 - finalT * 0.72);
    if (flowAlpha > 0.05) {
      const angles = [0.45, 1.1, 2.05, 2.7, 3.6, 5.8];
      for (let i = 0; i < angles.length; i++) {
        const a = angles[i]!;
        const x0 = cx + Math.cos(a) * 195;
        const y0 = cy + Math.sin(a) * 195;
        const x1 = cx + Math.cos(a) * 95;
        const y1 = cy + Math.sin(a) * 95;
        drawCurvedArrow(ctx, x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - 8, x1, y1, "#38bdf8", flowAlpha * 0.9);
        const u = (elapsed * 0.65 + i / angles.length) % 1;
        ctx.beginPath();
        ctx.arc(lerp(x0, x1, u), lerp(y0, y1, u), 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 230, 253, ${flowAlpha * (1 - u * 0.3)})`;
        ctx.fill();
      }
    }

    drawCallout(ctx, cx + 148, cy - 35, 606, 94, "Zona pelúcida", "#e2b552", 0.95);
    if (compactT > 0.35 && cavityT < 0.45) {
      drawCallout(ctx, cx - 95, cy - 28, 128, 108, "Junções celulares (E-caderina)", "#facc15", compactT);
    }
    if (flowAlpha > 0.35 && cavityT < 0.55) {
      drawCallout(ctx, cx + 155, cy + 52, 594, 286, "Entrada de líquido uterino", "#38bdf8", flowAlpha);
    }
    if (cavityT > 0.25) {
      drawCallout(ctx, cx, cy + 45, 128, 294, "Blastocele", "#38bdf8", cavityT);
    }
    if (trophoT > 0.25) {
      drawCallout(ctx, cx + 128, cy + 8, 604, 210, "Trofoblasto", "#f472b6", trophoT);
    }
    if (icmT > 0.25) {
      drawCallout(ctx, cx, cy - 82, 134, 86, "Embrioblasto (massa interna)", "#60a5fa", icmT);
    }
    return;
  }

  const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, W * 0.65);
  bg.addColorStop(0, "#162238");
  bg.addColorStop(1, "#0a0f1a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Progresso suave por cada uma das 7 etapas (progress em 0..6)
  const compactT = seg(progress, 0.5, 1.5); // Etapa 2: compactação e junções
  const fluidInT = seg(progress, 1.5, 2.6); // Etapa 3: entrada de líquido uterino
  const cavityT = seg(progress, 2.5, 4.2); // Etapa 4: surgimento e crescimento da blastocele
  const trophoT = seg(progress, 3.4, 4.8); // Etapa 5: deslocamento periférico do trofoblasto
  const icmT = seg(progress, 4.3, 5.5); // Etapa 6: agrupamento do embrioblasto no polo
  const finalT = seg(progress, 5.3, 6.0); // Etapa 7: blastocisto formado

  const outerR = lerp(112, 128, trophoT);

  // 1. Fluido uterino externo sutil (visível na etapa 3 em diante)
  if (fluidInT > 0.02) {
    ctx.save();
    ctx.font = "600 11px ui-monospace, SFMono-Regular, monospace";
    ctx.fillStyle = `rgba(125, 211, 252, ${fluidInT * 0.65})`;
    ctx.textAlign = "left";
    ctx.fillText("Fluido da cavidade uterina (H₂O + Na⁺)", 20, 26);
    ctx.restore();
  }

  // 2. Zona pelúcida translúcida envolvendo o concepto
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, outerR + 18, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(226, 181, 82, 0.58)";
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, outerR + 24, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(254, 240, 138, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // 3. Surgimento e crescimento da Blastocele (cavidade blastocística)
  if (cavityT > 0.02) {
    const cavRx = lerp(16, outerR - 14, cavityT);
    const cavRy = lerp(14, outerR - 22, cavityT);
    const cavY = lerp(cy + 14, cy + 20, icmT);
    const cg = ctx.createRadialGradient(cx, cavY, 6, cx, cavY, cavRx);
    cg.addColorStop(0, `rgba(56, 189, 248, ${0.46 * cavityT})`);
    cg.addColorStop(1, `rgba(14, 116, 144, ${0.18 * cavityT})`);
    ctx.beginPath();
    ctx.ellipse(cx, cavY, cavRx, cavRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `rgba(125, 211, 252, ${0.55 * cavityT})`;
    ctx.stroke();
  }

  // 4. Células externas (12 blastômeros externos → polarizam e formam o trofoblasto periférico)
  const outerCount = 14;
  const outerCoords: [number, number][] = [];
  for (let i = 0; i < outerCount; i++) {
    const a = (i / outerCount) * Math.PI * 2;
    const morulaDist = lerp(74, 68, compactT);
    const dist = lerp(morulaDist, outerR - 4, trophoT);
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist;
    outerCoords.push([x, y]);

    // Célula fica mais achatada (epitelial) ao formar o trofoblasto
    const rx = lerp(24, 21, compactT) * lerp(1, 1.15, trophoT);
    const ry = lerp(24, 21, compactT) * lerp(1, 0.56, trophoT);
    const isTrophoColor = compactT > 0.35;
    drawCell(
      ctx,
      x,
      y,
      rx,
      ry,
      a + Math.PI / 2,
      isTrophoColor ? "#f9a8d4" : "#93c5fd",
      isTrophoColor ? "#db2777" : "#2563eb",
      isTrophoColor ? "#fce7f3" : "#dbeafe",
      isTrophoColor ? "#831843" : "#172554",
    );
  }

  // 5. Junções celulares (E-caderina / junções oclusivas) destacadas na etapa 2!
  const juncAlpha = compactT * (1 - trophoT * 0.45);
  if (juncAlpha > 0.05) {
    ctx.save();
    ctx.globalAlpha = juncAlpha;
    for (let i = 0; i < outerCoords.length; i++) {
      const [x1, y1] = outerCoords[i]!;
      const [x2, y2] = outerCoords[(i + 1) % outerCoords.length]!;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      ctx.beginPath();
      ctx.arc(mx, my, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();
    }
    ctx.restore();
  }

  // 6. Células internas (7 blastômeros internos → agrupam-se no polo formando o Embrioblasto!)
  const innerMorula: readonly [number, number][] = [
    [-26, -18],
    [26, -18],
    [-28, 18],
    [28, 18],
    [0, -28],
    [0, 26],
    [0, 0],
  ];
  const innerPole: readonly [number, number][] = [
    [-40, -68],
    [-14, -78],
    [14, -78],
    [40, -68],
    [-24, -52],
    [0, -56],
    [24, -52],
  ];
  for (let i = 0; i < innerMorula.length; i++) {
    const [mx, my] = innerMorula[i]!;
    const [px, py] = innerPole[i]!;
    const moveT = Math.max(cavityT * 0.4, icmT);
    const x = cx + lerp(mx * lerp(1, 0.86, compactT), px, moveT);
    const y = cy + lerp(my * lerp(1, 0.86, compactT), py, moveT);
    const r = lerp(22, 17, moveT);
    drawCell(ctx, x, y, r, r, 0, "#93c5fd", "#2563eb", "#dbeafe", "#172554");
  }

  // 7. Partículas + Setas de entrada de fluido da cavidade uterina (Etapa 3 e 4)
  const flowAlpha = fluidInT * (1 - finalT * 0.75);
  if (flowAlpha > 0.05) {
    const angles = [0.45, 1.1, 2.05, 2.7, 3.6, 5.8];
    for (let i = 0; i < angles.length; i++) {
      const a = angles[i]!;
      const x0 = cx + Math.cos(a) * (outerR + 58);
      const y0 = cy + Math.sin(a) * (outerR + 58);
      const x1 = cx + Math.cos(a) * (outerR - 36);
      const y1 = cy + Math.sin(a) * (outerR - 36);
      drawCurvedArrow(ctx, x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - 8, x1, y1, "#38bdf8", flowAlpha * 0.85);

      const u = (elapsed * 0.65 + i / angles.length) % 1;
      const px = lerp(x0, x1, u);
      const py = lerp(y0, y1, u);
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(186, 230, 253, ${flowAlpha * (1 - u * 0.3)})`;
      ctx.fill();
    }
  }

  // 8. Rótulos sincronizados com a etapa ativa (com fade suave!)
  drawCallout(ctx, cx + outerR + 18, cy - 35, 606, 94, "Zona pelúcida", "#e2b552", 0.95);
  if (juncAlpha > 0.35 && cavityT < 0.4) {
    drawCallout(ctx, cx - 68, cy - 28, 128, 108, "Junções celulares (E-caderina)", "#facc15", juncAlpha);
  }
  if (flowAlpha > 0.35 && cavityT < 0.5) {
    drawCallout(ctx, cx + outerR + 36, cy + 45, 594, 286, "Entrada de líquido uterino", "#38bdf8", flowAlpha);
  }
  if (cavityT > 0.25) {
    drawCallout(ctx, cx, cy + 30, 128, 294, "Blastocele", "#38bdf8", cavityT);
  }
  if (trophoT > 0.25) {
    drawCallout(ctx, cx + outerR - 4, cy + 8, 604, 210, "Trofoblasto", "#f472b6", trophoT);
  }
  if (icmT > 0.25) {
    drawCallout(ctx, cx, cy - 72, 134, 86, "Embrioblasto (massa interna)", "#60a5fa", icmT);
  }
}

export function MorulaBlastocystLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0); // 0..6 contínuo
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(0.75);
  const [autoPause, setAutoPause] = useState(false);
  const [showExplain, setShowExplain] = useState(false);

  const step = morulaStepAt(progress);
  const progRef = useRef(progress);
  progRef.current = progress;
  const autoPauseRef = useRef(autoPause);
  autoPauseRef.current = autoPause;

  // Avança suavemente pelas 7 etapas (~42s completo em 1× = 7s por etapa!)
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const cur = progRef.current;
      const next = cur + (dt / 7) * speed;
      if (next >= 6) {
        setProgress(6);
        setPlaying(false);
        return;
      }
      if (autoPauseRef.current && Math.floor(next) > Math.floor(cur)) {
        setProgress(Math.floor(next));
        setPlaying(false);
        return;
      }
      setProgress(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  // Render 60fps suave (somente enquanto visível; para fluxo vivo de líquido)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = 720 * dpr;
    canvas.height = 390 * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const morulaImg = new window.Image();
    morulaImg.src = "/assets/embriologia/pranchas/01-morula.jpg";
    const blastImg = new window.Image();
    blastImg.src = "/assets/embriologia/pranchas/02-blastocisto.jpg";

    // Detecta automaticamente o Sprite Sheet 60fps (v2 manifest.json) ou o de 32 quadros (sprites_meta.json)
    const spriteAsset: SpriteSheetAsset = { meta: null, image: null };
    let aborted = false;
    fetch("/assets/embriologia/sprites/manifest.json")
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{ sequences?: readonly (SpriteSheetMeta & { id: string })[] }>)
          : null,
      )
      .then((v2) => {
        const seq = v2?.sequences?.find((s) => s.id === "morula-blastocisto");
        if (seq && !aborted) {
          const img = new window.Image();
          img.src = seq.sheetUrl;
          spriteAsset.meta = seq;
          spriteAsset.image = img;
          return true;
        }
        return false;
      })
      .then((loadedV2) => {
        if (loadedV2 || aborted) return null;
        return fetch("/assets/embriologia/sprites/sprites_meta.json").then((res) =>
          res.ok ? (res.json() as Promise<SpriteSheetMeta>) : null,
        );
      })
      .then((meta) => {
        if (aborted || !meta || !meta.sheetUrl) return;
        const img = new window.Image();
        img.src = meta.sheetUrl;
        spriteAsset.meta = meta;
        spriteAsset.image = img;
      })
      .catch(() => {
        // Sem sprite sheet instalado ainda — usa as pranchas médicas
      });

    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      renderMorulaFrame(ctx, progRef.current, (now - t0) / 1000, morulaImg, blastImg, spriteAsset);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      aborted = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  function exportPng() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `atlas-embriologia-${step.id}.png`;
    a.click();
  }

  return (
    <section className="bg-night rounded-panel overflow-hidden text-white" aria-label="Transição Mórula para Blastocisto">
      {/* Navegação pelas 7 etapas */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-gold font-mono text-[11px] font-semibold uppercase tracking-wider">
            Transição guiada · 7 etapas (Moore &amp; Langman)
          </p>
          <h2 className="mt-0.5 text-lg font-semibold">Mórula → Blastocisto</h2>
        </div>
        <div className="flex flex-wrap gap-1">
          {MORULA_BLASTOCYST_STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={step.index === s.index}
              onClick={() => {
                setPlaying(false);
                setProgress(s.index);
              }}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                step.index === s.index
                  ? "bg-gold text-[#241703]"
                  : "bg-white/10 text-white/75 hover:bg-white/20",
              )}
            >
              {s.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Palco Canvas */}
      <div className="relative aspect-[720/390] w-full bg-[#0a0f1a]">
        <canvas
          ref={canvasRef}
          className="block size-full"
          aria-label={`Animação Mórula para Blastocisto: ${step.title}`}
        />
      </div>

      {/* Mini-mapa anatômico: Istmo da tuba -> Cavidade uterina */}
      <AnatomicalLocationMap state={journeyStateForMorulaStep(progress)} compact />

      {/* Controles + Legenda curta + Botão "O que está acontecendo?" */}
      <div className="space-y-3 border-t border-white/10 px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (!playing && progress >= 5.95) setProgress(0);
              setPlaying((p) => !p);
            }}
            aria-label={playing ? "Pausar mórula para blastocisto" : "Reproduzir mórula para blastocisto"}
            className="bg-gold inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[#241703]"
          >
            {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
            {playing ? "Pausar" : "Assistir"}
          </button>

          <button
            type="button"
            onClick={() => {
              const idx = PLAYBACK_SPEEDS.indexOf(speed);
              setSpeed(PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length]!);
            }}
            aria-label="Velocidade da animação"
            title="Alternar velocidade (0,25× a 2×)"
            className="min-h-9 rounded-full bg-white/10 px-2.5 font-mono text-xs text-white/85 hover:bg-white/20"
          >
            {formatSpeedLabel(speed)}
          </button>

          <button
            type="button"
            aria-pressed={autoPause}
            onClick={() => setAutoPause((v) => !v)}
            className={cn(
              "inline-flex min-h-9 items-center rounded-full px-2.5 text-xs font-medium",
              autoPause ? "bg-gold/25 text-gold ring-1 ring-gold/50" : "bg-white/10 text-white/70 hover:bg-white/20",
            )}
          >
            Pausar por etapa
          </button>

          <input
            type="range"
            min={0}
            max={6}
            step={0.02}
            value={progress}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value));
            }}
            aria-label="Controle de progresso de Mórula para Blastocisto"
            className="accent-gold h-2 min-w-[160px] flex-1 cursor-pointer"
          />

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={step.index === 0}
              onClick={() => {
                setPlaying(false);
                setProgress(Math.max(0, step.index - 1));
              }}
              aria-label="Etapa anterior"
              className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={step.index === 6}
              onClick={() => {
                setPlaying(false);
                setProgress(Math.min(6, step.index + 1));
              }}
              aria-label="Próxima etapa"
              className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setProgress(0);
              }}
              aria-label="Reiniciar na etapa 1"
              className="grid size-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={exportPng}
              aria-label="Exportar imagem para seminário"
              title="Exportar captura (PNG) para seminário"
              className="inline-flex min-h-8 items-center gap-1 rounded-full bg-white/10 px-2.5 text-xs text-white/85 hover:bg-white/20"
            >
              <Camera className="size-3.5" aria-hidden="true" />
              Exportar PNG
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-gold text-sm font-semibold">{step.title}</h3>
              <p className="mt-0.5 text-xs text-white/85">{step.caption}</p>
            </div>
            <button
              type="button"
              aria-expanded={showExplain}
              onClick={() => setShowExplain((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors",
                showExplain
                  ? "bg-white text-[#0a0f1a]"
                  : "bg-white/10 text-white hover:bg-white/20",
              )}
            >
              <HelpCircle className="size-3.5" aria-hidden="true" />
              O que está acontecendo?
            </button>
          </div>

          {showExplain ? (
            <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs leading-relaxed text-white/85">
              <p>{step.mechanism}</p>
              {step.clinicalNote ? (
                <p className="text-[#fde68a]">
                  <strong>Clínica:</strong> {step.clinicalNote}
                </p>
              ) : null}
              <p className="text-[11px] text-white/55">Fonte: {step.source}</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
