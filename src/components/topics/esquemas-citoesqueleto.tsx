import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de citoesqueleto (AES 1): os três filamentos, o
 * microtúbulo e sua instabilidade dinâmica, o centrossomo, as proteínas
 * motoras, o axonema, a actina, o sarcômero, o ciclo da miosina, o filamento
 * intermediário e a migração celular. Desenhos didáticos, sem escala, só com
 * os tokens do tema; nenhum vem de figura de livro.
 */

export const CYTOSKELETON_KINDS = [
  "tres-filamentos",
  "microtubulo-estrutura",
  "instabilidade-dinamica",
  "centrossomo",
  "motores-microtubulo",
  "axonema",
  "actina-dinamica",
  "sarcomero",
  "ciclo-miosina",
  "filamento-intermediario",
  "migracao-celular",
] as const;
export type CytoskeletonKind = (typeof CYTOSKELETON_KINDS)[number];

export function isCytoskeletonKind(kind: EsquemaKind): kind is CytoskeletonKind {
  return (CYTOSKELETON_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/** Um filamento de actina: duas fileiras de contas enroladas. */
function Actina({
  x0,
  x1,
  y,
  r = 5,
  cls = "fill-danger-soft stroke-danger",
}: {
  x0: number;
  x1: number;
  y: number;
  r?: number;
  cls?: string;
}) {
  const passo = r * 1.8;
  const n = Math.max(1, Math.floor((x1 - x0) / passo));
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * passo + r;
        const dy = i % 2 === 0 ? -r * 0.55 : r * 0.55;
        return <circle key={i} cx={x} cy={y + dy} r={r} strokeWidth={1} className={cls} />;
      })}
    </g>
  );
}

/** Um heterodímero de tubulina: α (claro) e β (escuro). */
function Dimero({ x, y, w = 14, h = 12 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        strokeWidth={1}
        className="fill-surface stroke-sage"
      />
      <rect
        x={x + w}
        y={y}
        width={w}
        height={h}
        rx={4}
        strokeWidth={1}
        className="fill-sage-soft stroke-sage"
      />
    </g>
  );
}

/** Um microtúbulo visto de lado, como faixa de dímeros. */
function Microtubulo({ x0, x1, y, h = 26 }: { x0: number; x1: number; y: number; h?: number }) {
  const w = 14;
  const n = Math.floor((x1 - x0) / (2 * w));
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <Dimero x={x0 + i * 2 * w} y={y} w={w} h={h / 2} />
          <Dimero x={x0 + i * 2 * w + (i % 2 === 0 ? 0 : 0)} y={y + h / 2} w={w} h={h / 2} />
        </g>
      ))}
    </g>
  );
}

/* ----------------------------------------- 1. os três filamentos */

