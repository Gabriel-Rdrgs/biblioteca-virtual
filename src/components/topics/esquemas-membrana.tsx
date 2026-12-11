import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de membrana plasmática (AES 1): desenhos didáticos, sem
 * escala, só com os tokens do tema. Os rótulos repetem a descrição de
 * domain/esquema; nenhum desenho vem de figura de livro.
 */

export const MEMBRANE_KINDS = [
  "micela-bicamada",
  "lipidio-movimentos",
  "proteinas-membrana",
  "hemacia-espectrina",
] as const;
export type MembraneKind = (typeof MEMBRANE_KINDS)[number];

export function isMembraneKind(kind: EsquemaKind): kind is MembraneKind {
  return (MEMBRANE_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/**
 * Um lipídeo anfifílico: cabeça polar (círculo) e caudas apolares. `angle` é
 * a direção das caudas, em graus (90 = para baixo, como no SVG).
 */
function Amphi({
  x,
  y,
  angle,
  tails = 2,
  len = 30,
  r = 5.5,
  headClass = "fill-primary-soft stroke-primary",
}: {
  x: number;
  y: number;
  angle: number;
  tails?: 1 | 2;
  len?: number;
  r?: number;
  headClass?: string;
}) {
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  // As duas caudas correm paralelas, afastadas 3 px de cada lado do eixo.
  const offsets = tails === 2 ? [-2.6, 2.6] : [0];
  return (
    <g>
      {offsets.map((o) => {
        const ox = -dy * o;
        const oy = dx * o;
        return (
          <line
            key={o}
            x1={x + ox + dx * r}
            y1={y + oy + dy * r}
            x2={x + ox + dx * (r + len)}
            y2={y + oy + dy * (r + len)}
            strokeWidth={1.5}
            className="stroke-ink-faint"
          />
        );
      })}
      <circle cx={x} cy={y} r={r} strokeWidth={1.3} className={headClass} />
    </g>
  );
}

/** Uma bicamada reta entre x0 e x1: folheto de cima (cabeças para cima) e de baixo. */
function Bilayer({
  x0,
  x1,
  top,
  step = 16,
  len = 26,
  skip = () => false,
}: {
  x0: number;
  x1: number;
  top: number;
  step?: number;
  len?: number;
  skip?: (x: number) => boolean;
}) {
  const xs: number[] = [];
  for (let x = x0; x <= x1; x += step) if (!skip(x)) xs.push(x);
  const bottom = top + 2 * (len + 5.5) + 6;
  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <Amphi x={x} y={top} angle={90} len={len} />
          <Amphi x={x} y={bottom} angle={-90} len={len} />
        </g>
      ))}
    </g>
  );
}

/** Um anel de lipídeos com as caudas para o centro (micela) ou para fora. */
function Ring({
  cx,
  cy,
  r,
  n,
  inward,
  tails,
  len,
}: {
  cx: number;
  cy: number;
  r: number;
  n: number;
  inward: boolean;
  tails: 1 | 2;
  len: number;
}) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = (i / n) * 360;
        const rad = (t * Math.PI) / 180;
        return (
          <Amphi
            key={i}
            x={cx + r * Math.cos(rad)}
            y={cy + r * Math.sin(rad)}
            angle={inward ? t + 180 : t}
            tails={tails}
            len={len}
            r={4.5}
          />
        );
      })}
    </g>
  );
}

/* ------------------------------------------------------------ esquemas */

