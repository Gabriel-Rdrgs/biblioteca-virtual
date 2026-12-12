import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de mitocôndria (AES 1): respiração em etapas, cadeia
 * respiratória, ATP-sintase, desacopladores, importação de proteínas, DNA
 * mitocondrial, herança materna e endossimbiose. Desenhos didáticos, sem
 * escala, só com os tokens do tema; nenhum vem de figura de livro.
 */

export const MITOCHONDRIA_KINDS = [
  "respiracao-etapas",
  "cadeia-respiratoria",
  "atp-sintase",
  "desacopladores",
  "importacao-mitocondrial",
  "dna-mitocondrial",
  "heranca-mitocondrial",
  "endossimbiose",
] as const;
export type MitochondriaKind = (typeof MITOCHONDRIA_KINDS)[number];

export function isMitochondriaKind(kind: EsquemaKind): kind is MitochondriaKind {
  return (MITOCHONDRIA_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/** Membrana interna horizontal, como faixa de bicamada. */
function Faixa({ x0, x1, y, h = 44 }: { x0: number; x1: number; y: number; h?: number }) {
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={h} className="fill-gold/25" />
      <line x1={x0} y1={y} x2={x1} y2={y} strokeWidth={2} className="stroke-gold-deep" />
      <line x1={x0} y1={y + h} x2={x1} y2={y + h} strokeWidth={2} className="stroke-gold-deep" />
    </g>
  );
}

/** Um complexo de proteína atravessando a membrana. */
function Complexo({
  x,
  y,
  w,
  h,
  nome,
  tom = "primary",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  nome: string;
  tom?: "primary" | "accent" | "sage" | "danger";
}) {
  const cls = {
    primary: "fill-primary-soft stroke-primary",
    accent: "fill-accent-soft stroke-accent",
    sage: "fill-sage-soft stroke-sage",
    danger: "fill-danger-soft stroke-danger",
  }[tom];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} strokeWidth={1.8} className={cls} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 5}
        textAnchor="middle"
        fontSize={15}
        fontWeight={700}
        className="fill-ink"
      >
        {nome}
      </text>
    </g>
  );
}

/** Uma mitocôndria pequena, em elipse com cristas. */
function MitoPequena({
  x,
  y,
  w = 30,
  h = 16,
  mutada = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  mutada?: boolean;
}) {
  const cls = mutada ? "fill-ink-faint stroke-ink" : "fill-danger-soft stroke-danger";
  const linha = mutada ? "stroke-ink" : "stroke-danger";
  return (
    <g>
      <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} strokeWidth={1.3} className={cls} />
      {[-0.22, 0, 0.22].map((f) => (
        <line
          key={f}
          x1={x + f * w}
          y1={y - h / 2 + 3}
          x2={x + f * w}
          y2={y + h / 2 - 3}
          strokeWidth={1.1}
          className={linha}
        />
      ))}
    </g>
  );
}

/* ----------------------------------------- 1. a respiração em etapas */

function RespiracaoEtapas() {
  return (
    <svg viewBox="0 0 680 350">
      {/* citosol */}
      <Label x={14} y={26} strong>
        citosol
      </Label>
      <Label x={100} y={70} anchor="middle" strong>
        glicose
      </Label>
      <Arrow x1={100} y1={78} x2={100} y2={128} />
      <Label x={108} y={108} muted>
        glicólise
      </Label>
      <Label x={100} y={148} anchor="middle" strong>
        2 piruvato
      </Label>
      <Label x={100} y={176} anchor="middle" muted>
        + 2 ATP
      </Label>
      <Label x={100} y={194} anchor="middle" muted>
        (sem O₂)
      </Label>
      <Label x={100} y={250} anchor="middle" strong>
        ácidos graxos
      </Label>

      {/* mitocôndria */}
      <ellipse
        cx={440}
        cy={180}
        rx={228}
        ry={150}
        strokeWidth={2.4}
        className="fill-surface stroke-danger"
      />
      <ellipse
        cx={440}
        cy={180}
        rx={212}
        ry={134}
        strokeWidth={2}
        className="fill-danger-soft stroke-danger"
      />
      <Label x={440} y={22} anchor="middle" muted>
        mitocôndria
      </Label>

      <Arrow x1={150} y1={144} x2={262} y2={112} />
      <Arrow x1={160} y1={246} x2={262} y2={226} />

      <Label x={276} y={106} strong>
        piruvato → acetil-CoA + CO₂
      </Label>
      <Label x={276} y={232} strong>
        β-oxidação → acetil-CoA
      </Label>
      <Arrow x1={360} y1={114} x2={398} y2={148} />
      <Arrow x1={360} y1={218} x2={398} y2={188} />

      <circle cx={440} cy={168} r={38} strokeWidth={2} className="fill-surface stroke-accent" />
      <Label x={440} y={164} anchor="middle" strong>
        ciclo de
      </Label>
      <Label x={440} y={180} anchor="middle" strong>
        Krebs
      </Label>
      <Label x={490} y={132} muted>
        CO₂
      </Label>
      <Arrow x1={478} y1={168} x2={538} y2={168} />
      <Label x={546} y={164} strong>
        NADH, FADH₂
      </Label>
      <Arrow x1={590} y1={174} x2={590} y2={228} />

      <rect
        x={474}
        y={236}
        width={164}
        height={52}
        rx={10}
        strokeWidth={1.8}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={556} y={256} anchor="middle" strong>
        cadeia + ATP-sintase
      </Label>
      <Label x={556} y={274} anchor="middle" muted>
        O₂ → H₂O · muito ATP
      </Label>
      <Label x={330} y={290} anchor="middle" muted>
        matriz · membrana interna
      </Label>
    </svg>
  );
}

