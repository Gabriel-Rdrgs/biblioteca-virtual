import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de lisossomos, peroxissomos e autofagia (AES 1).
 * Desenhos didáticos, sem escala, só com os tokens do tema; os rótulos
 * repetem a descrição de domain/esquema e nenhum desenho vem de figura de
 * livro.
 */

export const LYSOSOME_KINDS = [
  "lisossomo-estrutura",
  "vias-lisossomo",
  "endossomo-maturacao",
  "destinos-receptores",
  "autofagia",
  "proteassomo",
  "peroxissomo",
] as const;
export type LysosomeKind = (typeof LYSOSOME_KINDS)[number];

export function isLysosomeKind(kind: EsquemaKind): kind is LysosomeKind {
  return (LYSOSOME_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/** Uma organela redonda de membrana simples. */
function Bolsa({
  x,
  y,
  r,
  tom = "primary",
  tracejada = false,
}: {
  x: number;
  y: number;
  r: number;
  tom?: "primary" | "accent" | "sage" | "gold";
  tracejada?: boolean;
}) {
  const cls = {
    primary: "fill-primary-soft stroke-primary",
    accent: "fill-accent-soft stroke-accent",
    sage: "fill-sage-soft stroke-sage",
    gold: "fill-surface stroke-gold-deep",
  }[tom];
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      strokeWidth={2}
      strokeDasharray={tracejada ? "4 3" : undefined}
      className={cls}
    />
  );
}

/** Pontinhos de hidrolase (enzimas) dentro de uma organela. */
function Hidrolases({ x, y, n = 5, r = 22 }: { x: number; y: number; n?: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.4;
        const rr = r * (i % 2 === 0 ? 0.55 : 0.85);
        return (
          <circle
            key={i}
            cx={x + rr * Math.cos(a)}
            cy={y + rr * Math.sin(a)}
            r={3.5}
            className="fill-gold stroke-gold-deep"
          />
        );
      })}
    </g>
  );
}

/** Uma mitocôndria pequena (elipse com cristas), como carga da autofagia. */
function Mito({ x, y, w = 36, h = 18 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={w / 2}
        ry={h / 2}
        strokeWidth={1.4}
        className="fill-danger-soft stroke-danger"
      />
      {[-0.25, 0, 0.25].map((f) => (
        <line
          key={f}
          x1={x + f * w}
          y1={y - h / 2 + 3}
          x2={x + f * w}
          y2={y + h / 2 - 3}
          strokeWidth={1.2}
          className="stroke-danger"
        />
      ))}
    </g>
  );
}

/** A membrana plasmática como linha grossa horizontal. */
function MembranaH({ x0, x1, y }: { x0: number; x1: number; y: number }) {
  return (
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} strokeWidth={2} className="stroke-primary" />
      <line x1={x0} y1={y + 8} x2={x1} y2={y + 8} strokeWidth={2} className="stroke-primary" />
    </g>
  );
}

/* --------------------------------------------- 1. o lisossomo por dentro */

