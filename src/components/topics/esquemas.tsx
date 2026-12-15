import type { ReactNode } from "react";
import {
  AXIS_PANELS,
  ESQUEMA_TITLES,
  PLANE_LEGEND,
  RELATION_LABELS,
  describeEsquema,
  isSusFigureKind,
  type EsquemaSpec,
  type PlaneId,
  type RelationPair,
} from "@/lib/domain/esquema";
import { cn } from "@/lib/utils";
import { Arrow, Label } from "./esquema-pecas";
import { CellDrawing, isCellKind } from "./esquemas-celula";
import { MembraneDrawing, isMembraneKind } from "./esquemas-membrana";
import { EndomembraneDrawing, isEndomembraneKind } from "./esquemas-endomembranas";
import { LysosomeDrawing, isLysosomeKind } from "./esquemas-lisossomos";
import { CytoskeletonDrawing, isCytoskeletonKind } from "./esquemas-citoesqueleto";
import { NucleusDrawing, isNucleusKind } from "./esquemas-nucleo";
import { DataFigureDrawing, SusDrawing, SusFigureDrawing, isSusKind } from "./esquemas-sus";
import { BoneDrawing, isBoneDrawnKind } from "./esquemas-osso";
import { OSSO_FIGURES, isOssoFigureKind } from "@/lib/domain/esquemas-osso";
import { MitochondriaDrawing, isMitochondriaKind } from "./esquemas-mitocondria";
import { TransportDrawing, isTransportKind } from "./esquemas-transporte";

/**
 * Os esquemas próprios dos resumos, em SVG desenhado por código. Cada um é
 * uma imagem acessível: `role="img"` com título e uma descrição que repete
 * em frase tudo o que o desenho mostra (domain/esquema). As cores são os
 * tokens do tema (classes `fill-*`/`stroke-*`), então valem no claro e no
 * escuro; o corpo é uma silhueta neutra, e as cores marcam planos e setas.
 */

/* ---------------------------------------------------------------- peças */

/** O corpo de frente, na posição anatômica (120 × 300, centro em x = 60). */
function FrontBody({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      className="fill-line-strong stroke-line-strong"
    >
      <circle cx={60} cy={22} r={16} stroke="none" />
      <rect x={54} y={34} width={12} height={14} stroke="none" />
      <path d="M33 48 Q60 41 87 48 L82 150 Q60 158 38 150 Z" stroke="none" />
      {/* Membros superiores ao lado do tronco, palmas para a frente: o polegar aponta para fora. */}
      <line x1={34} y1={56} x2={22} y2={150} strokeWidth={11} strokeLinecap="round" fill="none" />
      <line x1={86} y1={56} x2={98} y2={150} strokeWidth={11} strokeLinecap="round" fill="none" />
      <ellipse cx={20} cy={163} rx={6} ry={10} stroke="none" />
      <ellipse cx={100} cy={163} rx={6} ry={10} stroke="none" />
      <line x1={15} y1={157} x2={9} y2={151} strokeWidth={4} strokeLinecap="round" fill="none" />
      <line x1={105} y1={157} x2={111} y2={151} strokeWidth={4} strokeLinecap="round" fill="none" />
      <line x1={49} y1={150} x2={47} y2={272} strokeWidth={15} strokeLinecap="round" fill="none" />
      <line x1={71} y1={150} x2={73} y2={272} strokeWidth={15} strokeLinecap="round" fill="none" />
      <ellipse cx={46} cy={284} rx={8} ry={7} stroke="none" />
      <ellipse cx={74} cy={284} rx={8} ry={7} stroke="none" />
    </g>
  );
}

/** O corpo de perfil, olhando para a esquerda (80 × 300, centro em x = 40). */
function SideBody({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      className="fill-line-strong stroke-line-strong"
    >
      <circle cx={40} cy={22} r={16} stroke="none" />
      <path d="M25 17 L19 25 L26 27 Z" stroke="none" />
      <rect x={35} y={34} width={10} height={14} stroke="none" />
      <rect x={25} y={46} width={32} height={106} rx={13} stroke="none" />
      <line x1={41} y1={150} x2={41} y2={272} strokeWidth={17} strokeLinecap="round" fill="none" />
      <line x1={43} y1={282} x2={22} y2={284} strokeWidth={10} strokeLinecap="round" fill="none" />
    </g>
  );
}

