import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de transporte e homeostase (AES 1): desenhos
 * didáticos, sem escala, só com os tokens do tema. Os rótulos repetem a
 * descrição de domain/esquema; nenhum desenho vem de figura de livro.
 */

export const TRANSPORT_KINDS = [
  "tonicidade",
  "acesso-alternado",
  "transporte-acoplado",
  "cinetica-transporte",
  "bomba-na-k",
  "enterocito-glicose",
  "potencial-membrana",
  "potencial-acao",
  "endocitose",
] as const;
export type TransportKind = (typeof TRANSPORT_KINDS)[number];

export function isTransportKind(kind: EsquemaKind): kind is TransportKind {
  return (TRANSPORT_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/**
 * A bicamada como faixa: duas fileiras de cabeças e o miolo apolar.
 * `gaps` são trechos em x onde uma proteína ocupa o lugar dos lipídeos.
 */
function Band({
  x0,
  x1,
  top,
  height = 46,
  gaps = [],
}: {
  x0: number;
  x1: number;
  top: number;
  height?: number;
  gaps?: readonly (readonly [number, number])[];
}) {
  const heads: number[] = [];
  for (let x = x0 + 6; x <= x1 - 6; x += 12) {
    if (!gaps.some(([a, b]) => x > a - 6 && x < b + 6)) heads.push(x);
  }
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={height} className="fill-surface-sunken" />
      {heads.map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy={top + 5}
            r={4.5}
            strokeWidth={1}
            className="fill-primary-soft stroke-primary"
          />
          <circle
            cx={x}
            cy={top + height - 5}
            r={4.5}
            strokeWidth={1}
            className="fill-primary-soft stroke-primary"
          />
        </g>
      ))}
    </g>
  );
}

/** Um íon ou molécula: círculo (molécula) ou quadrado (íon que dá a energia). */
function Particle({
  x,
  y,
  kind = "molecula",
}: {
  x: number;
  y: number;
  kind?: "molecula" | "ion" | "k";
}) {
  if (kind === "ion") {
    return (
      <rect x={x - 5} y={y - 5} width={10} height={10} className="fill-gold stroke-gold-deep" />
    );
  }
  if (kind === "k") {
    return (
      <circle cx={x} cy={y} r={5.5} strokeWidth={1.2} className="fill-sage-soft stroke-sage" />
    );
  }
  return (
    <circle cx={x} cy={y} r={5.5} strokeWidth={1.2} className="fill-danger-soft stroke-danger" />
  );
}

/* ------------------------------------------------------------ esquemas */