function LisossomoEstrutura() {
  const cx = 220;
  const cy = 170;
  const r = 108;
  return (
    <svg viewBox="0 0 680 340">
      <Label x={14} y={26} muted>
        citosol: pH ≈ 7,2
      </Label>
      <circle cx={cx} cy={cy} r={r} strokeWidth={3} className="fill-surface stroke-primary" />
      <Label x={cx} y={cy - 30} anchor="middle" strong>
        pH 4,5–5
      </Label>
      <Hidrolases x={cx} y={cy + 6} n={9} r={46} />
      <Label x={cx} y={cy + 56} anchor="middle" muted>
        hidrolases ácidas
      </Label>

      {/* bomba de H+ no alto, à esquerda */}
      <rect
        x={cx - 98}
        y={cy - 72}
        width={30}
        height={22}
        rx={6}
        transform={`rotate(-45 ${cx - 83} ${cy - 61})`}
        strokeWidth={1.5}
        className="fill-accent-soft stroke-accent"
      />
      <Arrow
        x1={cx - 112}
        y1={cy - 92}
        x2={cx - 62}
        y2={cy - 42}
        className="stroke-accent fill-accent"
      />
      <Label x={cx - 120} y={cy - 98} anchor="end">
        H⁺
      </Label>

      {/* transportadora à direita: produtos saem */}
      <rect
        x={cx + r - 10}
        y={cy - 14}
        width={20}
        height={28}
        rx={6}
        strokeWidth={1.5}
        className="fill-sage-soft stroke-sage"
      />
      <Arrow x1={cx + r - 30} y1={cy} x2={cx + r + 40} y2={cy} className="stroke-sage fill-sage" />

      {/* açúcares da face interna da membrana */}
      {[-50, -25, 0, 25, 50].map((dx) => {
        const x = cx + dx;
        const yb = cy + Math.sqrt(r * r - dx * dx) - 4;
        return (
          <g key={dx}>
            <line x1={x} y1={yb} x2={x} y2={yb - 18} strokeWidth={1.2} className="stroke-sage" />
            <circle cx={x} cy={yb - 8} r={3} className="fill-sage-soft stroke-sage" />
            <circle cx={x} cy={yb - 18} r={3} className="fill-sage-soft stroke-sage" />
          </g>
        );
      })}

      <Label x={380} y={60} strong>
        bomba de H⁺ (ATPase tipo V)
      </Label>
      <Label x={380} y={78} muted>
        gasta ATP e acidifica o lúmen
      </Label>
      <Label x={380} y={156} strong>
        transportadoras
      </Label>
      <Label x={380} y={174} muted>
        aminoácidos, açúcares e nucleotídeos
      </Label>
      <Label x={380} y={190} muted>
        saem para o citosol e são reusados
      </Label>
      <Label x={380} y={262} strong>
        membrana muito glicosilada
      </Label>
      <Label x={380} y={280} muted>
        os açúcares do lado de dentro protegem
      </Label>
      <Label x={380} y={296} muted>
        as proteínas da membrana das enzimas
      </Label>
      <Label x={14} y={330} muted>
        se uma enzima escapar, o pH neutro do citosol a deixa quase inativa
      </Label>
    </svg>
  );
}

/* -------------------------------------- 2. as vias que chegam ao lisossomo */

function ViasLisossomo() {
  const lx = 340;
  const ly = 250;
  return (
    <svg viewBox="0 0 680 380">
      <MembranaH x0={0} x1={680} y={36} />
      <Label x={14} y={24} muted>
        membrana plasmática
      </Label>

      {/* endocitose: vesícula → endossomo precoce → tardio */}
      <Label x={110} y={70} anchor="middle" strong>
        endocitose
      </Label>
      <Bolsa x={110} y={92} r={9} />
      <Arrow x1={118} y1={102} x2={142} y2={128} />
      <Bolsa x={160} y={146} r={22} />
      <Label x={132} y={176} anchor="end" muted>
        endossomo precoce
      </Label>
      <Arrow x1={182} y1={160} x2={236} y2={196} />
      <Bolsa x={258} y={212} r={24} />
      {[
        [250, 206],
        [266, 216],
        [254, 222],
      ].map(([x, y]) => (
        <circle
          key={`${x}`}
          cx={x}
          cy={y}
          r={4}
          strokeWidth={1}
          className="fill-surface stroke-primary"
        />
      ))}
      <Label x={272} y={256} anchor="middle" muted>
        endossomo tardio
      </Label>
      <Arrow x1={282} y1={224} x2={302} y2={236} />

      {/* macropinocitose */}
      <Label x={340} y={70} anchor="middle" strong>
        macropinocitose
      </Label>
      <Bolsa x={340} y={118} r={26} tom="sage" />
      <Arrow x1={340} y1={146} x2={340} y2={204} />

      {/* fagocitose */}
      <Label x={540} y={70} anchor="middle" strong>
        fagocitose
      </Label>
      <Bolsa x={540} y={122} r={30} />
      <ellipse
        cx={540}
        cy={122}
        rx={16}
        ry={9}
        strokeWidth={1.4}
        className="fill-gold stroke-gold-deep"
      />
      <Label x={540} y={168} anchor="middle" muted>
        fagossomo
      </Label>
      <Arrow x1={516} y1={150} x2={378} y2={236} />

      {/* autofagia */}
      <circle cx={560} cy={300} r={34} strokeWidth={2} className="fill-surface stroke-accent" />
      <circle cx={560} cy={300} r={28} strokeWidth={2} fill="none" className="stroke-accent" />
      <Mito x={560} y={300} />
      <Label x={560} y={354} anchor="middle" strong>
        autofagia
      </Label>
      <Label x={560} y={370} anchor="middle" muted>
        autofagossomo (membrana dupla)
      </Label>
      <Arrow x1={524} y1={292} x2={384} y2={260} />

      {/* Golgi: as hidrolases */}
      <Label x={110} y={320} anchor="middle" strong>
        rede trans do Golgi
      </Label>
      <Label x={110} y={336} anchor="middle" muted>
        hidrolases com M6P
      </Label>
      <Bolsa x={150} y={290} r={9} tom="gold" />
      <Arrow x1={160} y1={284} x2={234} y2={228} className="stroke-gold-deep fill-gold-deep" />

      {/* o lisossomo */}
      <Bolsa x={lx} y={ly} r={40} />
      <Hidrolases x={lx} y={ly} n={6} r={22} />
      <Label x={lx} y={ly + 62} anchor="middle" strong>
        lisossomo
      </Label>
    </svg>
  );
}

