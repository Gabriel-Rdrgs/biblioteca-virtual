import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de núcleo (AES 1): o núcleo interfásico, o complexo de
 * poro, o transporte com a Ran, o nucleossomo, os níveis de compactação, a
 * eucromatina e a heterocromatina, o nucléolo, o cromossomo metafásico e a
 * desmontagem do envoltório na mitose. Desenhos didáticos, sem escala, só
 * com os tokens do tema; nenhum vem de figura de livro.
 */

export const NUCLEUS_KINDS = [
  "nucleo-interfasico",
  "complexo-poro",
  "transporte-nuclear",
  "nucleossomo",
  "compactacao-cromatina",
  "eucromatina-heterocromatina",
  "nucleolo-ribossomos",
  "cromossomo-metafasico",
  "envoltorio-mitose",
] as const;
export type NucleusKind = (typeof NUCLEUS_KINDS)[number];

export function isNucleusKind(kind: EsquemaKind): kind is NucleusKind {
  return (NUCLEUS_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/** Um nucleossomo visto de lado: cilindro de histonas com o DNA enrolado. */
function Conta({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} strokeWidth={1.2} className="fill-gold/25 stroke-gold-deep" />
      <path
        d={`M${x - r - 2} ${y - 3} q${r + 2} ${-r} ${2 * r + 4} 0 M${x - r - 2} ${y + 3} q${r + 2} ${r} ${2 * r + 4} 0`}
        fill="none"
        strokeWidth={1.6}
        className="stroke-primary"
      />
    </g>
  );
}

/** Um carregador (importina ou exportina) com sua carga e, se houver, a Ran. */
function Carregador({
  x,
  y,
  carga,
  ran,
  nome,
}: {
  x: number;
  y: number;
  carga: boolean;
  ran?: "GTP" | "GDP";
  nome: string;
}) {
  return (
    <g>
      <path
        d={`M${x - 16} ${y + 10} q0 -22 16 -22 q16 0 16 22 Z`}
        strokeWidth={1.4}
        className="fill-accent-soft stroke-accent"
      />
      <text x={x} y={y + 24} textAnchor="middle" fontSize={11} className="fill-ink-muted">
        {nome}
      </text>
      {carga ? (
        <rect
          x={x - 8}
          y={y - 30}
          width={16}
          height={16}
          rx={3}
          strokeWidth={1.2}
          className="fill-sage-soft stroke-sage"
        />
      ) : null}
      {ran ? (
        <g>
          <circle
            cx={x + 22}
            cy={y - 8}
            r={9}
            strokeWidth={1.2}
            className={
              ran === "GTP" ? "fill-danger-soft stroke-danger" : "fill-surface stroke-danger"
            }
          />
          <text x={x + 22} y={y - 4} textAnchor="middle" fontSize={9} className="fill-ink">
            {ran === "GTP" ? "T" : "D"}
          </text>
        </g>
      ) : null}
    </g>
  );
}

/* ---------------------------------------- 1. o núcleo interfásico */

function NucleoInterfasico() {
  const cx = 250;
  const cy = 180;
  return (
    <svg viewBox="0 0 680 360">
      {/* RER contínuo com a membrana externa */}
      <path
        d={`M${cx + 150} ${cy - 60} q50 -10 70 -40 q10 -16 40 -16`}
        fill="none"
        strokeWidth={9}
        className="stroke-primary-soft"
      />
      {/* membrana externa e interna */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={165}
        ry={135}
        strokeWidth={2}
        className="fill-primary-soft stroke-primary"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={153}
        ry={123}
        strokeWidth={2}
        className="fill-surface stroke-primary"
      />
      {/* lâmina */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={147}
        ry={117}
        fill="none"
        strokeWidth={2}
        strokeDasharray="5 3"
        className="stroke-accent"
      />
      {/* poros */}
      {[0.4, 1.3, 2.2, 3.4, 4.3, 5.3].map((a) => (
        <rect
          key={a}
          x={cx + 159 * Math.cos(a) - 5}
          y={cy + 129 * Math.sin(a) - 5}
          width={10}
          height={10}
          className="fill-surface stroke-ink"
          strokeWidth={1}
        />
      ))}
      {/* ribossomos na membrana externa */}
      {[3.7, 3.85, 4.0, 4.6, 4.75, 2.6, 2.75].map((a) => (
        <circle
          key={a}
          cx={cx + 170 * Math.cos(a)}
          cy={cy + 140 * Math.sin(a)}
          r={3}
          className="fill-ink"
        />
      ))}
      {/* heterocromatina na periferia */}
      {[0.9, 1.8, 2.8, 3.9, 5.0, 5.8].map((a) => (
        <ellipse
          key={a}
          cx={cx + 128 * Math.cos(a)}
          cy={cy + 100 * Math.sin(a)}
          rx={18}
          ry={8}
          transform={`rotate(${(a * 180) / Math.PI + 90} ${cx + 128 * Math.cos(a)} ${cy + 100 * Math.sin(a)})`}
          className="fill-ink-muted"
        />
      ))}
      {/* eucromatina */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${cx - 90 + i * 30} ${cy + 50 - (i % 2) * 20} q12 -18 24 0 t24 0`}
          fill="none"
          strokeWidth={1.2}
          className="stroke-ink-faint"
        />
      ))}
      {/* nucléolo */}
      <circle
        cx={cx + 20}
        cy={cy - 20}
        r={42}
        className="fill-gold/25 stroke-gold-deep"
        strokeWidth={1.5}
      />
      <circle cx={cx + 20} cy={cy - 20} r={25} className="fill-gold/40" />
      <circle
        cx={cx + 20}
        cy={cy - 20}
        r={9}
        className="fill-surface stroke-gold-deep"
        strokeWidth={1}
      />

      <Label x={440} y={40} strong>
        retículo endoplasmático rugoso
      </Label>
      <Label x={440} y={56} muted>
        contínuo com a membrana externa
      </Label>
      <Label x={440} y={100} muted>
        membrana externa (com ribossomos)
      </Label>
      <Label x={440} y={118} muted>
        espaço perinuclear
      </Label>
      <Label x={440} y={136} muted>
        membrana interna
      </Label>
      <Label x={440} y={154} muted>
        lâmina nuclear (tracejado)
      </Label>
      <Label x={440} y={184} strong>
        complexos de poro
      </Label>
      <Label x={440} y={214} strong>
        nucléolo (sem membrana)
      </Label>
      <Label x={440} y={230} muted>
        centro fibrilar · fibrilar denso · granular
      </Label>
      <Label x={440} y={260} strong>
        heterocromatina
      </Label>
      <Label x={440} y={276} muted>
        condensada, na periferia
      </Label>
      <Label x={440} y={306} strong>
        eucromatina
      </Label>
      <Label x={440} y={322} muted>
        frouxa, no interior
      </Label>
    </svg>
  );
}

/* --------------------------------------- 2. o complexo de poro */

function ComplexoPoro() {
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        o complexo de poro em corte
      </Label>
      {/* membranas */}
      {[
        [40, 230],
        [450, 640],
      ].map(([a, b]) => (
        <g key={a}>
          <rect
            x={a}
            y={140}
            width={(b ?? 0) - (a ?? 0)}
            height={10}
            className="fill-primary-soft stroke-primary"
          />
          <rect
            x={a}
            y={190}
            width={(b ?? 0) - (a ?? 0)}
            height={10}
            className="fill-primary-soft stroke-primary"
          />
        </g>
      ))}
      {/* membranas se fundem nas bordas do poro */}
      <path
        d="M230 140 q20 0 20 30 q0 30 -20 30"
        fill="none"
        strokeWidth={10}
        className="stroke-primary-soft"
      />
      <path
        d="M450 140 q-20 0 -20 30 q0 30 20 30"
        fill="none"
        strokeWidth={10}
        className="stroke-primary-soft"
      />
      {/* anéis */}
      <rect
        x={238}
        y={128}
        width={204}
        height={16}
        rx={6}
        className="fill-sage-soft stroke-sage"
        strokeWidth={1.5}
      />
      <rect
        x={238}
        y={196}
        width={204}
        height={16}
        rx={6}
        className="fill-sage-soft stroke-sage"
        strokeWidth={1.5}
      />
      {/* filamentos FG no canal */}
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${262 + i * 18} 150 q${i % 2 === 0 ? 10 : -10} 10 0 20 t0 20`}
          fill="none"
          strokeWidth={1.4}
          className="stroke-gold-deep"
        />
      ))}
      {/* filamentos citoplasmáticos */}
      {[250, 300, 380, 430].map((x) => (
        <line
          key={x}
          x1={x}
          y1={128}
          x2={x + (x < 340 ? -10 : 10)}
          y2={70}
          strokeWidth={2}
          className="stroke-sage"
        />
      ))}
      {/* cesta nuclear */}
      <path
        d="M250 212 L300 290 L380 290 L430 212"
        fill="none"
        strokeWidth={2}
        className="stroke-sage"
      />
      <path
        d="M290 212 L310 290 M390 212 L370 290"
        fill="none"
        strokeWidth={1.5}
        className="stroke-sage"
      />
      <line x1={300} y1={290} x2={380} y2={290} strokeWidth={4} className="stroke-sage" />

      <Label x={340} y={52} anchor="middle" strong>
        CITOPLASMA
      </Label>
      <Label x={340} y={330} anchor="middle" strong>
        NÚCLEO
      </Label>
      <Label x={40} y={130} muted>
        membrana externa
      </Label>
      <Label x={40} y={222} muted>
        membrana interna
      </Label>
      <Label x={40} y={172} muted>
        espaço perinuclear
      </Label>
      <Label x={460} y={100} muted>
        filamentos citoplasmáticos
      </Label>
      <Label x={460} y={124} muted>
        anel citoplasmático
      </Label>
      <Label x={460} y={175} strong>
        canal central (nucleoporinas FG)
      </Label>
      <Label x={460} y={226} muted>
        anel nuclear
      </Label>
      <Label x={460} y={276} muted>
        cesta nuclear
      </Label>
      <Label x={14} y={350} muted>
        dois anéis de simetria óctupla · ≈ 30 tipos de nucleoporinas · moléculas pequenas passam
        livres
      </Label>
    </svg>
  );
}