function MicelaBicamada() {
  return (
    <svg viewBox="0 0 640 300">
      <Label x={20} y={24} muted>
        água dos dois lados
      </Label>

      {/* 1. Micela: cone (uma cauda), caudas no centro */}
      <Ring cx={105} cy={150} r={46} n={16} inward tails={1} len={32} />
      <Label x={105} y={226} anchor="middle" strong>
        micela
      </Label>
      <Label x={105} y={244} anchor="middle" muted>
        molécula em cone
      </Label>
      <Label x={105} y={260} anchor="middle" muted>
        (uma cauda)
      </Label>

      {/* 2. Bicamada aberta: bordas expostas */}
      <Bilayer x0={222} x1={366} top={112} />
      <ellipse
        cx={216}
        cy={150}
        rx={10}
        ry={20}
        strokeDasharray="4 3"
        strokeWidth={1.6}
        className="stroke-danger fill-none"
      />
      <ellipse
        cx={372}
        cy={150}
        rx={10}
        ry={20}
        strokeDasharray="4 3"
        strokeWidth={1.6}
        className="stroke-danger fill-none"
      />
      <Label x={294} y={226} anchor="middle" strong>
        bicamada aberta
      </Label>
      <Label x={294} y={244} anchor="middle" muted>
        molécula em cilindro (duas caudas)
      </Label>
      <Label x={294} y={84} anchor="middle" muted>
        borda exposta à água: desfavorável
      </Label>
      <Arrow x1={392} y1={150} x2={432} y2={150} />

      {/* 3. Vesícula: a bicamada fechada */}
      <Ring cx={530} cy={150} r={78} n={34} inward tails={2} len={20} />
      <Ring cx={530} cy={150} r={30} n={14} inward={false} tails={2} len={20} />
      <Label x={530} y={154} anchor="middle" muted>
        água
      </Label>
      <Label x={530} y={260} anchor="middle" strong>
        vesícula (lipossomo)
      </Label>
      <Label x={530} y={278} anchor="middle" muted>
        compartimento selado
      </Label>
    </svg>
  );
}

function LipidioMovimentos() {
  const top = 96;
  return (
    <svg viewBox="0 0 620 376">
      <Label x={20} y={22} muted>
        fora da célula
      </Label>
      <Label x={20} y={208} muted>
        citosol
      </Label>
      <Bilayer x0={40} x1={580} top={top} step={18} skip={(x) => x === 274 || x === 292} />

      {/* Difusão lateral */}
      <Arrow x1={70} y1={78} x2={140} y2={78} both />
      <Label x={105} y={62} anchor="middle">
        difusão lateral (rápida)
      </Label>

      {/* Rotação */}
      <path
        d="M212 76 a14 6 0 1 0 0.1 0"
        strokeWidth={1.6}
        className="stroke-ink-muted fill-none"
      />
      <Label x={212} y={62} anchor="middle">
        rotação
      </Label>

      {/* Flip-flop: o lipídeo que troca de folheto */}
      <Amphi x={283} y={top} angle={90} len={26} headClass="fill-accent-soft stroke-accent" />
      <path
        d="M292 96 C 318 116, 318 146, 292 166"
        strokeWidth={1.8}
        strokeDasharray="4 3"
        className="stroke-accent fill-none"
      />
      <Label x={300} y={192} anchor="middle">
        flip-flop (raro sem enzima)
      </Label>

      {/* Flexão das caudas */}
      <path
        d="M472 104 q6 12 -2 22 q-6 8 2 14"
        strokeWidth={1.6}
        className="stroke-sage fill-none"
      />
      <Label x={500} y={62} anchor="middle">
        flexão das caudas
      </Label>

      {/* As três enzimas */}
      <g>
        {[
          { x: 40, t: "flipase", a: "fora → dentro", b: "PS e PE · gasta ATP" },
          { x: 240, t: "flopase", a: "dentro → fora", b: "gasta ATP" },
          { x: 440, t: "scramblase", a: "nos dois sentidos", b: "sem ATP · ativada por Ca²⁺" },
        ].map((e) => (
          <g key={e.t}>
            <rect
              x={e.x}
              y={236}
              width={160}
              height={104}
              rx={10}
              strokeWidth={1.4}
              className="fill-surface-sunken stroke-line"
            />
            <Label x={e.x + 80} y={262} anchor="middle" strong>
              {e.t}
            </Label>
            <Label x={e.x + 80} y={288} anchor="middle">
              {e.a}
            </Label>
            <Label x={e.x + 80} y={312} anchor="middle" muted>
              {e.b}
            </Label>
          </g>
        ))}
      </g>
      <Label x={310} y={364} anchor="middle" muted>
        a assimetria se mantém porque o flip-flop só é rápido com enzima
      </Label>
    </svg>
  );
}