/* --------------------------------------- 3. a maturação do endossomo */

function EndossomoMaturacao() {
  return (
    <svg viewBox="0 0 680 360">
      <MembranaH x0={0} x1={680} y={30} />
      <Label x={14} y={22} muted>
        membrana plasmática
      </Label>

      {/* vesícula de clatrina */}
      <circle cx={70} cy={80} r={10} strokeWidth={1.6} className="fill-surface stroke-primary" />
      <circle
        cx={70}
        cy={80}
        r={14}
        fill="none"
        strokeWidth={3}
        strokeDasharray="3 2"
        className="stroke-gold-deep"
      />
      <Label x={70} y={112} anchor="middle" muted>
        clatrina
      </Label>
      <Arrow x1={84} y1={92} x2={134} y2={136} />

      {/* endossomo precoce com túbulos */}
      <Bolsa x={164} y={160} r={28} />
      <path
        d="M180 146 l40 -46"
        strokeWidth={6}
        strokeLinecap="round"
        className="stroke-primary-soft"
        fill="none"
      />
      <path d="M180 146 l40 -46" strokeWidth={1.4} fill="none" className="stroke-primary" />
      <Label x={164} y={206} anchor="middle" strong>
        endossomo precoce
      </Label>
      <Label x={164} y={222} anchor="middle" muted>
        pH ≈ 6,5: solta ligantes
      </Label>
      <Arrow x1={224} y1={94} x2={252} y2={48} className="stroke-sage fill-sage" />
      <Label x={262} y={64}>
        reciclagem: o receptor volta
      </Label>

      {/* endossomo tardio / corpo multivesicular */}
      <Arrow x1={196} y1={164} x2={318} y2={172} />
      <Bolsa x={360} y={176} r={36} />
      {[
        [346, 166],
        [368, 162],
        [356, 186],
        [376, 188],
        [340, 190],
      ].map(([x, y]) => (
        <circle
          key={`${x},${y}`}
          cx={x}
          cy={y}
          r={6}
          strokeWidth={1.2}
          className="fill-surface stroke-primary"
        />
      ))}
      <Label x={360} y={112} anchor="middle" strong>
        endossomo tardio
      </Label>
      <Label x={360} y={128} anchor="middle" muted>
        corpo multivesicular · pH ≈ 6
      </Label>

      {/* hidrolases e MPR vindo da rede trans */}
      <Label x={360} y={340} anchor="middle" strong>
        rede trans do Golgi
      </Label>
      <Bolsa x={330} y={300} r={9} tom="gold" />
      <Arrow x1={334} y1={290} x2={346} y2={214} className="stroke-gold-deep fill-gold-deep" />
      <Label x={250} y={300} anchor="end" muted>
        hidrolases presas ao
      </Label>
      <Label x={250} y={316} anchor="end" muted>
        receptor de M6P
      </Label>
      <Arrow x1={384} y1={212} x2={398} y2={290} className="stroke-sage fill-sage" />
      <Label x={408} y={300} muted>
        o receptor de M6P
      </Label>
      <Label x={408} y={316} muted>
        volta ao Golgi
      </Label>

      {/* lisossomo */}
      <Arrow x1={398} y1={176} x2={520} y2={176} />
      <Bolsa x={566} y={176} r={40} />
      <Hidrolases x={566} y={176} n={7} r={24} />
      <Label x={566} y={238} anchor="middle" strong>
        lisossomo
      </Label>
      <Label x={566} y={254} anchor="middle" muted>
        pH ≈ 5 · sem receptor de M6P
      </Label>
      <Label x={460} y={198} anchor="middle" muted>
        funde-se
      </Label>
    </svg>
  );
}

/* --------------------------------- 4. o destino de cada receptor */

