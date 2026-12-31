"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Tag,
} from "lucide-react";
import { AnatomicalLocationMap } from "@/components/embriologia/anatomical-location-map";
import { journeyStateAtDay } from "@/lib/data/embriologia/anatomical-journey";
import {
  CLINICAL_SCENARIOS,
  PLAYBACK_SPEEDS,
  TIMELAPSE_MILESTONES,
  WEEK_MARKS,
  advanceDayByPace,
  formatSpeedLabel,
  gestationalWeekLabel,
  milestoneAtDay,
  scenarioById,
  type ClinicalScenarioId,
  type PlaybackSpeed,
} from "@/lib/data/embriologia/timelapse";
import type { EmbryoStageId } from "@/lib/domain/embryology";
import { cn } from "@/lib/utils";

/**
 * Timelapse contínuo de Embriologia (Dia 1 → Dia 28 pós-fecundação).
 *
 * Desenhado em estilo ilustração médica didática (células individuais com
 * membrana e núcleo, curvas orgânicas, setas de migração celular e rótulos
 * com linhas-guia). O final de cada semana emenda diretamente no início da
 * semana seguinte, permitindo assistir continuamente ou arrastar a barra de
 * desenvolvimento para qualquer dia.
 */

interface EmbryoTimelapseProps {
  readonly day: number;
  readonly onDayChange: (day: number) => void;
  readonly scenarioId: ClinicalScenarioId;
  readonly onScenarioChange: (id: ClinicalScenarioId) => void;
  readonly onStageSync?: (stageId: EmbryoStageId, structureId: string) => void;
  readonly onStructurePick?: (structureId: string) => void;
}

interface CalloutHit {
  readonly structureId: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (v: number, a: number, b: number) => smooth((v - a) / (b - a));

/** Desenha uma célula arredondada com gradiente citoplasmático, membrana e núcleo. */
function drawCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fillLight: string,
  fillDark: string,
  stroke: string,
  nucleusColor = "#1e293b",
) {
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  grad.addColorStop(0, fillLight);
  grad.addColorStop(1, fillDark);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  // Núcleo celular
  ctx.beginPath();
  ctx.arc(x + r * 0.08, y + r * 0.06, Math.max(2.2, r * 0.3), 0, Math.PI * 2);
  ctx.fillStyle = nucleusColor;
  ctx.fill();
}

/** Desenha uma célula colunar (epiblasto / placa neural) orientada por um ângulo. */
function drawColumnarCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  angle: number,
  fillTop: string,
  fillBot: string,
  stroke: string,
  nucleusColor = "#1e3a8a",
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  grad.addColorStop(0, fillTop);
  grad.addColorStop(1, fillBot);
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(w * 0.38, 6));
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  // Núcleo ovalado basal
  ctx.beginPath();
  ctx.ellipse(0, h * 0.14, Math.max(2, w * 0.24), Math.max(2.8, h * 0.18), 0, 0, Math.PI * 2);
  ctx.fillStyle = nucleusColor;
  ctx.fill();
  ctx.restore();
}

/** Rótulo anatômico com linha-guia (estilo prancha médica), registrando área clicável. */
function drawCallout(
  ctx: CanvasRenderingContext2D,
  targetX: number,
  targetY: number,
  labelX: number,
  labelY: number,
  text: string,
  accent = "#e2b552",
  hitList?: CalloutHit[],
  structureId?: string,
) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(targetX, targetY);
  ctx.lineTo(labelX, labelY);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(targetX, targetY, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.font = "600 12px system-ui, -apple-system, sans-serif";
  const padX = 9;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = 23;
  const bx = Math.max(8, Math.min(720 - bw - 8, labelX - bw / 2));
  const by = Math.max(8, Math.min(410 - bh - 8, labelY - bh / 2));

  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 999);
  ctx.fillStyle = "rgba(11, 15, 25, 0.86)";
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
  ctx.restore();

  if (hitList && structureId) {
    hitList.push({ structureId, x: bx, y: by, w: bw, h: bh });
  }
}

/** Bússola discreta de orientação anatômica (Dorsal ↑ / Ventral ↓). */
function drawOrientationCompass(ctx: CanvasRenderingContext2D, topLabel: string, bottomLabel: string) {
  ctx.save();
  ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  ctx.textAlign = "right";
  ctx.fillText(`↑ ${topLabel}`, 706, 22);
  ctx.fillText(`↓ ${bottomLabel}`, 706, 396);
  ctx.restore();
}