function TresFilamentos() {
  const col = [110, 340, 570] as const;
  return (
    <svg viewBox="0 0 680 360">
      {/* cortes transversais */}
      <circle
        cx={col[0]}
        cy={90}
        r={9}
        strokeWidth={1.5}
        className="fill-danger-soft stroke-danger"
      />
      <circle cx={col[1]} cy={90} r={30} strokeWidth={8} className="fill-surface stroke-sage" />
      <circle
        cx={col[2]}
        cy={90}
        r={13}
        strokeWidth={1.5}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={col[0]} y={36} anchor="middle" strong>
        filamento de actina
      </Label>
      <Label x={col[1]} y={36} anchor="middle" strong>
        microtúbulo
      </Label>
      <Label x={col[2]} y={36} anchor="middle" strong>
        filamento intermediário
      </Label>
      <Label x={col[0]} y={140} anchor="middle" muted>
        ≈ 5–8 nm, fino
      </Label>
      <Label x={col[1]} y={140} anchor="middle" muted>
        ≈ 25 nm, tubo oco
      </Label>
      <Label x={col[2]} y={140} anchor="middle" muted>
        ≈ 10 nm, cabo
      </Label>

      {/* vistas laterais */}
      <Actina x0={col[0] - 90} x1={col[0] + 90} y={180} />
      <Microtubulo x0={col[1] - 84} x1={col[1] + 84} y={167} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${col[2] - 90} ${172 + i * 6} q22 -8 45 0 t45 0 t45 0 t45 0`}
          fill="none"
          strokeWidth={2.4}
          className="stroke-accent"
        />
      ))}

      {[
        ["actina (globular)", "tubulina α + β", "proteínas fibrosas"],
        ["polar: + e −", "polar: + e −", "sem polaridade"],
        ["ATP", "GTP", "sem nucleotídeo"],
        ["miosinas", "cinesinas e dineínas", "nenhum motor"],
        ["forma, córtex, movimento", "transporte, fuso, cílios", "resistência mecânica"],
      ].map((linha, i) =>
        linha.map((t, j) => (
          <Label key={`${i}-${j}`} x={col[j] ?? 0} y={232 + i * 24} anchor="middle" muted={i > 0}>
            {t}
          </Label>
        )),
      )}
    </svg>
  );
}

/* ------------------------------------ 2. a estrutura do microtúbulo */

function MicrotubuloEstrutura() {
  return (
    <svg viewBox="0 0 680 340">
      {/* dímero */}
      <Dimero x={30} y={60} w={26} h={26} />
      <Label x={43} y={106} anchor="middle" muted>
        α
      </Label>
      <Label x={69} y={106} anchor="middle" muted>
        β
      </Label>
      <Label x={56} y={40} anchor="middle" strong>
        dímero αβ
      </Label>
      <Label x={56} y={130} anchor="middle" muted>
        GTP no β pode
      </Label>
      <Label x={56} y={146} anchor="middle" muted>
        ser hidrolisado
      </Label>
      <Arrow x1={110} y1={74} x2={150} y2={74} />

      {/* protofilamento */}
      <Label x={190} y={40} anchor="middle" strong>
        protofilamento
      </Label>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect
            x={172}
            y={58 + i * 34}
            width={36}
            height={16}
            rx={4}
            strokeWidth={1}
            className="fill-surface stroke-sage"
          />
          <rect
            x={172}
            y={74 + i * 34}
            width={36}
            height={16}
            rx={4}
            strokeWidth={1}
            className="fill-sage-soft stroke-sage"
          />
        </g>
      ))}
      <Label x={218} y={70} muted>
        − (α)
      </Label>
      <Label x={218} y={262} muted>
        + (β)
      </Label>
      <Arrow x1={240} y1={160} x2={290} y2={160} />

      {/* tubo */}
      <Label x={400} y={40} anchor="middle" strong>
        13 protofilamentos: tubo oco
      </Label>
      <rect
        x={330}
        y={72}
        width={140}
        height={216}
        rx={10}
        strokeWidth={2}
        className="fill-sage-soft stroke-sage"
      />
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1={344 + i * 14}
          y1={72}
          x2={344 + i * 14}
          y2={288}
          strokeWidth={1}
          className="stroke-sage"
        />
      ))}
      <Label x={400} y={64} anchor="middle" muted>
        − (centrossomo)
      </Label>
      <Label x={400} y={308} anchor="middle" muted>
        + (cresce mais rápido)
      </Label>

      {/* corte */}
      <Label x={590} y={40} anchor="middle" strong>
        em corte
      </Label>
      {Array.from({ length: 13 }, (_, i) => {
        const a = (i / 13) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={590 + 46 * Math.cos(a)}
            cy={140 + 46 * Math.sin(a)}
            r={10}
            strokeWidth={1}
            className={i % 2 === 0 ? "fill-sage-soft stroke-sage" : "fill-surface stroke-sage"}
          />
        );
      })}
      <Label x={590} y={145} anchor="middle" muted>
        oco
      </Label>
      <Label x={590} y={216} anchor="middle" muted>
        ≈ 25 nm
      </Label>
    </svg>
  );
}

/* ------------------------------------ 3. instabilidade dinâmica */

function InstabilidadeDinamica() {
  const tubo = (x: number, y: number, h: number, capa: boolean) => (
    <g>
      <rect
        x={x}
        y={y}
        width={40}
        height={h}
        rx={6}
        strokeWidth={1.5}
        className="fill-sage-soft stroke-sage"
      />
      {capa ? (
        <rect
          x={x}
          y={y}
          width={40}
          height={22}
          rx={6}
          strokeWidth={1.5}
          className="fill-gold stroke-gold-deep"
        />
      ) : null}
    </g>
  );
  return (
    <svg viewBox="0 0 680 330">
      <Label x={100} y={30} anchor="middle" strong>
        crescendo
      </Label>
      {tubo(80, 70, 200, true)}
      <Label x={130} y={82} muted>
        capa de GTP
      </Label>
      <Arrow x1={100} y1={62} x2={100} y2={42} className="stroke-sage fill-sage" />

      <Arrow x1={150} y1={170} x2={240} y2={170} />
      <Label x={195} y={160} anchor="middle" muted>
        perde a capa
      </Label>
      <Label x={195} y={194} anchor="middle" strong>
        catástrofe
      </Label>

      <Label x={330} y={30} anchor="middle" strong>
        encolhendo
      </Label>
      {tubo(310, 110, 160, false)}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${314 + i * 11} 110 q${-14 + i * 9} -26 ${-24 + i * 16} -50`}
          fill="none"
          strokeWidth={4}
          className="stroke-sage"
        />
      ))}
      <Label x={360} y={130} muted>
        protofilamentos com GDP
      </Label>
      <Label x={360} y={146} muted>
        se curvam e se soltam
      </Label>

      <Arrow x1={420} y1={230} x2={510} y2={230} />
      <Label x={465} y={220} anchor="middle" muted>
        recupera a capa
      </Label>
      <Label x={465} y={254} anchor="middle" strong>
        resgate
      </Label>

      <Label x={590} y={30} anchor="middle" strong>
        crescendo de novo
      </Label>
      {tubo(570, 90, 180, true)}

      <rect x={20} y={296} width={16} height={12} className="fill-gold stroke-gold-deep" />
      <Label x={44} y={307} muted>
        tubulina com GTP: protofilamento reto, se liga bem
      </Label>
      <rect x={380} y={296} width={16} height={12} className="fill-sage-soft stroke-sage" />
      <Label x={404} y={307} muted>
        com GDP: curva, solta fácil
      </Label>
    </svg>
  );
}