const DESTINOS = [
  {
    x: 115,
    title: "LDL",
    lines: [
      "no endossomo ácido,",
      "a LDL se solta",
      "e vai ao lisossomo:",
      "vira colesterol livre",
      "o receptor volta à",
      "membrana (reciclagem)",
    ],
    volta: true,
  },
  {
    x: 340,
    title: "transferrina",
    lines: [
      "o pH ácido solta",
      "o ferro; a transferrina",
      "fica presa e volta",
      "com o receptor;",
      "no pH neutro de fora",
      "se solta: vaivém",
    ],
    volta: true,
  },
  {
    x: 565,
    title: "receptor de EGF",
    lines: [
      "marcado com ubiquitina",
      "entra nas vesículas",
      "internas e é destruído",
      "no lisossomo com o EGF:",
      "menos receptor na",
      "superfície",
    ],
    volta: false,
  },
] as const;

function DestinosReceptores() {
  return (
    <svg viewBox="0 0 680 330">
      <MembranaH x0={0} x1={680} y={56} />
      {DESTINOS.map((d) => (
        <g key={d.title}>
          <Label x={d.x} y={24} anchor="middle" strong>
            {d.title}
          </Label>
          {/* receptor com ligante */}
          <line
            x1={d.x - 10}
            y1={52}
            x2={d.x - 10}
            y2={70}
            strokeWidth={4}
            className="stroke-sage"
          />
          <circle cx={d.x - 10} cy={44} r={6} className="fill-gold stroke-gold-deep" />
          <Arrow x1={d.x - 10} y1={76} x2={d.x - 10} y2={104} />
          <Bolsa x={d.x - 10} y={126} r={20} />
          <Label x={d.x + 18} y={122} muted>
            endossomo
          </Label>
          {d.volta ? (
            <Arrow x1={d.x + 14} y1={110} x2={d.x + 30} y2={72} className="stroke-sage fill-sage" />
          ) : (
            <Arrow
              x1={d.x - 10}
              y1={148}
              x2={d.x - 10}
              y2={168}
              className="stroke-danger fill-danger"
            />
          )}
          {d.lines.map((l, i) => (
            <Label key={l} x={d.x} y={196 + i * 18} anchor="middle" muted>
              {l}
            </Label>
          ))}
        </g>
      ))}
    </svg>
  );
}

/* ---------------------------------------------------- 5. a autofagia */

function Autofagia() {
  const y = 150;
  return (
    <svg viewBox="0 0 680 300">
      {[
        [70, "1. indução", "pouco nutriente:"],
        [200, "2. o fagóforo", "membrana em"],
        [340, "3. autofagossomo", "membrana dupla"],
        [480, "4. fusão com", "o lisossomo"],
        [610, "5. digestão", "o que sobra"],
      ].map(([x, t, s]) => (
        <g key={String(t)}>
          <Label x={Number(x)} y={30} anchor="middle" strong>
            {String(t)}
          </Label>
          <Label x={Number(x)} y={46} anchor="middle" muted>
            {String(s)}
          </Label>
        </g>
      ))}
      <Label x={70} y={62} anchor="middle" muted>
        mTORC1 desligado
      </Label>
      <Label x={200} y={62} anchor="middle" muted>
        crescente (ATG9)
      </Label>
      <Label x={340} y={62} anchor="middle" muted>
        fechada
      </Label>
      <Label x={480} y={62} anchor="middle" muted>
        (SNAREs)
      </Label>
      <Label x={610} y={62} anchor="middle" muted>
        sai para o citosol
      </Label>

      {/* 1: sinal */}
      <rect
        x={42}
        y={y - 18}
        width={56}
        height={36}
        rx={10}
        strokeWidth={1.5}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={70} y={y + 5} anchor="middle" strong>
        sinal
      </Label>
      <Arrow x1={104} y1={y} x2={146} y2={y} />

      {/* 2: crescente em volta da mitocôndria */}
      <Mito x={200} y={y} />
      <path
        d={`M176 ${y + 30} A36 36 0 1 1 228 ${y + 28}`}
        fill="none"
        strokeWidth={2.4}
        className="stroke-accent"
      />
      <path
        d={`M182 ${y + 24} A28 28 0 1 1 222 ${y + 22}`}
        fill="none"
        strokeWidth={2.4}
        className="stroke-accent"
      />
      <Arrow x1={246} y1={y} x2={290} y2={y} />

      {/* 3: autofagossomo fechado */}
      <circle cx={340} cy={y} r={38} strokeWidth={2.4} fill="none" className="stroke-accent" />
      <circle cx={340} cy={y} r={30} strokeWidth={2.4} className="fill-surface stroke-accent" />
      <Mito x={340} y={y} />
      <Arrow x1={384} y1={y} x2={424} y2={y} />

      {/* 4: autolisossomo: membrana externa fundida, vesícula interna solta */}
      <circle
        cx={480}
        cy={y}
        r={42}
        strokeWidth={2.4}
        className="fill-primary-soft stroke-primary"
      />
      <circle cx={480} cy={y} r={28} strokeWidth={2} className="fill-surface stroke-accent" />
      <Mito x={480} y={y} w={30} h={15} />
      <Hidrolases x={480} y={y} n={6} r={42} />
      <Label x={480} y={y + 64} anchor="middle" muted>
        autolisossomo
      </Label>
      <Arrow x1={528} y1={y} x2={566} y2={y} />

      {/* 5: digestão */}
      <circle
        cx={610}
        cy={y}
        r={36}
        strokeWidth={2.4}
        className="fill-primary-soft stroke-primary"
      />
      <Hidrolases x={610} y={y} n={7} r={26} />
      <Arrow x1={610} y1={y + 40} x2={610} y2={y + 76} className="stroke-sage fill-sage" />
      <Label x={610} y={y + 94} anchor="middle" muted>
        aminoácidos, açúcares
      </Label>

      <Label x={14} y={282} muted>
        seletiva (mitocôndria danificada, micróbio) ou não seletiva (citosol, na fome)
      </Label>
    </svg>
  );
}