/* --------------------------------------- 2. a cadeia respiratória */

function CadeiaRespiratoria() {
  const yM = 150;
  const h = 50;
  const hp = (x: number) => (
    <g key={`h${x}`}>
      <Arrow
        x1={x}
        y1={yM + h + 30}
        x2={x}
        y2={yM - 30}
        className="stroke-gold-deep fill-gold-deep"
      />
      <Label x={x + 6} y={yM - 34}>
        H⁺
      </Label>
    </g>
  );
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={26} strong>
        espaço intermembranas (crista): muito H⁺, lado positivo
      </Label>
      <Label x={14} y={342} strong>
        matriz: pouco H⁺ (pH ≈ 8), lado negativo
      </Label>
      <Faixa x0={0} x1={680} y={yM} h={h} />

      {/* complexos */}
      <Complexo x={46} y={yM - 24} w={82} h={h + 48} nome="I" />
      <Complexo x={150} y={yM + 20} w={58} h={52} nome="II" tom="sage" />
      <circle
        cx={244}
        cy={yM + h / 2}
        r={14}
        className="fill-gold stroke-gold-deep"
        strokeWidth={1.5}
      />
      <text
        x={244}
        y={yM + h / 2 + 5}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        className="fill-ink"
      >
        Q
      </text>
      <Complexo x={282} y={yM - 24} w={82} h={h + 48} nome="III" />
      <circle
        cx={404}
        cy={yM - 30}
        r={13}
        className="fill-danger-soft stroke-danger"
        strokeWidth={1.5}
      />
      <text
        x={404}
        y={yM - 25}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        className="fill-ink"
      >
        c
      </text>
      <Complexo x={430} y={yM - 24} w={82} h={h + 48} nome="IV" />
      {/* ATP-sintase */}
      <rect
        x={566}
        y={yM - 6}
        width={46}
        height={h + 12}
        rx={10}
        strokeWidth={1.8}
        className="fill-accent-soft stroke-accent"
      />
      <rect x={584} y={yM + h + 6} width={10} height={24} className="fill-accent stroke-accent" />
      <circle
        cx={589}
        cy={yM + h + 52}
        r={24}
        strokeWidth={1.8}
        className="fill-accent-soft stroke-accent"
      />
      <Arrow
        x1={620}
        y1={yM - 30}
        x2={620}
        y2={yM + h + 28}
        className="stroke-gold-deep fill-gold-deep"
      />
      <Label x={626} y={yM - 34}>
        H⁺
      </Label>
      <Label x={589} y={yM + h + 96} anchor="middle" strong>
        ATP
      </Label>
      <Label x={589} y={yM - 60} anchor="middle" muted>
        ATP-sintase
      </Label>

      {/* bombeamento */}
      {hp(116)}
      {hp(352)}
      {hp(500)}

      {/* elétrons */}
      <Label x={40} y={yM + h + 70}>
        NADH → NAD⁺
      </Label>
      <Arrow
        x1={88}
        y1={yM + h + 52}
        x2={88}
        y2={yM + h + 30}
        className="stroke-primary fill-primary"
      />
      <Label x={179} y={yM + h + 96} anchor="middle" muted>
        succinato (FADH₂)
      </Label>
      <Arrow
        x1={179}
        y1={yM + h + 80}
        x2={179}
        y2={yM + h + 26}
        className="stroke-primary fill-primary"
      />
      <Arrow x1={128} y1={yM + 30} x2={228} y2={yM + 30} className="stroke-primary fill-primary" />
      <Arrow x1={208} y1={yM + 40} x2={230} y2={yM + 32} className="stroke-primary fill-primary" />
      <Arrow x1={258} y1={yM + 30} x2={282} y2={yM + 30} className="stroke-primary fill-primary" />
      <Arrow x1={364} y1={yM - 10} x2={392} y2={yM - 26} className="stroke-primary fill-primary" />
      <Arrow x1={416} y1={yM - 26} x2={432} y2={yM - 12} className="stroke-primary fill-primary" />
      <Arrow
        x1={471}
        y1={yM + h + 26}
        x2={471}
        y2={yM + h + 52}
        className="stroke-primary fill-primary"
      />
      <Label x={471} y={yM + h + 70} anchor="middle">
        O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O
      </Label>
      <Label x={14} y={56} muted>
        caminho dos elétrons: NADH → I → Q → III → citocromo c → IV → O₂
      </Label>
      <Label x={14} y={74} muted>
        II não bombeia H⁺ · cianeto bloqueia o IV
      </Label>
    </svg>
  );
}