/** O contorno crenado: um círculo com pequenas pontas, como a hemácia que murchou. */
function crenatedPath(cx: number, cy: number, r: number, spikes: number): string {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const rr = i % 2 === 0 ? r + 6 : r - 2;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

function Tonicidade() {
  const cy = 128;
  return (
    <svg viewBox="0 0 660 280">
      {/* Hipotônica: a água entra, a célula incha */}
      <Label x={110} y={26} anchor="middle" strong>
        meio hipotônico
      </Label>
      <Label x={110} y={44} anchor="middle" muted>
        menos soluto fora
      </Label>
      <circle cx={110} cy={cy} r={52} strokeWidth={2} className="fill-danger-soft stroke-danger" />
      <Arrow x1={110} y1={58} x2={110} y2={80} className="stroke-primary fill-primary" />
      <Arrow x1={110} y1={198} x2={110} y2={176} className="stroke-primary fill-primary" />
      <Arrow x1={36} y1={cy} x2={58} y2={cy} className="stroke-primary fill-primary" />
      <Arrow x1={184} y1={cy} x2={162} y2={cy} className="stroke-primary fill-primary" />
      <Label x={110} y={226} anchor="middle">
        a água entra: incha
      </Label>
      <Label x={110} y={244} anchor="middle" muted>
        se passar do limite, lisa
      </Label>

      {/* Isotônica: forma bicôncava mantida */}
      <Label x={330} y={26} anchor="middle" strong>
        meio isotônico
      </Label>
      <Label x={330} y={44} anchor="middle" muted>
        mesma concentração efetiva
      </Label>
      <ellipse
        cx={330}
        cy={cy}
        rx={66}
        ry={32}
        strokeWidth={2}
        className="fill-danger-soft stroke-danger"
      />
      <ellipse cx={330} cy={cy} rx={28} ry={12} className="fill-surface" />
      <Arrow
        x1={256}
        y1={cy - 46}
        x2={286}
        y2={cy - 30}
        both
        className="stroke-primary fill-primary"
      />
      <Arrow
        x1={404}
        y1={cy + 46}
        x2={374}
        y2={cy + 30}
        both
        className="stroke-primary fill-primary"
      />
      <Label x={330} y={226} anchor="middle">
        entra o mesmo que sai
      </Label>
      <Label x={330} y={244} anchor="middle" muted>
        volume e forma não mudam
      </Label>

      {/* Hipertônica: a água sai, a célula murcha e fica crenada */}
      <Label x={550} y={26} anchor="middle" strong>
        meio hipertônico
      </Label>
      <Label x={550} y={44} anchor="middle" muted>
        mais soluto fora
      </Label>
      <path
        d={crenatedPath(550, cy, 38, 14)}
        strokeWidth={2}
        className="fill-danger-soft stroke-danger"
      />
      <Arrow x1={550} y1={84} x2={550} y2={62} className="stroke-primary fill-primary" />
      <Arrow x1={550} y1={172} x2={550} y2={194} className="stroke-primary fill-primary" />
      <Arrow x1={504} y1={cy} x2={482} y2={cy} className="stroke-primary fill-primary" />
      <Arrow x1={596} y1={cy} x2={618} y2={cy} className="stroke-primary fill-primary" />
      <Label x={550} y={226} anchor="middle">
        a água sai: murcha
      </Label>
      <Label x={550} y={244} anchor="middle" muted>
        contorno crenado
      </Label>

      <Label x={330} y={272} anchor="middle" muted>
        as setas são a água; o soluto que não atravessa é quem decide o sentido
      </Label>
    </svg>
  );
}

/** Um transportador visto em corte: dois lobos com a passagem entre eles. */
function Lobes({ cx, state }: { cx: number; state: "fora" | "ocluido" | "dentro" }) {
  const t = 86;
  const b = 186;
  const cls = "fill-sage-soft stroke-sage";
  if (state === "ocluido") {
    return (
      <g>
        <rect
          x={cx - 38}
          y={t}
          width={38}
          height={b - t}
          rx={8}
          strokeWidth={1.6}
          className={cls}
        />
        <rect x={cx} y={t} width={38} height={b - t} rx={8} strokeWidth={1.6} className={cls} />
        <ellipse cx={cx} cy={136} rx={10} ry={13} className="fill-surface" />
        <Particle x={cx} y={136} />
      </g>
    );
  }
  // "fora": a passagem abre para cima; "dentro": abre para baixo.
  const open = state === "fora" ? t : b;
  const shut = state === "fora" ? b : t;
  const left = `${cx - 38},${t} ${cx - 38},${b} ${cx - (shut === b ? 0 : 12)},${b} ${cx - (open === t ? 12 : 0)},${t}`;
  const right = `${cx + 38},${t} ${cx + 38},${b} ${cx + (shut === b ? 0 : 12)},${b} ${cx + (open === t ? 12 : 0)},${t}`;
  return (
    <g>
      <polygon points={left} strokeWidth={1.6} strokeLinejoin="round" className={cls} />
      <polygon points={right} strokeWidth={1.6} strokeLinejoin="round" className={cls} />
      <Particle x={cx} y={state === "fora" ? 108 : 164} />
    </g>
  );
}

function AcessoAlternado() {
  const xs = [100, 250, 400] as const;
  return (
    <svg viewBox="0 0 700 300">
      <Label x={16} y={30} muted>
        fora
      </Label>
      <Label x={16} y={238} muted>
        citosol
      </Label>
      <Band
        x0={14}
        x1={652}
        top={113}
        gaps={[
          [60, 140],
          [210, 290],
          [360, 440],
          [560, 640],
        ]}
      />
      <Lobes cx={xs[0]} state="fora" />
      <Lobes cx={xs[1]} state="ocluido" />
      <Lobes cx={xs[2]} state="dentro" />
      <Arrow x1={148} y1={66} x2={202} y2={66} both />
      <Arrow x1={298} y1={66} x2={352} y2={66} both />
      <Label x={xs[0]} y={210} anchor="middle">
        aberta para fora
      </Label>
      <Label x={xs[1]} y={210} anchor="middle">
        ocluída
      </Label>
      <Label x={xs[2]} y={210} anchor="middle">
        aberta para dentro
      </Label>
      <Label x={250} y={262} anchor="middle" strong>
        proteína transportadora
      </Label>
      <Label x={250} y={280} anchor="middle" muted>
        nunca aberta dos dois lados: liga, muda de forma, solta
      </Label>

      <line
        x1={500}
        y1={40}
        x2={500}
        y2={280}
        strokeDasharray="5 4"
        strokeWidth={1.2}
        className="stroke-line-strong"
      />

      {/* O canal: um poro contínuo, aberto dos dois lados */}
      <rect
        x={562}
        y={86}
        width={30}
        height={100}
        rx={8}
        strokeWidth={1.6}
        className="fill-primary-soft stroke-primary"
      />
      <rect
        x={608}
        y={86}
        width={30}
        height={100}
        rx={8}
        strokeWidth={1.6}
        className="fill-primary-soft stroke-primary"
      />
      {[100, 124, 148, 172].map((y) => (
        <Particle key={y} x={600} y={y} kind="k" />
      ))}
      <Arrow x1={672} y1={92} x2={672} y2={180} />
      <Label x={600} y={210} anchor="middle">
        poro aberto
      </Label>
      <Label x={600} y={262} anchor="middle" strong>
        canal
      </Label>
      <Label x={600} y={280} anchor="middle" muted>
        íons em fila, muito mais rápido
      </Label>
    </svg>
  );
}

function TransporteAcoplado() {
  const xs = [110, 330, 550] as const;
  const box = (cx: number) => (
    <rect
      x={cx - 32}
      y={86}
      width={64}
      height={78}
      rx={12}
      strokeWidth={1.6}
      className="fill-sage-soft stroke-sage"
    />
  );
  return (
    <svg viewBox="0 0 660 280">
      <Particle x={24} y={22} />
      <Label x={36} y={27} muted>
        molécula transportada
      </Label>
      <Particle x={220} y={22} kind="ion" />
      <Label x={232} y={27} muted>
        íon que fornece a energia (em geral Na⁺)
      </Label>
      <Label x={14} y={68} muted>
        fora
      </Label>
      <Label x={14} y={200} muted>
        citosol
      </Label>
      <Band
        x0={60}
        x1={646}
        top={102}
        gaps={[
          [xs[0] - 34, xs[0] + 34],
          [xs[1] - 34, xs[1] + 34],
          [xs[2] - 34, xs[2] + 34],
        ]}
      />
      {box(xs[0])}
      {box(xs[1])}
      {box(xs[2])}

      {/* Uniporte */}
      <Particle x={xs[0]} y={60} />
      <Arrow x1={xs[0]} y1={70} x2={xs[0]} y2={190} className="stroke-danger fill-danger" />

      {/* Simporte: os dois no mesmo sentido */}
      <Particle x={xs[1] - 12} y={60} />
      <Particle x={xs[1] + 12} y={60} kind="ion" />
      <Arrow
        x1={xs[1] - 12}
        y1={70}
        x2={xs[1] - 12}
        y2={190}
        className="stroke-danger fill-danger"
      />
      <Arrow
        x1={xs[1] + 12}
        y1={70}
        x2={xs[1] + 12}
        y2={190}
        className="stroke-gold-deep fill-gold-deep"
      />

      {/* Antiporte: sentidos opostos */}
      <Particle x={xs[2] - 12} y={200} />
      <Particle x={xs[2] + 12} y={60} kind="ion" />
      <Arrow
        x1={xs[2] - 12}
        y1={190}
        x2={xs[2] - 12}
        y2={70}
        className="stroke-danger fill-danger"
      />
      <Arrow
        x1={xs[2] + 12}
        y1={70}
        x2={xs[2] + 12}
        y2={190}
        className="stroke-gold-deep fill-gold-deep"
      />

      <Label x={xs[0]} y={232} anchor="middle" strong>
        uniporte
      </Label>
      <Label x={xs[0]} y={250} anchor="middle" muted>
        um soluto só
      </Label>
      <Label x={xs[1]} y={232} anchor="middle" strong>
        simporte
      </Label>
      <Label x={xs[1]} y={250} anchor="middle" muted>
        dois, no mesmo sentido
      </Label>
      <Label x={xs[2]} y={232} anchor="middle" strong>
        antiporte
      </Label>
      <Label x={xs[2]} y={250} anchor="middle" muted>
        dois, em sentidos opostos
      </Label>
    </svg>
  );
}

function CineticaTransporte() {
  const ox = 70;
  const oy = 250;
  const vmax = 140;
  const km = 60;
  const curve: string[] = [];
  for (let s = 0; s <= 430; s += 10) {
    const v = (vmax * s) / (km + s);
    curve.push(`${ox + s},${(oy - v).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 560 320">
      <line x1={ox} y1={oy} x2={530} y2={oy} strokeWidth={1.6} className="stroke-ink-muted" />
      <line x1={ox} y1={oy} x2={ox} y2={30} strokeWidth={1.6} className="stroke-ink-muted" />
      <Label x={300} y={284} anchor="middle" muted>
        concentração do soluto →
      </Label>
      <text
        x={22}
        y={150}
        fontSize={13}
        textAnchor="middle"
        transform="rotate(-90 22 150)"
        className="fill-ink-muted"
      >
        velocidade de transporte →
      </text>

      {/* Difusão simples e canal: reta */}
      <line x1={ox} y1={oy} x2={400} y2={62} strokeWidth={2.2} className="stroke-primary" />
      <Label x={408} y={58}>
        difusão simples
      </Label>
      <Label x={408} y={74} muted>
        e canal
      </Label>

      {/* Transportador: satura */}
      <polyline points={curve.join(" ")} strokeWidth={2.4} className="stroke-accent fill-none" />
      <line
        x1={ox}
        y1={oy - vmax}
        x2={510}
        y2={oy - vmax}
        strokeDasharray="5 4"
        strokeWidth={1.2}
        className="stroke-accent"
      />
      <Label x={514} y={oy - vmax + 4}>
        Vmáx
      </Label>
      <line
        x1={ox}
        y1={oy - vmax / 2}
        x2={ox + km}
        y2={oy - vmax / 2}
        strokeDasharray="4 3"
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <line
        x1={ox + km}
        y1={oy - vmax / 2}
        x2={ox + km}
        y2={oy}
        strokeDasharray="4 3"
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <Label x={ox + km + 8} y={oy - vmax / 2 + 18} muted>
        ½Vmáx
      </Label>
      <Label x={ox + km} y={oy + 18} anchor="middle" strong>
        Km
      </Label>
      <Label x={330} y={142}>
        transportadora: satura
      </Label>
      <Label x={330} y={158} muted>
        todas as proteínas ocupadas
      </Label>
    </svg>
  );
}

function BombaNaK() {
  const cx = 320;
  return (
    <svg viewBox="0 0 640 310">
      <Label x={20} y={30} strong>
        fora
      </Label>
      <Label x={20} y={50} muted>
        Na⁺ ≈ 145 mM · K⁺ ≈ 5 mM
      </Label>
      <Label x={20} y={250} strong>
        citosol
      </Label>
      <Label x={20} y={270} muted>
        Na⁺ ≈ 5–15 mM · K⁺ ≈ 140 mM
      </Label>
      <Band x0={14} x1={626} top={122} gaps={[[cx - 48, cx + 48]]} />
      <rect
        x={cx - 46}
        y={100}
        width={92}
        height={98}
        rx={16}
        strokeWidth={1.8}
        className="fill-accent-soft stroke-accent"
      />

      {/* 3 Na+ saem */}
      {[0, 1, 2].map((i) => (
        <Particle key={i} x={cx - 70 + i * 14} y={232} kind="ion" />
      ))}
      <Arrow
        x1={cx - 22}
        y1={226}
        x2={cx - 22}
        y2={74}
        className="stroke-gold-deep fill-gold-deep"
      />
      {[0, 1, 2].map((i) => (
        <Particle key={i} x={cx - 70 + i * 14} y={62} kind="ion" />
      ))}
      <Label x={cx - 84} y={92} anchor="end">
        3 Na⁺ saem
      </Label>

      {/* 2 K+ entram */}
      {[0, 1].map((i) => (
        <Particle key={i} x={cx + 50 + i * 14} y={62} kind="k" />
      ))}
      <Arrow x1={cx + 22} y1={74} x2={cx + 22} y2={226} className="stroke-sage fill-sage" />
      {[0, 1].map((i) => (
        <Particle key={i} x={cx + 50 + i * 14} y={232} kind="k" />
      ))}
      <Label x={cx + 90} y={92}>
        2 K⁺ entram
      </Label>

      {/* ATP e o aspartato fosforilado */}
      <circle cx={cx} cy={188} r={11} strokeWidth={1.4} className="fill-surface stroke-gold-deep" />
      <Label x={cx} y={193} anchor="middle" strong>
        P
      </Label>
      <Label x={cx + 92} y={214}>
        ATP → ADP: fosforila um aspartato
      </Label>
      <Label x={cx + 92} y={232} muted>
        (ATPase do tipo P)
      </Label>

      {[440, 480, 520, 560, 600].map((x) => (
        <Label key={x} x={x} y={116} anchor="middle" strong>
          +
        </Label>
      ))}
      {[440, 480, 520, 560, 600].map((x) => (
        <Label key={x} x={x} y={186} anchor="middle" strong>
          −
        </Label>
      ))}
      <Label x={320} y={298} anchor="middle" muted>
        sai uma carga positiva a mais por ciclo: a bomba é eletrogênica
      </Label>
    </svg>
  );
}

function EnterocitoGlicose() {
  return (
    <svg viewBox="0 0 700 360">
      <Label x={350} y={22} anchor="middle" strong>
        lúmen do intestino
      </Label>
      <Label x={350} y={40} anchor="middle" muted>
        glicose e Na⁺ da refeição
      </Label>

      {/* Células vizinhas e a célula do meio */}
      <rect
        x={120}
        y={86}
        width={74}
        height={210}
        className="fill-surface-sunken stroke-line-strong"
        strokeWidth={1.4}
      />
      <rect
        x={506}
        y={86}
        width={74}
        height={210}
        className="fill-surface-sunken stroke-line-strong"
        strokeWidth={1.4}
      />
      <rect
        x={200}
        y={86}
        width={300}
        height={210}
        rx={4}
        strokeWidth={1.8}
        className="fill-surface stroke-primary"
      />
      {/* Microvilos */}
      {Array.from({ length: 22 }, (_, i) => (
        <rect
          key={i}
          x={206 + i * 13.4}
          y={60}
          width={7}
          height={26}
          rx={3.5}
          className="fill-primary-soft stroke-primary"
          strokeWidth={1}
        />
      ))}
      {/* Junções oclusivas */}
      <rect x={193} y={88} width={9} height={16} className="fill-ink-muted" />
      <rect x={498} y={88} width={9} height={16} className="fill-ink-muted" />
      <Label x={620} y={98}>
        junção
      </Label>
      <Label x={620} y={114}>
        oclusiva
      </Label>
      <line x1={510} y1={96} x2={614} y2={96} strokeWidth={1} className="stroke-ink-faint" />

      {/* SGLT apical */}
      <rect
        x={262}
        y={78}
        width={44}
        height={22}
        rx={6}
        strokeWidth={1.4}
        className="fill-sage-soft stroke-sage"
      />
      <Particle x={274} y={52} />
      <Particle x={294} y={52} kind="ion" />
      <Arrow x1={278} y1={62} x2={278} y2={132} className="stroke-danger fill-danger" />
      <Arrow x1={292} y1={62} x2={292} y2={132} className="stroke-gold-deep fill-gold-deep" />
      <Label x={36} y={66}>
        simporte Na⁺-glicose
      </Label>
      <Label x={36} y={82} muted>
        (contra o gradiente
      </Label>
      <Label x={36} y={98} muted>
        da glicose)
      </Label>

      <Label x={350} y={176} anchor="middle">
        glicose alta · Na⁺ baixo
      </Label>

      {/* GLUT2 basolateral */}
      <rect
        x={256}
        y={284}
        width={44}
        height={22}
        rx={6}
        strokeWidth={1.4}
        className="fill-sage-soft stroke-sage"
      />
      <Arrow x1={278} y1={222} x2={278} y2={330} className="stroke-danger fill-danger" />
      <Label x={36} y={318}>
        GLUT2: uniporte
      </Label>
      <Label x={36} y={334} muted>
        (passivo, a favor)
      </Label>

      {/* Bomba de Na/K basolateral */}
      <rect
        x={398}
        y={282}
        width={50}
        height={26}
        rx={8}
        strokeWidth={1.4}
        className="fill-accent-soft stroke-accent"
      />
      <Arrow x1={412} y1={226} x2={412} y2={330} className="stroke-gold-deep fill-gold-deep" />
      <Arrow x1={436} y1={330} x2={436} y2={226} className="stroke-sage fill-sage" />
      <Label x={462} y={318}>
        bomba de Na⁺/K⁺
      </Label>
      <Label x={462} y={334} muted>
        mantém o Na⁺ baixo
      </Label>

      <Label x={350} y={354} anchor="middle" muted>
        líquido extracelular e sangue
      </Label>
    </svg>
  );
}

function PotencialMembrana() {
  return (
    <svg viewBox="0 0 660 300">
      <Label x={20} y={30} strong>
        fora: K⁺ ≈ 5 mM
      </Label>
      <Label x={20} y={276} strong>
        dentro: K⁺ ≈ 140 mM
      </Label>
      <Band x0={14} x1={330} top={124} gaps={[[150, 196]]} />
      {/* Canal de escape de K+ */}
      <rect
        x={150}
        y={114}
        width={18}
        height={66}
        rx={6}
        strokeWidth={1.4}
        className="fill-sage-soft stroke-sage"
      />
      <rect
        x={178}
        y={114}
        width={18}
        height={66}
        rx={6}
        strokeWidth={1.4}
        className="fill-sage-soft stroke-sage"
      />
      <Particle x={173} y={150} kind="k" />
      <Arrow x1={173} y1={136} x2={173} y2={84} className="stroke-sage fill-sage" />
      <Label x={186} y={72}>
        K⁺ sai pelo
      </Label>
      <Label x={186} y={88}>
        canal de escape
      </Label>
      {[30, 62, 94, 226, 258, 290].map((x) => (
        <Label key={x} x={x} y={116} anchor="middle" strong>
          +
        </Label>
      ))}
      {[30, 62, 94, 226, 258, 290].map((x) => (
        <Label key={x} x={x} y={198} anchor="middle" strong>
          −
        </Label>
      ))}
      <Label x={40} y={232} muted>
        cada K⁺ que sai deixa um ânion fixo para trás
      </Label>

      <line
        x1={350}
        y1={20}
        x2={350}
        y2={280}
        strokeDasharray="5 4"
        strokeWidth={1.2}
        className="stroke-line-strong"
      />
      <Label x={370} y={44} strong>
        Duas forças sobre o K⁺
      </Label>
      <Label x={370} y={66}>
        concentração: empurra para fora
      </Label>
      <Label x={370} y={86}>
        elétrica (dentro −): puxa para dentro
      </Label>
      <Label x={370} y={124} strong>
        Equilíbrio (Nernst, 37 °C)
      </Label>
      <Label x={370} y={146}>
        V(K⁺) = 61,5 · log(5/140) ≈ −89 mV
      </Label>
      <Label x={370} y={184} strong>
        Quanto precisa sair?
      </Label>
      <Label x={370} y={206}>
        ≈ 1/100.000 do K⁺ da célula:
      </Label>
      <Label x={370} y={226}>
        a concentração quase não muda
      </Label>
      <Label x={370} y={264} muted>
        repouso real: −20 a −120 mV
      </Label>
    </svg>
  );
}

function PotencialAcao() {
  const y = (v: number) => 50 + (50 - v) * 1.58;
  const d = [
    `M60 ${y(-70)}`,
    `L130 ${y(-70)}`,
    `C140 ${y(-70)}, 146 ${y(-60)}, 150 ${y(-55)}`,
    `C158 ${y(-30)}, 166 ${y(30)}, 176 ${y(40)}`,
    `C186 ${y(46)}, 196 ${y(0)}, 210 ${y(-40)}`,
    `C222 ${y(-74)}, 232 ${y(-82)}, 252 ${y(-80)}`,
    `C276 ${y(-78)}, 300 ${y(-71)}, 330 ${y(-70)}`,
    `L350 ${y(-70)}`,
  ].join(" ");
  const marker = (n: number, x: number, yy: number) => (
    <g>
      <circle cx={x} cy={yy} r={10} className="fill-gold" />
      <text
        x={x}
        y={yy + 4.5}
        fontSize={12}
        textAnchor="middle"
        className="fill-night font-semibold"
      >
        {n}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 680 320">
      <line x1={56} y1={30} x2={56} y2={y(-90)} strokeWidth={1.4} className="stroke-ink-muted" />
      <line
        x1={56}
        y1={y(0)}
        x2={350}
        y2={y(0)}
        strokeDasharray="4 3"
        strokeWidth={1}
        className="stroke-ink-faint"
      />
      <line
        x1={56}
        y1={y(-55)}
        x2={350}
        y2={y(-55)}
        strokeDasharray="4 3"
        strokeWidth={1}
        className="stroke-danger"
      />
      <Label x={50} y={y(0) + 4} anchor="end" muted>
        0
      </Label>
      <Label x={50} y={y(40) + 4} anchor="end" muted>
        +40
      </Label>
      <Label x={50} y={y(-70) + 4} anchor="end" muted>
        −70
      </Label>
      <Label x={356} y={y(-55) + 4} muted>
        limiar
      </Label>
      <text
        x={18}
        y={150}
        fontSize={13}
        textAnchor="middle"
        transform="rotate(-90 18 150)"
        className="fill-ink-muted"
      >
        potencial de membrana (mV)
      </text>
      <Label x={200} y={312} anchor="middle" muted>
        tempo (alguns milissegundos) →
      </Label>
      <path d={d} strokeWidth={2.6} className="stroke-primary fill-none" />
      {marker(1, 96, y(-70) - 18)}
      {marker(2, 146, y(-20))}
      {marker(3, 176, y(40) - 20)}
      {marker(4, 214, y(-20))}
      {marker(5, 262, y(-80) + 22)}

      <line
        x1={410}
        y1={20}
        x2={410}
        y2={300}
        strokeDasharray="5 4"
        strokeWidth={1.2}
        className="stroke-line-strong"
      />
      <Label x={426} y={40}>
        1. repouso: Na⁺ fechado
      </Label>
      <Label x={426} y={80}>
        2. passou do limiar: Na⁺
      </Label>
      <Label x={426} y={98}>
        abre e entra, mais canais abrem
      </Label>
      <Label x={426} y={138}>
        3. pico perto do equilíbrio do Na⁺
      </Label>
      <Label x={426} y={178}>
        4. Na⁺ inativa e K⁺ abre:
      </Label>
      <Label x={426} y={196}>
        o K⁺ sai e repolariza
      </Label>
      <Label x={426} y={236}>
        5. refratário: o Na⁺ inativado
      </Label>
      <Label x={426} y={254}>
        ainda não reabre
      </Label>
    </svg>
  );
}

function Endocitose() {
  const membrane = "stroke-primary fill-none";
  return (
    <svg viewBox="0 0 680 300">
      <Label x={16} y={28} muted>
        fora
      </Label>
      <Label x={16} y={236} muted>
        citosol
      </Label>

      {/* Fagocitose: pseudópodos abraçam a partícula */}
      <path
        d="M20 120 L52 120 C60 120, 62 104, 66 86 C70 64, 84 56, 92 70 C96 78, 92 96, 100 104 L140 104 C148 96, 144 78, 148 70 C156 56, 170 64, 174 86 C178 104, 180 120, 188 120 L210 120"
        strokeWidth={5}
        className={membrane}
      />
      <ellipse
        cx={120}
        cy={82}
        rx={26}
        ry={14}
        strokeWidth={1.6}
        className="fill-sage-soft stroke-sage"
      />
      <Label x={120} y={86} anchor="middle" muted>
        bactéria
      </Label>
      <circle cx={120} cy={176} r={26} strokeWidth={4} className="stroke-primary fill-surface" />
      <ellipse
        cx={120}
        cy={176}
        rx={14}
        ry={8}
        className="fill-sage-soft stroke-sage"
        strokeWidth={1.2}
      />
      <Arrow x1={120} y1={124} x2={120} y2={146} />
      <Label x={120} y={238} anchor="middle" strong>
        fagocitose
      </Label>
      <Label x={120} y={256} anchor="middle" muted>
        partícula grande; pseudópodos
      </Label>
      <Label x={120} y={274} anchor="middle" muted>
        → fagossomo
      </Label>

      {/* Pinocitose: invaginação com líquido */}
      <path
        d="M240 104 L310 104 C318 104, 316 140, 340 140 C364 140, 362 104, 370 104 L440 104"
        strokeWidth={5}
        className={membrane}
      />
      {[
        [300, 80],
        [330, 70],
        [360, 84],
        [340, 118],
        [326, 92],
      ].map(([x, yy]) => (
        <circle key={`${x}-${yy}`} cx={x} cy={yy} r={3} className="fill-accent" />
      ))}
      <circle cx={340} cy={188} r={18} strokeWidth={4} className="stroke-primary fill-surface" />
      <circle cx={334} cy={184} r={3} className="fill-accent" />
      <circle cx={346} cy={194} r={3} className="fill-accent" />
      <Arrow x1={340} y1={148} x2={340} y2={164} />
      <Label x={340} y={238} anchor="middle" strong>
        pinocitose
      </Label>
      <Label x={340} y={256} anchor="middle" muted>
        líquido e o que estiver nele
      </Label>
      <Label x={340} y={274} anchor="middle" muted>
        → vesícula pequena
      </Label>

      {/* Mediada por receptor: depressão revestida */}
      <path
        d="M470 104 L530 104 C538 104, 534 150, 560 150 C586 150, 582 104, 590 104 L660 104"
        strokeWidth={5}
        className={membrane}
      />
      <path
        d="M526 112 C532 160, 588 160, 594 112"
        strokeWidth={4}
        strokeDasharray="3 4"
        className="stroke-gold-deep fill-none"
      />
      {[536, 560, 584].map((x, i) => (
        <g key={x}>
          <line
            x1={x}
            y1={i === 1 ? 142 : 116}
            x2={x}
            y2={i === 1 ? 128 : 100}
            strokeWidth={2}
            className="stroke-sage"
          />
          <circle cx={x} cy={i === 1 ? 124 : 96} r={4} className="fill-danger" />
        </g>
      ))}
      <Label x={560} y={60} anchor="middle" muted>
        ligante preso ao receptor
      </Label>
      <Label x={560} y={190} anchor="middle" muted>
        capa de proteína
      </Label>
      <Label x={560} y={238} anchor="middle" strong>
        mediada por receptor
      </Label>
      <Label x={560} y={256} anchor="middle" muted>
        seletiva: muita molécula,
      </Label>
      <Label x={560} y={274} anchor="middle" muted>
        pouca água (ex.: transferrina)
      </Label>
    </svg>
  );
}

export function TransportDrawing({ kind }: { kind: TransportKind }) {
  switch (kind) {
    case "tonicidade":
      return <Tonicidade />;
    case "acesso-alternado":
      return <AcessoAlternado />;
    case "transporte-acoplado":
      return <TransporteAcoplado />;
    case "cinetica-transporte":
      return <CineticaTransporte />;
    case "bomba-na-k":
      return <BombaNaK />;
    case "enterocito-glicose":
      return <EnterocitoGlicose />;
    case "potencial-membrana":
      return <PotencialMembrana />;
    case "potencial-acao":
      return <PotencialAcao />;
    case "endocitose":
      return <Endocitose />;
  }
}
