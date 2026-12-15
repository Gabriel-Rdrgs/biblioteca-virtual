import type { EsquemaKind } from "@/lib/domain/esquema";
import { Label } from "./esquema-pecas";

/**
 * Os dois desenhos de forma da aula de osteologia: o osso longo em
 * crescimento, em corte, e o osso compacto ao lado do esponjoso. Desenhos
 * didáticos, sem escala, só com os tokens do tema; nenhum vem de figura de
 * livro (as figuras do Moore e do Gartner ficam só citadas nas fontes da aula).
 * Os quadros de etapas (endocondral, remodelação, consolidação, cálcio) são
 * dados, em domain/esquemas-osso.
 */

export const BONE_DRAWN_KINDS = ["osso-longo", "compacto-esponjoso"] as const;
export type BoneDrawnKind = (typeof BONE_DRAWN_KINDS)[number];

export function isBoneDrawnKind(kind: EsquemaKind): kind is BoneDrawnKind {
  return (BONE_DRAWN_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/**
 * Trabéculas de osso esponjoso dentro de uma elipse: strokes curtos em
 * direções variadas, numa grade fixa (o desenho sai sempre igual).
 */
function Trabeculas({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  const strokes: { x1: number; y1: number; x2: number; y2: number }[] = [];
  let i = 0;
  for (let y = cy - ry + 8; y <= cy + ry - 8; y += 11) {
    for (let x = cx - rx + 8; x <= cx + rx - 8; x += 13) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy > 0.8) continue;
      const a = (((i * 47) % 180) * Math.PI) / 180;
      strokes.push({
        x1: x - 5 * Math.cos(a),
        y1: y - 5 * Math.sin(a),
        x2: x + 5 * Math.cos(a),
        y2: y + 5 * Math.sin(a),
      });
      i++;
    }
  }
  return (
    <g className="stroke-gold-deep" strokeWidth={1.6} strokeLinecap="round">
      {strokes.map((t, k) => (
        <line key={k} {...t} />
      ))}
    </g>
  );
}

/** Um rótulo à direita com o fio até o ponto do desenho. */
function Fio({ x, y, to, text }: { x: number; y: number; to: number; text: string }) {
  return (
    <g>
      <line x1={to} y1={y - 4} x2={x - 6} y2={y - 4} strokeWidth={1} className="stroke-ink-faint" />
      <circle cx={to} cy={y - 4} r={2} className="fill-ink-faint" />
      <Label x={x} y={y}>
        {text}
      </Label>
    </g>
  );
}

/** Um rótulo à esquerda (vasos), alinhado pelo fim. */
function FioEsquerdo({ y, text }: { y: number; text: string }) {
  return (
    <text x={104} y={y + 4} fontSize={12} textAnchor="end" className="fill-danger">
      {text}
    </text>
  );
}

/* ---------------------------------------------------------- o osso longo */

/** Osso longo em crescimento, de pé, em corte longitudinal (Moore, Figuras 1.14 e 1.15). */
function OssoLongo() {
  return (
    <svg viewBox="0 0 680 440">
      <Label x={14} y={20} strong>
        osso longo em crescimento, em corte
      </Label>

      {/* Epífises e metáfises: osso esponjoso. */}
      <ellipse cx={200} cy={80} rx={62} ry={46} className="fill-gold/15 stroke-line-strong" />
      <ellipse cx={200} cy={376} rx={62} ry={46} className="fill-gold/15 stroke-line-strong" />
      <polygon
        points="148,124 252,124 232,165 168,165"
        className="fill-gold/15 stroke-line-strong"
      />
      <polygon
        points="168,290 232,290 252,330 148,330"
        className="fill-gold/15 stroke-line-strong"
      />
      <Trabeculas cx={200} cy={80} rx={62} ry={46} />
      <Trabeculas cx={200} cy={376} rx={62} ry={46} />
      <Trabeculas cx={200} cy={144} rx={42} ry={18} />
      <Trabeculas cx={200} cy={310} rx={42} ry={18} />

      {/* Diáfise: parede de osso compacto e a cavidade medular forrada pelo endósteo. */}
      <rect x={168} y={165} width={64} height={125} className="fill-line-strong" />
      <rect
        x={184}
        y={170}
        width={32}
        height={115}
        rx={6}
        strokeWidth={2}
        className="fill-gold/30 stroke-accent"
      />

      {/* Cartilagem articular: só nas pontas, onde não há periósteo. */}
      <path d="M146 62 A62 46 0 0 1 254 62" fill="none" strokeWidth={6} className="stroke-sage" />
      <path d="M146 394 A62 46 0 0 0 254 394" fill="none" strokeWidth={6} className="stroke-sage" />

      {/* Lâminas epifisiais. */}
      <line x1={146} y1={124} x2={254} y2={124} strokeWidth={5} className="stroke-primary" />
      <line x1={146} y1={331} x2={254} y2={331} strokeWidth={5} className="stroke-primary" />

      {/* Periósteo: por fora da metáfise e da diáfise. */}
      <polyline
        points="141,128 162,166 162,289 141,327"
        fill="none"
        strokeWidth={2}
        className="stroke-primary"
      />
      <polyline
        points="259,128 238,166 238,289 259,327"
        fill="none"
        strokeWidth={2}
        className="stroke-primary"
      />

      {/* Vasos (à esquerda). */}
      <g className="stroke-danger" fill="none" strokeWidth={2.4} strokeLinecap="round">
        <path d="M110 92 L142 96" />
        <path d="M110 142 L150 146" />
        <path d="M110 200 L168 214 L194 232" />
        <path d="M194 232 L198 178" />
        <path d="M194 232 L198 284" />
        <path d="M110 262 L161 262" />
      </g>
      <circle cx={168} cy={214} r={4} strokeWidth={1.5} className="fill-surface stroke-danger" />
      <FioEsquerdo y={92} text="artéria epifisária" />
      <FioEsquerdo y={142} text="artéria metafisária" />
      <FioEsquerdo y={200} text="artéria nutrícia" />
      <FioEsquerdo y={224} text="pelo forame nutrício" />
      <FioEsquerdo y={262} text="ramos periosteais" />

      {/* Rótulos das partes (à direita). */}
      <Fio x={300} y={50} to={240} text="cartilagem articular (sem periósteo)" />
      <Fio x={300} y={88} to={232} text="epífise: osso esponjoso" />
      <Fio x={300} y={128} to={254} text="lâmina epifisial (cartilagem de crescimento)" />
      <Fio x={300} y={154} to={236} text="metáfise" />
      <Fio x={300} y={190} to={238} text="periósteo" />
      <Fio x={300} y={222} to={226} text="diáfise: parede de osso compacto" />
      <Fio x={300} y={252} to={206} text="cavidade medular (medula óssea)" />
      <Fio x={300} y={282} to={216} text="endósteo" />
      <Fio x={300} y={380} to={246} text="epífise distal" />
    </svg>
  );
}

/* ------------------------------------------------ compacto × esponjoso */

/** Um ósteon: lamelas concêntricas, osteócitos nas lacunas e o canal de Havers. */
function Osteon({ cx, cy }: { cx: number; cy: number }) {
  const rings = [12, 20, 28, 36];
  return (
    <g>
      {rings.map((r) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          strokeWidth={1.2}
          className="stroke-ink-muted"
        />
      ))}
      {/* A linha cimentante, que limita o ósteon. */}
      <circle cx={cx} cy={cy} r={40} fill="none" strokeWidth={2} className="stroke-line-strong" />
      {rings.slice(0, 3).flatMap((r, j) =>
        [0, 1, 2, 3, 4].map((k) => {
          const a = ((k * 72 + j * 30) * Math.PI) / 180;
          return (
            <ellipse
              key={`${r}-${k}`}
              cx={cx + (r + 4) * Math.cos(a)}
              cy={cy + (r + 4) * Math.sin(a)}
              rx={2.6}
              ry={1.6}
              className="fill-ink"
            />
          );
        }),
      )}
      <circle cx={cx} cy={cy} r={7} strokeWidth={1.5} className="fill-danger-soft stroke-danger" />
    </g>
  );
}