function ProteinasMembrana() {
  const top = 110;
  const bottom = top + 2 * (24 + 5.5) + 6;
  // Lugares ocupados pelas proteínas (sem lipídeo ali).
  const busy = (x: number) =>
    (x > 44 && x < 76) || (x > 112 && x < 196) || (x > 228 && x < 290) || (x > 446 && x < 474);
  return (
    <svg viewBox="0 0 640 340">
      <Label x={20} y={26} muted>
        fora da célula
      </Label>
      <Label x={20} y={328} muted>
        citosol
      </Label>
      <Bilayer x0={20} x1={480} top={top} step={16} len={24} skip={busy} />

      {/* 1. Passagem única: uma hélice */}
      <rect
        x={50}
        y={88}
        width={20}
        height={112}
        rx={9}
        strokeWidth={1.8}
        className="fill-sage-soft stroke-sage"
      />
      <path d="M60 88 l-6 -12 l8 -8 l-5 -12" strokeWidth={2} className="stroke-danger fill-none" />
      <Label x={60} y={226} anchor="middle">
        1
      </Label>

      {/* 2. Passagem múltipla: várias hélices */}
      {[118, 140, 162, 184].map((x) => (
        <rect
          key={x}
          x={x - 8}
          y={92}
          width={16}
          height={104}
          rx={7}
          strokeWidth={1.6}
          className="fill-sage-soft stroke-sage"
        />
      ))}
      <Label x={152} y={226} anchor="middle">
        2
      </Label>

      {/* 3. Barril β */}
      <rect
        x={234}
        y={98}
        width={50}
        height={92}
        rx={6}
        strokeWidth={1.8}
        className="fill-gold/20 stroke-gold-deep"
      />
      {[244, 254, 264, 274].map((x) => (
        <line
          key={x}
          x1={x}
          y1={102}
          x2={x}
          y2={186}
          strokeWidth={1.4}
          className="stroke-gold-deep"
        />
      ))}
      <Label x={259} y={226} anchor="middle">
        3
      </Label>

      {/* 4. Hélice anfifílica na face citosólica */}
      <ellipse
        cx={340}
        cy={bottom + 30}
        rx={26}
        ry={16}
        strokeWidth={1.8}
        className="fill-sage-soft stroke-sage"
      />
      <rect
        x={326}
        y={bottom - 6}
        width={28}
        height={10}
        rx={5}
        strokeWidth={1.4}
        className="fill-sage stroke-sage"
      />
      <Label x={340} y={bottom + 66} anchor="middle">
        4
      </Label>

      {/* 5. Lipídeo ligado à proteína, na face citosólica */}
      <ellipse
        cx={410}
        cy={bottom + 32}
        rx={24}
        ry={15}
        strokeWidth={1.8}
        className="fill-sage-soft stroke-sage"
      />
      <line
        x1={410}
        y1={bottom + 17}
        x2={410}
        y2={bottom - 22}
        strokeWidth={2.4}
        className="stroke-gold-deep"
      />
      <Label x={410} y={bottom + 66} anchor="middle">
        5
      </Label>

      {/* 6. Âncora de GPI, na face externa */}
      <ellipse
        cx={460}
        cy={48}
        rx={24}
        ry={15}
        strokeWidth={1.8}
        className="fill-sage-soft stroke-sage"
      />
      <path
        d="M460 63 l-5 10 l7 8 l-4 10 l2 10"
        strokeWidth={2}
        className="stroke-danger fill-none"
      />
      <line x1={460} y1={101} x2={460} y2={136} strokeWidth={2.4} className="stroke-gold-deep" />
      <Label x={490} y={52}>
        6
      </Label>

      {/* Periférica: presa só a outra proteína */}
      <ellipse
        cx={152}
        cy={bottom + 36}
        rx={30}
        ry={14}
        strokeWidth={1.8}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={152} y={bottom + 66} anchor="middle">
        periférica
      </Label>

      {/* Legenda */}
      <g>
        <Label x={500} y={110}>
          1 passagem única
        </Label>
        <Label x={500} y={128}>
          2 passagem múltipla
        </Label>
        <Label x={500} y={146}>
          3 barril β (porina)
        </Label>
        <Label x={500} y={164}>
          4 hélice anfifílica
        </Label>
        <Label x={500} y={182}>
          5 lipídeo ligado
        </Label>
        <Label x={500} y={200}>
          6 âncora de GPI
        </Label>
      </g>
      <Label x={330} y={26} anchor="middle" strong>
        açúcares só na face externa
      </Label>
    </svg>
  );
}

