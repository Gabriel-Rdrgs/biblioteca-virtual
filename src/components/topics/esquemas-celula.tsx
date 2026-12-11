import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da célula (aula de AES 1): desenhos didáticos, sem escala, só
 * com os tokens do tema. Os rótulos repetem o que a descrição em
 * domain/esquema diz; nenhum vem de figura de livro.
 */

export const CELL_KINDS = [
  "celula",
  "procarioto-eucarioto",
  "membrana",
  "via-secretora",
  "mitocondria",
  "difusao",
] as const;
export type CellKind = (typeof CELL_KINDS)[number];

export function isCellKind(kind: EsquemaKind): kind is CellKind {
  return (CELL_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/** Uma mitocôndria pequena: duas membranas e as cristas. */
function Mito({ x, y, w = 70, h = 30 }: { x: number; y: number; w?: number; h?: number }) {
  const n = Math.max(3, Math.round(w / 16));
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={h / 2}
        strokeWidth={1.6}
        className="fill-gold/25 stroke-gold-deep"
      />
      {Array.from({ length: n }, (_, i) => {
        const cx = x + ((i + 1) * w) / (n + 1);
        const top = i % 2 === 0;
        return (
          <line
            key={i}
            x1={cx}
            y1={top ? y + 3 : y + h - 3}
            x2={cx}
            y2={top ? y + h * 0.62 : y + h * 0.38}
            strokeWidth={1.4}
            className="stroke-gold-deep"
          />
        );
      })}
    </g>
  );
}

/** Cisternas do Golgi: arcos empilhados. */
function Golgi({ x, y }: { x: number; y: number }) {
  return (
    <g className="stroke-sage fill-none" strokeWidth={4} strokeLinecap="round">
      {[0, 9, 18, 27].map((d) => (
        <path key={d} d={`M${x} ${y + d} Q${x + 35} ${y + d - 12} ${x + 70} ${y + d}`} />
      ))}
      <circle cx={x + 80} cy={y - 4} r={5} strokeWidth={1.6} className="fill-sage/30" />
      <circle cx={x + 84} cy={y + 14} r={4} strokeWidth={1.6} className="fill-sage/30" />
    </g>
  );
}

/** Um fosfolipídio: cabeça polar e duas caudas apolares; `up` = caudas para cima (folheto de baixo). */
function Lipid({ x, y, up }: { x: number; y: number; up: boolean }) {
  const dir = up ? -1 : 1;
  return (
    <g>
      <line
        x1={x - 3}
        y1={y}
        x2={x - 3}
        y2={y + dir * 48}
        strokeWidth={1.6}
        className="stroke-ink-faint"
      />
      <line
        x1={x + 3}
        y1={y}
        x2={x + 3}
        y2={y + dir * 48}
        strokeWidth={1.6}
        className="stroke-ink-faint"
      />
      <circle cx={x} cy={y} r={6} className="fill-primary-soft stroke-primary" strokeWidth={1.4} />
    </g>
  );
}

/* ------------------------------------------------------------ esquemas */

function Celula() {
  return (
    <svg viewBox="0 0 560 360">
      {/* Membrana plasmática */}
      <ellipse
        cx={250}
        cy={180}
        rx={225}
        ry={160}
        strokeWidth={3}
        className="fill-surface stroke-primary"
      />
      {/* Citoesqueleto: filamentos finos junto da membrana */}
      <g className="stroke-ink-faint" strokeWidth={1} fill="none" strokeDasharray="3 3">
        <path d="M60 120 Q140 60 250 50" />
        <path d="M70 250 Q150 320 260 320" />
        <path d="M380 70 Q450 120 460 190" />
      </g>
      {/* Núcleo: envoltório duplo com poros */}
      <circle
        cx={220}
        cy={180}
        r={62}
        strokeWidth={2}
        className="fill-primary-soft stroke-primary"
      />
      <circle cx={220} cy={180} r={56} strokeWidth={1.5} className="stroke-primary fill-none" />
      {[30, 110, 200, 290].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <rect
            key={a}
            x={220 + 59 * Math.cos(r) - 3}
            y={180 + 59 * Math.sin(r) - 3}
            width={6}
            height={6}
            className="fill-surface"
          />
        );
      })}
      <circle cx={232} cy={172} r={17} className="fill-primary/40" />
      {/* RER: cisternas com ribossomos, saindo do envoltório */}
      <g className="stroke-accent fill-none" strokeWidth={3}>
        <path d="M285 150 Q320 135 350 150" />
        <path d="M288 168 Q325 155 360 170" />
        <path d="M286 186 Q322 176 355 190" />
      </g>
      <g className="fill-accent">
        {[295, 310, 325, 340].map((cx) => (
          <circle key={cx} cx={cx} cy={cx === 295 ? 141 : 140 + (cx - 295) / 6} r={2.2} />
        ))}
        {[300, 318, 336, 352].map((cx) => (
          <circle key={cx} cx={cx} cy={158 + (cx - 300) / 10} r={2.2} />
        ))}
      </g>
      {/* REL: túbulos sem ribossomos */}
      <path
        d="M360 230 q15 -12 30 0 t30 0 t30 0"
        strokeWidth={3}
        className="stroke-accent/60 fill-none"
      />
      <Golgi x={130} y={270} />
      <Mito x={350} y={95} />
      <Mito x={80} y={150} w={60} h={26} />
      {/* Lisossomo e peroxissomo: uma membrana */}
      <circle
        cx={400}
        cy={280}
        r={16}
        strokeWidth={1.6}
        className="fill-danger-soft stroke-danger"
      />
      <circle cx={130} cy={90} r={13} strokeWidth={1.6} className="fill-sage-soft stroke-sage" />
      <rect x={124} y={84} width={12} height={12} className="fill-sage/60" />
      {/* Ribossomos livres */}
      <g className="fill-ink-muted">
        <circle cx={300} cy={270} r={2.2} />
        <circle cx={308} cy={275} r={2.2} />
        <circle cx={316} cy={270} r={2.2} />
      </g>
      {/* Rótulos (à direita e embaixo, com setas curtas) */}
      <Label x={220} y={252} anchor="middle" muted>
        núcleo
      </Label>
      <Label x={232} y={200} anchor="middle" muted>
        nucléolo
      </Label>
      <Label x={364} y={145} strong>
        RER
      </Label>
      <Label x={455} y={234}>
        REL
      </Label>
      <Label x={165} y={325} anchor="middle">
        Golgi
      </Label>
      <Label x={386} y={88}>
        mitocôndria
      </Label>
      <Label x={420} y={300}>
        lisossomo
      </Label>
      <Label x={100} y={70} anchor="middle">
        peroxissomo
      </Label>
      <Label x={300} y={290} anchor="middle" muted>
        ribossomos livres
      </Label>
      <Label x={250} y={42} anchor="middle" muted>
        citoesqueleto
      </Label>
      <Label x={556} y={186} anchor="end" muted>
        membrana
      </Label>
      <Arrow x1={494} y1={182} x2={478} y2={182} />
    </svg>
  );
}