/** O número de uma estrutura, ligado à legenda embaixo do desenho. */
function Num({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} strokeWidth={1.2} className="fill-surface stroke-primary" />
      <text
        x={x}
        y={y + 4}
        fontSize={11}
        textAnchor="middle"
        className="fill-primary font-semibold"
      >
        {n}
      </text>
    </g>
  );
}

const COMPACTO = [
  ["1", "periósteo, preso pelas fibras de Sharpey"],
  ["2", "lamelas circunferenciais externas"],
  ["3", "ósteon (sistema de Havers)"],
  ["4", "canal de Havers: vasos e nervo"],
  ["5", "canal de Volkmann, oblíquo"],
  ["6", "lamelas intersticiais"],
  ["7", "lamelas internas e endósteo"],
] as const;

const ESPONJOSO = [
  ["a", "trabécula: lamelas irregulares, sem ósteons"],
  ["b", "espaço com medula óssea"],
  ["c", "osteócito em lacuna, nutrido por difusão"],
  ["d", "osteoblastos na superfície"],
] as const;

/** O compacto (ósteons) ao lado do esponjoso (trabéculas) (Gartner, Fig. 7.10). */
function CompactoEsponjoso() {
  return (
    <svg viewBox="0 0 680 446">
      <Label x={14} y={20} strong>
        osso compacto × osso esponjoso
      </Label>
      <Label x={170} y={44} anchor="middle" muted>
        compacto (parede da diáfise)
      </Label>
      <Label x={510} y={44} anchor="middle" muted>
        esponjoso (epífise, interior)
      </Label>

      {/* ---- compacto */}
      <rect x={20} y={56} width={300} height={226} rx={6} className="fill-gold/15 stroke-line" />
      <line x1={20} y1={58} x2={320} y2={58} strokeWidth={5} className="stroke-primary" />
      {[66, 73, 80].map((y) => (
        <line
          key={y}
          x1={22}
          y1={y}
          x2={318}
          y2={y}
          strokeWidth={1.2}
          className="stroke-ink-muted"
        />
      ))}
      {/* Lamelas intersticiais: arcos soltos entre os ósteons. */}
      <g fill="none" strokeWidth={1.2} className="stroke-ink-muted">
        <path d="M132 210 a30 30 0 0 1 40 -6" />
        <path d="M128 220 a40 40 0 0 1 52 -8" />
        <path d="M30 240 a26 26 0 0 1 30 10" />
      </g>
      <Osteon cx={78} cy={140} />
      <Osteon cx={180} cy={132} />
      <Osteon cx={270} cy={150} />
      <Osteon cx={110} cy={230} />
      <Osteon cx={230} cy={232} />
      {/* Canais de Volkmann: do periósteo a um ósteon, e de um ósteon a outro. */}
      <g className="stroke-danger" strokeWidth={4} strokeLinecap="round">
        <line x1={150} y1={60} x2={176} y2={124} />
        <line x1={86} y1={146} x2={104} y2={224} />
      </g>
      <line x1={22} y1={268} x2={318} y2={268} strokeWidth={1.2} className="stroke-ink-muted" />
      <line x1={22} y1={276} x2={318} y2={276} strokeWidth={3} className="stroke-accent" />
      <Num x={330} y={58} n="1" />
      <Num x={330} y={76} n="2" />
      <Num x={34} y={108} n="3" />
      <Num x={196} y={112} n="4" />
      <Num x={160} y={84} n="5" />
      <Num x={150} y={200} n="6" />
      <Num x={330} y={272} n="7" />

      {/* ---- esponjoso */}
      <rect x={360} y={56} width={300} height={226} rx={6} className="fill-gold/30 stroke-line" />
      <g className="stroke-line-strong" fill="none" strokeWidth={13} strokeLinecap="round">
        <path d="M380 80 L450 130 L520 90 L600 120 L640 80" />
        <path d="M450 130 L430 200 L370 250" />
        <path d="M430 200 L520 220 L600 180 L640 250" />
        <path d="M520 90 L540 160 L520 220" />
        <path d="M600 120 L600 180" />
        <path d="M520 220 L500 270" />
      </g>
      {/* Osteócitos nas trabéculas. */}
      {[
        [415, 105],
        [485, 110],
        [560, 105],
        [440, 165],
        [475, 210],
        [560, 200],
        [600, 150],
        [530, 135],
      ].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={2.6} ry={1.6} className="fill-ink" />
      ))}
      {/* Osteoblastos enfileirados na superfície de uma trabécula. */}
      {[0, 1, 2, 3].map((k) => (
        <rect
          key={k}
          x={606}
          y={190 + k * 13}
          width={9}
          height={11}
          rx={2}
          className="fill-primary-soft stroke-primary"
          transform={`rotate(-30 ${610 + k * 9} ${195 + k * 13})`}
        />
      ))}
      <Num x={392} y={222} n="a" />
      <Num x={575} y={250} n="b" />
      <Num x={460} y={150} n="c" />
      <Num x={645} y={205} n="d" />

      {/* Legendas. */}
      {COMPACTO.map(([n, t], i) => (
        <g key={n}>
          <Num x={30} y={306 + i * 19} n={n} />
          <text x={46} y={310 + i * 19} fontSize={12} className="fill-ink">
            {t}
          </text>
        </g>
      ))}
      {ESPONJOSO.map(([n, t], i) => (
        <g key={n}>
          <Num x={370} y={306 + i * 19} n={n} />
          <text x={386} y={310 + i * 19} fontSize={12} className="fill-ink">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function BoneDrawing({ kind }: { kind: BoneDrawnKind }) {
  return kind === "osso-longo" ? <OssoLongo /> : <CompactoEsponjoso />;
}