/* ---------------------------------------------- 4. o centrossomo */

function Centrossomo() {
  const cx = 230;
  const cy = 170;
  return (
    <svg viewBox="0 0 680 350">
      {/* microtúbulos irradiando */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        return (
          <g key={i}>
            <line
              x1={cx + 48 * Math.cos(a)}
              y1={cy + 48 * Math.sin(a)}
              x2={cx + 112 * Math.cos(a)}
              y2={cy + 112 * Math.sin(a)}
              strokeWidth={4}
              className="stroke-sage"
            />
            <text
              x={cx + 124 * Math.cos(a)}
              y={cy + 124 * Math.sin(a) + 5}
              textAnchor="middle"
              fontSize={13}
              fontWeight={700}
              className="fill-ink"
            >
              +
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={48} strokeWidth={1.5} className="fill-gold/25 stroke-gold-deep" />
      {/* dois centríolos em L */}
      <rect
        x={cx - 26}
        y={cy - 10}
        width={34}
        height={18}
        rx={4}
        strokeWidth={1.5}
        className="fill-surface stroke-ink"
      />
      <rect
        x={cx + 8}
        y={cy - 22}
        width={18}
        height={34}
        rx={4}
        strokeWidth={1.5}
        className="fill-surface stroke-ink"
      />
      <Label x={cx} y={cy + 150} anchor="middle" muted>
        material pericentriolar (dourado) com γ-tubulina
      </Label>

      {/* corte do centríolo */}
      <Label x={540} y={40} anchor="middle" strong>
        centríolo em corte
      </Label>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
        const x = 540 + 58 * Math.cos(a);
        const y = 130 + 58 * Math.sin(a);
        const t = a + Math.PI / 2 + 0.5;
        return (
          <g key={i}>
            {[0, 1, 2].map((k) => (
              <circle
                key={k}
                cx={x + (k - 1) * 10 * Math.cos(t)}
                cy={y + (k - 1) * 10 * Math.sin(t)}
                r={5.5}
                strokeWidth={1.2}
                className="fill-sage-soft stroke-sage"
              />
            ))}
          </g>
        );
      })}
      <Label x={540} y={214} anchor="middle" muted>
        9 trincas de microtúbulos
      </Label>
      <Label x={540} y={232} anchor="middle" muted>
        sem par central
      </Label>
      <Label x={540} y={270} anchor="middle" strong>
        corpúsculo basal: igual
      </Label>
      <Label x={540} y={288} anchor="middle" muted>
        (base de cílios e flagelos)
      </Label>

      <Label x={14} y={22} strong>
        o centrossomo, perto do núcleo
      </Label>
      <Label x={14} y={340} muted>
        extremidade − presa no centro; a + cresce para a periferia · dois centríolos em ângulo reto
      </Label>
    </svg>
  );
}