/* --------------------------------------- 3. o transporte com a Ran */

function TransporteNuclear() {
  return (
    <svg viewBox="0 0 680 380">
      {/* envoltório */}
      <rect x={20} y={176} width={640} height={18} className="fill-primary-soft stroke-primary" />
      {[180, 480].map((x) => (
        <rect
          key={x}
          x={x - 18}
          y={170}
          width={36}
          height={30}
          className="fill-surface stroke-sage"
          strokeWidth={1.5}
        />
      ))}
      <Label x={14} y={22} strong>
        CITOPLASMA: RanGDP (a GAP hidrolisa o GTP)
      </Label>
      <Label x={14} y={370} strong>
        NÚCLEO: RanGTP (a GEF, presa à cromatina, recarrega)
      </Label>

      {/* importação, à esquerda */}
      <Label x={180} y={48} anchor="middle" strong>
        importação
      </Label>
      <Carregador x={110} y={120} carga nome="importina" />
      <Label x={110} y={66} anchor="middle" muted>
        carga com sinal
      </Label>
      <Label x={110} y={80} anchor="middle" muted>
        (lisina e arginina)
      </Label>
      <Arrow x1={140} y1={130} x2={170} y2={164} />
      <Arrow x1={180} y1={206} x2={180} y2={240} />
      <Carregador x={120} y={290} carga={false} ran="GTP" nome="importina" />
      <rect
        x={200}
        y={262}
        width={16}
        height={16}
        rx={3}
        className="fill-sage-soft stroke-sage"
        strokeWidth={1.2}
      />
      <Label x={226} y={276} muted>
        carga solta
      </Label>
      <Label x={60} y={334} muted>
        a RanGTP faz a importina soltar a carga
      </Label>
      <Arrow x1={92} y1={262} x2={150} y2={206} className="stroke-ink-muted fill-ink-muted" />
      <Label x={10} y={228} muted>
        volta com a Ran
      </Label>

      {/* exportação, à direita */}
      <Label x={480} y={48} anchor="middle" strong>
        exportação
      </Label>
      <Carregador x={540} y={290} carga ran="GTP" nome="exportina" />
      <Label x={540} y={334} anchor="middle" muted>
        exportina + carga + RanGTP
      </Label>
      <Arrow x1={510} y1={262} x2={486} y2={206} />
      <Arrow x1={480} y1={164} x2={480} y2={130} />
      <Carregador x={420} y={110} carga={false} ran="GDP" nome="exportina" />
      <rect
        x={540}
        y={84}
        width={16}
        height={16}
        rx={3}
        className="fill-sage-soft stroke-sage"
        strokeWidth={1.2}
      />
      <Label x={566} y={98} muted>
        carga solta
      </Label>
      <Label x={560} y={140} muted>
        o GTP é hidrolisado
      </Label>
      <Label x={560} y={156} muted>
        e tudo se separa
      </Label>
    </svg>
  );
}