function HemaciaEspectrina() {
  // Nós da malha (complexos juncionais) numa grade hexagonal simples.
  const nodes: [number, number][] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      nodes.push([300 + col * 80 + (row % 2) * 40, 90 + row * 80]);
    }
  }
  const near = (a: [number, number], b: [number, number]) =>
    Math.hypot(a[0] - b[0], a[1] - b[1]) < 95;
  const links: [[number, number], [number, number]][] = [];
  nodes.forEach((a, i) =>
    nodes.slice(i + 1).forEach((b) => {
      if (near(a, b)) links.push([a, b]);
    }),
  );
  return (
    <svg viewBox="0 0 640 330">
      {/* Hemácia bicôncava, de perfil */}
      <path
        d="M40 150 C 40 100, 120 100, 130 130 C 140 150, 170 150, 180 130 C 190 100, 270 100, 270 150 C 270 200, 190 200, 180 170 C 170 150, 140 150, 130 170 C 120 200, 40 200, 40 150 Z"
        strokeWidth={2}
        className="fill-danger-soft stroke-danger"
      />
      <Label x={155} y={232} anchor="middle" strong>
        hemácia bicôncava
      </Label>
      <Label x={155} y={250} anchor="middle" muted>
        sem núcleo nem organelas
      </Label>

      {/* Malha de espectrina */}
      {links.map(([a, b], i) => (
        <path
          key={i}
          d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2 + 8} ${(a[1] + b[1]) / 2 - 8} ${b[0]} ${b[1]}`}
          strokeWidth={2}
          className="stroke-sage fill-none"
        />
      ))}
      {nodes.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 7}
          y={y - 5}
          width={14}
          height={10}
          rx={3}
          className="fill-gold-deep"
        />
      ))}
      {/* Anquirina → banda 3; banda 4.1 → glicoforina */}
      <circle cx={340} cy={130} r={7} className="fill-accent stroke-accent" />
      <circle cx={420} cy={210} r={7} className="fill-primary stroke-primary" />

      <Label x={155} y={306} anchor="middle" muted>
        à direita: face citosólica, vista de dentro
      </Label>
      <Label x={600} y={60} anchor="end">
        espectrina (α e β)
      </Label>
      <rect x={452} y={296} width={14} height={10} rx={3} className="fill-gold-deep" />
      <Label x={472} y={306}>
        nó: actina curta + banda 4.1
      </Label>
      <Label x={300} y={38} anchor="middle">
        anquirina → banda 3 (Cl⁻/HCO₃⁻)
      </Label>
      <Arrow x1={320} y1={46} x2={338} y2={120} />
      <Label x={330} y={276} anchor="middle">
        banda 4.1 → glicoforina
      </Label>
      <Arrow x1={360} y1={264} x2={414} y2={218} />
    </svg>
  );
}

export function MembraneDrawing({ kind }: { kind: MembraneKind }) {
  switch (kind) {
    case "micela-bicamada":
      return <MicelaBicamada />;
    case "lipidio-movimentos":
      return <LipidioMovimentos />;
    case "proteinas-membrana":
      return <ProteinasMembrana />;
    case "hemacia-espectrina":
      return <HemaciaEspectrina />;
  }
}