/* ---------------------------------- 5. motores nos microtúbulos */

function MotoresMicrotubulo() {
  const y = 150;
  return (
    <svg viewBox="0 0 680 320">
      <Label x={14} y={28} strong>
        num axônio, todos os microtúbulos apontam igual
      </Label>
      {/* corpo celular e terminal */}
      <circle
        cx={40}
        cy={y + 12}
        r={34}
        strokeWidth={1.8}
        className="fill-primary-soft stroke-primary"
      />
      <Label x={40} y={y + 70} anchor="middle" muted>
        corpo
      </Label>
      <Label x={40} y={y + 86} anchor="middle" muted>
        celular
      </Label>
      <rect
        x={630}
        y={y - 20}
        width={36}
        height={64}
        rx={14}
        strokeWidth={1.8}
        className="fill-primary-soft stroke-primary"
      />
      <Label x={648} y={y + 70} anchor="middle" muted>
        terminal
      </Label>

      <Microtubulo x0={80} x1={624} y={y} />
      <Label x={86} y={y + 48} strong>
        −
      </Label>
      <Label x={610} y={y + 48} strong>
        +
      </Label>

      {/* cinesina */}
      <circle cx={300} cy={y - 8} r={9} className="fill-accent stroke-accent" />
      <circle cx={322} cy={y - 8} r={9} className="fill-accent stroke-accent" />
      <line x1={311} y1={y - 16} x2={311} y2={y - 52} strokeWidth={3} className="stroke-accent" />
      <circle
        cx={311}
        cy={y - 70}
        r={18}
        strokeWidth={1.5}
        className="fill-gold/25 stroke-gold-deep"
      />
      <Label x={311} y={y - 66} anchor="middle" muted>
        carga
      </Label>
      <Arrow x1={340} y1={y - 30} x2={420} y2={y - 30} className="stroke-accent fill-accent" />
      <Label x={430} y={y - 26} strong>
        cinesina → + (anterógrado)
      </Label>

      {/* dineína */}
      <circle cx={420} cy={y + 34} r={13} className="fill-danger stroke-danger" />
      <circle cx={446} cy={y + 34} r={13} className="fill-danger stroke-danger" />
      <line x1={433} y1={y + 46} x2={433} y2={y + 84} strokeWidth={3} className="stroke-danger" />
      <circle
        cx={433}
        cy={y + 102}
        r={18}
        strokeWidth={1.5}
        className="fill-gold/25 stroke-gold-deep"
      />
      <Arrow x1={400} y1={y + 70} x2={320} y2={y + 70} className="stroke-danger fill-danger" />
      <Label x={312} y={y + 74} anchor="end" strong>
        dineína → − (retrógrado)
      </Label>

      <Label x={14} y={300} muted>
        as duas gastam ATP e andam sobre a tubulina; quem anda na actina são as miosinas
      </Label>
    </svg>
  );
}

/* ---------------------------------------------- 6. o axonema */