/* ------------------------------------------------ 3. a ATP-sintase */

function AtpSintase() {
  const cx = 250;
  return (
    <svg viewBox="0 0 680 400">
      <Label x={14} y={26} strong>
        espaço da crista (muito H⁺)
      </Label>
      <Faixa x0={0} x1={680} y={90} h={56} />
      <Label x={14} y={384} strong>
        matriz
      </Label>

      {/* anel c (rotor) */}
      <ellipse
        cx={cx}
        cy={118}
        rx={70}
        ry={24}
        strokeWidth={2}
        className="fill-primary-soft stroke-primary"
      />
      {[-52, -30, -8, 14, 36, 56].map((dx) => (
        <line
          key={dx}
          x1={cx + dx}
          y1={98}
          x2={cx + dx}
          y2={138}
          strokeWidth={1.2}
          className="stroke-primary"
        />
      ))}
      <path
        d={`M${cx - 60} 160 A70 18 0 0 0 ${cx + 60} 160`}
        fill="none"
        strokeWidth={2}
        className="stroke-primary"
      />
      <Arrow x1={cx + 50} y1={165} x2={cx + 64} y2={158} className="stroke-primary fill-primary" />

      {/* subunidade a + haste do estator */}
      <rect
        x={cx + 76}
        y={92}
        width={34}
        height={52}
        rx={8}
        strokeWidth={1.8}
        className="fill-sage-soft stroke-sage"
      />
      <rect x={cx + 88} y={144} width={10} height={130} className="fill-sage stroke-sage" />
      <path
        d={`M${cx + 93} 274 Q${cx + 93} 296 ${cx + 60} 296`}
        fill="none"
        strokeWidth={8}
        className="stroke-sage"
      />

      {/* fluxo de H+ */}
      <Arrow
        x1={cx + 70}
        y1={52}
        x2={cx + 70}
        y2={98}
        className="stroke-gold-deep fill-gold-deep"
      />
      <Label x={cx + 54} y={48}>
        H⁺
      </Label>
      <Arrow
        x1={cx + 70}
        y1={140}
        x2={cx + 70}
        y2={186}
        className="stroke-gold-deep fill-gold-deep"
      />

      {/* haste central */}
      <rect x={cx - 7} y={140} width={14} height={110} className="fill-primary stroke-primary" />

      {/* cabeça F1: 3 α + 3 β */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        const x = cx + 52 * Math.cos(a);
        const y = 296 + 26 * Math.sin(a);
        const beta = i % 2 === 1;
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={22}
              strokeWidth={1.6}
              className={beta ? "fill-accent-soft stroke-accent" : "fill-surface stroke-accent"}
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontSize={14}
              fontWeight={700}
              className="fill-ink"
            >
              {beta ? "β" : "α"}
            </text>
          </g>
        );
      })}
      <Arrow x1={cx - 100} y1={300} x2={cx - 150} y2={330} className="stroke-sage fill-sage" />
      <Label x={cx - 226} y={350}>
        ADP + Pi → ATP
      </Label>

      {/* rótulos */}
      <Label x={420} y={112} strong>
        Fo: o rotor na membrana
      </Label>
      <Label x={420} y={130} muted>
        anel de 8 subunidades c (mamíferos)
      </Label>
      <Label x={420} y={190} strong>
        haste central gira
      </Label>
      <Label x={420} y={208} muted>
        ≈ 8.000 rotações por minuto
      </Label>
      <Label x={420} y={268} strong>
        F1: a cabeça parada
      </Label>
      <Label x={420} y={286} muted>
        3 α + 3 β; o ATP se forma nos β
      </Label>
      <Label x={420} y={304} muted>
        3 ATP por volta · ≈ 3 H⁺ por ATP
      </Label>
      <Label x={420} y={346} muted>
        a haste lateral (estator) segura a cabeça
      </Label>
    </svg>
  );
}