/** As cores de cada plano, usadas no desenho e na legenda. */
const PLANE_STYLE: Record<PlaneId, { stroke: string; swatch: string; dash?: string }> = {
  mediano: { stroke: "stroke-primary", swatch: "bg-primary" },
  sagital: { stroke: "stroke-primary", swatch: "bg-primary/50", dash: "6 4" },
  frontal: { stroke: "stroke-gold-deep", swatch: "bg-gold-deep" },
  transverso: { stroke: "stroke-sage", swatch: "bg-sage" },
};

function PlaneLine({
  id,
  x1,
  y1,
  x2,
  y2,
}: {
  id: PlaneId;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  const st = PLANE_STYLE[id];
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeWidth={2.5}
      strokeDasharray={st.dash}
      className={st.stroke}
    />
  );
}

/* ------------------------------------------------------------ esquemas */

function Posicao() {
  const bx = 200;
  const by = 12;
  const lead = "stroke-ink-faint";
  return (
    <svg viewBox="0 0 500 330">
      <FrontBody x={bx} y={by} />
      <line x1={bx + 78} y1={by + 22} x2={bx + 120} y2={by + 22} className={lead} />
      <Label x={bx + 124} y={by + 20}>
        cabeça e olhos
      </Label>
      <Label x={bx + 124} y={by + 36}>
        para a frente
      </Label>
      <line x1={bx + 20} y1={by + 100} x2={bx - 20} y2={by + 100} className={lead} />
      <Label x={bx - 24} y={by + 96} anchor="end">
        membros superiores
      </Label>
      <Label x={bx - 24} y={by + 112} anchor="end">
        ao lado do tronco
      </Label>
      <line x1={bx + 112} y1={by + 158} x2={bx + 140} y2={by + 158} className={lead} />
      <Label x={bx + 144} y={by + 156}>
        palmas para a frente
      </Label>
      <Label x={bx + 144} y={by + 172} muted>
        (polegar para fora)
      </Label>
      <line x1={bx + 84} y1={by + 284} x2={bx + 140} y2={by + 284} className={lead} />
      <Label x={bx + 144} y={by + 282}>
        pés paralelos,
      </Label>
      <Label x={bx + 144} y={by + 298}>
        dedos para a frente
      </Label>
      <line x1={bx + 40} y1={by + 210} x2={bx - 20} y2={by + 210} className={lead} />
      <Label x={bx - 24} y={by + 206} anchor="end">
        de pé, ereto;
      </Label>
      <Label x={bx - 24} y={by + 222} anchor="end">
        membros inferiores
      </Label>
      <Label x={bx - 24} y={by + 238} anchor="end">
        próximos
      </Label>
    </svg>
  );
}

function Planos() {
  const fy = 34;
  return (
    <svg viewBox="0 0 460 352">
      <FrontBody x={40} y={fy} />
      <SideBody x={300} y={fy} />
      <PlaneLine id="mediano" x1={100} y1={20} x2={100} y2={328} />
      <PlaneLine id="sagital" x1={113} y1={20} x2={113} y2={328} />
      <PlaneLine id="transverso" x1={10} y1={fy + 118} x2={430} y2={fy + 118} />
      <PlaneLine id="frontal" x1={341} y1={20} x2={341} y2={328} />
      <Label x={96} y={14} anchor="end">
        mediano
      </Label>
      <Label x={117} y={14}>
        sagital
      </Label>
      <Label x={341} y={14} anchor="middle">
        frontal
      </Label>
      <Label x={430} y={fy + 112} anchor="end">
        transverso
      </Label>
      <Label x={100} y={346} anchor="middle" muted>
        de frente
      </Label>
      <Label x={341} y={346} anchor="middle" muted>
        de perfil
      </Label>
    </svg>
  );
}