/* ---------------------------------------------- 4. o nucleossomo */

function Nucleossomo() {
  return (
    <svg viewBox="0 0 680 330">
      <Label x={14} y={24} strong>
        o octâmero de histonas e o DNA
      </Label>
      {/* octâmero: tetrâmero H3-H4 + dois dímeros H2A-H2B */}
      {[
        [130, 110, "H3", "fill-accent-soft stroke-accent"],
        [170, 110, "H4", "fill-accent-soft stroke-accent"],
        [130, 150, "H3", "fill-accent-soft stroke-accent"],
        [170, 150, "H4", "fill-accent-soft stroke-accent"],
        [90, 130, "H2A", "fill-sage-soft stroke-sage"],
        [210, 130, "H2B", "fill-sage-soft stroke-sage"],
        [60, 130, "H2B", "fill-sage-soft stroke-sage"],
        [240, 130, "H2A", "fill-sage-soft stroke-sage"],
      ].map(([x, y, t, c], i) => (
        <g key={i}>
          <circle
            cx={x as number}
            cy={y as number}
            r={17}
            strokeWidth={1.2}
            className={c as string}
          />
          <text
            x={x as number}
            y={(y as number) + 4}
            textAnchor="middle"
            fontSize={10}
            className="fill-ink"
          >
            {t as string}
          </text>
        </g>
      ))}
      <Label x={150} y={196} anchor="middle" muted>
        tetrâmero H3-H4 no centro,
      </Label>
      <Label x={150} y={212} anchor="middle" muted>
        um dímero H2A-H2B de cada lado
      </Label>

      <Arrow x1={280} y1={130} x2={330} y2={130} />

      {/* partícula com DNA */}
      <ellipse
        cx={440}
        cy={130}
        rx={62}
        ry={46}
        strokeWidth={1.5}
        className="fill-gold/25 stroke-gold-deep"
      />
      <path
        d="M340 168 C380 168 380 84 440 84 C500 84 502 176 440 176 C384 176 392 96 440 92 C492 88 500 150 560 150 L640 150"
        fill="none"
        strokeWidth={3}
        className="stroke-primary"
      />
      {/* H1 */}
      <circle
        cx={500}
        cy={156}
        r={9}
        className="fill-danger-soft stroke-danger"
        strokeWidth={1.2}
      />
      <Label x={512} y={186} muted>
        H1 (histona de ligação)
      </Label>
      {/* caudas */}
      {[400, 430, 460].map((x) => (
        <path
          key={x}
          d={`M${x} 92 q-6 -24 6 -40`}
          fill="none"
          strokeWidth={1.2}
          className="stroke-accent"
        />
      ))}
      <Label x={480} y={40} muted>
        caudas: acetilação,
      </Label>
      <Label x={480} y={54} muted>
        metilação, fosforilação
      </Label>
      <Label x={330} y={220} muted>
        ≈ 147 pares de bases dão ≈ 1,7 volta no cerne
      </Label>
      <Label x={560} y={140} muted>
        DNA de ligação
      </Label>

      {/* colar de contas */}
      <Label x={14} y={262} strong>
        colar de contas: um nucleossomo a cada ≈ 200 pares de bases
      </Label>
      <line x1={30} y1={296} x2={650} y2={296} strokeWidth={2} className="stroke-primary" />
      {[70, 160, 250, 340, 430, 520, 610].map((x) => (
        <Conta key={x} x={x} y={296} />
      ))}
    </svg>
  );
}