/* ----------------------------------------------- 4. desacopladores */

function Painel({
  x0,
  titulo,
  sub,
  modo,
}: {
  x0: number;
  titulo: string;
  sub: string;
  modo: "normal" | "calor" | "bloqueio";
}) {
  const y = 120;
  return (
    <g>
      <Label x={x0 + 105} y={28} anchor="middle" strong>
        {titulo}
      </Label>
      <Label x={x0 + 105} y={46} anchor="middle" muted>
        {sub}
      </Label>
      <Faixa x0={x0} x1={x0 + 210} y={y} h={40} />
      <Complexo
        x={x0 + 14}
        y={y - 14}
        w={52}
        h={68}
        nome={modo === "bloqueio" ? "✕ IV" : "I–IV"}
        tom={modo === "bloqueio" ? "danger" : "primary"}
      />
      {modo !== "bloqueio" ? (
        <Arrow
          x1={x0 + 74}
          y1={y + 78}
          x2={x0 + 74}
          y2={y - 30}
          className="stroke-gold-deep fill-gold-deep"
        />
      ) : null}
      <rect
        x={x0 + 150}
        y={y - 4}
        width={40}
        height={48}
        rx={8}
        strokeWidth={1.6}
        className="fill-accent-soft stroke-accent"
      />
      <circle
        cx={x0 + 170}
        cy={y + 72}
        r={16}
        strokeWidth={1.6}
        className="fill-accent-soft stroke-accent"
      />
      {modo === "normal" ? (
        <>
          <Arrow
            x1={x0 + 200}
            y1={y - 30}
            x2={x0 + 200}
            y2={y + 60}
            className="stroke-gold-deep fill-gold-deep"
          />
          <Label x={x0 + 170} y={y + 112} anchor="middle" strong>
            ATP
          </Label>
        </>
      ) : null}
      {modo === "calor" ? (
        <>
          <rect
            x={x0 + 92}
            y={y - 4}
            width={28}
            height={48}
            rx={6}
            strokeWidth={1.6}
            className="fill-danger-soft stroke-danger"
          />
          <Arrow
            x1={x0 + 106}
            y1={y - 30}
            x2={x0 + 106}
            y2={y + 70}
            className="stroke-danger fill-danger"
          />
          <Label x={x0 + 106} y={y + 92} anchor="middle" strong>
            calor
          </Label>
          <Label x={x0 + 170} y={y + 112} anchor="middle" muted>
            pouco ATP
          </Label>
        </>
      ) : null}
      {modo === "bloqueio" ? (
        <Label x={x0 + 105} y={y + 112} anchor="middle" muted>
          sem gradiente, sem ATP
        </Label>
      ) : null}
    </g>
  );
}

function Desacopladores() {
  return (
    <svg viewBox="0 0 680 290">
      <Painel x0={8} titulo="acoplada" sub="H⁺ volta pela ATP-sintase" modo="normal" />
      <Painel x0={236} titulo="desacoplada" sub="termogenina ou dinitrofenol" modo="calor" />
      <Painel x0={464} titulo="bloqueada" sub="cianeto prende o complexo IV" modo="bloqueio" />
      <Label x={14} y={276} muted>
        em cima: espaço intermembranas · embaixo: matriz
      </Label>
    </svg>
  );
}

/* --------------------------------------- 5. importação de proteínas */