function PlaneLegend() {
  return (
    <ul className="text-ink-muted grid gap-1 px-3 pt-2 text-xs sm:grid-cols-2">
      {PLANE_LEGEND.map((p) => (
        <li key={p.id} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn("h-1 w-5 shrink-0 rounded-full", PLANE_STYLE[p.id].swatch)}
          />
          <span>
            <strong className="text-ink font-semibold">{p.label}</strong>: {p.splits}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Termos({ pares }: { pares: readonly RelationPair[] }) {
  const has = (p: RelationPair) => pares.includes(p);
  const side = has("anterior-posterior");
  const fx = 110;
  const fy = 20;
  const color = "stroke-primary fill-primary";
  const L = (p: RelationPair) => RELATION_LABELS[p];
  return (
    <svg viewBox={side ? "0 0 470 352" : "0 0 330 352"}>
      <FrontBody x={fx} y={fy} />
      {has("superior-inferior") ? (
        <>
          <Arrow x1={40} y1={fy + 140} x2={40} y2={fy + 12} className={color} />
          <Arrow x1={40} y1={fy + 160} x2={40} y2={fy + 288} className={color} />
          <Label x={40} y={fy + 2} anchor="middle" strong>
            {L("superior-inferior")[0]}
          </Label>
          <Label x={40} y={fy + 304} anchor="middle" strong>
            {L("superior-inferior")[1]}
          </Label>
        </>
      ) : null}
      {has("medial-lateral") ? (
        <>
          {/* Do lado esquerdo do paciente (à direita no desenho): medial aponta para o plano mediano. */}
          <line
            x1={fx + 60}
            y1={fy + 44}
            x2={fx + 60}
            y2={fy + 300}
            strokeDasharray="3 3"
            className="stroke-ink-faint"
          />
          <Arrow x1={fx + 118} y1={fy + 116} x2={fx + 70} y2={fy + 116} className={color} />
          <Arrow x1={fx + 126} y1={fy + 116} x2={fx + 178} y2={fy + 116} className={color} />
          <Label x={fx + 96} y={fy + 108} anchor="middle" strong>
            {L("medial-lateral")[0]}
          </Label>
          <Label x={fx + 156} y={fy + 108} anchor="middle" strong>
            {L("medial-lateral")[1]}
          </Label>
        </>
      ) : null}
      {has("proximal-distal") ? (
        <>
          <Arrow
            x1={fx + 12}
            y1={fy + 64}
            x2={fx - 2}
            y2={fy + 168}
            className="stroke-gold-deep fill-gold-deep"
          />
          <Label x={fx + 6} y={fy + 58} anchor="end" strong>
            {L("proximal-distal")[0]}
          </Label>
          <Label x={fx - 6} y={fy + 186} anchor="end" strong>
            {L("proximal-distal")[1]}
          </Label>
        </>
      ) : null}
      {side ? (
        <>
          <SideBody x={360} y={fy} />
          <Arrow x1={380} y1={fy + 96} x2={340} y2={fy + 96} className={color} />
          <Arrow x1={422} y1={fy + 96} x2={462} y2={fy + 96} className={color} />
          <Label x={344} y={fy + 88} strong>
            {L("anterior-posterior")[0]}
          </Label>
          <Label x={462} y={fy + 88} anchor="end" strong>
            {L("anterior-posterior")[1]}
          </Label>
          <Label x={400} y={fy + 322} anchor="middle" muted>
            de perfil
          </Label>
        </>
      ) : null}
      <Label x={fx + 60} y={fy + 322} anchor="middle" muted>
        de frente
      </Label>
    </svg>
  );
}

/** Um arco com seta em volta de (cx, cy): o movimento em torno do eixo. */
function Turn({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const a0 = (-150 * Math.PI) / 180;
  const a1 = (-30 * Math.PI) / 180;
  const p = (a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a1 + 0.12);
  return (
    <g className="stroke-primary fill-primary">
      <path d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`} fill="none" strokeWidth={2} />
      <Arrow x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-primary fill-primary" />
      <path
        d={`M${2 * cx - x0} ${2 * cy - y0} A${r} ${r} 0 0 1 ${2 * cx - x1} ${2 * cy - y1}`}
        fill="none"
        strokeWidth={2}
      />
      <Arrow
        x1={2 * cx - x1}
        y1={2 * cy - y1}
        x2={2 * cx - x2}
        y2={2 * cy - y2}
        className="stroke-primary fill-primary"
      />
    </g>
  );
}

/** O eixo visto de ponta, saindo do papel: um ponto dentro de um círculo. */
function AxisDot({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g className="stroke-ink fill-ink">
      <circle cx={cx} cy={cy} r={6} fill="none" strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={2} stroke="none" />
    </g>
  );
}

function Eixos() {
  return (
    <svg viewBox="0 0 480 270">
      {AXIS_PANELS.map((panel, i) => {
        const ox = i * 160;
        return (
          <g key={panel.axis}>
            <rect
              x={ox + 12}
              y={10}
              width={136}
              height={176}
              rx={8}
              className="fill-surface stroke-line"
            />
            {i === 0 ? <SideBody x={ox + 62} y={20} s={0.53} /> : null}
            {i === 1 ? <FrontBody x={ox + 48} y={20} s={0.53} /> : null}
            {i === 2 ? (
              /* Visto de cima: os ombros e a cabeça. */
              <g className="fill-line-strong">
                <ellipse cx={ox + 80} cy={98} rx={46} ry={20} />
                <circle cx={ox + 80} cy={94} r={14} className="fill-ink-faint" />
              </g>
            ) : null}
            {i === 0 ? (
              <>
                <AxisDot cx={ox + 83} cy={50} />
                <Turn cx={ox + 83} cy={50} r={26} />
              </>
            ) : null}
            {i === 1 ? (
              <>
                <AxisDot cx={ox + 64} cy={50} />
                <Turn cx={ox + 64} cy={50} r={26} />
              </>
            ) : null}
            {i === 2 ? (
              <>
                <AxisDot cx={ox + 80} cy={94} />
                <Turn cx={ox + 80} cy={94} r={60} />
              </>
            ) : null}
            <Label x={ox + 80} y={206} anchor="middle" strong>
              {panel.plane ?? "Plano perpendicular"}
            </Label>
            <Label x={ox + 80} y={222} anchor="middle" muted>
              {panel.axis}
            </Label>
            <Label x={ox + 80} y={244} anchor="middle" strong>
              {panel.moves}
            </Label>
          </g>
        );
      })}
      <Label x={240} y={266} anchor="middle" muted>
        ⊙ = o eixo, visto de ponta (perpendicular ao plano do desenho)
      </Label>
    </svg>
  );
}

function Corte() {
  return (
    <svg viewBox="0 0 460 290">
      {/* Um segmento de membro, vertical, com os três cortes. */}
      <g className="fill-line-strong">
        <rect x={60} y={30} width={44} height={200} rx={6} />
      </g>
      <line
        x1={82}
        y1={14}
        x2={82}
        y2={246}
        strokeWidth={2.5}
        strokeDasharray="6 4"
        className="stroke-primary"
      />
      <ellipse
        cx={82}
        cy={90}
        rx={34}
        ry={8}
        fill="none"
        strokeWidth={2.5}
        className="stroke-sage"
      />
      <ellipse
        cx={82}
        cy={170}
        rx={36}
        ry={8}
        transform="rotate(-20 82 170)"
        fill="none"
        strokeWidth={2.5}
        className="stroke-gold-deep"
      />
      <Label x={126} y={30} strong>
        longitudinal
      </Label>
      <Label x={126} y={46} muted>
        ao longo do eixo maior
      </Label>
      <Label x={126} y={88} strong>
        transverso
      </Label>
      <Label x={126} y={104} muted>
        perpendicular ao eixo
      </Label>
      <Label x={126} y={162} strong>
        oblíquo
      </Label>
      <Label x={126} y={178} muted>
        fora dos planos
      </Label>
      <Label x={82} y={282} anchor="middle" muted>
        segmento de um membro
      </Label>
      {/* O pé de perfil: o eixo maior é horizontal, então o corte transverso é vertical. */}
      <g className="fill-line-strong">
        <rect x={354} y={24} width={24} height={168} rx={8} />
        <rect x={286} y={186} width={96} height={26} rx={10} />
      </g>
      <Arrow x1={392} y1={199} x2={272} y2={199} className="stroke-ink-muted fill-ink-muted" />
      <line x1={314} y1={164} x2={314} y2={234} strokeWidth={2.5} className="stroke-sage" />
      <Label x={392} y={226} muted>
        eixo do pé
      </Label>
      <Label x={314} y={156} anchor="middle" strong>
        corte transverso do pé
      </Label>
      <Label x={314} y={252} anchor="middle" muted>
        vertical: no plano frontal
      </Label>
      <Label x={330} y={282} anchor="middle" muted>
        pé de perfil (anterior à esquerda)
      </Label>
    </svg>
  );
}

function Orientacao() {
  return (
    <svg viewBox="0 0 470 280">
      {/* Radiografia de frente: o paciente olha para quem lê. */}
      <rect x={10} y={8} width={190} height={240} rx={8} className="fill-surface stroke-line" />
      <FrontBody x={66} y={24} s={0.72} />
      <Label x={40} y={130} anchor="middle" strong>
        D
      </Label>
      <Label x={170} y={130} anchor="middle" strong>
        E
      </Label>
      <Label x={105} y={268} anchor="middle" muted>
        radiografia: o paciente de frente
      </Label>
      {/* Corte axial visto dos pés: decúbito dorsal, a face anterior voltada para o teto. */}
      <rect x={230} y={8} width={230} height={240} rx={8} className="fill-surface stroke-line" />
      <ellipse cx={345} cy={118} rx={86} ry={54} className="fill-line-strong" />
      <line x1={250} y1={182} x2={440} y2={182} strokeWidth={3} className="stroke-ink-faint" />
      <Label x={345} y={52} anchor="middle" muted>
        anterior (teto)
      </Label>
      <Label x={345} y={200} anchor="middle" muted>
        posterior (maca)
      </Label>
      <Label x={246} y={122} strong>
        D
      </Label>
      <Label x={444} y={122} anchor="end" strong>
        E
      </Label>
      <Label x={345} y={268} anchor="middle" muted>
        corte axial: visto dos pés da maca
      </Label>
    </svg>
  );
}

function Drawing({ spec }: { spec: EsquemaSpec }) {
  if (isCellKind(spec.kind)) return <CellDrawing kind={spec.kind} />;
  if (isMembraneKind(spec.kind)) return <MembraneDrawing kind={spec.kind} />;
  if (isTransportKind(spec.kind)) return <TransportDrawing kind={spec.kind} />;
  if (isEndomembraneKind(spec.kind)) return <EndomembraneDrawing kind={spec.kind} />;
  if (isLysosomeKind(spec.kind)) return <LysosomeDrawing kind={spec.kind} />;
  if (isMitochondriaKind(spec.kind)) return <MitochondriaDrawing kind={spec.kind} />;
  if (isCytoskeletonKind(spec.kind)) return <CytoskeletonDrawing kind={spec.kind} />;
  if (isNucleusKind(spec.kind)) return <NucleusDrawing kind={spec.kind} />;
  if (isSusKind(spec.kind)) return <SusDrawing kind={spec.kind} />;
  if (isSusFigureKind(spec.kind)) return <SusFigureDrawing kind={spec.kind} />;
  if (isBoneDrawnKind(spec.kind)) return <BoneDrawing kind={spec.kind} />;
  if (isOssoFigureKind(spec.kind)) return <DataFigureDrawing f={OSSO_FIGURES[spec.kind]} />;
  switch (spec.kind) {
    case "posicao":
      return <Posicao />;
    case "planos":
      return <Planos />;
    case "termos":
      return <Termos pares={spec.pares} />;
    case "eixos":
      return <Eixos />;
    case "corte":
      return <Corte />;
    case "orientacao":
      return <Orientacao />;
  }
}

/**
 * O esquema no resumo: o desenho, a legenda (quando há) e a legenda escrita.
 * `id` precisa ser único na página (o título e a descrição do SVG apontam
 * para ele).
 */
export function Esquema({
  id,
  spec,
  caption,
}: {
  id: string;
  spec: EsquemaSpec;
  caption: ReactNode;
}) {
  const titleId = `${id}-titulo`;
  const descId = `${id}-descricao`;
  return (
    <figure
      className="glass rounded-panel break-inside-avoid overflow-hidden"
      data-esquema={spec.kind}
    >
      <div
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        className="bg-surface-sunken px-1 py-4 sm:px-3 [&>svg]:mx-auto [&>svg]:h-auto [&>svg]:max-h-[26rem] [&>svg]:w-full [&>svg]:max-w-xl"
      >
        <span id={titleId} hidden>
          {ESQUEMA_TITLES[spec.kind]}
        </span>
        <span id={descId} hidden>
          {describeEsquema(spec)}
        </span>
        <Drawing spec={spec} />
      </div>
      {spec.kind === "planos" ? <PlaneLegend /> : null}
      <figcaption className="text-ink-muted px-3 py-2 text-xs leading-snug">
        {caption}
        <span className="text-ink-faint mt-0.5 block">Esquema do Atlas (desenhado por código)</span>
      </figcaption>
    </figure>
  );
}