function ProEu() {
  return (
    <svg viewBox="0 0 560 300">
      {/* Procarioto: pequeno, com parede */}
      <rect
        x={30}
        y={110}
        width={130}
        height={60}
        rx={30}
        strokeWidth={4}
        className="stroke-line-strong fill-none"
      />
      <rect
        x={35}
        y={115}
        width={120}
        height={50}
        rx={25}
        strokeWidth={2}
        className="fill-surface stroke-primary"
      />
      <ellipse
        cx={95}
        cy={140}
        rx={30}
        ry={14}
        strokeWidth={1.8}
        className="stroke-primary fill-none"
        strokeDasharray="4 3"
      />
      <g className="fill-ink-muted">
        {[50, 60, 130, 140, 70, 125].map((cx, i) => (
          <circle key={i} cx={cx} cy={i % 2 ? 155 : 125} r={2} />
        ))}
      </g>
      <Label x={95} y={92} anchor="middle" strong>
        procariótica
      </Label>
      <Label x={95} y={196} anchor="middle" muted>
        parede · nucleoide
      </Label>
      <Label x={95} y={214} anchor="middle" muted>
        DNA circular, sem histonas
      </Label>
      <Label x={95} y={232} anchor="middle" muted>
        ribossomos 70S
      </Label>
      <Label x={95} y={250} anchor="middle" muted>
        sem organelas membranosas
      </Label>
      {/* Eucarioto: muito maior */}
      <ellipse
        cx={390}
        cy={140}
        rx={150}
        ry={105}
        strokeWidth={2.5}
        className="fill-surface stroke-primary"
      />
      <circle
        cx={360}
        cy={140}
        r={38}
        strokeWidth={2}
        className="fill-primary-soft stroke-primary"
      />
      <circle cx={360} cy={140} r={33} strokeWidth={1.2} className="stroke-primary fill-none" />
      <Mito x={430} y={90} w={60} h={24} />
      <Golgi x={410} y={170} />
      <circle
        cx={300}
        cy={200}
        r={11}
        strokeWidth={1.6}
        className="fill-danger-soft stroke-danger"
      />
      <path d="M300 80 Q330 70 350 90" strokeWidth={3} className="stroke-accent fill-none" />
      <Label x={390} y={22} anchor="middle" strong>
        eucariótica
      </Label>
      <Label x={360} y={144} anchor="middle" muted>
        núcleo
      </Label>
      <Label x={390} y={266} anchor="middle" muted>
        núcleo com envoltório · DNA linear com histonas
      </Label>
      <Label x={390} y={284} anchor="middle" muted>
        ribossomos 80S · organelas de membrana · citoesqueleto
      </Label>
    </svg>
  );
}