function ImportacaoMitocondrial() {
  const yE = 110;
  const yI = 200;
  return (
    <svg viewBox="0 0 680 380">
      <Label x={14} y={26} strong>
        citosol
      </Label>
      <Faixa x0={0} x1={680} y={yE} h={22} />
      <Label x={14} y={yE + 50} muted>
        espaço intermembranas
      </Label>
      <Faixa x0={0} x1={680} y={yI} h={22} />
      <Label x={14} y={370} strong>
        matriz
      </Label>
      <Label x={672} y={yE - 8} anchor="end" muted>
        membrana externa
      </Label>
      <Label x={672} y={yI - 8} anchor="end" muted>
        membrana interna (potencial: matriz negativa)
      </Label>

      {/* canais */}
      <rect
        x={300}
        y={yE - 8}
        width={44}
        height={38}
        rx={6}
        strokeWidth={1.8}
        className="fill-primary-soft stroke-primary"
      />
      <Label x={250} y={yE + 18} anchor="end" strong>
        TOM
      </Label>
      <rect
        x={300}
        y={yI - 8}
        width={44}
        height={38}
        rx={6}
        strokeWidth={1.8}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={250} y={yI + 18} anchor="end" strong>
        TIM23
      </Label>

      {/* cadeia que entra */}
      <path
        d={`M322 ${yE + 30} L322 ${yI + 40} Q330 ${yI + 70} 360 ${yI + 76}`}
        fill="none"
        strokeWidth={3}
        className="stroke-danger"
      />
      <path
        d="M322 98 Q300 70 330 56 Q360 42 340 24"
        fill="none"
        strokeWidth={3}
        className="stroke-danger"
      />
      <rect
        x={354}
        y={yI + 66}
        width={34}
        height={18}
        rx={5}
        className="fill-gold stroke-gold-deep"
      />
      <Label x={371} y={yI + 80} anchor="middle" strong>
        + + +
      </Label>
      <Label x={398} y={yI + 80} muted>
        sinal N-terminal (hélice com cargas +)
      </Label>

      {/* chaperonas */}
      <ellipse
        cx={372}
        cy={52}
        rx={28}
        ry={14}
        strokeWidth={1.5}
        className="fill-sage-soft stroke-sage"
      />
      <Label x={372} y={57} anchor="middle" strong>
        hsp70
      </Label>
      <Label x={410} y={46}>
        mantém a cadeia desdobrada (ATP)
      </Label>
      <ellipse
        cx={280}
        cy={yI + 92}
        rx={28}
        ry={14}
        strokeWidth={1.5}
        className="fill-sage-soft stroke-sage"
      />
      <Label x={280} y={yI + 97} anchor="middle" strong>
        hsp70
      </Label>
      <Label x={250} y={yI + 120} anchor="end" muted>
        puxa a cadeia para dentro (ATP)
      </Label>

      {/* peptidase e dobramento */}
      <Arrow x1={470} y1={yI + 118} x2={404} y2={yI + 90} className="stroke-danger fill-danger" />
      <Label x={476} y={yI + 124}>
        peptidase corta o sinal
      </Label>
      <circle
        cx={560}
        cy={yI + 152}
        r={20}
        strokeWidth={1.6}
        className="fill-danger-soft stroke-danger"
      />
      <Label x={540} y={yI + 158} anchor="end" muted>
        hsp60 ajuda a dobrar →
      </Label>

      <Label x={672} y={yI - 50} anchor="end" muted>
        passa pelas duas membranas de uma vez,
      </Label>
      <Label x={672} y={yI - 34} anchor="end" muted>
        num ponto de contato
      </Label>
    </svg>
  );
}

/* -------------------------------------------- 6. o DNA mitocondrial */