function Axonema() {
  const cx = 200;
  const cy = 170;
  return (
    <svg viewBox="0 0 680 350">
      <circle cx={cx} cy={cy} r={140} strokeWidth={2} className="fill-surface stroke-primary" />
      <Label x={cx} y={22} anchor="middle" muted>
        membrana plasmática
      </Label>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
        const t = a + Math.PI / 2;
        const x = cx + 100 * Math.cos(a);
        const y = cy + 100 * Math.sin(a);
        const xb = x + 15 * Math.cos(t);
        const yb = y + 15 * Math.sin(t);
        return (
          <g key={i}>
            {/* raio */}
            <line
              x1={x - 22 * Math.cos(a)}
              y1={y - 22 * Math.sin(a)}
              x2={cx + 36 * Math.cos(a)}
              y2={cy + 36 * Math.sin(a)}
              strokeWidth={1.4}
              className="stroke-ink-faint"
            />
            {/* braços de dineína */}
            <path
              d={`M${xb} ${yb} l${14 * Math.cos(t) - 6 * Math.cos(a)} ${14 * Math.sin(t) - 6 * Math.sin(a)}`}
              strokeWidth={4}
              strokeLinecap="round"
              className="stroke-danger"
            />
            <path
              d={`M${xb} ${yb} l${14 * Math.cos(t) + 8 * Math.cos(a)} ${14 * Math.sin(t) + 8 * Math.sin(a)}`}
              strokeWidth={4}
              strokeLinecap="round"
              className="stroke-danger"
            />
            <circle cx={x} cy={y} r={11} strokeWidth={1.5} className="fill-sage-soft stroke-sage" />
            <circle
              cx={xb}
              cy={yb}
              r={9}
              strokeWidth={1.5}
              className="fill-sage-soft stroke-sage"
            />
          </g>
        );
      })}
      <circle
        cx={cx - 14}
        cy={cy}
        r={10}
        strokeWidth={1.5}
        className="fill-sage-soft stroke-sage"
      />
      <circle
        cx={cx + 14}
        cy={cy}
        r={10}
        strokeWidth={1.5}
        className="fill-sage-soft stroke-sage"
      />
      <circle
        cx={cx}
        cy={cy}
        r={34}
        fill="none"
        strokeWidth={1.2}
        strokeDasharray="3 3"
        className="stroke-ink-faint"
      />

      <Label x={380} y={60} strong>
        9 + 2
      </Label>
      <Label x={380} y={84} muted>
        9 pares periféricos fundidos (verde)
      </Label>
      <Label x={380} y={104} muted>
        1 par central separado, na bainha central
      </Label>
      <rect x={380} y={124} width={22} height={6} className="fill-danger" />
      <Label x={410} y={132}>
        braços de dineína (ATPase)
      </Label>
      <line x1={380} y1={154} x2={402} y2={154} strokeWidth={2} className="stroke-ink-faint" />
      <Label x={410} y={158}>
        raios: ligam os pares ao centro
      </Label>
      <Label x={380} y={184} muted>
        nexina: une um par ao vizinho
      </Label>
      <Label x={380} y={226} strong>
        como dobra
      </Label>
      <Label x={380} y={248} muted>
        a dineína de um par puxa o vizinho;
      </Label>
      <Label x={380} y={266} muted>
        presos pela nexina, os pares não
      </Label>
      <Label x={380} y={284} muted>
        deslizam livres: o cílio se curva
      </Label>
      <Label x={380} y={322} muted>
        sem os braços: Kartagener
      </Label>
    </svg>
  );
}

/* --------------------------------------- 7. a dinâmica da actina */

function ActinaDinamica() {
  return (
    <svg viewBox="0 0 680 364">
      <Label x={14} y={28} strong>
        actina G (com ATP) → actina F, o filamento
      </Label>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={40 + i * 26}
          cy={70}
          r={8}
          strokeWidth={1}
          className="fill-danger-soft stroke-danger"
        />
      ))}
      <Label x={130} y={75} muted>
        monômeros livres
      </Label>

      {/* rolamento */}
      <Actina x0={150} x1={530} y={130} r={8} />
      <Label x={144} y={134} anchor="end" strong>
        −
      </Label>
      <Label x={540} y={134} strong>
        +
      </Label>
      <Arrow x1={600} y1={124} x2={560} y2={124} className="stroke-danger fill-danger" />
      <Label x={600} y={108} anchor="middle" muted>
        entra
      </Label>
      <Arrow x1={140} y1={150} x2={92} y2={170} className="stroke-ink-muted fill-ink-muted" />
      <Label x={60} y={188} anchor="middle" muted>
        sai
      </Label>
      <Label x={340} y={176} anchor="middle" muted>
        rolamento: entra pela +, sai pela −, e o filamento “anda”
      </Label>

      {/* nucleadores */}
      <Label x={170} y={214} anchor="middle" strong>
        Arp2/3: ramifica (≈ 70°)
      </Label>
      <Actina x0={60} x1={280} y={300} r={6} />
      <g transform="rotate(-70 170 298)">
        <Actina x0={170} x1={234} y={298} r={6} />
      </g>
      <circle cx={170} cy={298} r={8} className="fill-gold stroke-gold-deep" />
      <Label x={170} y={344} anchor="middle" muted>
        rede: lamelipódio, córtex
      </Label>

      <Label x={500} y={214} anchor="middle" strong>
        formina: filamento reto
      </Label>
      <Actina x0={400} x1={580} y={300} r={6} />
      <rect x={582} y={288} width={20} height={24} rx={6} className="fill-gold stroke-gold-deep" />
      <Label x={500} y={344} anchor="middle" muted>
        feixes: filopódio, fibras, anel contrátil
      </Label>
    </svg>
  );
}