function Membrana() {
  const xs = Array.from({ length: 22 }, (_, i) => 30 + i * 22);
  const inProtein = (x: number) => (x > 200 && x < 260) || (x > 390 && x < 420);
  const raft = (x: number) => x >= 80 && x <= 150;
  return (
    <svg viewBox="0 0 560 330">
      <Label x={20} y={28} muted>
        meio extracelular (aquoso)
      </Label>
      <Label x={20} y={318} muted>
        citosol (aquoso)
      </Label>
      {/* Balsa lipídica: lâmina externa mais espessa */}
      <rect x={72} y={92} width={88} height={52} rx={8} className="fill-gold/20" />
      {xs
        .filter((x) => !inProtein(x))
        .map((x) => (
          <g key={x}>
            <Lipid x={x} y={raft(x) ? 100 : 110} up={false} />
            <Lipid x={x} y={220} up />
          </g>
        ))}
      {/* Colesterol entre as caudas */}
      {[63, 173, 327, 459].map((x) => (
        <rect key={x} x={x - 3} y={120} width={6} height={26} rx={3} className="fill-gold-deep" />
      ))}
      {/* Proteína integral transmembrana */}
      <rect
        x={202}
        y={82}
        width={58}
        height={170}
        rx={24}
        strokeWidth={2}
        className="fill-sage-soft stroke-sage"
      />
      {/* Proteína ancorada na lâmina interna e periférica */}
      <rect
        x={390}
        y={95}
        width={32}
        height={140}
        rx={14}
        strokeWidth={2}
        className="fill-sage-soft stroke-sage"
      />
      <ellipse
        cx={300}
        cy={248}
        rx={26}
        ry={13}
        strokeWidth={2}
        className="fill-accent-soft stroke-accent"
      />
      {/* Glicocálice: cadeias de açúcar só na face externa */}
      <g className="stroke-danger fill-none" strokeWidth={2}>
        <path d="M231 82 l-8 -14 l10 -10 l-6 -14" />
        <path d="M406 95 l6 -14 l-8 -10 l6 -12" />
        <path d="M339 100 l-6 -14 l8 -10" />
      </g>
      <Label x={130} y={66} anchor="middle">
        balsa lipídica
      </Label>
      <Label x={290} y={46} anchor="middle" strong>
        glicocálice (só fora)
      </Label>
      <Label x={231} y={282} anchor="middle">
        integral (transmembrana)
      </Label>
      <Label x={330} y={272}>
        periférica
      </Label>
      <Label x={500} y={66} anchor="middle">
        colesterol
      </Label>
      <Arrow x1={490} y1={72} x2={464} y2={118} />
      <Label x={540} y={300} anchor="end" muted>
        cabeças polares fora, caudas apolares no meio
      </Label>
    </svg>
  );
}

function ViaSecretora() {
  const box = (x: number, y: number, w: number, text: string, cls: string) => (
    <g>
      <rect x={x} y={y} width={w} height={40} rx={10} strokeWidth={2} className={cls} />
      <Label x={x + w / 2} y={y + 25} anchor="middle" strong>
        {text}
      </Label>
    </g>
  );
  return (
    <svg viewBox="0 0 560 300">
      {box(10, 130, 120, "RER", "fill-accent-soft stroke-accent")}
      <Label x={70} y={190} anchor="middle" muted>
        sequência sinal
      </Label>
      <Label x={70} y={206} anchor="middle" muted>
        início da glicosilação
      </Label>
      <Arrow x1={132} y1={150} x2={178} y2={150} />
      {box(180, 130, 140, "Golgi cis → trans", "fill-sage-soft stroke-sage")}
      <Arrow x1={322} y1={140} x2={380} y2={60} />
      <Arrow x1={322} y1={150} x2={380} y2={150} />
      <Arrow x1={322} y1={160} x2={380} y2={240} />
      {box(382, 38, 170, "vesícula de secreção", "fill-surface stroke-line-strong")}
      <Label x={467} y={100} anchor="middle" muted>
        exocitose
      </Label>
      {box(382, 130, 170, "membrana plasmática", "fill-primary-soft stroke-primary")}
      {box(382, 220, 170, "lisossomo", "fill-danger-soft stroke-danger")}
      <Label x={467} y={282} anchor="middle" muted>
        marca: manose-6-fosfato
      </Label>
    </svg>
  );
}