/* ------------------------------------ 5. os níveis de compactação */

function CompactacaoCromatina() {
  const niveis = [
    { nome: "dupla-hélice", med: "2 nm" },
    { nome: "colar de contas", med: "10 nm" },
    { nome: "fibra de 30 nm", med: "com H1" },
    { nome: "alças", med: "≈ 300 nm" },
    { nome: "alças enoveladas", med: "≈ 700 nm" },
    { nome: "cromossomo", med: "metáfase" },
  ];
  return (
    <svg viewBox="0 0 680 300">
      <Label x={14} y={24} strong>
        do DNA ao cromossomo metafásico (medidas do Junqueira)
      </Label>
      {/* 1 dupla-hélice */}
      <path
        d="M20 140 q10 -12 20 0 t20 0 t20 0 t20 0"
        fill="none"
        strokeWidth={1.5}
        className="stroke-primary"
      />
      <path
        d="M20 140 q10 12 20 0 t20 0 t20 0 t20 0"
        fill="none"
        strokeWidth={1.5}
        className="stroke-accent"
      />
      {/* 2 colar */}
      <line x1={125} y1={140} x2={215} y2={140} strokeWidth={1.5} className="stroke-primary" />
      {[135, 165, 195].map((x) => (
        <Conta key={x} x={x} y={140} r={8} />
      ))}
      {/* 3 fibra 30 */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Conta key={i} x={283 + (i % 2) * 14} y={100 + i * 16} r={7} />
      ))}
      {/* 4 alças */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M395 ${104 + i * 22} q36 -14 0 -20`}
          fill="none"
          strokeWidth={5}
          className="stroke-gold-deep"
        />
      ))}
      <line x1={395} y1={80} x2={395} y2={190} strokeWidth={3} className="stroke-ink-muted" />
      {/* 5 enoveladas */}
      <rect
        x={474}
        y={84}
        width={42}
        height={110}
        rx={20}
        className="fill-gold/25 stroke-gold-deep"
        strokeWidth={6}
      />
      {/* 6 cromossomo */}
      <rect x={583} y={70} width={24} height={140} rx={12} className="fill-gold-deep" />
      <rect x={613} y={70} width={24} height={140} rx={12} className="fill-gold-deep" />
      <rect x={599} y={132} width={22} height={14} className="fill-surface" />

      {niveis.map((n, i) => {
        const x = [60, 170, 290, 400, 495, 610][i] ?? 0;
        return (
          <g key={n.nome}>
            <Label x={x} y={238} anchor="middle" strong>
              {n.nome}
            </Label>
            <Label x={x} y={256} anchor="middle" muted>
              {n.med}
            </Label>
          </g>
        );
      })}
      {[100, 222, 345, 420, 548].map((x) => (
        <Arrow
          key={x}
          x1={x}
          y1={210}
          x2={x + 22}
          y2={210}
          className="stroke-ink-muted fill-ink-muted"
        />
      ))}
      <Label x={14} y={290} muted>
        no cromossomo mitótico, o DNA fica cerca de 7 mil vezes mais curto (Alberts)
      </Label>
    </svg>
  );
}

/* --------------------------- 6. eucromatina e heterocromatina */

function EucromatinaHeterocromatina() {
  return (
    <svg viewBox="0 0 680 340">
      <Label x={170} y={28} anchor="middle" strong>
        eucromatina ativa
      </Label>
      <line x1={40} y1={90} x2={300} y2={90} strokeWidth={2} className="stroke-primary" />
      {[70, 130, 190, 250].map((x) => (
        <g key={x}>
          <Conta x={x} y={90} />
          <text x={x} y={66} textAnchor="middle" fontSize={11} className="fill-accent">
            Ac
          </text>
        </g>
      ))}
      <Label x={170} y={130} anchor="middle" muted>
        histonas acetiladas: a fibra se abre
      </Label>
      <Label x={170} y={146} anchor="middle" muted>
        e a RNA-polimerase chega ao DNA
      </Label>

      <Label x={510} y={28} anchor="middle" strong>
        heterocromatina
      </Label>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i}>
          <Conta x={430 + (i % 4) * 26} y={74 + Math.floor(i / 4) * 24} r={10} />
        </g>
      ))}
      <Label x={510} y={146} anchor="middle" muted>
        compacta: genes desligados
      </Label>
      <Arrow x1={310} y1={84} x2={400} y2={84} />
      <Arrow x1={400} y1={104} x2={310} y2={104} />
      <Label x={355} y={74} anchor="middle" muted>
        tira o acetil: fecha
      </Label>
      <Label x={355} y={124} anchor="middle" muted>
        acetilação: abre
      </Label>

      <line x1={20} y1={176} x2={660} y2={176} strokeWidth={1} className="stroke-line" />
      <Label x={14} y={204} strong>
        constitutiva
      </Label>
      <Label x={14} y={222} muted>
        sempre condensada, em todas as células;
      </Label>
      <Label x={14} y={238} muted>
        DNA muito repetitivo: centrômeros,
      </Label>
      <Label x={14} y={254} muted>
        telômeros, constrições secundárias
      </Label>

      <Label x={350} y={204} strong>
        facultativa
      </Label>
      <Label x={350} y={222} muted>
        condensada em umas células e não em outras;
      </Label>
      <Label x={350} y={238} muted>
        exemplo: um dos X da mulher, inativado
      </Label>
      <Label x={350} y={254} muted>
        ao acaso no embrião (cromatina sexual)
      </Label>
      {/* núcleo de neutrófilo com raquete */}
      <circle cx={420} cy={296} r={20} className="fill-primary-soft stroke-primary" />
      <circle cx={460} cy={300} r={18} className="fill-primary-soft stroke-primary" />
      <line x1={476} y1={290} x2={492} y2={278} strokeWidth={2} className="stroke-primary" />
      <circle cx={496} cy={274} r={6} className="fill-ink-muted" />
      <Label x={512} y={300} muted>
        no neutrófilo: a “raquete”
      </Label>
    </svg>
  );
}

/* --------------------------------------------- 7. o nucléolo */

function NucleoloRibossomos() {
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        o nucléolo, fábrica das subunidades do ribossomo
      </Label>
      <circle
        cx={140}
        cy={170}
        r={100}
        className="fill-gold/25 stroke-gold-deep"
        strokeWidth={1.5}
      />
      <circle cx={140} cy={170} r={62} className="fill-gold/40" />
      <circle
        cx={140}
        cy={170}
        r={26}
        className="fill-surface stroke-gold-deep"
        strokeWidth={1.2}
      />
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={140 + 82 * Math.cos(a)}
            cy={170 + 82 * Math.sin(a)}
            r={4}
            className="fill-gold-deep"
          />
        );
      })}
      <Label x={140} y={174} anchor="middle" muted>
        CF
      </Label>
      <Label x={140} y={130} anchor="middle" muted>
        CFD
      </Label>
      <Label x={140} y={290} anchor="middle" muted>
        CG
      </Label>

      {/* etapas */}
      <Label x={280} y={64} strong>
        1. centro fibrilar (CF)
      </Label>
      <Label x={280} y={80} muted>
        rDNA em muitas cópias, RNA-polimerase I
      </Label>
      <Label x={280} y={112} strong>
        2. componente fibrilar denso (CFD)
      </Label>
      <Label x={280} y={128} muted>
        pré-rRNA 45S nascente, cortado pelas snoRNP
      </Label>
      <rect x={280} y={142} width={360} height={14} className="fill-surface stroke-gold-deep" />
      <rect x={300} y={142} width={70} height={14} className="fill-sage-soft" />
      <rect x={390} y={142} width={20} height={14} className="fill-accent-soft" />
      <rect x={430} y={142} width={180} height={14} className="fill-danger-soft" />
      <Label x={335} y={172} anchor="middle" muted>
        18S
      </Label>
      <Label x={400} y={172} anchor="middle" muted>
        5,8S
      </Label>
      <Label x={520} y={172} anchor="middle" muted>
        28S
      </Label>
      <Label x={280} y={204} strong>
        3. componente granular (CG)
      </Label>
      <Label x={280} y={220} muted>
        montagem com proteínas importadas do citoplasma
      </Label>
      <Label x={280} y={236} muted>
        e com o rRNA 5S, feito fora do nucléolo
      </Label>

      <circle cx={320} cy={290} r={14} className="fill-sage-soft stroke-sage" />
      <Label x={342} y={294} muted>
        40S (18S)
      </Label>
      <circle cx={450} cy={290} r={20} className="fill-danger-soft stroke-danger" />
      <Label x={478} y={294} muted>
        60S (28S, 5,8S, 5S)
      </Label>
      <Label x={280} y={338} muted>
        as duas saem separadas pelos poros e se juntam no citoplasma
      </Label>
    </svg>
  );
}

/* -------------------------------------- 8. o cromossomo metafásico */

function CromossomoMetafasico() {
  const crom = (x: number, c: number, h = 140) => (
    <g>
      <rect x={x - 14} y={80} width={12} height={h} rx={6} className="fill-gold-deep" />
      <rect x={x + 2} y={80} width={12} height={h} rx={6} className="fill-gold-deep" />
      <rect x={x - 16} y={80 + c - 4} width={32} height={8} className="fill-surface" />
    </g>
  );
  return (
    <svg viewBox="0 0 680 340">
      {/* cromossomo grande anotado */}
      <rect
        x={96}
        y={40}
        width={30}
        height={260}
        rx={15}
        className="fill-gold/40 stroke-gold-deep"
        strokeWidth={1.5}
      />
      <rect
        x={130}
        y={40}
        width={30}
        height={260}
        rx={15}
        className="fill-gold/40 stroke-gold-deep"
        strokeWidth={1.5}
      />
      <rect x={92} y={128} width={72} height={16} className="fill-surface" />
      <path
        d="M96 128 q32 8 64 0 M96 144 q32 -8 64 0"
        fill="none"
        strokeWidth={1.5}
        className="stroke-gold-deep"
      />
      <rect x={84} y={130} width={10} height={12} className="fill-danger" />
      <rect x={162} y={130} width={10} height={12} className="fill-danger" />
      {[40, 290].map((y) => (
        <g key={y}>
          <rect x={98} y={y} width={26} height={10} rx={5} className="fill-accent" />
          <rect x={132} y={y} width={26} height={10} rx={5} className="fill-accent" />
        </g>
      ))}
      <rect x={96} y={210} width={64} height={6} className="fill-surface" />

      <Label x={186} y={50} muted>
        telômero (TTAGGG repetido)
      </Label>
      <Label x={186} y={124} strong>
        centrômero (constrição primária)
      </Label>
      <Label x={186} y={140} muted>
        DNA satélite;
      </Label>
      <Label x={186} y={155} muted>
        a coesina une as cromátides
      </Label>
      <Label x={186} y={174} muted>
        cinetócoro (vermelho):
      </Label>
      <Label x={186} y={189} muted>
        prende os microtúbulos do fuso
      </Label>
      <Label x={186} y={222} muted>
        constrição secundária (em alguns: NOR)
      </Label>
      <Label x={60} y={326} muted>
        duas cromátides-irmãs, cada uma com uma molécula de DNA
      </Label>

      {/* classificação */}
      {crom(500, 70)}
      {crom(550, 45)}
      {crom(600, 18)}
      {crom(650, 4)}
      {[
        [500, "meta"],
        [550, "submeta"],
        [600, "acro"],
        [650, "telo"],
      ].map(([x, t]) => (
        <Label key={t as string} x={x as number} y={246} anchor="middle" muted>
          {t as string}
        </Label>
      ))}
      <Label x={575} y={264} anchor="middle" muted>
        (…cêntrico)
      </Label>
      <Label x={575} y={40} anchor="middle" strong>
        pela posição do centrômero
      </Label>
    </svg>
  );
}

/* ------------------------------ 9. o envoltório na mitose */

function EnvoltorioMitose() {
  return (
    <svg viewBox="0 0 680 280">
      {/* intérfase */}
      <circle cx={100} cy={130} r={70} className="fill-surface stroke-primary" strokeWidth={3} />
      <circle
        cx={100}
        cy={130}
        r={62}
        fill="none"
        strokeWidth={2}
        strokeDasharray="5 3"
        className="stroke-accent"
      />
      <Label x={100} y={236} anchor="middle" strong>
        intérfase
      </Label>
      <Label x={100} y={254} anchor="middle" muted>
        lâmina inteira
      </Label>
      <Arrow x1={182} y1={130} x2={242} y2={130} />
      <Label x={212} y={36} anchor="middle" muted>
        Cdk fosforila
      </Label>
      <Label x={212} y={52} anchor="middle" muted>
        laminas e poros
      </Label>

      {/* prometáfase: fragmentos */}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <path
            key={i}
            d={`M${340 + 70 * Math.cos(a)} ${130 + 70 * Math.sin(a)} a70 70 0 0 1 ${70 * Math.cos(a + 0.35) - 70 * Math.cos(a)} ${70 * Math.sin(a + 0.35) - 70 * Math.sin(a)}`}
            fill="none"
            strokeWidth={3}
            className="stroke-primary"
          />
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={318 + i * 12}
          y={110}
          width={6}
          height={40}
          rx={3}
          className="fill-gold-deep"
        />
      ))}
      <Label x={340} y={236} anchor="middle" strong>
        mitose
      </Label>
      <Label x={340} y={254} anchor="middle" muted>
        envoltório em fragmentos
      </Label>
      <Arrow x1={422} y1={130} x2={482} y2={130} />
      <Label x={452} y={36} anchor="middle" muted>
        desfosforilação
      </Label>
      <Label x={452} y={52} anchor="middle" muted>
        na telófase
      </Label>

      {/* duas filhas */}
      {[540, 630].map((x) => (
        <g key={x}>
          <circle cx={x} cy={130} r={40} className="fill-surface stroke-primary" strokeWidth={3} />
          <circle
            cx={x}
            cy={130}
            r={34}
            fill="none"
            strokeWidth={2}
            strokeDasharray="5 3"
            className="stroke-accent"
          />
        </g>
      ))}
      <Label x={585} y={236} anchor="middle" strong>
        células-filhas
      </Label>
      <Label x={585} y={254} anchor="middle" muted>
        lâmina e envoltório refeitos
      </Label>
    </svg>
  );
}

export function NucleusDrawing({ kind }: { kind: NucleusKind }) {
  switch (kind) {
    case "nucleo-interfasico":
      return <NucleoInterfasico />;
    case "complexo-poro":
      return <ComplexoPoro />;
    case "transporte-nuclear":
      return <TransporteNuclear />;
    case "nucleossomo":
      return <Nucleossomo />;
    case "compactacao-cromatina":
      return <CompactacaoCromatina />;
    case "eucromatina-heterocromatina":
      return <EucromatinaHeterocromatina />;
    case "nucleolo-ribossomos":
      return <NucleoloRibossomos />;
    case "cromossomo-metafasico":
      return <CromossomoMetafasico />;
    case "envoltorio-mitose":
      return <EnvoltorioMitose />;
  }
}