function DnaMitocondrial() {
  const cx = 160;
  const cy = 170;
  const r = 104;
  const arco = (a0: number, a1: number, cls: string) => {
    const p = (a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return (
      <path
        d={`M${x0} ${y0} A${r} ${r} 0 ${large} 1 ${x1} ${y1}`}
        fill="none"
        strokeWidth={14}
        className={cls}
      />
    );
  };
  return (
    <svg viewBox="0 0 680 340">
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        strokeWidth={14}
        className="stroke-surface-sunken"
      />
      {arco(-1.4, 2.2, "stroke-danger")}
      {arco(2.25, 3.5, "stroke-sage")}
      {arco(3.55, 4.4, "stroke-accent")}
      {/* pequenos tRNAs */}
      {[-1.45, -0.5, 0.4, 1.3, 2.23, 3.52, 4.42].map((a) => (
        <circle
          key={a}
          cx={cx + r * Math.cos(a)}
          cy={cy + r * Math.sin(a)}
          r={5}
          className="fill-gold stroke-gold-deep"
        />
      ))}
      <Label x={cx} y={cy - 6} anchor="middle" strong>
        ≈ 16.600 pb
      </Label>
      <Label x={cx} y={cy + 14} anchor="middle" muted>
        anel, várias cópias
      </Label>

      <rect x={318} y={44} width={16} height={12} className="fill-danger" />
      <Label x={342} y={55}>
        13 proteínas: partes da cadeia e da ATP-sintase
      </Label>
      <rect x={318} y={70} width={16} height={12} className="fill-accent" />
      <Label x={342} y={81}>
        2 RNAs ribossômicos
      </Label>
      <circle cx={326} cy={102} r={6} className="fill-gold stroke-gold-deep" />
      <Label x={342} y={107}>
        22 RNAs transportadores
      </Label>
      <rect x={318} y={122} width={16} height={12} className="fill-sage" />
      <Label x={342} y={133}>
        pequeno trecho não codificador
      </Label>

      <Label x={318} y={186} strong>
        o que o núcleo faz pela mitocôndria
      </Label>
      <Label x={318} y={206} muted>
        ≈ 1.000 proteínas, entre elas as do Krebs,
      </Label>
      <Label x={318} y={222} muted>
        a maior parte da cadeia, a DNA-polimerase
      </Label>
      <Label x={318} y={238} muted>
        e as proteínas dos ribossomos mitocondriais
      </Label>
      <Label x={318} y={278} strong>
        diferenças do sistema nuclear
      </Label>
      <Label x={318} y={298} muted>
        sem íntrons · 4 dos 64 códons mudam (UGA = triptofano)
      </Label>
      <Label x={318} y={314} muted>
        ribossomo de tipo bacteriano: o cloranfenicol o inibe
      </Label>
    </svg>
  );
}

/* --------------------------------------- 7. a herança mitocondrial */

const CELULAS = [
  { x: 340, mut: 1, txt: "poucas mutadas", sub: "sem sintoma" },
  { x: 460, mut: 4, txt: "metade", sub: "variável" },
  { x: 580, mut: 7, txt: "maioria mutada", sub: "doença" },
] as const;

function HerancaMitocondrial() {
  const pos = [
    [-18, -14],
    [14, -16],
    [-24, 8],
    [6, 2],
    [24, 14],
    [-6, 22],
    [-30, -2],
    [30, -4],
  ] as const;
  return (
    <svg viewBox="0 0 680 330">
      {/* óvulo */}
      <circle cx={110} cy={150} r={86} strokeWidth={2} className="fill-surface stroke-danger" />
      {[
        [-50, -40, false],
        [-10, -50, true],
        [30, -40, false],
        [-55, 0, false],
        [-15, -10, false],
        [25, 0, true],
        [55, 10, false],
        [-40, 40, false],
        [0, 35, false],
        [40, 45, false],
      ].map(([dx, dy, m]) => (
        <MitoPequena
          key={`${dx},${dy}`}
          x={110 + Number(dx)}
          y={150 + Number(dy)}
          mutada={Boolean(m)}
        />
      ))}
      <Label x={110} y={260} anchor="middle" strong>
        óvulo
      </Label>
      <Label x={110} y={278} anchor="middle" muted>
        ≈ 100 mil cópias de DNAmt
      </Label>
      <Label x={110} y={294} anchor="middle" muted>
        mistura: heteroplasmia
      </Label>

      {/* espermatozoide */}
      <ellipse
        cx={250}
        cy={60}
        rx={14}
        ry={9}
        className="fill-surface stroke-ink-muted"
        strokeWidth={1.5}
      />
      <path
        d="M264 60 q16 -8 32 0 q16 8 32 0"
        fill="none"
        strokeWidth={1.6}
        className="stroke-ink-muted"
      />
      <Label x={238} y={92} muted>
        as do espermatozoide
      </Label>
      <Label x={238} y={108} muted>
        são eliminadas
      </Label>

      {/* divisões */}
      <Arrow x1={202} y1={150} x2={286} y2={150} />
      <Label x={244} y={176} anchor="middle" muted>
        divisões,
      </Label>
      <Label x={244} y={192} anchor="middle" muted>
        ao acaso
      </Label>

      {CELULAS.map((c) => (
        <g key={c.x}>
          <circle
            cx={c.x}
            cy={150}
            r={44}
            strokeWidth={1.8}
            className="fill-surface stroke-ink-muted"
          />
          {pos.map(([dx, dy], j) => (
            <MitoPequena key={j} x={c.x + dx} y={150 + dy} w={20} h={11} mutada={j < c.mut} />
          ))}
          <Label x={c.x} y={216} anchor="middle" strong>
            {c.txt}
          </Label>
          <Label x={c.x} y={232} anchor="middle" muted>
            {c.sub}
          </Label>
        </g>
      ))}
      <Label x={400} y={300} anchor="middle" muted>
        a mãe passa a filhos e filhas; só as filhas passam adiante
      </Label>
      <Label x={400} y={318} anchor="middle" muted>
        músculo e nervo, que gastam muito ATP, sofrem primeiro
      </Label>
    </svg>
  );
}

/* --------------------------------------------- 8. a endossimbiose */

function Endossimbiose() {
  return (
    <svg viewBox="0 0 680 320">
      {[
        [110, "1. a célula engloba", "uma bactéria aeróbia"],
        [340, "2. a bactéria fica", "numa vesícula"],
        [570, "3. vira mitocôndria", "e manda genes ao núcleo"],
      ].map(([x, t, s]) => (
        <g key={String(t)}>
          <Label x={Number(x)} y={28} anchor="middle" strong>
            {String(t)}
          </Label>
          <Label x={Number(x)} y={46} anchor="middle" muted>
            {String(s)}
          </Label>
        </g>
      ))}
      {/* 1 */}
      <path
        d="M30 180 Q30 80 110 80 Q190 80 190 150 L160 150 Q150 115 120 125 Q95 135 110 165 L190 170 Q190 260 110 260 Q30 260 30 180Z"
        strokeWidth={2}
        className="fill-surface stroke-primary"
      />
      <rect
        x={128}
        y={138}
        width={44}
        height={22}
        rx={11}
        strokeWidth={2}
        className="fill-danger-soft stroke-danger"
      />
      <Arrow x1={200} y1={170} x2={250} y2={170} />

      {/* 2 */}
      <circle cx={340} cy={170} r={90} strokeWidth={2} className="fill-surface stroke-primary" />
      <rect
        x={306}
        y={150}
        width={68}
        height={40}
        rx={20}
        strokeWidth={2.4}
        className="fill-surface stroke-primary"
      />
      <rect
        x={312}
        y={156}
        width={56}
        height={28}
        rx={14}
        strokeWidth={2}
        className="fill-danger-soft stroke-danger"
      />
      <Arrow x1={436} y1={170} x2={486} y2={170} />

      {/* 3 */}
      <circle cx={570} cy={170} r={90} strokeWidth={2} className="fill-surface stroke-primary" />
      <circle
        cx={570}
        cy={210}
        r={22}
        strokeWidth={1.6}
        className="fill-primary-soft stroke-primary"
      />
      <Label x={570} y={244} anchor="middle" muted>
        núcleo
      </Label>
      <MitoPequena x={570} y={136} w={70} h={34} />
      <Arrow x1={560} y1={156} x2={566} y2={186} className="stroke-gold-deep fill-gold-deep" />

      <Label x={14} y={288} muted>
        membrana externa: parecida com a da célula · interna: parecida com a da bactéria
        (cardiolipina, cadeia)
      </Label>
      <Label x={14} y={306} muted>
        provas: DNA circular, ribossomo de tipo bacteriano, divisão por fissão, sensível a
        antibióticos
      </Label>
    </svg>
  );
}

export function MitochondriaDrawing({ kind }: { kind: MitochondriaKind }) {
  switch (kind) {
    case "respiracao-etapas":
      return <RespiracaoEtapas />;
    case "cadeia-respiratoria":
      return <CadeiaRespiratoria />;
    case "atp-sintase":
      return <AtpSintase />;
    case "desacopladores":
      return <Desacopladores />;
    case "importacao-mitocondrial":
      return <ImportacaoMitocondrial />;
    case "dna-mitocondrial":
      return <DnaMitocondrial />;
    case "heranca-mitocondrial":
      return <HerancaMitocondrial />;
    case "endossimbiose":
      return <Endossimbiose />;
  }
}