/* ----------------------------------------------- 8. o sarcômero */

function Sarcomero() {
  const linha = (y: number, d: number, titulo: string) => {
    // d = quanto os finos entram (contração aproxima as linhas Z)
    const z1 = 60 + d;
    const z2 = 620 - d;
    return (
      <g>
        <Label x={14} y={y - 46} strong>
          {titulo}
        </Label>
        {[z1, z2].map((z) => (
          <line
            key={z}
            x1={z}
            y1={y - 34}
            x2={z}
            y2={y + 34}
            strokeWidth={4}
            className="stroke-ink"
          />
        ))}
        {/* finos (actina) */}
        {[-22, 0, 22].map((dy) => (
          <g key={dy}>
            <line
              x1={z1}
              y1={y + dy}
              x2={z1 + 200}
              y2={y + dy}
              strokeWidth={2}
              className="stroke-danger"
            />
            <line
              x1={z2}
              y1={y + dy}
              x2={z2 - 200}
              y2={y + dy}
              strokeWidth={2}
              className="stroke-danger"
            />
          </g>
        ))}
        {/* grossos (miosina) */}
        {[-11, 11].map((dy) => (
          <g key={dy}>
            <line
              x1={230}
              y1={y + dy}
              x2={450}
              y2={y + dy}
              strokeWidth={6}
              className="stroke-accent"
            />
            {Array.from({ length: 8 }, (_, i) => (
              <line
                key={i}
                x1={238 + i * 10}
                y1={y + dy}
                x2={232 + i * 10}
                y2={y + dy + (dy < 0 ? -8 : 8)}
                strokeWidth={1.5}
                className="stroke-accent"
              />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <line
                key={`d${i}`}
                x1={372 + i * 10}
                y1={y + dy}
                x2={378 + i * 10}
                y2={y + dy + (dy < 0 ? -8 : 8)}
                strokeWidth={1.5}
                className="stroke-accent"
              />
            ))}
          </g>
        ))}
      </g>
    );
  };
  return (
    <svg viewBox="0 0 680 380">
      {linha(90, 0, "relaxado")}
      <Label x={60} y={140} anchor="middle" muted>
        Z
      </Label>
      <Label x={620} y={140} anchor="middle" muted>
        Z
      </Label>
      <line x1={230} y1={146} x2={450} y2={146} strokeWidth={1.5} className="stroke-ink-muted" />
      <Label x={340} y={164} anchor="middle" muted>
        banda A (miosina): não muda
      </Label>
      <Label x={145} y={164} anchor="middle" muted>
        meia banda I
      </Label>
      <Label x={535} y={164} anchor="middle" muted>
        meia banda I
      </Label>

      {linha(262, 60, "contraído")}
      <Label x={340} y={330} anchor="middle" muted>
        as linhas Z se aproximam; a banda I e a zona central encurtam
      </Label>
      <Label x={340} y={350} anchor="middle" muted>
        os filamentos não encurtam: deslizam uns sobre os outros
      </Label>
      <rect x={430} y={14} width={20} height={4} className="fill-danger" />
      <Label x={456} y={20} muted>
        fino: actina, tropomiosina, troponina
      </Label>
      <rect x={430} y={28} width={20} height={6} className="fill-accent" />
      <Label x={456} y={36} muted>
        grosso: miosina II
      </Label>
    </svg>
  );
}

/* ------------------------------------------- 9. o ciclo da miosina */