function Mitocondria() {
  return (
    <svg viewBox="0 0 560 280">
      <rect
        x={30}
        y={60}
        width={330}
        height={150}
        rx={75}
        strokeWidth={3}
        className="fill-gold/15 stroke-gold-deep"
      />
      <rect
        x={42}
        y={72}
        width={306}
        height={126}
        rx={63}
        strokeWidth={2}
        className="fill-gold/30 stroke-gold-deep"
      />
      {[90, 140, 190, 240, 290].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1={i % 2 ? 198 : 72}
          x2={x}
          y2={i % 2 ? 120 : 150}
          strokeWidth={6}
          strokeLinecap="round"
          className="stroke-gold-deep"
        />
      ))}
      {/* DNA circular e ribossomos na matriz */}
      <circle cx={165} cy={170} r={11} strokeWidth={1.8} className="stroke-primary fill-none" />
      <circle cx={265} cy={100} r={9} strokeWidth={1.8} className="stroke-primary fill-none" />
      <g className="fill-ink-muted">
        <circle cx={115} cy={105} r={2.4} />
        <circle cx={215} cy={175} r={2.4} />
        <circle cx={320} cy={150} r={2.4} />
      </g>
      <Label x={30} y={40}>
        membrana externa (lisa)
      </Label>
      <Label x={30} y={240}>
        membrana interna em cristas
      </Label>
      <Label x={165} y={262} anchor="middle" muted>
        matriz: DNA circular, ribossomos próprios
      </Label>
      {/* Herança materna */}
      <ellipse
        cx={460}
        cy={110}
        rx={52}
        ry={52}
        strokeWidth={2}
        className="fill-surface stroke-primary"
      />
      <Mito x={432} y={92} w={36} h={16} />
      <Mito x={446} y={124} w={36} h={16} />
      <Label x={460} y={186} anchor="middle" strong>
        óvulo
      </Label>
      <Label x={460} y={206} anchor="middle" muted>
        as mitocôndrias do
      </Label>
      <Label x={460} y={222} anchor="middle" muted>
        zigoto vêm daqui
      </Label>
    </svg>
  );
}

function Difusao() {
  const lanes = [
    { x: 80, label: "apolar", sub: "fármaco lipossolúvel", through: true },
    { x: 210, label: "água, ureia", sub: "por proteínas", through: true },
    { x: 340, label: "íon", sub: "só por canal", through: false },
    { x: 470, label: "polar grande", sub: "só por transportador", through: false },
  ];
  return (
    <svg viewBox="0 0 560 300">
      <rect x={10} y={120} width={540} height={60} rx={6} className="fill-gold/20" />
      <line
        x1={10}
        y1={120}
        x2={550}
        y2={120}
        strokeWidth={6}
        strokeDasharray="2 6"
        className="stroke-primary"
      />
      <line
        x1={10}
        y1={180}
        x2={550}
        y2={180}
        strokeWidth={6}
        strokeDasharray="2 6"
        className="stroke-primary"
      />
      <Label x={550} y={206} anchor="end" muted>
        bicamada
      </Label>
      {/* Proteínas para as três últimas */}
      {[210, 340, 470].map((x) => (
        <rect
          key={x}
          x={x - 14}
          y={112}
          width={28}
          height={76}
          rx={10}
          strokeWidth={2}
          className="fill-sage-soft stroke-sage"
        />
      ))}
      {lanes.map((l) => (
        <g key={l.x}>
          <Label x={l.x} y={30} anchor="middle" strong>
            {l.label}
          </Label>
          <Label x={l.x} y={48} anchor="middle" muted>
            {l.sub}
          </Label>
          <circle cx={l.x} cy={78} r={8} className={l.through ? "fill-gold-deep" : "fill-danger"} />
          <Arrow
            x1={l.x}
            y1={90}
            x2={l.x}
            y2={230}
            className={l.through ? "stroke-ink-muted fill-ink-muted" : "stroke-sage fill-sage"}
          />
        </g>
      ))}
      <Label x={80} y={262} anchor="middle" muted>
        atravessa sozinho,
      </Label>
      <Label x={80} y={278} anchor="middle" muted>
        a favor do gradiente
      </Label>
      <Label x={340} y={262} anchor="middle" muted>
        sem a proteína, a bicamada barra
      </Label>
    </svg>
  );
}

export function CellDrawing({ kind }: { kind: CellKind }) {
  switch (kind) {
    case "celula":
      return <Celula />;
    case "procarioto-eucarioto":
      return <ProEu />;
    case "membrana":
      return <Membrana />;
    case "via-secretora":
      return <ViaSecretora />;
    case "mitocondria":
      return <Mitocondria />;
    case "difusao":
      return <Difusao />;
  }
}