/* --------------------------------------------------- 6. o proteassomo */

function Proteassomo() {
  const px = 470;
  return (
    <svg viewBox="0 0 680 330">
      {/* ubiquitinação */}
      <Label x={20} y={30} strong>
        1. a marca: cadeia de ubiquitinas
      </Label>
      {[
        ["E1", 40, "ativa (ATP)"],
        ["E2", 130, "carrega"],
        ["E3", 220, "escolhe o alvo"],
      ].map(([t, x, s]) => (
        <g key={String(t)}>
          <rect
            x={Number(x)}
            y={52}
            width={56}
            height={30}
            rx={8}
            strokeWidth={1.5}
            className="fill-accent-soft stroke-accent"
          />
          <Label x={Number(x) + 28} y={72} anchor="middle" strong>
            {String(t)}
          </Label>
          <Label x={Number(x) + 28} y={100} anchor="middle" muted>
            {String(s)}
          </Label>
        </g>
      ))}
      <Arrow x1={98} y1={67} x2={128} y2={67} />
      <Arrow x1={188} y1={67} x2={218} y2={67} />

      {/* proteína marcada */}
      <path
        d="M60 190 q20 -24 40 0 q20 24 40 0 q20 -24 40 0"
        fill="none"
        strokeWidth={2.4}
        className="stroke-danger"
      />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={112 + i * 14}
          cy={160 - i * 10}
          r={6}
          strokeWidth={1.2}
          className="fill-gold stroke-gold-deep"
        />
      ))}
      <Label x={40} y={226} muted>
        proteína com várias ubiquitinas
      </Label>
      <Arrow x1={248} y1={96} x2={176} y2={150} />
      <Arrow x1={230} y1={180} x2={414} y2={110} />

      {/* proteassomo 26S */}
      <Label x={px} y={30} anchor="middle" strong>
        2. o proteassomo 26S
      </Label>
      <rect
        x={px - 44}
        y={60}
        width={88}
        height={30}
        rx={14}
        strokeWidth={1.6}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={px + 56} y={80}>
        tampa 19S: tira a
      </Label>
      <Label x={px + 56} y={96} muted>
        ubiquitina e desdobra
      </Label>
      {[
        [96, "α", "fill-primary-soft stroke-primary"],
        [128, "β", "fill-danger-soft stroke-danger"],
        [160, "β", "fill-danger-soft stroke-danger"],
        [192, "α", "fill-primary-soft stroke-primary"],
      ].map(([y, t, c]) => (
        <g key={String(y)}>
          <rect
            x={px - 36}
            y={Number(y)}
            width={72}
            height={30}
            rx={4}
            strokeWidth={1.5}
            className={String(c)}
          />
          <Label x={px} y={Number(y) + 20} anchor="middle" strong>
            {String(t)}
          </Label>
        </g>
      ))}
      <rect
        x={px - 44}
        y={228}
        width={88}
        height={30}
        rx={14}
        strokeWidth={1.6}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={px + 46} y={150}>
        cilindro 20S: os
      </Label>
      <Label x={px + 46} y={166} muted>
        anéis β cortam
      </Label>
      <Label x={px + 46} y={182} muted>
        por dentro
      </Label>

      {/* saídas */}
      <Arrow x1={px} y1={262} x2={px} y2={292} className="stroke-sage fill-sage" />
      <Label x={px} y={312} anchor="middle" muted>
        peptídeos → aminoácidos no citosol
      </Label>
      <Arrow x1={px - 50} y1={70} x2={360} y2={48} className="stroke-gold-deep fill-gold-deep" />
      <Label x={250} y={40} muted>
        ubiquitina reusada
      </Label>
    </svg>
  );
}