function CicloMiosina() {
  const passos = [
    { t: "1. presa (rigor)", s: "sem ATP, a cabeça", s2: "fica grudada na actina" },
    { t: "2. ATP liga", s: "a cabeça se solta", s2: "da actina" },
    { t: "3. ATP → ADP + Pi", s: "a cabeça engatilha,", s2: "≈ 5 nm adiante" },
    { t: "4. golpe de força", s: "liga de novo, solta o Pi", s2: "e puxa a actina" },
  ];
  return (
    <svg viewBox="0 0 680 330">
      {passos.map((p, i) => {
        const x = 20 + i * 166;
        const solta = i === 1 || i === 2;
        const ang = i === 2 ? -30 : i === 3 ? 30 : 0;
        return (
          <g key={p.t}>
            <rect
              x={x}
              y={40}
              width={150}
              height={170}
              rx={10}
              strokeWidth={1}
              className="fill-surface stroke-line-strong"
            />
            <Actina x0={x + 8} x1={x + 142} y={70} r={5} />
            <line
              x1={x + 20}
              y1={180}
              x2={x + 140}
              y2={180}
              strokeWidth={8}
              className="stroke-accent"
            />
            <g transform={`rotate(${ang} ${x + 75} 170)`}>
              <line
                x1={x + 75}
                y1={176}
                x2={x + 75}
                y2={solta ? 118 : 96}
                strokeWidth={4}
                className="stroke-accent"
              />
              <ellipse
                cx={x + 75}
                cy={solta ? 108 : 86}
                rx={16}
                ry={11}
                className="fill-accent-soft stroke-accent"
                strokeWidth={1.5}
              />
            </g>
            {i === 1 || i === 2 ? (
              <Label x={x + 112} y={124} anchor="middle" muted>
                {i === 1 ? "ATP" : "ADP·Pi"}
              </Label>
            ) : null}
            {i === 3 ? (
              <Arrow
                x1={x + 40}
                y1={56}
                x2={x + 10}
                y2={56}
                className="stroke-danger fill-danger"
              />
            ) : null}
            <Label x={x + 75} y={236} anchor="middle" strong>
              {p.t}
            </Label>
            <Label x={x + 75} y={256} anchor="middle" muted>
              {p.s}
            </Label>
            <Label x={x + 75} y={272} anchor="middle" muted>
              {p.s2}
            </Label>
          </g>
        );
      })}
      <Label x={14} y={24} strong>
        a cabeça da miosina, em ciclos, puxa o filamento de actina
      </Label>
      <Label x={14} y={312} muted>
        depois do golpe sai o ADP e volta ao passo 1 · sem ATP a cabeça não se solta: rigor mortis
      </Label>
    </svg>
  );
}

/* ---------------------------------- 10. o filamento intermediário */