/** Seta curva animada indicando direção de migração celular ou dobra. */
function drawFlowArrow(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  color: string,
  alpha = 0.85,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.setLineDash([5, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  const angle = Math.atan2(y1 - cy, x1 - cx);
  ctx.translate(x1, y1);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-8, -4.5);
  ctx.lineTo(-8, 4.5);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

const PLATE_URLS = {
  ovulacao: "/assets/embriologia/pranchas/00a-ovulacao.jpg",
  fecundacao: "/assets/embriologia/pranchas/00b-fecundacao.jpg",
  clivagem: "/assets/embriologia/pranchas/00c-clivagem.jpg",
  morula: "/assets/embriologia/pranchas/01-morula.jpg",
  blastocisto: "/assets/embriologia/pranchas/02-blastocisto.jpg",
  implantacao: "/assets/embriologia/pranchas/03-implantacao.jpg",
  bilaminar: "/assets/embriologia/pranchas/04-disco-bilaminar.jpg",
  gastrulacao: "/assets/embriologia/pranchas/05-gastrulacao.jpg",
  neurulacao: "/assets/embriologia/pranchas/06-neurulacao.jpg",
} as const;

type PlateKey = keyof typeof PLATE_URLS;
type PlateMap = Partial<Record<PlateKey, HTMLImageElement>>;

interface SpriteSequenceSpec {
  readonly id: string;
  readonly dayStart: number;
  readonly dayEnd: number;
  readonly sheetUrl: string;
  readonly frames: number;
  readonly cols: number;
  readonly rows: number;
  readonly cellWidth: number;
  readonly cellHeight: number;
}

interface SpriteSequenceManifest {
  readonly version: number;
  readonly fps: number;
  readonly sequences: readonly SpriteSequenceSpec[];
}

interface SpriteSequenceCache {
  manifest: SpriteSequenceManifest | null;
  sheets: Map<string, HTMLImageElement>;
}

interface VideoSequenceSpec {
  readonly id: string;
  readonly dayStart: number;
  readonly dayEnd: number;
  readonly videoUrl: string;
  readonly fps: number;
  readonly durationSec: number;
  readonly width: number;
  readonly height: number;
}

interface VideoSequenceManifest {
  readonly version: number;
  readonly fps: number;
  readonly sequences: readonly VideoSequenceSpec[];
}

interface VideoSequenceCache {
  manifest: VideoSequenceManifest | null;
  videos: Map<string, HTMLVideoElement>;
}

function drawVideoFrame(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  alpha: number,
  zoom = 1,
) {
  if (alpha < 0.01 || video.readyState < 2 || video.videoWidth === 0) return false;
  const W = 720;
  const H = 410;
  const aspect = video.videoWidth / Math.max(1, video.videoHeight);
  let drawH = H * 0.98 * zoom;
  let drawW = drawH * aspect;
  if (drawW > W * 0.98 * zoom) {
    drawW = W * 0.98 * zoom;
    drawH = drawW / aspect;
  }
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(video, (W - drawW) / 2, (H - drawH) / 2, drawW, drawH);
  ctx.restore();
  return true;
}

interface GpuFrameManifest {
  readonly minDay: number;
  readonly maxDay: number;
  readonly days?: readonly number[];
  readonly frames: readonly string[];
}

interface GpuFrameCache {
  manifest: GpuFrameManifest | null;
  images: Map<number, HTMLImageElement>;
}

function drawSpriteCell(
  ctx: CanvasRenderingContext2D,
  sheet: HTMLImageElement,
  seq: SpriteSequenceSpec,
  frameIdx: number,
  alpha: number,
  zoom = 1,
) {
  if (alpha < 0.01) return;
  const W = 720;
  const H = 410;
  const col = frameIdx % seq.cols;
  const row = Math.floor(frameIdx / seq.cols);
  const sx = col * seq.cellWidth;
  const sy = row * seq.cellHeight;
  const drawSize = Math.min(W, H) * 0.96 * zoom;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.drawImage(
    sheet,
    sx,
    sy,
    seq.cellWidth,
    seq.cellHeight,
    (W - drawSize) / 2,
    (H - drawSize) / 2,
    drawSize,
    drawSize,
  );
  ctx.restore();
}

interface WarpParams {
  /** Expansão radial positiva (cavitação) ou compressão negativa (compactação). */
  readonly bulge?: number;
  /** Estiramento vertical assimétrico (ex.: invasão trofoblástica / dobramento). */
  readonly stretchY?: number;
  /** Pinçamento central (ex.: invaginação na linha primitiva). */
  readonly pinchX?: number;
  /** Respiração orgânica contínua em tempo real. */
  readonly breathe?: number;
}

/**
 * Desenha uma prancha médica com deformação biomecânica por faixas (mesh-warp 2D)
 * em vez de um simples fade estático: expande na cavitação, alonga na implantação,
 * invagina na gastrulação e dobra nas pregas neurais.
 */
function drawWarpedPlate(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | undefined,
  alpha: number,
  zoom = 1,
  offsetY = 0,
  warp: WarpParams = {},
) {
  if (!img || !img.complete || img.naturalWidth === 0 || alpha < 0.01) return false;
  const W = 720;
  const H = 410;
  const breathe = warp.breathe ?? 0;
  const effZoom = zoom * (1 + breathe * 0.012);
  const scale = Math.min(W / img.naturalWidth, H / img.naturalHeight) * effZoom;
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = (W - dw) / 2;
  const dy = (H - dh) / 2 + offsetY;

  const bulge = warp.bulge ?? 0;
  const stretchY = warp.stretchY ?? 0;
  const pinchX = warp.pinchX ?? 0;

  ctx.save();
  ctx.globalAlpha = clamp01(alpha);

  // Sem deformação ativa → caminho rápido
  if (Math.abs(bulge) < 0.005 && Math.abs(stretchY) < 0.005 && Math.abs(pinchX) < 0.005) {
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    return true;
  }

  // Deformação contínua em 16 faixas horizontais (60fps garantidos)
  const strips = 16;
  const sw = img.naturalWidth;
  const sh = img.naturalHeight / strips;
  for (let i = 0; i < strips; i++) {
    const v = (i + 0.5) / strips; // 0..1 topo→base
    const distFromCenter = Math.abs(v - 0.5) * 2; // 0 no centro, 1 nas bordas
    const radialFactor = Math.cos((distFromCenter * Math.PI) / 2); // pico no centro

    const stripScaleX = 1 + bulge * 0.18 * radialFactor - pinchX * 0.14 * radialFactor;
    const stripW = dw * stripScaleX;
    const stripX = (W - stripW) / 2;

    const yShift =
      stretchY * 22 * (v - 0.35) +
      bulge * 10 * (v - 0.5) * radialFactor;
    const stripH = (dh / strips) * (1 + stretchY * 0.12 * v) + 0.8;
    const stripY = dy + (i / strips) * dh + yShift;

    ctx.drawImage(img, 0, i * sh, sw, sh, stripX, stripY, stripW, stripH);
  }
  ctx.restore();
  return true;
}

/** Desenha um espermatozoide anatômico com flagelo senoidal vivo. */
function drawSperm(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  elapsed: number,
  phase: number,
  scale = 1,
  alpha = 1,
) {
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // Flagelo senoidal contínuo
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  for (let t = 0; t <= 1; t += 0.1) {
    const fx = -12 - t * 38;
    const fy = Math.sin(elapsed * 9 + phase - t * 6.5) * (2.5 + t * 5.2);
    ctx.lineTo(fx, fy);
  }
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.stroke();

  // Peça intermediária (mitocôndrias)
  ctx.beginPath();
  ctx.roundRect(-12, -2.1, 7.5, 4.2, 2);
  ctx.fillStyle = "#b45309";
  ctx.fill();

  // Cabeça oval + capuz acrossômico
  ctx.beginPath();
  ctx.ellipse(0, 0, 7.5, 4.4, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#334155";
  ctx.fill();
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(3.6, 0, 3.6, 3.3, 0, -Math.PI * 0.65, Math.PI * 0.65);
  ctx.fillStyle = "#fde68a";
  ctx.fill();

  ctx.restore();
}

/**
 * Ilustração viva em estilo atlas (fundo pergaminho #FAF8F2) para:
 * - Dia 0,0 → 0,7: Ovulação (folículo de Graaf rompendo + oócito II + corona radiata + espermatozoides)
 * - Dia 0,7 → 1,6: Fecundação (reação acrossômica + bloqueio da poliespermia + pró-núcleos fundindo)
 * - Dia 1,6 → 3,2: Clivagem (2 → 4 → 8 blastômeros dentro da zona pelúcida intacta)
 * Combina perfeitamente com a paleta das pranchas médicas reais!
 */
function drawEarlyGameteAtlasScene(
  ctx: CanvasRenderingContext2D,
  day: number,
  elapsed: number,
  alpha: number,
  showFlows: boolean,
) {
  if (alpha < 0.01) return;
  const W = 720;
  const H = 410;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);

  // Fundo azul-noite idêntico às pranchas médicas reais (#0b101b) para emenda invisível!
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 30, W * 0.5, H * 0.5, W * 0.62);
  bg.addColorStop(0, "#131c2e");
  bg.addColorStop(1, "#0b101b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const ovuToFert = range(day, 0.55, 1.05); // 0 = ovulação, 1 = fecundação
  const fertToCleav = range(day, 1.45, 2.05); // 0 = fecundação, 1 = clivagem
  const cx = lerp(330, 360, ovuToFert);
  const cy = 205;

  // 1. Folículo de Graaf rompendo à esquerda (visível na ovulação, recua na fecundação)
  const folAlpha = 1 - ovuToFert;
  if (folAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = clamp01(alpha * folAlpha);
    // Estroma ovariano
    const ovGrad = ctx.createRadialGradient(90, 210, 20, 90, 210, 175);
    ovGrad.addColorStop(0, "#f5c2b8");
    ovGrad.addColorStop(1, "#d98276");
    ctx.beginPath();
    ctx.arc(72, 210, 148, -Math.PI * 0.62, Math.PI * 0.62);
    ctx.lineTo(-10, 360);
    ctx.lineTo(-10, 60);
    ctx.closePath();
    ctx.fillStyle = ovGrad;
    ctx.fill();
    ctx.strokeStyle = "#8c3b32";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Antro folicular rompido e jato de líquido folicular
    const antrumGrad = ctx.createRadialGradient(135, 205, 8, 135, 205, 88);
    antrumGrad.addColorStop(0, "#fef3c7");
    antrumGrad.addColorStop(1, "#fde68a");
    ctx.beginPath();
    ctx.ellipse(128, 205, 68, 86, 0, 0.35, Math.PI * 2 - 0.35);
    ctx.fillStyle = antrumGrad;
    ctx.fill();
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Ondas de líquido folicular empurrando o oócito
    if (showFlows) {
      for (let i = 0; i < 4; i++) {
        const u = (elapsed * 0.6 + i / 4) % 1;
        ctx.beginPath();
        ctx.arc(178 + u * 65, 205 + Math.sin(i * 2.1) * 18, 4 + (1 - u) * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${(1 - u) * 0.65})`;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // 2. Corona radiata (coroa radial de células foliculares, dispersa-se na clivagem)
  const coronaAlpha = 1 - fertToCleav * 0.92;
  if (coronaAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = clamp01(alpha * coronaAlpha);
    const coronaCount = 24;
    const coronaR = lerp(118, 134, fertToCleav);
    for (let i = 0; i < coronaCount; i++) {
      const a = (i / coronaCount) * Math.PI * 2 + Math.sin(elapsed * 0.8 + i) * 0.03;
      const rx = cx + Math.cos(a) * coronaR;
      const ry = cy + Math.sin(a) * coronaR;
      drawCell(ctx, rx, ry, 14.5, "#f3e8ff", "#c084fc", "#7e22ce", "#581c87");
    }
    ctx.restore();
  }

  // 3. Zona pelúcida translúcida (presente da ovulação até a mórula!)
  const zpR = 98 + Math.sin(elapsed * 1.4) * 1.2;
  const zpGrad = ctx.createRadialGradient(cx, cy, zpR - 14, cx, cy, zpR + 4);
  zpGrad.addColorStop(0, "rgba(254, 243, 199, 0.3)");
  zpGrad.addColorStop(0.5, "rgba(251, 191, 36, 0.45)");
  zpGrad.addColorStop(1, "rgba(217, 119, 6, 0.72)");
  ctx.beginPath();
  ctx.arc(cx, cy, zpR, 0, Math.PI * 2);
  ctx.fillStyle = zpGrad;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "#b45309";
  ctx.stroke();

  // Espaço perivitelino + ooplasma (ou blastômeros na clivagem)
  ctx.beginPath();
  ctx.arc(cx, cy, zpR - 12, 0, Math.PI * 2);
  ctx.fillStyle = "#fef9ec";
  ctx.fill();

  if (fertToCleav < 0.85) {
    // Oócito secundário / Zigoto
    const ooAlpha = 1 - fertToCleav;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha * ooAlpha);
    const ooGrad = ctx.createRadialGradient(cx - 22, cy - 22, 10, cx, cy, 80);
    ooGrad.addColorStop(0, "#ffedd5");
    ooGrad.addColorStop(0.7, "#fed7aa");
    ooGrad.addColorStop(1, "#ea580c");
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fillStyle = ooGrad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#9a3412";
    ctx.stroke();

    // Corpúsculos polares no espaço perivitelino
    drawCell(ctx, cx, cy - 82, 7.5, "#fde68a", "#f59e0b", "#92400e", "#451a03");
    if (ovuToFert > 0.3) {
      drawCell(ctx, cx + 16, cy - 80, 6.5, "#fde68a", "#f59e0b", "#92400e", "#451a03");
    }

    // Pró-núcleos masculino e feminino convergindo na fecundação!
    const converge = range(day, 0.85, 1.5);
    const pnDist = lerp(42, 6, converge);
    if (ovuToFert > 0.15) {
      // Pró-núcleo feminino (rosa-coral)
      drawCell(ctx, cx - pnDist, cy, 19, "#fecdd3", "#e11d48", "#881337", "#4c0519");
      // Pró-núcleo masculino (azul-ardósia)
      drawCell(ctx, cx + pnDist, cy, 19, "#bfdbfe", "#2563eb", "#1e3a8a", "#172554");
    } else {
      // Placa metafásica II do oócito
      drawCell(ctx, cx - 14, cy - 10, 16, "#fecdd3", "#e11d48", "#881337", "#4c0519");
    }

    // Onda de cálcio / reação cortical bloqueando poliespermia
    if (showFlows && ovuToFert > 0.25 && ovuToFert < 0.95) {
      const wave = (elapsed * 0.75) % 1;
      ctx.beginPath();
      ctx.arc(cx, cy, lerp(78, 102, wave), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(14, 165, 233, ${(1 - wave) * 0.85})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Espermatozoides nadando (ovulação) → 1 penetra e os demais são bloqueados (fecundação)
  if (fertToCleav < 0.5) {
    const spermFade = 1 - fertToCleav * 2;
    const spermSeeds = [
      { baseAngle: -0.32, yOff: -48, speed: 1.0 },
      { baseAngle: -0.1, yOff: -12, speed: 1.15 },
      { baseAngle: 0.08, yOff: 22, speed: 0.95 },
      { baseAngle: 0.28, yOff: 56, speed: 1.05 },
      { baseAngle: -0.5, yOff: -82, speed: 0.85 },
      { baseAngle: 0.45, yOff: 84, speed: 0.9 },
    ];
    spermSeeds.forEach((s, idx) => {
      const isWinner = idx === 1;
      const swimOffset = Math.sin(elapsed * 1.4 * s.speed + idx) * 8;
      const dist = isWinner
        ? lerp(225, 86, ovuToFert)
        : lerp(255 - idx * 14, 114 + idx * 6, ovuToFert) + swimOffset;
      const sx = cx + dist;
      const sy = cy + s.yOff * lerp(1, 0.72, ovuToFert);
      drawSperm(ctx, sx, sy, Math.PI + s.baseAngle * 0.35, elapsed, idx * 1.3, 1.15, alpha * spermFade);
    });
  }

  // 5. Clivagem (Dia 1,6 → 3,2): 2 → 4 → 8 blastômeros reais pulsando dentro da zona pelúcida
  if (fertToCleav > 0.08) {
    ctx.save();
    ctx.globalAlpha = clamp01(alpha * fertToCleav);
    const stageCleav = range(day, 1.7, 2.85); // 0 = 2 células, 0.5 = 4 células, 1 = 8 células
    const count = stageCleav < 0.33 ? 2 : stageCleav < 0.68 ? 4 : 8;
    const cellR = count === 2 ? 41 : count === 4 ? 33 : 24.5;
    const ringR = count === 2 ? 34 : count === 4 ? 36 : 44;
    const pulse = 1 + Math.sin(elapsed * 2.4) * 0.025;

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.35 + stageCleav * 0.5;
      const layerR = count === 8 && i % 2 === 0 ? ringR * 0.48 : ringR;
      const bx = cx + Math.cos(a) * layerR * pulse;
      const by = cy + Math.sin(a) * layerR * pulse;
      drawCell(ctx, bx, by, cellR, "#ffedd5", "#fb923c", "#9a3412", "#431407");
    }
    ctx.restore();
  }

  ctx.restore();
}

/** Renderiza o quadro exato da progressão contínua para qualquer `day` em [0..28].
 *  Combina:
 *  1) Quadros intermediários renderizados na GPU do Colab (se presentes em /assets/embriologia/frames/);
 *  2) Pranchas médicas reais com deformação biomecânica (mesh-warp 2D, não apenas fade);
 *  3) Cena viva de atlas para Ovulação → Fecundação → Clivagem (Dia 0 → 3);
 *  4) Fluxos celulares animados, rótulos clicáveis e alertas clínicos. */
function renderEmbryoFrame(
  ctx: CanvasRenderingContext2D,
  day: number,
  elapsed: number,
  showLabels: boolean,
  showFlows: boolean,
  scenario: ClinicalScenarioId,
  hits: CalloutHit[],
  plates: PlateMap,
  gpuFrames: GpuFrameCache,
  spriteSeqs: SpriteSequenceCache,
  videoSeqs: VideoSequenceCache,
  playing: boolean,
  speed: PlaybackSpeed,
) {
  hits.length = 0;
  const W = 720;
  const H = 410;

  ctx.fillStyle = "#0b101b";
  ctx.fillRect(0, 0, W, H);

  // Pesos contínuos com sobreposição suave desde o Dia 0 (Ovulação) até o Dia 28 (Neurulação)
  const wEarly = 1 - range(day, 2.75, 3.65); // Dia 0 → 3,65 (Ovulação → Fecundação → Clivagem)
  const w1 = range(day, 2.75, 3.65) * (1 - range(day, 3.85, 4.95)); // Mórula
  const w2 = range(day, 3.85, 4.95) * (1 - range(day, 5.7, 7.1)); // Blastocisto
  const w3 = range(day, 5.7, 7.1) * (1 - range(day, 8.2, 9.8)); // Implantação
  const w4 = range(day, 8.2, 9.8) * (1 - range(day, 14.0, 15.6)); // Disco bilaminar
  const w5 = range(day, 14.0, 15.6) * (1 - range(day, 20.2, 21.8)); // Gastrulação
  const w6 = range(day, 20.2, 21.8); // Neurulação

  const breathe = Math.sin(elapsed * 1.5);
  const hasPlates = Boolean(plates.morula?.complete && plates.neurulacao?.complete);

  // Caminho prioritário 0: Vídeos HD 60 FPS (H.264, 768×768) gerados na GPU do Colab!
  // Decodificação por hardware a 60fps reais e nitidez máxima em Tela Cheia.
  let drewMorphSequence = false;
  if (videoSeqs.manifest && videoSeqs.manifest.sequences.length > 0) {
    const seqs = videoSeqs.manifest.sequences;
    const foundIdx = seqs.findIndex((s) => day >= s.dayStart && day < s.dayEnd);
    const activeIdx = foundIdx >= 0 ? foundIdx : seqs.length - 1;
    const activeSeq = seqs[activeIdx]!;
    const activeVideo = videoSeqs.videos.get(activeSeq.id);

    // Pausa vídeos inativos para poupar decodificação
    for (const [id, vid] of videoSeqs.videos.entries()) {
      if (id !== activeSeq.id && !vid.paused) {
        vid.pause();
      }
    }

    if (activeVideo && activeVideo.readyState >= 2) {
      const span = Math.max(0.01, activeSeq.dayEnd - activeSeq.dayStart);
      const t = clamp01((day - activeSeq.dayStart) / span);
      const dur = Number.isFinite(activeVideo.duration) && activeVideo.duration > 0
        ? activeVideo.duration
        : activeSeq.durationSec;
      const targetTime = Math.min(Math.max(0, t * dur), Math.max(0, dur - 0.016));

      if (playing) {
        const m = milestoneAtDay(day);
        const daysPerSec = (Math.max(0.05, m.dayEnd - m.dayStart) / m.minDurationSec) * speed;
        const desiredRate = Math.max(0.25, Math.min(4, (daysPerSec / span) * dur));
        if (Math.abs(activeVideo.playbackRate - desiredRate) > 0.05) {
          activeVideo.playbackRate = desiredRate;
        }
        if (Math.abs(activeVideo.currentTime - targetTime) > 0.16) {
          activeVideo.currentTime = targetTime;
        }
        if (activeVideo.paused) {
          void activeVideo.play().catch(() => {
            // Autoplay bloqueado em ambiente headless; continua por seek
          });
        }
      } else {
        if (!activeVideo.paused) activeVideo.pause();
        if (Math.abs(activeVideo.currentTime - targetTime) > 0.015) {
          activeVideo.currentTime = targetTime;
        }
      }

      const zoom = journeyStateAtDay(day, scenario).zoom2d * (1 + breathe * 0.006);
      const nextSeq = seqs[activeIdx + 1];
      const nextVideo = nextSeq ? videoSeqs.videos.get(nextSeq.id) : undefined;
      const blendWindow = Math.min(0.26, span * 0.14);
      const distToEnd = activeSeq.dayEnd - day;
      const nextBlend =
        nextSeq && nextVideo && nextVideo.readyState >= 2 && distToEnd < blendWindow
          ? smooth(1 - distToEnd / blendWindow) * 0.55
          : 0;

      if (nextBlend > 0.01 && nextVideo && nextVideo.currentTime > 0.03) {
        nextVideo.currentTime = 0;
      }

      drewMorphSequence = drawVideoFrame(ctx, activeVideo, 1 - nextBlend * 0.35, zoom);
      if (nextBlend > 0.01 && nextVideo) {
        drawVideoFrame(ctx, nextVideo, nextBlend, zoom);
      }
    }
  }

  // Caminho prioritário 1: Sequências de Sprite Sheets 60fps pintadas na GPU do Colab (fallback)
  if (!drewMorphSequence && spriteSeqs.manifest && spriteSeqs.manifest.sequences.length > 0) {
    const seqs = spriteSeqs.manifest.sequences;
    const activeIdx = Math.max(
      0,
      seqs.findIndex((s) => day >= s.dayStart && day <= s.dayEnd),
    );
    const activeSeq = seqs[activeIdx] ?? seqs[seqs.length - 1]!;
    const sheet = spriteSeqs.sheets.get(activeSeq.id);
    if (sheet && sheet.complete && sheet.naturalWidth > 0 && activeSeq.frames > 1) {
      const span = Math.max(0.01, activeSeq.dayEnd - activeSeq.dayStart);
      const t = clamp01((day - activeSeq.dayStart) / span);
      const exactF = t * (activeSeq.frames - 1);
      const f0 = Math.floor(exactF);
      const f1 = Math.min(activeSeq.frames - 1, f0 + 1);
      const frac = exactF - f0;
      const zoom = journeyStateAtDay(day, scenario).zoom2d * (1 + breathe * 0.008);

      // Verifica se estamos próximos do final desta sequência para misturar suavemente com a próxima
      const nextSeq = seqs[activeIdx + 1];
      const nextSheet = nextSeq ? spriteSeqs.sheets.get(nextSeq.id) : undefined;
      const blendWindow = Math.min(0.28, span * 0.16);
      const distToEnd = activeSeq.dayEnd - day;
      const nextBlend =
        nextSeq && nextSheet?.complete && nextSheet.naturalWidth > 0 && distToEnd < blendWindow
          ? smooth(1 - distToEnd / blendWindow) * 0.5
          : 0;

      drawSpriteCell(ctx, sheet, activeSeq, f0, 1 - nextBlend * 0.35, zoom);
      if (frac > 0.01 && f1 !== f0) {
        drawSpriteCell(ctx, sheet, activeSeq, f1, frac * (1 - nextBlend * 0.35), zoom);
      }
      if (nextBlend > 0.01 && nextSeq && nextSheet) {
        drawSpriteCell(ctx, nextSheet, nextSeq, 0, nextBlend, zoom);
      }
      drewMorphSequence = true;
    }
  }

  // Caminho prioritário 2: fallback para os quadros WebP intermediários (se ainda não houver sprites v2)
  const manifest = gpuFrames.manifest;
  if (!drewMorphSequence && manifest && manifest.frames.length > 1 && day >= manifest.minDay - 0.35) {
    const morphWeight = range(day, manifest.minDay - 0.35, manifest.minDay + 0.15);
    let exactIdx = 0;
    if (manifest.days && manifest.days.length === manifest.frames.length) {
      const days = manifest.days;
      if (day <= days[0]!) {
        exactIdx = 0;
      } else if (day >= days[days.length - 1]!) {
        exactIdx = days.length - 1;
      } else {
        for (let i = 0; i < days.length - 1; i++) {
          const d0 = days[i]!;
          const d1 = days[i + 1]!;
          if (day >= d0 && day <= d1) {
            exactIdx = i + (day - d0) / Math.max(0.001, d1 - d0);
            break;
          }
        }
      }
    } else {
      const t = clamp01((day - manifest.minDay) / Math.max(0.01, manifest.maxDay - manifest.minDay));
      exactIdx = t * (manifest.frames.length - 1);
    }

    const i0 = Math.floor(exactIdx);
    const i1 = Math.min(manifest.frames.length - 1, i0 + 1);
    const frac = exactIdx - i0;
    const im0 = gpuFrames.images.get(i0);
    const im1 = gpuFrames.images.get(i1);
    if (im0 && im0.complete && im0.naturalWidth > 0) {
      const locZoom = journeyStateAtDay(day, scenario).zoom2d;
      if (wEarly > 0.01) {
        drawEarlyGameteAtlasScene(ctx, day, elapsed, wEarly, showFlows);
      }
      drawWarpedPlate(ctx, im0, morphWeight * (1 - frac * 0.5), locZoom, 0, { breathe });
      if (im1 && im1.complete && im1.naturalWidth > 0 && frac > 0.01) {
        drawWarpedPlate(ctx, im1, morphWeight * frac, locZoom, 0, { breathe });
      }
      drewMorphSequence = true;
    }
  }

  if (hasPlates) {
    if (!drewMorphSequence) {
      // 0. Ovulação → Fecundação → Clivagem (pranchas dedicadas se presentes, senão cena atlas viva)
      if (wEarly > 0.01) {
        const hasOvuPlate = Boolean(plates.ovulacao?.complete && plates.ovulacao.naturalWidth > 0);
        const hasFertPlate = Boolean(plates.fecundacao?.complete && plates.fecundacao.naturalWidth > 0);
        const hasCleavPlate = Boolean(plates.clivagem?.complete && plates.clivagem.naturalWidth > 0);
        if (hasOvuPlate && hasFertPlate && hasCleavPlate) {
          const wOvu = wEarly * (1 - range(day, 0.55, 0.95));
          const wFert = wEarly * range(day, 0.55, 0.95) * (1 - range(day, 1.45, 1.95));
          const wCleav = wEarly * range(day, 1.45, 1.95);
          drawWarpedPlate(ctx, plates.ovulacao, wOvu, lerp(0.96, 1.06, range(day, 0, 0.7)), 0, { breathe });
          drawWarpedPlate(ctx, plates.fecundacao, wFert, lerp(0.95, 1.05, range(day, 0.7, 1.6)), 0, {
            bulge: Math.sin(range(day, 0.7, 1.6) * Math.PI) * 0.25,
            breathe,
          });
          drawWarpedPlate(ctx, plates.clivagem, wCleav, lerp(0.95, 1.04, range(day, 1.6, 3.0)), 0, {
            bulge: -range(day, 2.4, 3.2) * 0.3,
            breathe,
          });
        } else {
          drawEarlyGameteAtlasScene(ctx, day, elapsed, wEarly, showFlows);
        }
      }

      // 1. Pranchas médicas reais com deformação biomecânica contínua (mesh-warp, sem cortes secos!)
      const cavitationBulge = range(day, 3.85, 5.1); // expansão osmótica da blastocele
      const implantStretch = range(day, 5.7, 7.6); // invasão do sinciciotrofoblasto
      const gastrPinch = Math.sin(range(day, 14.5, 20.5) * Math.PI); // invaginação na linha primitiva
      const neuroFold = range(day, 21.0, 27.5); // dobramento das pregas neurais

      drawWarpedPlate(ctx, plates.morula, w1, lerp(0.92, 1.06, range(day, 3.0, 4.3)), 0, {
        bulge: cavitationBulge * 0.65 - (1 - range(day, 3.0, 3.6)) * 0.25,
        breathe,
      });
      drawWarpedPlate(ctx, plates.blastocisto, w2, lerp(0.92, 1.08, range(day, 4.0, 6.2)), 0, {
        bulge: (1 - cavitationBulge) * -0.45 + range(day, 5.4, 6.8) * 0.35,
        stretchY: implantStretch * 0.35,
        breathe,
      });
      drawWarpedPlate(ctx, plates.implantacao, w3, lerp(0.95, 1.08, range(day, 6.0, 8.6)), 0, {
        stretchY: (1 - implantStretch) * -0.3 + range(day, 7.2, 9.2) * 0.25,
        breathe,
      });
      drawWarpedPlate(ctx, plates.bilaminar, w4, lerp(0.94, 1.24, range(day, 9.0, 15.0)), 0, {
        pinchX: range(day, 13.5, 15.5) * 0.4,
        breathe,
      });
      drawWarpedPlate(ctx, plates.gastrulacao, w5, lerp(0.96, 1.08, range(day, 15.0, 21.0)), 0, {
        pinchX: gastrPinch * 0.55,
        breathe,
      });
      drawWarpedPlate(ctx, plates.neurulacao, w6, lerp(0.95, 1.06, range(day, 21.0, 28.0)), 0, {
        pinchX: neuroFold * 0.35,
        stretchY: -neuroFold * 0.22,
        breathe,
      });
    }

    // 2. Fluxos celulares animados sutis sobre as ilustrações reais
    if (showFlows) {
      if (w2 > 0.35) {
        // Fluxo osmótico de líquido uterino entrando na blastocele
        for (let i = 0; i < 6; i++) {
          const a = 0.4 + i * 0.95;
          const u = (elapsed * 0.6 + i / 6) % 1;
          const x = W / 2 + Math.cos(a) * lerp(185, 78, u);
          const y = H / 2 + Math.sin(a) * lerp(185, 78, u);
          ctx.beginPath();
          ctx.arc(x, y, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(125, 211, 252, ${w2 * (1 - u * 0.4)})`;
          ctx.fill();
        }
      }
      if (w3 > 0.35 && scenario !== "hcg-baixo") {
        // Pulsos dourados de β-hCG do sinciciotrofoblasto
        for (let i = 0; i < 7; i++) {
          const u = (elapsed * 0.55 + i / 7) % 1;
          const x = W / 2 - 90 + i * 30 + Math.sin(u * 4 + i) * 6;
          const y = 290 + u * 85;
          ctx.beginPath();
          ctx.arc(x, y, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(250, 204, 21, ${w3 * (1 - u)})`;
          ctx.fill();
        }
      }
      if (w5 > 0.35) {
        // Setas de invaginação pela linha primitiva + partículas migrando
        drawFlowArrow(ctx, 250, 145, 340, 155, 355, 222, "#e2b552", w5 * 0.9);
        drawFlowArrow(ctx, 470, 145, 380, 155, 365, 222, "#e2b552", w5 * 0.9);
        drawFlowArrow(ctx, 342, 240, 260, 244, 195, 244, "#fca5a5", w5 * 0.85);
        drawFlowArrow(ctx, 378, 240, 460, 244, 525, 244, "#fca5a5", w5 * 0.85);
        for (let i = 0; i < 6; i++) {
          const u = (elapsed * 0.55 + i / 6) % 1;
          const side = i % 2 === 0 ? -1 : 1;
          const px = W / 2 + side * lerp(110, 6, Math.min(1, u * 1.4));
          const py = u < 0.6 ? lerp(148, 228, u / 0.6) : 238;
          const mx = u >= 0.6 ? W / 2 + side * lerp(12, 160, (u - 0.6) / 0.4) : px;
          ctx.beginPath();
          ctx.arc(mx, py, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = u < 0.6 ? `rgba(96, 165, 250, ${w5})` : `rgba(248, 113, 113, ${w5})`;
          ctx.fill();
        }
      }
      if (w6 > 0.35) {
        // Ondas indutoras da notocorda para o tubo neural
        for (let k = 0; k < 3; k++) {
          const u = (elapsed * 0.65 + k / 3) % 1;
          ctx.beginPath();
          ctx.arc(328, 245 - u * 44, 10 + u * 16, Math.PI * 1.15, Math.PI * 1.85);
          ctx.strokeStyle = `rgba(250, 204, 21, ${w6 * (1 - u) * 0.85})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Destaque visual (glow pulsante) no elemento principal da etapa atual
      const [fx, fy] = milestoneAtDay(day).focusPoint2D;
      const glowR = 26 + Math.sin(elapsed * 2.6) * 6;
      const glowGrad = ctx.createRadialGradient(fx, fy, 4, fx, fy, glowR * 1.5);
      glowGrad.addColorStop(0, "rgba(250, 204, 21, 0.24)");
      glowGrad.addColorStop(1, "rgba(250, 204, 21, 0)");
      ctx.beginPath();
      ctx.arc(fx, fy, glowR * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(fx, fy, glowR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.42 + Math.sin(elapsed * 2.6) * 0.22})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 3. Alertas visuais do simulador clínico ("E se der errado?")
    if (scenario !== "normal") {
      const pulse = 0.55 + Math.sin(elapsed * 4.5) * 0.35;
      ctx.save();
      ctx.strokeStyle = `rgba(248, 113, 113, ${pulse})`;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([6, 4]);
      if ((scenario === "hcg-baixo" || scenario === "ectopica") && w3 > 0.3) {
        ctx.beginPath();
        ctx.arc(W / 2, 310, 56, 0, Math.PI * 2);
        ctx.stroke();
      } else if (scenario === "teratoma" && w5 > 0.3) {
        ctx.beginPath();
        ctx.arc(W / 2, 205, 42, 0, Math.PI * 2);
        ctx.stroke();
      } else if (scenario === "tubo-aberto" && w6 > 0.3) {
        ctx.beginPath();
        ctx.arc(316, 175, 48, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Bússola de orientação e rótulos clicáveis sobre as ilustrações reais
    if (wEarly >= 0.5) {
      if (day < 0.7) {
        drawOrientationCompass(ctx, "Ovário (Graaf)", "Ampola tubária");
        if (showLabels) {
          drawCallout(ctx, 130, 170, 118, 72, "Folículo de Graaf", "#fb7185", hits, "graaf");
          drawCallout(ctx, 330, 205, 345, 56, "Oócito II + zona pelúcida", "#e2b552", hits, "graaf");
          drawCallout(ctx, 446, 145, 588, 92, "Corona radiata", "#c084fc", hits, "graaf");
          drawCallout(ctx, 565, 220, 594, 334, "Espermatozoides capacitados", "#60a5fa", hits, "graaf");
        }
      } else if (day < 1.6) {
        drawOrientationCompass(ctx, "Polo polar", "Reação cortical");
        if (showLabels) {
          drawCallout(ctx, 330, 205, 138, 112, "Pró-núcleo feminino", "#fb7185", hits, "graaf");
          drawCallout(ctx, 390, 205, 588, 112, "Pró-núcleo masculino", "#60a5fa", hits, "graaf");
          drawCallout(ctx, 456, 205, 596, 278, "Reação acrossômica / cortical", "#38bdf8", hits, "graaf");
          drawCallout(ctx, 360, 122, 360, 48, "Corpúsculos polares", "#e2b552");
        }
      } else {
        drawOrientationCompass(ctx, "Mitose rápida", "Volume constante");
        if (showLabels) {
          drawCallout(ctx, 360, 185, 136, 98, "Blastômeros (2 → 4 → 8)", "#fb923c", hits, "embrioblasto");
          drawCallout(ctx, 456, 225, 596, 286, "Zona pelúcida intacta", "#e2b552");
        }
      }
    } else if (w1 >= 0.5) {
      drawOrientationCompass(ctx, "Compactação", "Zona pelúcida");
      if (showLabels) {
        drawCallout(ctx, 275, 130, 128, 92, "Células externas (futuro trofoblasto)", "#f472b6", hits, "trofoblasto");
        drawCallout(ctx, 360, 205, 594, 150, "Células internas (embrioblasto)", "#60a5fa", hits, "embrioblasto");
        drawCallout(ctx, 495, 240, 598, 300, "Zona pelúcida", "#e2b552");
      }
    } else if (w2 >= 0.5) {
      drawOrientationCompass(ctx, "Polo embrionário", "Blastocele");
      if (showLabels) {
        drawCallout(ctx, 360, 130, 135, 86, "Embrioblasto (massa interna)", "#60a5fa", hits, "embrioblasto");
        drawCallout(ctx, 478, 205, 598, 168, "Trofoblasto (periferia)", "#f472b6", hits, "trofoblasto");
        drawCallout(ctx, 360, 250, 135, 295, "Blastocele (fluido osmótico)", "#38bdf8");
        drawCallout(ctx, 495, 295, 598, 326, "Zona pelúcida", "#e2b552");
      }
    } else if (w3 >= 0.5) {
      drawOrientationCompass(ctx, "Cavidade uterina", "Endométrio");
      if (showLabels) {
        drawCallout(ctx, 360, 240, 136, 98, "Epiblasto e hipoblasto", "#60a5fa", hits, "embrioblasto");
        drawCallout(ctx, 448, 165, 592, 118, "Citotrofoblasto (celular)", "#f472b6", hits, "trofoblasto");
        drawCallout(
          ctx,
          360,
          325,
          172,
          355,
          scenario === "hcg-baixo"
            ? "β-hCG insuficiente!"
            : scenario === "ectopica"
              ? "Implantação ectópica (tuba)!"
              : "Sinciciotrofoblasto (multinucleado · β-hCG)",
          scenario === "normal" ? "#facc15" : "#f87171",
          hits,
          "trofoblasto",
        );
        drawCallout(ctx, 560, 290, 608, 348, "Endométrio vascular", "#fb7185", hits, "endometrio");
      }
    } else if (w4 >= 0.5) {
      drawOrientationCompass(ctx, "Dorsal (âmnio)", "Ventral (vitelino)");
      if (showLabels) {
        drawCallout(ctx, 355, 148, 136, 78, "Cavidade amniótica (âmnio)", "#38bdf8", hits, "amnio");
        drawCallout(ctx, 415, 195, 596, 152, "Epiblasto (colunar)", "#60a5fa", hits, "epiblasto");
        drawCallout(ctx, 415, 222, 596, 252, "Hipoblasto (cúbico)", "#fbbf24", hits, "hipoblasto");
        drawCallout(ctx, 355, 265, 138, 344, "Saco vitelino", "#fbbf24", hits, "saco-vitelino");
        drawCallout(ctx, 210, 205, 110, 205, "Córion (vilosidades)", "#f472b6", hits, "corion");
      }
    } else if (w5 >= 0.5) {
      drawOrientationCompass(ctx, "Dorsal (epiblasto)", "Ventral (endoderma)");
      if (showLabels) {
        drawCallout(
          ctx,
          360,
          195,
          360,
          44,
          scenario === "teratoma" ? "Remanescente pluripotente (teratoma!)" : "Linha primitiva (invaginação)",
          scenario === "teratoma" ? "#f87171" : "#e2b552",
          hits,
          "linha-primitiva",
        );
        drawCallout(ctx, 215, 185, 118, 94, "Ectoderma / Epiblasto", "#60a5fa", hits, "ectoderma");
        drawCallout(ctx, 505, 238, 608, 226, "Mesoderma (migrando)", "#f87171", hits, "mesoderma");
        drawCallout(ctx, 220, 285, 126, 350, "Endoderma", "#fbbf24", hits, "endoderma");
      }
    } else if (w6 >= 0.5) {
      drawOrientationCompass(ctx, "Dorsal (tubo neural)", "Ventral (intestino)");
      if (showLabels) {
        drawCallout(
          ctx,
          312,
          185,
          144,
          56,
          scenario === "tubo-aberto" ? "Falha de fechamento (tubo aberto!)" : "Tubo neural",
          scenario === "tubo-aberto" ? "#f87171" : "#60a5fa",
          hits,
          "tubo-neural",
        );
        drawCallout(ctx, 378, 154, 588, 86, "Crista neural (migrando)", "#c084fc", hits, "crista-neural");
        drawCallout(ctx, 326, 255, 594, 344, "Notocorda", "#e2b552", hits, "notocorda");
        drawCallout(ctx, 255, 215, 108, 206, "Somito (paraxial)", "#f87171", hits, "somitos");
        drawCallout(ctx, 515, 240, 610, 220, "Mesoderma lateral", "#fb7185", hits, "mesoderma-lateral");
        drawCallout(ctx, 250, 295, 148, 358, "Intestino primitivo (endoderma)", "#fbbf24", hits, "intestino-primitivo");
      }
    }
    return;
  }

  // Fallback vetorial enquanto as pranchas carregam
  const bg = ctx.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, W * 0.65);
  bg.addColorStop(0, "#172033");
  bg.addColorStop(1, "#0b101b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const wA = 1 - range(day, 7.8, 9.2);
  const wB = range(day, 7.8, 9.2) * (1 - range(day, 14.0, 15.4));
  const wC = range(day, 14.0, 15.4) * (1 - range(day, 20.4, 21.6));
  const wD = range(day, 20.4, 21.6);

  // =========================================================================
  // FASE A: DIAS 1 → 9,2 (Zigoto → Clivagem → Mórula → Blastocisto → Implantação)
  // =========================================================================
  if (wA > 0.01) {
    ctx.save();
    ctx.globalAlpha = wA;
    const cx = W / 2;
    const cy = lerp(205, 188, range(day, 5.5, 8.2));
    const R = lerp(104, 128, range(day, 7.8, 9.2));

    // 1. Endométrio subindo na base a partir do dia 5.5 (implantação)
    const implantT = range(day, 5.2, 8.2);
    if (implantT > 0.01) {
      const endoY = lerp(420, 275, implantT);
      const endoGrad = ctx.createLinearGradient(0, endoY, 0, H);
      endoGrad.addColorStop(0, "#fb7185");
      endoGrad.addColorStop(0.35, "#be123c");
      endoGrad.addColorStop(1, "#4c0519");
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, endoY);
      // Depressão central recebendo o blastocisto
      ctx.bezierCurveTo(210, endoY - 8, 250, endoY + 34 * implantT, cx, endoY + 36 * implantT);
      ctx.bezierCurveTo(470, endoY + 34 * implantT, 510, endoY - 8, W, endoY);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = endoGrad;
      ctx.fill();

      // Glândulas e capilares maternos estilizados no endométrio
      ctx.strokeStyle = "rgba(255, 228, 230, 0.3)";
      ctx.lineWidth = 2;
      for (let gx = 60; gx <= 660; gx += 120) {
        ctx.beginPath();
        ctx.moveTo(gx, endoY + 18);
        ctx.quadraticCurveTo(gx + 14, endoY + 55, gx - 6, H - 12);
        ctx.stroke();
      }
    }

    // 2. Zona pelúcida translúcida (dissolve na eclosão entre dias 5.2 e 6.4)
    const zpAlpha = 1 - range(day, 5.0, 6.4);
    if (zpAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = zpAlpha;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 14, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(226, 181, 82, 0.55)";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R + 19, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(254, 240, 138, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // 3. Progresso contínuo de clivagem (Dia 1 → 3,6) até cavitação em blastocisto (Dia 3,4 → 6,2)
    // Cada divisão celular separa suavemente as células-filhas sem nenhum salto brusco!
    const cavitT = range(day, 3.4, 6.2);
    const morulaAlpha = 1 - range(day, 3.5, 4.6);
    if (morulaAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = wA * morulaAlpha;
      const d1 = range(day, 1.15, 1.75); // 1 → 2
      const d2 = range(day, 1.8, 2.35); // 2 → 4
      const d3 = range(day, 2.4, 2.95); // 4 → 8
      const d4 = range(day, 3.0, 3.55); // 8 → 16

      // Cada célula final nasce da posição da sua célula-mãe e desliza suavemente
      const cellR = lerp(
        76,
        lerp(52, lerp(42, lerp(31, 23, d4), d3), d2),
        d1,
      );
      for (let i = 0; i < 16; i++) {
        const s1 = i < 8 ? -1 : 1; // divisão 1 (esq / dir)
        const s2 = i % 8 < 4 ? -1 : 1; // divisão 2 (cima / baixo)
        const s4 = i % 2 === 0 ? -1 : 1; // divisão 4

        const x1 = s1 * 38 * d1;
        const y2 = s2 * 30 * d2;
        const ang = (i / 16) * Math.PI * 2;
        const x3 = x1 + Math.cos(ang) * 18 * d3;
        const y3 = y2 + Math.sin(ang) * 18 * d3;
        const targetRing = i < 10 ? 62 : 28;
        const targetAng = i < 10 ? (i / 10) * Math.PI * 2 : ((i - 10) / 6) * Math.PI * 2 + 0.3;
        const fx = lerp(x3, Math.cos(targetAng) * targetRing, d4);
        const fy = lerp(y3, Math.sin(targetAng) * targetRing + s4 * 2, d4);

        // Desenha células diferenciando polarização: externas (futuro trofoblasto) ganham tom rosado na compactação!
        const polarT = range(day, 2.8, 3.6);
        const isOuter = i < 10;
        const step = d4 > 0.02 ? 1 : d3 > 0.02 ? 2 : d2 > 0.02 ? 4 : d1 > 0.02 ? 8 : 16;
        if (i % step === 0) {
          if (isOuter && polarT > 0.25) {
            drawCell(ctx, cx + fx, cy + fy, cellR, "#f9a8d4", "#db2777", "#fce7f3", "#831843");
          } else {
            drawCell(ctx, cx + fx, cy + fy, cellR, "#93c5fd", "#2563eb", "#dbeafe", "#172554");
          }
        }
      }

      // Gotículas de fluido osmótico começando a surgir entre as células (cavitação inicial)
      const fluidPre = range(day, 3.2, 4.1);
      if (fluidPre > 0.05) {
        for (let k = 0; k < 5; k++) {
          const ang = (k / 5) * Math.PI * 2 + 0.4;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * 26, cy + 16 + Math.sin(ang) * 16, 12 * fluidPre, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(56, 189, 248, ${0.42 * fluidPre})`;
          ctx.fill();
        }
      }
      ctx.restore();
    }
    if (cavitT > 0.01) {
      ctx.save();
      ctx.globalAlpha = wA * range(day, 3.5, 4.7);
      // Blastocisto: blastocele + anel celular do trofoblasto + polo do embrioblasto
      const blastGrad = ctx.createRadialGradient(cx, cy + 16, 10, cx, cy, R);
      blastGrad.addColorStop(0, "rgba(56, 189, 248, 0.36)");
      blastGrad.addColorStop(1, "rgba(30, 58, 138, 0.14)");
      ctx.beginPath();
      ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
      ctx.fillStyle = blastGrad;
      ctx.fill();

      // Sinciciotrofoblasto (massa multinucleada SEM limites celulares) invadindo o endométrio (dia 6,0+)
      const syncT = range(day, 6.0, 8.2);
      if (syncT > 0.05) {
        ctx.save();
        ctx.fillStyle = "rgba(190, 24, 93, 0.72)";
        ctx.strokeStyle = "#f9a8d4";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 82, cy + 66);
        for (let i = -3; i <= 3; i++) {
          const px = cx + i * 26;
          const py = cy + 100 + (i % 2 === 0 ? 38 : 20) * syncT;
          ctx.quadraticCurveTo(px - 10, py + 14 * syncT, px + 13, cy + 88 + 16 * syncT);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Múltiplos núcleos soltos no citoplasma contínuo (característica do sincício!)
        for (let n = 0; n < 9; n++) {
          const nx = cx - 56 + n * 14;
          const ny = cy + 92 + (n % 2) * 14 * syncT;
          ctx.beginPath();
          ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = "#fdf2f8";
          ctx.fill();
        }

        // Pulsos dourados de β-hCG saindo do sinciciotrofoblasto (ou alerta se cenário hcg-baixo)
        if (scenario === "hcg-baixo") {
          const pulse = 0.55 + Math.sin(elapsed * 4) * 0.35;
          ctx.beginPath();
          ctx.arc(cx, cy + 110, 26, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(248, 113, 113, ${pulse})`;
          ctx.lineWidth = 3;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (showFlows) {
          for (let i = 0; i < 6; i++) {
            const u = (elapsed * 0.55 + i / 6) % 1;
            const bx = cx - 60 + i * 24 + Math.sin(u * 5 + i) * 6;
            const by = cy + 106 + u * 54;
            ctx.beginPath();
            ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(250, 204, 21, ${1 - u})`;
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Anel de células do trofoblasto (24 células individuais!)
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const tx = cx + Math.cos(a) * R;
        const ty = cy + Math.sin(a) * R;
        drawCell(ctx, tx, ty, 13, "#f9a8d4", "#db2777", "#fce7f3", "#831843");
      }

      // Embrioblasto (massa celular interna) reagrupando-se no polo superior → iniciando achatamento no dia 8
      const flatten = range(day, 7.2, 8.6);
      const icmCells: [number, number][] = [
        [-42, -46],
        [-22, -56],
        [0, -60],
        [22, -56],
        [42, -46],
        [-30, -32],
        [-10, -36],
        [10, -36],
        [30, -32],
        [-18, -20],
        [0, -20],
        [18, -20],
      ];
      icmCells.forEach(([ox, oy], idx) => {
        const isLower = idx >= 9;
        const targetY = isLower ? -18 : -44;
        const x = cx + ox * lerp(1, 1.15, flatten);
        const y = cy + lerp(oy, targetY, flatten);
        if (isLower && flatten > 0.3) {
          drawCell(ctx, x, y, 13, "#fde68a", "#d97706", "#fef3c7", "#78350f");
        } else {
          drawCell(ctx, x, y, 14, "#93c5fd", "#2563eb", "#dbeafe", "#172554");
        }
      });
      ctx.restore();
    }

    if (wA >= 0.5) drawOrientationCompass(ctx, "Polo embrionário", "Endométrio");

    if (showLabels && wA >= 0.5) {
      if (zpAlpha > 0.3) drawCallout(ctx, cx + R + 14, cy - 30, 585, 110, "Zona pelúcida", "#e2b552");
      if (cavitT < 0.05) {
        drawCallout(
          ctx,
          cx,
          cy,
          145,
          120,
          day < 1.5 ? "Zigoto" : day < 3.1 ? "Blastômeros (clivagem)" : "Mórula compacta",
          "#60a5fa",
          hits,
          "embrioblasto",
        );
      } else {
        drawCallout(ctx, cx, cy - 48, 138, 86, "Embrioblasto (massa interna)", "#60a5fa", hits, "embrioblasto");
        drawCallout(
          ctx,
          cx + R,
          cy,
          586,
          170,
          implantT > 0.35 ? "Citotrofoblasto (celular)" : "Trofoblasto (externo)",
          "#f472b6",
          hits,
          "trofoblasto",
        );
        drawCallout(ctx, cx - 22, cy + 36, 136, 245, "Blastocele (fluido osmótico)", "#38bdf8");
        if (implantT > 0.4) {
          drawCallout(ctx, cx + 80, 325, 585, 338, "Endométrio", "#fb7185", hits, "endometrio");
          drawCallout(
            ctx,
            cx - 10,
            cy + 115,
            170,
            342,
            scenario === "hcg-baixo" ? "β-hCG insuficiente!" : "Sinciciotrofoblasto (β-hCG)",
            scenario === "hcg-baixo" ? "#f87171" : "#facc15",
            hits,
            "trofoblasto",
          );
        }
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // FASE B: DIAS 7,8 → 15,4 (2ª semana: Disco Bilaminar + Âmnio + Vitelino + Córion)
  // =========================================================================
  if (wB > 0.01) {
    ctx.save();
    ctx.globalAlpha = wB;
    const cx = W / 2;
    const cy = lerp(188, 205, range(day, 7.8, 9.6));
    const openT = range(day, 8.0, 12.2);
    // Zoom suave nos últimos dias (13.4 → 15.2) entrando direto no disco da 3ª semana!
    const zoomToDisc = range(day, 13.4, 15.2);
    const scale = lerp(0.92, 1.55, zoomToDisc);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // 1. Córion e cavidade coriônica (saco gestacional) com vilosidades orgânicas
    const chorionRx = lerp(138, 248, openT);
    const chorionRy = lerp(118, 174, openT);
    ctx.save();
    ctx.globalAlpha = 1 - zoomToDisc * 0.7;
    ctx.beginPath();
    ctx.ellipse(0, 0, chorionRx, chorionRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(244, 114, 182, 0.10)";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#f472b6";
    ctx.stroke();

    // Vilosidades coriônicas na borda externa
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const x0 = Math.cos(a) * chorionRx;
      const y0 = Math.sin(a) * chorionRy;
      const x1 = Math.cos(a) * (chorionRx + 14 * openT);
      const y1 = Math.sin(a) * (chorionRy + 14 * openT);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.strokeStyle = "rgba(249, 168, 212, 0.7)";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.stroke();
    }
    ctx.restore();

    // 2. Cavidade amniótica (azul-celeste acima do epiblasto)
    const cavW = lerp(82, 126, openT);
    const amnioH = lerp(34, 82, openT);
    ctx.beginPath();
    ctx.ellipse(0, -14, cavW, amnioH, 0, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#38bdf8";
    ctx.stroke();

    // 3. Saco vitelino (dourado abaixo do hipoblasto) + ilhotas sanguíneas
    const yolkH = lerp(34, 86, openT);
    ctx.beginPath();
    ctx.ellipse(0, 14, cavW, yolkH, 0, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = "rgba(251, 191, 36, 0.24)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#fbbf24";
    ctx.stroke();

    if (openT > 0.45) {
      for (let i = 0; i < 5; i++) {
        const a = 0.35 + (i / 4) * (Math.PI - 0.7);
        const ix = Math.cos(a) * (cavW - 6);
        const iy = 14 + Math.sin(a) * (yolkH - 4);
        ctx.beginPath();
        ctx.arc(ix, iy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ef4444";
        ctx.fill();
      }
    }

    // 4. Disco bilaminar: fileira de células colunares do Epiblasto + cúbicas do Hipoblasto
    const count = 13;
    const cellW = (cavW * 1.92) / count;
    for (let i = 0; i < count; i++) {
      const x = -cavW * 0.96 + cellW * (i + 0.5);
      drawColumnarCell(ctx, x, -12, cellW - 1.5, 24, 0, "#93c5fd", "#2563eb", "#dbeafe", "#172554");
      drawColumnarCell(ctx, x, 10, cellW - 1.5, 15, 0, "#fde68a", "#d97706", "#fef3c7", "#78350f");
    }

    ctx.restore();

    if (wB >= 0.5) drawOrientationCompass(ctx, "Dorsal (âmnio)", "Ventral (vitelino)");

    if (showLabels && wB >= 0.5 && zoomToDisc < 0.75) {
      drawCallout(ctx, cx, cy - 60 * scale, 132, 74, "Cavidade amniótica (âmnio)", "#38bdf8", hits, "amnio");
      drawCallout(ctx, cx + 92 * scale, cy - 12 * scale, 594, 156, "Epiblasto (colunar)", "#60a5fa", hits, "epiblasto");
      drawCallout(ctx, cx + 92 * scale, cy + 10 * scale, 594, 246, "Hipoblasto (cúbico)", "#fbbf24", hits, "hipoblasto");
      drawCallout(ctx, cx, cy + 68 * scale, 146, 338, "Saco vitelino", "#fbbf24", hits, "saco-vitelino");
      drawCallout(ctx, cx - chorionRx + 10, cy, 118, 206, "Córion", "#f472b6", hits, "corion");
    }
    ctx.restore();
  }

  // =========================================================================
  // FASE C: DIAS 14,0 → 21,6 (3ª semana: Gastrulação · Invaginação visível!)
  // =========================================================================
  if (wC > 0.01) {
    ctx.save();
    ctx.globalAlpha = wC;
    const cx = W / 2;
    const discW = 460;
    const x0 = cx - discW / 2;

    const streakT = range(day, 14.8, 16.5);
    const endoWave = range(day, 16.2, 18.6);
    const mesoWave = range(day, 18.2, 20.8);

    const ectoY = 132;
    const mesoY = 205;
    const endoY = 278;

    // Fundo sutil de cavidade amniótica acima e saco vitelino abaixo
    ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
    ctx.fillRect(0, 0, W, ectoY - 12);
    ctx.fillStyle = "rgba(251, 191, 36, 0.07)";
    ctx.fillRect(0, endoY + 18, W, H - endoY);

    // 1. Camada inferior: Hipoblasto sendo substituído de dentro para fora pelo Endoderma!
    const cols = 19;
    const cw = discW / cols;
    for (let i = 0; i < cols; i++) {
      const x = x0 + cw * (i + 0.5);
      const distNorm = Math.abs(i - (cols - 1) / 2) / ((cols - 1) / 2);
      const isEndo = endoWave > distNorm * 0.92;
      if (isEndo) {
        drawColumnarCell(ctx, x, endoY, cw - 2, 22, 0, "#fcd34d", "#d97706", "#fef08a", "#78350f");
      } else {
        drawColumnarCell(ctx, x, endoY, cw - 2, 17, 0, "#fef3c7", "#a16207", "#fde68a", "#713f12");
      }
    }

    // 2. Camada intermediária: Mesoderma espalhando-se lateralmente a partir da linha primitiva!
    if (mesoWave > 0.02) {
      const mesoSpan = (discW * 0.48) * mesoWave;
      const mesoCells = Math.max(2, Math.floor(18 * mesoWave));
      for (let i = 0; i < mesoCells; i++) {
        const u = mesoCells === 1 ? 0 : (i / (mesoCells - 1)) * 2 - 1;
        const mx = cx + u * mesoSpan;
        const my = mesoY + Math.sin(i * 1.9) * 10;
        drawCell(ctx, mx, my, 13, "#fca5a5", "#dc2626", "#fee2e2", "#7f1d1d");
      }
    }

    // 3. Camada superior: Epiblasto / Ectoderma com invaginação na Linha Primitiva!
    for (let i = 0; i < cols; i++) {
      const x = x0 + cw * (i + 0.5);
      const dist = i - (cols - 1) / 2;
      const dip = Math.exp(-(dist * dist) / 2.2) * 30 * streakT;
      const tilt = -dist * Math.exp(-(dist * dist) / 3.2) * 0.35 * streakT;
      drawColumnarCell(ctx, x, ectoY + dip, cw - 2, 30, tilt, "#93c5fd", "#2563eb", "#dbeafe", "#172554");
    }

    // 4. Células migrando ao vivo pela linha primitiva (invaginação visível!)
    if (endoWave > 0.05) {
      for (let k = 0; k < 8; k++) {
        const side = k % 2 === 0 ? 1 : -1;
        const u = (elapsed * 0.42 + (k % 4) / 4) % 1;
        const isMeso = mesoWave > 0.15 && k >= 4;
        const targetY = isMeso ? mesoY : endoY - 8;
        let px = cx;
        let py = ectoY;
        if (u < 0.35) {
          const t = u / 0.35;
          px = cx + side * lerp(110, 8, t);
          py = ectoY - 6 + 24 * t;
        } else if (u < 0.6) {
          const t = (u - 0.35) / 0.25;
          px = cx + side * 6;
          py = lerp(ectoY + 18, targetY, t);
        } else {
          const t = (u - 0.6) / 0.4;
          px = cx + side * lerp(8, 175, t);
          py = targetY;
        }
        drawCell(
          ctx,
          px,
          py,
          9.5,
          isMeso ? "#fca5a5" : "#fde68a",
          isMeso ? "#dc2626" : "#d97706",
          "#ffffff",
          "#1e293b",
        );
      }

      // Setas esquemáticas de fluxo (iguais às pranchas de Moore / Alila!)
      if (showFlows) {
        drawFlowArrow(ctx, cx - 105, ectoY - 26, cx - 18, ectoY - 18, cx - 8, ectoY + 34, "#e2b552");
        drawFlowArrow(ctx, cx + 105, ectoY - 26, cx + 18, ectoY - 18, cx + 8, ectoY + 34, "#e2b552");
        if (mesoWave > 0.15) {
          drawFlowArrow(ctx, cx - 14, mesoY, cx - 85, mesoY, cx - 150, mesoY, "#f87171");
          drawFlowArrow(ctx, cx + 14, mesoY, cx + 85, mesoY, cx + 150, mesoY, "#f87171");
        } else {
          drawFlowArrow(ctx, cx - 14, endoY - 16, cx - 85, endoY - 18, cx - 150, endoY - 16, "#fbbf24");
          drawFlowArrow(ctx, cx + 14, endoY - 16, cx + 85, endoY - 18, cx + 150, endoY - 16, "#fbbf24");
        }
      }
    }

    // Cenário clínico: persistência da linha primitiva (teratoma sacrococcígeo)
    if (scenario === "teratoma") {
      const pulse = 0.55 + Math.sin(elapsed * 4) * 0.3;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, ectoY + 34, 34, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(248, 113, 113, 0.25)";
      ctx.fill();
      ctx.strokeStyle = `rgba(248, 113, 113, ${pulse})`;
      ctx.lineWidth = 3;
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + elapsed * 0.4;
        const cColor = i % 3 === 0 ? "#60a5fa" : i % 3 === 1 ? "#f87171" : "#fbbf24";
        drawCell(ctx, cx + Math.cos(a) * 16, ectoY + 34 + Math.sin(a) * 16, 7, "#ffffff", cColor, "#fee2e2", "#1e293b");
      }
      ctx.restore();
    }

    if (wC >= 0.5) drawOrientationCompass(ctx, "Dorsal (epiblasto)", "Ventral (endoderma)");

    if (showLabels && wC >= 0.5) {
      drawCallout(
        ctx,
        cx,
        ectoY + 26 * streakT,
        cx,
        46,
        scenario === "teratoma"
          ? "Remanescente pluripotente (teratoma!)"
          : "Linha primitiva (invaginação)",
        scenario === "teratoma" ? "#f87171" : "#e2b552",
        hits,
        "linha-primitiva",
      );
      drawCallout(
        ctx,
        x0 + 48,
        ectoY,
        118,
        92,
        mesoWave > 0.6 ? "Ectoderma" : "Epiblasto",
        "#60a5fa",
        hits,
        "ectoderma",
      );
      if (mesoWave > 0.2) {
        drawCallout(ctx, cx + 125, mesoY, 608, 205, "Mesoderma", "#f87171", hits, "mesoderma");
      }
      drawCallout(
        ctx,
        x0 + 60,
        endoY,
        130,
        345,
        endoWave > 0.5 ? "Endoderma" : "Hipoblasto → Endoderma",
        "#fbbf24",
        hits,
        "endoderma",
      );
    }
    ctx.restore();
  }

  // =========================================================================
  // FASE D: DIAS 20,4 → 28,0 (4ª semana: Notocorda → Neurulação → Somitos → Dobramento)
  // =========================================================================
  if (wD <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = wD;
  const cx = W / 2;
  const rawNeuroT = range(day, 21.5, 26.8);
  // No cenário clínico "tubo-aberto", o fechamento para em 55% (pregas não se fundem!)
  const neuroT = scenario === "tubo-aberto" ? Math.min(rawNeuroT, 0.55) : rawNeuroT;
  const somiteT = range(day, 22.8, 26.2);
  const crestT = range(day, 25.8, 28.0);
  const foldT = range(day, 23.5, 28.0);

  // 1. Intestino primitivo (endoderma encurvando-se em arco ventral no dobramento!)
  const gutCount = 17;
  for (let i = 0; i < gutCount; i++) {
    const u = i / (gutCount - 1) - 0.5; // -0.5..0.5
    const gx = cx + u * lerp(450, 320, foldT);
    const gy = 294 + Math.pow(u * 2, 2) * (10 + foldT * 58);
    const ang = u * foldT * 1.15;
    drawColumnarCell(ctx, gx, gy, 20, 18, ang, "#fcd34d", "#d97706", "#fef08a", "#78350f");
  }

  // 2. Mesoderma intermediário e lateral (esplâncnico/somático)
  const latOffset = lerp(200, 182, foldT);
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + side * latOffset, 224 + foldT * 14, 54, 22, side * foldT * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(251, 113, 133, 0.45)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#fda4af";
    ctx.stroke();

    // Somitos (mesoderma paraxial) condensando-se em roseta celular ao lado da notocorda!
    const sx = cx + side * 98;
    const sy = 216;
    const sr = lerp(18, 34, somiteT);
    ctx.beginPath();
    ctx.ellipse(sx, sy, sr * 1.1, sr * 0.9, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(248, 113, 113, 0.3)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#f87171";
    ctx.stroke();

    const sCells = 7;
    for (let j = 0; j < sCells; j++) {
      const a = (j / sCells) * Math.PI * 2;
      drawCell(
        ctx,
        sx + Math.cos(a) * (sr * 0.58),
        sy + Math.sin(a) * (sr * 0.48),
        8.5,
        "#fca5a5",
        "#dc2626",
        "#fee2e2",
        "#7f1d1d",
      );
    }
  }

  // 3. Notocorda mediana + ondas indutoras para cima!
  const notoY = 224;
  drawCell(ctx, cx, notoY, 22, "#fde047", "#ca8a04", "#fef9c3", "#422006");
  if (showFlows && neuroT < 0.7) {
    for (let k = 0; k < 3; k++) {
      const u = (elapsed * 0.7 + k / 3) % 1;
      const ry = notoY - 26 - u * 48;
      ctx.beginPath();
      ctx.arc(cx, ry, 10 + u * 16, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = `rgba(250, 204, 21, ${(1 - u) * 0.85})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // 4. Ectoderma superficial fechando por cima conforme o tubo neural se destaca
  const surfCount = 16;
  for (let i = 0; i < surfCount; i++) {
    const u = i / (surfCount - 1) - 0.5;
    const gapHalf =
      scenario === "tubo-aberto" ? 0.22 : lerp(0.24, 0.0, range(day, 24.8, 26.8));
    if (Math.abs(u) < gapHalf) continue;
    const ex = cx + u * lerp(460, 410, foldT);
    const ey = 92 + Math.pow(u * 2, 2) * (16 + foldT * 28);
    drawColumnarCell(ctx, ex, ey, 22, 16, u * 0.45, "#bae6fd", "#0284c7", "#e0f2fe", "#0c4a6e");
  }

  // 5. NEURULAÇÃO CONTÍNUA: 14 células colunares reais dobrando da placa plana → sulco → tubo neural fechado!
  const nCells = 14;
  const tubeR = 38;
  const tubeCy = lerp(124, 152, neuroT);
  for (let i = 0; i < nCells; i++) {
    const u = i / (nCells - 1) - 0.5; // -0.5 .. 0.5
    const flatX = cx + u * 195;
    const flatY = 122 + Math.cos(u * Math.PI) * 14 * neuroT;

    const ang = Math.PI / 2 - u * Math.PI * 1.92;
    const circX = cx + Math.cos(ang) * tubeR;
    const circY = tubeCy + Math.sin(ang) * tubeR;

    const x = lerp(flatX, circX, neuroT);
    const y = lerp(flatY, circY, neuroT);
    const cellAngle = lerp(0, ang + Math.PI / 2, neuroT);

    drawColumnarCell(ctx, x, y, 16, 24, cellAngle, "#60a5fa", "#1d4ed8", "#dbeafe", "#172554");
  }

  // Setas mostrando as pregas neurais se fechando
  if (showFlows && neuroT > 0.15 && neuroT < 0.85) {
    drawFlowArrow(ctx, cx - 72, 108, cx - 38, 86, cx - 18, 106, "#93c5fd");
    drawFlowArrow(ctx, cx + 72, 108, cx + 38, 86, cx + 18, 106, "#93c5fd");
  }

  // 6. Células da CRISTA NEURAL desprendendo-se e migrando lateralmente!
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const mig = crestT * (0.45 + j * 0.22);
      const x = cx + side * lerp(92 * (1 - neuroT) + 26 * neuroT, 62 + j * 24, mig);
      const y = lerp(116, 128 + j * 14, mig);
      drawCell(ctx, x, y, 7.5, "#e9d5ff", "#9333ea", "#f3e8ff", "#3b0764");
    }
  }

  // Alerta visual pulsante se o tubo neural falhou em fechar
  if (scenario === "tubo-aberto") {
    const pulse = 0.55 + Math.sin(elapsed * 4.5) * 0.35;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, 114, 34, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(248, 113, 113, ${pulse})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  if (wD >= 0.5) drawOrientationCompass(ctx, "Dorsal (tubo neural)", "Ventral (intestino)");

  if (showLabels && wD >= 0.5) {
    drawCallout(
      ctx,
      cx,
      tubeCy - (neuroT > 0.6 ? tubeR : 6),
      152,
      44,
      scenario === "tubo-aberto"
        ? "Falha de fechamento (tubo aberto!)"
        : neuroT < 0.3
          ? "Placa neural"
          : neuroT < 0.78
            ? "Sulco e pregas neurais"
            : "Tubo neural",
      scenario === "tubo-aberto" ? "#f87171" : "#60a5fa",
      hits,
      "tubo-neural",
    );
    if (crestT > 0.15) {
      drawCallout(ctx, cx + 68, 126, 586, 86, "Crista neural (migrando)", "#c084fc", hits, "crista-neural");
    }
    drawCallout(ctx, cx, notoY, 594, 342, "Notocorda", "#e2b552", hits, "notocorda");
    drawCallout(ctx, cx - 98, 216, 108, 202, "Somito (paraxial)", "#f87171", hits, "somitos");
    drawCallout(ctx, cx + latOffset, 224, 608, 218, "M. interm. e lateral", "#fb7185", hits, "mesoderma-lateral");
    drawCallout(ctx, cx - 40, 304, 146, 358, "Intestino primitivo (endoderma)", "#fbbf24", hits, "intestino-primitivo");
  }
  ctx.restore();
}

export function EmbryoTimelapse({
  day,
  onDayChange,
  scenarioId,
  onScenarioChange,
  onStageSync,
  onStructurePick,
}: EmbryoTimelapseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitsRef = useRef<CalloutHit[]>([]);
  const transformRef = useRef({ scale: 1, offsetX: 0, offsetY: 0, dpr: 1 });
  const [playing, setPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsMap, setShowFsMap] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(0.75);
  const [autoPause, setAutoPause] = useState(false);
  const [pausedAtStepEnd, setPausedAtStepEnd] = useState(false);
  const [showWhatHappens, setShowWhatHappens] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [showFlows, setShowFlows] = useState(true);
  const [hoverClickable, setHoverClickable] = useState(false);
  const [hasHdVideo, setHasHdVideo] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  function toggleFullscreen() {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void el.requestFullscreen?.();
    }
  }

  const milestone = milestoneAtDay(day);
  const milestoneIdx = TIMELAPSE_MILESTONES.findIndex((m) => m.id === milestone.id);
  const scenario = scenarioById(scenarioId);
  const journey = journeyStateAtDay(day, scenarioId);

  // Mantém a etapa e estrutura sincronizadas com o painel lateral
  useEffect(() => {
    onStageSync?.(milestone.stageId, milestone.focusStructureId);
  }, [milestone.stageId, milestone.focusStructureId, onStageSync]);

  // Avança respeitando a duração mínima didática (6–10s por etapa em 1×) + pausa automática opcional
  const dayRef = useRef(day);
  dayRef.current = day;
  const autoPauseRef = useRef(autoPause);
  autoPauseRef.current = autoPause;
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const res = advanceDayByPace(dayRef.current, dt, speed, autoPauseRef.current);
      dayRef.current = res.nextDay;
      onDayChange(res.nextDay);
      if (res.ended) {
        setPlaying(false);
        return;
      }
      if (res.crossedMilestone && autoPauseRef.current) {
        setPlaying(false);
        setPausedAtStepEnd(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, onDayChange]);

  // Loop de renderização em 60fps com redimensionamento dinâmico em DPI nativo (nítido em Tela Cheia!)
  const renderOpts = useRef({ day, showLabels, showFlows, scenarioId, playing, speed });
  renderOpts.current = { day, showLabels, showFlows, scenarioId, playing, speed };
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const syncCanvasSize = () => {
      const rect = stage?.getBoundingClientRect();
      const cssW = Math.max(320, rect?.width || 720);
      const cssH = Math.max(200, rect?.height || 410);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      const scale = Math.min(targetW / 720, targetH / 410);
      const offsetX = (targetW - 720 * scale) / 2;
      const offsetY = (targetH - 410 * scale) / 2;
      transformRef.current = { scale, offsetX, offsetY, dpr };
    };

    syncCanvasSize();
    const ro = typeof ResizeObserver !== "undefined" && stage ? new ResizeObserver(syncCanvasSize) : null;
    if (ro && stage) ro.observe(stage);
    window.addEventListener("resize", syncCanvasSize);

    // Carrega as pranchas médicas reais uma única vez em memória
    const plates: PlateMap = {};
    for (const [key, url] of Object.entries(PLATE_URLS) as [PlateKey, string][]) {
      const img = new window.Image();
      img.src = url;
      plates[key] = img;
    }

    // Carrega vídeos HD 60 FPS (prioridade 0), Sprite Sheets (prioridade 1) e frames (fallback)
    const videoSeqs: VideoSequenceCache = { manifest: null, videos: new Map() };
    const spriteSeqs: SpriteSequenceCache = { manifest: null, sheets: new Map() };
    const gpuFrames: GpuFrameCache = { manifest: null, images: new Map() };
    let aborted = false;

    fetch("/assets/embriologia/videos/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<VideoSequenceManifest>) : null))
      .then((data) => {
        if (aborted || !data || !Array.isArray(data.sequences) || data.sequences.length === 0) return;
        videoSeqs.manifest = data;
        setHasHdVideo(true);
        data.sequences.forEach((seq) => {
          const vid = document.createElement("video");
          vid.src = seq.videoUrl;
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = "auto";
          vid.crossOrigin = "anonymous";
          vid.load();
          videoSeqs.videos.set(seq.id, vid);
        });
      })
      .catch(() => {
        // Sem pacote de vídeos HD 60 FPS ainda — usa sprite sheets
      });

    fetch("/assets/embriologia/sprites/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<SpriteSequenceManifest>) : null))
      .then((data) => {
        if (aborted || !data || !Array.isArray(data.sequences) || data.sequences.length === 0) return;
        spriteSeqs.manifest = data;
        data.sequences.forEach((seq) => {
          const im = new window.Image();
          im.src = seq.sheetUrl;
          spriteSeqs.sheets.set(seq.id, im);
        });
      })
      .catch(() => {
        // Sem pacote de sprite sheets v2 ainda — usa fallback
      });

    fetch("/assets/embriologia/frames/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<GpuFrameManifest>) : null))
      .then((data) => {
        if (aborted || !data || !Array.isArray(data.frames) || data.frames.length < 2) return;
        gpuFrames.manifest = data;
        data.frames.forEach((src, i) => {
          const im = new window.Image();
          im.src = src;
          gpuFrames.images.set(i, im);
        });
      })
      .catch(() => {
        // Sem pacote de frames da GPU instalado ainda — usa mesh-warp 2D em tempo real
      });

    let raf = 0;
    let smoothDay = renderOpts.current.day;
    const t0 = performance.now();
    const draw = (now: number) => {
      const { day: d, showLabels: lbl, showFlows: flw, scenarioId: sc, playing: isPlaying, speed: spd } =
        renderOpts.current;
      // Quando está tocando, usa o dia exato para sincronia perfeita com o decodificador 60fps;
      // quando o aluno arrasta o scrubber, aplica suavização exponencial sem trancos!
      const diff = d - smoothDay;
      smoothDay =
        isPlaying || Math.abs(diff) > 3.5 || Math.abs(diff) < 0.0005 ? d : smoothDay + diff * 0.24;

      const { scale, offsetX, offsetY } = transformRef.current;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#0b101b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);

      renderEmbryoFrame(
        ctx,
        smoothDay,
        (now - t0) / 1000,
        lbl,
        flw,
        sc,
        hitsRef.current,
        plates,
        gpuFrames,
        spriteSeqs,
        videoSeqs,
        isPlaying,
        spd,
      );
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      aborted = true;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", syncCanvasSize);
      for (const vid of videoSeqs.videos.values()) {
        vid.pause();
        vid.removeAttribute("src");
        vid.load();
      }
    };
  }, []);

  function findHit(clientX: number, clientY: number): CalloutHit | undefined {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return undefined;
    const { scale, offsetX, offsetY } = transformRef.current;
    const px = ((clientX - rect.left) / rect.width) * canvas.width;
    const py = ((clientY - rect.top) / rect.height) * canvas.height;
    const x = (px - offsetX) / Math.max(0.001, scale);
    const y = (py - offsetY) / Math.max(0.001, scale);
    return hitsRef.current.find(
      (h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h,
    );
  }

  function handlePlayToggle() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (day >= 27.85) {
      dayRef.current = 0;
      onDayChange(0);
    } else if (pausedAtStepEnd) {
      const nextStart = Math.min(28, milestone.dayEnd + 0.001);
      dayRef.current = nextStart;
      onDayChange(nextStart);
    }
    setPausedAtStepEnd(false);
    setPlaying(true);
  }

  function selectScenario(id: ClinicalScenarioId) {
    onScenarioChange(id);
    if (id !== "normal") {
      setPlaying(false);
      setPausedAtStepEnd(false);
      const targetDay = scenarioById(id).day;
      dayRef.current = targetDay;
      onDayChange(targetDay);
    }
  }

  function jumpToMilestone(index: number) {
    const target = TIMELAPSE_MILESTONES[Math.max(0, Math.min(TIMELAPSE_MILESTONES.length - 1, index))];
    if (!target) return;
    const targetDay = target.dayStart + Math.min(0.02, (target.dayEnd - target.dayStart) * 0.05);
    setPlaying(false);
    setPausedAtStepEnd(false);
    dayRef.current = targetDay;
    onDayChange(targetDay);
  }

  function cycleSpeed() {
    const idx = PLAYBACK_SPEEDS.indexOf(speed);
    setSpeed(PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length]!);
  }

  const stageProgressPct = Math.round(
    clamp01((day - milestone.dayStart) / Math.max(0.05, milestone.dayEnd - milestone.dayStart)) * 100,
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "bg-night rounded-panel overflow-hidden text-white",
        isFullscreen && "flex h-screen w-screen flex-col justify-between rounded-none overflow-hidden",
      )}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
        if (e.code === "Space") {
          e.preventDefault();
          handlePlayToggle();
        } else if (e.code === "ArrowRight") {
          e.preventDefault();
          jumpToMilestone(milestoneIdx + 1);
        } else if (e.code === "ArrowLeft") {
          e.preventDefault();
          jumpToMilestone(milestoneIdx - 1);
        } else if (e.key.toLowerCase() === "f") {
          e.preventDefault();
          toggleFullscreen();
        }
      }}
    >
      {/* Cabeçalho do dia atual no timelapse */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-gold rounded-full px-2.5 py-0.5 font-mono font-semibold text-[#241703]">
            {day < 0.5 ? "Dia 0 · Ovulação" : `Dia ${Math.round(day)}`}
          </span>
          <span className="font-mono text-white/75">{gestationalWeekLabel(day)}</span>
          <span className="text-white/40">·</span>
          <span className="font-medium text-white/95">
            {isFullscreen ? milestone.title : milestone.week === 0 ? "Ovulação e gametas" : `${milestone.week}ª semana embrionária`}
          </span>
          {hasHdVideo ? (
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
              HD 60 FPS
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {WEEK_MARKS.map((w) => (
            <button
              key={w.week}
              type="button"
              onClick={() => {
                setPlaying(false);
                setPausedAtStepEnd(false);
                dayRef.current = w.day;
                onDayChange(w.day);
              }}
              aria-pressed={milestone.week === w.week}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                milestone.week === w.week
                  ? "bg-white text-[#0b101b]"
                  : "bg-white/10 text-white/75 hover:bg-white/20",
              )}
            >
              {w.label}
            </button>
          ))}
          {isFullscreen ? (
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Sair da tela cheia"
              title="Sair da tela cheia (Esc ou F)"
              className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
            >
              <Minimize2 className="size-3.5" aria-hidden="true" />
              Sair
            </button>
          ) : null}
        </div>
      </div>

      {/* Palco do Timelapse contínuo — redimensiona em DPI nativo para nitidez total em Tela Cheia */}
      <div
        ref={stageRef}
        className={cn(
          "relative w-full bg-[#0b101b]",
          isFullscreen ? "min-h-0 flex-1" : "aspect-[720/410]",
        )}
      >
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => setHoverClickable(Boolean(findHit(e.clientX, e.clientY)))}
          onPointerLeave={() => setHoverClickable(false)}
          onClick={(e) => {
            const hit = findHit(e.clientX, e.clientY);
            if (hit) onStructurePick?.(hit.structureId);
          }}
          className={cn("block size-full", hoverClickable && "cursor-pointer")}
          aria-label={`Timelapse contínuo do desenvolvimento embrionário — Dia ${Math.round(day)}`}
        />

        {!isFullscreen ? (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Abrir animação 2D em tela cheia"
            title="Tela cheia (F)"
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur hover:bg-black/85"
          >
            <Maximize2 className="size-3.5" aria-hidden="true" />
            Tela cheia
          </button>
        ) : null}

        {/* Aviso flutuante discreto quando pausa automática conclui uma etapa */}
        {pausedAtStepEnd ? (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-gold/40 bg-[#0b101b]/90 px-4 py-2 text-xs shadow-xl backdrop-blur">
            <span className="font-medium text-gold">
              Etapa {milestoneIdx + 1}/{TIMELAPSE_MILESTONES.length} concluída
            </span>
            <button
              type="button"
              onClick={handlePlayToggle}
              className="bg-gold inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-[#241703]"
            >
              <Play className="size-3" aria-hidden="true" />
              Continuar
            </button>
          </div>
        ) : null}

        {/* Painel flutuante opcional em Tela Cheia: "O que está acontecendo?" */}
        {isFullscreen && showWhatHappens ? (
          <div className="absolute right-4 bottom-4 max-w-md rounded-2xl border border-white/15 bg-[#0b101b]/92 p-4 text-xs leading-relaxed text-white/90 shadow-2xl backdrop-blur">
            <p className="font-mono text-[10px] text-gold">
              Marco {milestoneIdx + 1}/{TIMELAPSE_MILESTONES.length} · {journey.where}
            </p>
            <h3 className="mt-0.5 text-sm font-semibold text-white">{milestone.title}</h3>
            <p className="mt-1.5 text-white/85">{milestone.explanation}</p>
            <p className="mt-2 border-t border-white/10 pt-2 text-white/80">{milestone.mechanismDetail}</p>
            <p className="mt-1.5 font-mono text-[10px] text-white/55">Fonte: {milestone.source}</p>
          </div>
        ) : null}

        {/* Mini-mapa anatômico flutuante opcional em Tela Cheia */}
        {isFullscreen && showFsMap ? (
          <div className="absolute bottom-4 left-4 w-[min(460px,90vw)] overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b]/92 shadow-2xl backdrop-blur">
            <AnatomicalLocationMap
              state={journey}
              onJumpDay={(targetDay) => {
                setPlaying(false);
                setPausedAtStepEnd(false);
                dayRef.current = targetDay;
                onDayChange(targetDay);
              }}
            />
          </div>
        ) : null}
      </div>

      {/* Mini-mapa anatômico (modo normal) */}
      {!isFullscreen ? (
        <AnatomicalLocationMap
          state={journey}
          onJumpDay={(targetDay) => {
            setPlaying(false);
            setPausedAtStepEnd(false);
            dayRef.current = targetDay;
            onDayChange(targetDay);
          }}
        />
      ) : null}

      {/* Legenda universal de cores dos folhetos (modo normal) */}
      {!isFullscreen ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-4 py-2 text-[11px] text-white/75">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#60a5fa]" aria-hidden="true" />
              Epiblasto / Ectoderma
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#f87171]" aria-hidden="true" />
              Mesoderma
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#fbbf24]" aria-hidden="true" />
              Hipoblasto / Endoderma
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#c084fc]" aria-hidden="true" />
              Crista neural
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#f472b6]" aria-hidden="true" />
              Trofoblasto / Córion
            </span>
          </div>
          <span className="text-white/50">Toque em qualquer rótulo para abrir a ficha</span>
        </div>
      ) : null}

      {/* Barra contínua de desenvolvimento (Dia 0 → Dia 28) — funciona limpa em modo normal e Tela Cheia */}
      <div className={cn("shrink-0 space-y-3 border-t border-white/10 px-4", isFullscreen ? "bg-[#0d1322] py-3" : "py-3.5")}>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => jumpToMilestone(milestoneIdx - 1)}
              disabled={milestoneIdx <= 0}
              aria-label="Marco anterior"
              title="Etapa anterior (←)"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handlePlayToggle}
              aria-label={playing ? "Pausar timelapse" : "Reproduzir timelapse contínuo"}
              title="Reproduzir / Pausar (Espaço)"
              className="bg-gold inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-[#241703]"
            >
              {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
              {playing ? "Pausar" : pausedAtStepEnd ? "Continuar" : "Assistir"}
            </button>
            <button
              type="button"
              onClick={() => jumpToMilestone(milestoneIdx + 1)}
              disabled={milestoneIdx >= TIMELAPSE_MILESTONES.length - 1}
              aria-label="Próximo marco"
              title="Próxima etapa (→)"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={cycleSpeed}
            aria-label="Velocidade do timelapse"
            title="Alternar velocidade (0,25× a 2×)"
            className="min-h-9 rounded-full bg-white/10 px-2.5 font-mono text-xs text-white/85 hover:bg-white/20"
          >
            {formatSpeedLabel(speed)}
          </button>

          <button
            type="button"
            aria-pressed={autoPause}
            onClick={() => {
              setAutoPause((v) => !v);
              setPausedAtStepEnd(false);
            }}
            title={
              autoPause
                ? "Ativo: pausa automaticamente ao concluir cada etapa"
                : "Desligado: reprodução contínua do Dia 0 ao Dia 28"
            }
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors",
              autoPause ? "bg-gold/25 text-gold ring-1 ring-gold/50" : "bg-white/10 text-white/75 hover:bg-white/20",
            )}
          >
            Pausar por etapa
          </button>

          <div className="flex min-w-[180px] flex-1 flex-col gap-1">
            <input
              type="range"
              min={0}
              max={28}
              step={0.02}
              value={day}
              onChange={(e) => {
                const next = Number(e.target.value);
                setPlaying(false);
                setPausedAtStepEnd(false);
                dayRef.current = next;
                onDayChange(next);
              }}
              aria-label="Barra de desenvolvimento (Dia 0 a Dia 28)"
              className="accent-gold h-2 w-full cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-white/55">
              <span>Dia 0 · Ovulação</span>
              <span>Dia 5 · Blastocisto</span>
              <span>Dia 11 · Bilaminar</span>
              <span>Dia 17 · Gastrulação</span>
              <span>Dia 28 ({stageProgressPct}%)</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {isFullscreen ? (
              <>
                <button
                  type="button"
                  aria-pressed={showFsMap}
                  onClick={() => setShowFsMap((v) => !v)}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                    showFsMap ? "bg-white/20 text-white" : "bg-white/10 text-white/65 hover:bg-white/20",
                  )}
                >
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Mapa
                </button>
                <button
                  type="button"
                  aria-pressed={showWhatHappens}
                  onClick={() => setShowWhatHappens((v) => !v)}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                    showWhatHappens ? "bg-white text-[#0b101b]" : "bg-white/10 text-white/80 hover:bg-white/20",
                  )}
                >
                  <HelpCircle className="size-3.5" aria-hidden="true" />
                  Explicação
                </button>
              </>
            ) : null}
            <button
              type="button"
              aria-pressed={showLabels}
              onClick={() => setShowLabels((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                showLabels ? "bg-white/20 text-white" : "bg-white/10 text-white/60",
              )}
            >
              <Tag className="size-3.5" aria-hidden="true" />
              Rótulos
            </button>
            <button
              type="button"
              aria-pressed={showFlows}
              onClick={() => setShowFlows((v) => !v)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium",
                showFlows ? "bg-white/20 text-white" : "bg-white/10 text-white/60",
              )}
            >
              <Compass className="size-3.5" aria-hidden="true" />
              Fluxos
            </button>
            <button
              type="button"
              onClick={() => {
                const c = canvasRef.current;
                if (!c) return;
                const a = document.createElement("a");
                a.href = c.toDataURL("image/png");
                a.download = `atlas-embriologia-2d-dia-${Math.round(day)}.png`;
                a.click();
              }}
              aria-label="Exportar captura 2D para seminário"
              title="Exportar captura 2D (PNG)"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <Camera className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setPausedAtStepEnd(false);
                dayRef.current = 0;
                onDayChange(0);
              }}
              aria-label="Voltar ao Dia 0 (Ovulação)"
              title="Voltar ao Dia 0 (Ovulação)"
              className="grid size-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Narração detalhada do marco atual (modo normal; em tela cheia aparece pelo botão "Explicação") */}
        {!isFullscreen ? (
          <>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] text-white/60">
                    Marco {milestoneIdx + 1} de {TIMELAPSE_MILESTONES.length} · ~{milestone.minDurationSec}s · {milestone.process}
                  </p>
                  <h3 className="text-gold mt-0.5 text-sm font-semibold">{milestone.title}</h3>
                </div>
                <button
                  type="button"
                  aria-expanded={showWhatHappens}
                  onClick={() => setShowWhatHappens((v) => !v)}
                  className={cn(
                    "inline-flex min-h-8 items-center gap-1 rounded-full px-3 text-xs font-medium transition-colors",
                    showWhatHappens
                      ? "bg-white text-[#0b101b]"
                      : "bg-white/10 text-white/85 hover:bg-white/20",
                  )}
                >
                  <HelpCircle className="size-3.5" aria-hidden="true" />
                  O que está acontecendo?
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85">{milestone.explanation}</p>
              {showWhatHappens ? (
                <div className="mt-2.5 rounded-lg border border-white/10 bg-black/30 p-3 text-xs leading-relaxed text-white/85">
                  <p>{milestone.mechanismDetail}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-white/55">Fonte: {milestone.source}</p>
                </div>
              ) : null}
              {milestone.clinical ? (
                <p className="mt-2 border-t border-white/10 pt-2 text-xs text-white/75">
                  <strong className="text-white">Correlação clínica:</strong> {milestone.clinical}
                </p>
              ) : null}
            </div>

            {/* Simulador clínico: "E se der errado?" */}
            <div className="rounded-xl border border-white/10 bg-black/25 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                  <AlertTriangle className="text-gold size-3.5" aria-hidden="true" />
                  E se der errado? (Simulador clínico)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CLINICAL_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      aria-pressed={scenarioId === sc.id}
                      onClick={() => selectScenario(sc.id)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                        scenarioId === sc.id
                          ? sc.id === "normal"
                            ? "bg-white text-[#0b101b]"
                            : "bg-[#ef4444] text-white"
                          : "bg-white/10 text-white/75 hover:bg-white/20",
                      )}
                    >
                      {sc.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
              {scenarioId !== "normal" ? (
                <div className="mt-2.5 space-y-1 text-xs leading-relaxed text-white/85">
                  <p className="font-semibold text-[#fca5a5]">{scenario.label}</p>
                  <p>{scenario.summary} {scenario.mechanism}</p>
                  <p className="text-white/70">
                    <strong className="text-white">Na prática:</strong> {scenario.preventionOrNote}{" "}
                    <span className="text-white/50">({scenario.source})</span>
                  </p>
                </div>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