/* ---------------------------------------------------- 7. o peroxissomo */

function Peroxissomo() {
  const cx = 200;
  const cy = 180;
  return (
    <svg viewBox="0 0 680 350">
      <Label x={14} y={26} muted>
        citosol
      </Label>
      <circle cx={cx} cy={cy} r={110} strokeWidth={2.4} className="fill-sage-soft stroke-sage" />
      <rect
        x={cx - 22}
        y={cy - 16}
        width={44}
        height={32}
        rx={3}
        transform={`rotate(20 ${cx} ${cy})`}
        className="fill-sage stroke-sage"
      />
      <Label x={cx} y={cy + 40} anchor="middle" muted>
        cristaloide
      </Label>
      <Label x={cx} y={cy - 70} anchor="middle" strong>
        oxidases
      </Label>
      <Label x={cx} y={cy - 52} anchor="middle" muted>
        RH₂ + O₂ → R + H₂O₂
      </Label>
      <Label x={cx} y={cy + 66} anchor="middle" strong>
        catalase
      </Label>
      <Label x={cx} y={cy + 84} anchor="middle" muted>
        2 H₂O₂ → 2 H₂O + O₂
      </Label>

      {/* entrada de proteína com SKL */}
      <path
        d="M380 60 q20 -14 40 0 q20 14 40 0"
        fill="none"
        strokeWidth={2.4}
        className="stroke-danger"
      />
      <rect x={462} y={50} width={36} height={20} rx={5} className="fill-gold stroke-gold-deep" />
      <Label x={480} y={65} anchor="middle" strong>
        SKL
      </Label>
      <Label x={510} y={65}>
        sinal na ponta C
      </Label>
      <rect
        x={292}
        y={92}
        width={42}
        height={22}
        rx={10}
        strokeWidth={1.5}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={313} y={108} anchor="middle" strong>
        Pex5
      </Label>
      <Arrow x1={466} y1={74} x2={338} y2={98} />
      <Arrow x1={296} y1={112} x2={276} y2={124} className="stroke-accent fill-accent" />
      <Label x={380} y={124}>
        o receptor leva a proteína já dobrada para dentro e volta
      </Label>

      {/* saídas */}
      <Arrow x1={302} y1={196} x2={370} y2={196} className="stroke-sage fill-sage" />
      <Label x={380} y={192} strong>
        β-oxidação de ácidos graxos
      </Label>
      <Label x={380} y={210} muted>
        (os de cadeia muito longa) → acetil-CoA
      </Label>
      <Arrow x1={300} y1={240} x2={370} y2={252} className="stroke-sage fill-sage" />
      <Label x={380} y={256} strong>
        plasmalogênios
      </Label>
      <Label x={380} y={274} muted>
        os fosfolipídeos da mielina
      </Label>
      <Label x={380} y={300} strong>
        destoxificação
      </Label>
      <Label x={380} y={318} muted>
        etanol, formaldeído (fígado e rim)
      </Label>
      <Label x={14} y={340} muted>
        membrana simples, sem DNA nem ribossomos
      </Label>
    </svg>
  );
}

export function LysosomeDrawing({ kind }: { kind: LysosomeKind }) {
  switch (kind) {
    case "lisossomo-estrutura":
      return <LisossomoEstrutura />;
    case "vias-lisossomo":
      return <ViasLisossomo />;
    case "endossomo-maturacao":
      return <EndossomoMaturacao />;
    case "destinos-receptores":
      return <DestinosReceptores />;
    case "autofagia":
      return <Autofagia />;
    case "proteassomo":
      return <Proteassomo />;
    case "peroxissomo":
      return <Peroxissomo />;
  }
}