function FilamentoIntermediario() {
  const bastao = (x: number, y: number, w: number, cls: string) => (
    <g>
      <rect x={x} y={y - 4} width={w} height={8} rx={4} className={cls} />
    </g>
  );
  return (
    <svg viewBox="0 0 680 350">
      {/* monômero */}
      <Label x={14} y={34} strong>
        monômero
      </Label>
      <circle cx={130} cy={60} r={7} className="fill-accent-soft stroke-accent" />
      {bastao(137, 60, 140, "fill-accent stroke-accent")}
      <circle cx={284} cy={60} r={7} className="fill-accent-soft stroke-accent" />
      <Label x={300} y={65} muted>
        bastão em α-hélice com duas pontas globulares
      </Label>

      {/* dímero */}
      <Label x={14} y={110} strong>
        dímero
      </Label>
      <path
        d="M137 132 q17 -10 35 0 t35 0 t35 0 t35 0"
        fill="none"
        strokeWidth={5}
        className="stroke-accent"
      />
      <path
        d="M137 132 q17 10 35 0 t35 0 t35 0 t35 0"
        fill="none"
        strokeWidth={5}
        className="stroke-primary"
      />
      <Label x={300} y={137} muted>
        dois enrolados em super-hélice, lado a lado
      </Label>

      {/* tetrâmero */}
      <Label x={14} y={186} strong>
        tetrâmero
      </Label>
      {bastao(137, 200, 140, "fill-accent stroke-accent")}
      {bastao(177, 214, 140, "fill-primary stroke-primary")}
      <Arrow x1={140} y1={186} x2={190} y2={186} className="stroke-ink-muted fill-ink-muted" />
      <Arrow x1={320} y1={230} x2={270} y2={230} className="stroke-ink-muted fill-ink-muted" />
      <Label x={330} y={212} muted>
        dois dímeros em sentidos opostos:
      </Label>
      <Label x={330} y={228} muted>
        as pontas se anulam, sem + nem −
      </Label>

      {/* filamento */}
      <Label x={14} y={278} strong>
        filamento
      </Label>
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M120 ${286 + i * 4} q60 ${i % 2 === 0 ? -6 : 6} 120 0 t120 0 t120 0 t120 0`}
          fill="none"
          strokeWidth={2.4}
          className={i % 2 === 0 ? "stroke-accent" : "stroke-primary"}
        />
      ))}
      <Label x={120} y={340} muted>
        8 tetrâmeros lado a lado: um cabo de ≈ 10 nm, forte e que estica sem romper
      </Label>
    </svg>
  );
}

/* --------------------------------------- 11. a migração celular */

function MigracaoCelular() {
  const celula = (x: number, cor: string) => (
    <path
      d={`M${x} 190 q-30 0 -30 -26 q0 -34 48 -38 q48 -5 80 8 q32 12 48 34 q-8 22 -32 22 Z`}
      strokeWidth={1.8}
      className={cor}
    />
  );
  return (
    <svg viewBox="0 0 680 320">
      <line x1={10} y1={192} x2={670} y2={192} strokeWidth={3} className="stroke-line-strong" />
      <Label x={14} y={214} muted>
        substrato (matriz extracelular)
      </Label>
      {celula(60, "fill-primary-soft stroke-primary")}
      <Label x={110} y={40} anchor="middle" strong>
        1. protrusão
      </Label>
      <Label x={110} y={58} anchor="middle" muted>
        a actina polimeriza na frente
      </Label>
      <Label x={110} y={74} anchor="middle" muted>
        (lamelipódio, filopódio)
      </Label>
      <Arrow x1={212} y1={166} x2={244} y2={166} className="stroke-danger fill-danger" />

      {celula(290, "fill-primary-soft stroke-primary")}
      <Label x={348} y={40} anchor="middle" strong>
        2. adesão
      </Label>
      <Label x={348} y={58} anchor="middle" muted>
        a frente se prende
      </Label>
      <Label x={348} y={74} anchor="middle" muted>
        ao substrato
      </Label>
      {[396, 412, 428].map((x) => (
        <rect key={x} x={x} y={186} width={8} height={8} className="fill-gold stroke-gold-deep" />
      ))}

      {celula(510, "fill-primary-soft stroke-primary")}
      <Label x={568} y={40} anchor="middle" strong>
        3. tração
      </Label>
      <Label x={568} y={58} anchor="middle" muted>
        actina e miosina contraem
      </Label>
      <Label x={568} y={74} anchor="middle" muted>
        e puxam a traseira
      </Label>
      <Arrow x1={500} y1={172} x2={540} y2={172} className="stroke-accent fill-accent" />
      <Label x={340} y={266} anchor="middle" muted>
        é assim que o neutrófilo persegue uma bactéria
      </Label>
    </svg>
  );
}

export function CytoskeletonDrawing({ kind }: { kind: CytoskeletonKind }) {
  switch (kind) {
    case "tres-filamentos":
      return <TresFilamentos />;
    case "microtubulo-estrutura":
      return <MicrotubuloEstrutura />;
    case "instabilidade-dinamica":
      return <InstabilidadeDinamica />;
    case "centrossomo":
      return <Centrossomo />;
    case "motores-microtubulo":
      return <MotoresMicrotubulo />;
    case "axonema":
      return <Axonema />;
    case "actina-dinamica":
      return <ActinaDinamica />;
    case "sarcomero":
      return <Sarcomero />;
    case "ciclo-miosina":
      return <CicloMiosina />;
    case "filamento-intermediario":
      return <FilamentoIntermediario />;
    case "migracao-celular":
      return <MigracaoCelular />;
  }
}
