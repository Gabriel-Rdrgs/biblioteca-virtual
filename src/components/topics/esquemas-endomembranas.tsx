import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas da aula de endomembranas (AES 1): retículo, Golgi e via
 * secretora. Desenhos didáticos, sem escala, só com os tokens do tema; os
 * rótulos repetem a descrição de domain/esquema e nenhum desenho vem de
 * figura de livro.
 */

export const ENDOMEMBRANE_KINDS = [
  "sinal-srp",
  "topologia-membrana",
  "glicosilacao-calnexina",
  "copii-copi",
  "golgi-compartimentos",
  "fusao-snare",
  "secrecao-regulada",
] as const;
export type EndomembraneKind = (typeof ENDOMEMBRANE_KINDS)[number];

export function isEndomembraneKind(kind: EsquemaKind): kind is EndomembraneKind {
  return (ENDOMEMBRANE_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

/** A membrana do RE (ou a plasmática) como faixa horizontal. */
function Mem({ x0, x1, y, h = 24 }: { x0: number; x1: number; y: number; h?: number }) {
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={h} className="fill-surface-sunken" />
      <line x1={x0} y1={y} x2={x1} y2={y} strokeWidth={2} className="stroke-primary" />
      <line x1={x0} y1={y + h} x2={x1} y2={y + h} strokeWidth={2} className="stroke-primary" />
    </g>
  );
}

/**
 * Um ribossomo: subunidade maior e menor. Livre, a maior fica em cima (por
 * onde a cadeia sai); preso ao RE, a maior encosta na membrana, embaixo.
 */
function Ribossomo({ x, y, preso = false }: { x: number; y: number; preso?: boolean }) {
  const maior = preso ? y + 11 : y - 11;
  const menor = preso ? y - 11 : y + 11;
  return (
    <g>
      <line
        x1={x - 40}
        y1={menor}
        x2={x + 40}
        y2={menor}
        strokeWidth={1.4}
        className="stroke-ink-faint"
      />
      <ellipse
        cx={x}
        cy={maior}
        rx={26}
        ry={15}
        strokeWidth={1.4}
        className="fill-sage-soft stroke-sage"
      />
      <ellipse
        cx={x}
        cy={menor}
        rx={21}
        ry={9}
        strokeWidth={1.4}
        className="fill-sage-soft stroke-sage"
      />
    </g>
  );
}

/** O translócon (Sec61): duas metades de um poro atravessando a membrana. */
function Translocon({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x - 14}
        y={y - 4}
        width={9}
        height={32}
        rx={3}
        strokeWidth={1.2}
        className="fill-primary-soft stroke-primary"
      />
      <rect
        x={x + 5}
        y={y - 4}
        width={9}
        height={32}
        rx={3}
        strokeWidth={1.2}
        className="fill-primary-soft stroke-primary"
      />
    </g>
  );
}

/** Uma cadeia polipeptídica (linha ondulada). */
function Cadeia({ d }: { d: string }) {
  return <path d={d} fill="none" strokeWidth={2.2} className="stroke-danger" />;
}

/** Hélice transmembrana (sinal de início ou de parada). */
function Helice({ x, y, h = 40 }: { x: number; y: number; h?: number }) {
  return (
    <rect
      x={x - 7}
      y={y}
      width={14}
      height={h}
      rx={6}
      strokeWidth={1.4}
      className="fill-gold stroke-gold-deep"
    />
  );
}

/** Uma vesícula, com ou sem capa (a capa é o contorno tracejado grosso). */
function Vesicula({
  x,
  y,
  r = 11,
  capa,
}: {
  x: number;
  y: number;
  r?: number;
  capa?: "copii" | "copi";
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} strokeWidth={1.6} className="fill-surface stroke-primary" />
      {capa ? (
        <circle
          cx={x}
          cy={y}
          r={r + 4}
          fill="none"
          strokeWidth={3}
          strokeDasharray="3 2"
          className={capa === "copii" ? "stroke-sage" : "stroke-accent"}
        />
      ) : null}
    </g>
  );
}

/** Uma cisterna do Golgi: um tubo curvo com contorno. */
function Cisterna({ d, w = 14 }: { d: string; w?: number }) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeWidth={w + 3}
        strokeLinecap="round"
        className="stroke-primary"
      />
      <path
        d={d}
        fill="none"
        strokeWidth={w}
        strokeLinecap="round"
        className="stroke-primary-soft"
      />
    </g>
  );
}

/* ---------------------------------------------- 1. a hipótese do sinal */

function SinalSrp() {
  const mem = 214;
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={92} muted>
        citosol
      </Label>
      <Label x={14} y={296} muted>
        lúmen do RE
      </Label>
      <Mem x0={0} x1={680} y={mem} />

      {/* 1. o sinal aparece */}
      <Label x={95} y={26} anchor="middle" strong>
        1. o sinal sai
      </Label>
      <Label x={95} y={42} anchor="middle" muted>
        do ribossomo
      </Label>
      <Ribossomo x={95} y={130} />
      <path d="M104 106 q6 -16 22 -24" fill="none" strokeWidth={4.5} className="stroke-gold-deep" />

      {/* 2. a PRS prende o sinal e pausa */}
      <Label x={262} y={26} anchor="middle" strong>
        2. a PRS prende o sinal
      </Label>
      <Label x={262} y={42} anchor="middle" muted>
        e pausa a tradução
      </Label>
      <Ribossomo x={262} y={130} />
      <path d="M271 106 q6 -16 22 -24" fill="none" strokeWidth={4.5} className="stroke-gold-deep" />
      <rect
        x={272}
        y={64}
        width={54}
        height={24}
        rx={12}
        strokeWidth={1.5}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={299} y={81} anchor="middle" strong>
        PRS
      </Label>

      {/* 3. encontra o receptor e o translócon */}
      <Label x={432} y={26} anchor="middle" strong>
        3. receptor e translócon
      </Label>
      <Label x={432} y={42} anchor="middle" muted>
        a PRS se solta (GTP)
      </Label>
      <Ribossomo x={432} y={188} preso />
      <Translocon x={432} y={mem} />
      <rect
        x={466}
        y={mem - 6}
        width={22}
        height={36}
        rx={6}
        strokeWidth={1.4}
        className="fill-accent-soft stroke-accent"
      />
      <rect
        x={474}
        y={112}
        width={54}
        height={24}
        rx={12}
        strokeWidth={1.5}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={501} y={129} anchor="middle" strong>
        PRS
      </Label>
      <Arrow x1={470} y1={160} x2={486} y2={142} className="stroke-accent fill-accent" />
      <Label x={477} y={266} anchor="middle" muted>
        receptor
      </Label>
      <Label x={432} y={266} anchor="end" muted>
        Sec61
      </Label>

      {/* 4. a cadeia entra; o sinal é cortado */}
      <Label x={600} y={26} anchor="middle" strong>
        4. a cadeia entra
      </Label>
      <Label x={600} y={42} anchor="middle" muted>
        e o sinal é cortado
      </Label>
      <Ribossomo x={600} y={188} preso />
      <Translocon x={600} y={mem} />
      <Cadeia d="M600 210 L600 250 q-22 12 0 26 q22 12 0 26 q-22 12 0 26" />
      <path d="M612 218 l16 16" fill="none" strokeWidth={4.5} className="stroke-gold-deep" />
      <line x1={636} y1={222} x2={650} y2={236} strokeWidth={2} className="stroke-danger" />
      <line x1={650} y1={222} x2={636} y2={236} strokeWidth={2} className="stroke-danger" />
      <Label x={670} y={348} anchor="end" muted>
        no lúmen, a BiP ajuda a dobrar
      </Label>

      <Label x={14} y={348} muted>
        ▬ sequência sinal (N-terminal, apolar)
      </Label>
    </svg>
  );
}

/* ------------------------------------ 2. topologia: início e parada */

function TopologiaMembrana() {
  const mem = 132;
  return (
    <svg viewBox="0 0 680 310">
      <Label x={14} y={100} muted>
        citosol
      </Label>
      <Mem x0={0} x1={680} y={mem} h={28} />

      {/* A: solúvel */}
      <Label x={110} y={24} anchor="middle" strong>
        proteína solúvel
      </Label>
      <Label x={110} y={40} anchor="middle" muted>
        sinal cortado; toda no lúmen
      </Label>
      <path d="M92 138 l14 16" fill="none" strokeWidth={4.5} className="stroke-gold-deep" />
      <line x1={112} y1={150} x2={122} y2={160} strokeWidth={2} className="stroke-danger" />
      <line x1={122} y1={150} x2={112} y2={160} strokeWidth={2} className="stroke-danger" />
      <Cadeia d="M120 178 q22 12 0 24 q-22 12 0 24 q22 12 0 24" />
      <Label x={140} y={186}>
        N
      </Label>
      <Label x={140} y={256}>
        C
      </Label>

      {/* B: passagem única */}
      <Label x={340} y={24} anchor="middle" strong>
        passagem única
      </Label>
      <Label x={340} y={40} anchor="middle" muted>
        sinal + sequência de parada
      </Label>
      <Cadeia d="M300 250 q-16 -16 4 -30 q20 -14 4 -30 q-10 -12 32 -26" />
      <Helice x={340} y={126} />
      <Cadeia d="M340 126 q-6 -18 14 -28 q20 -10 6 -26 q-8 -12 14 -22" />
      <Label x={290} y={266}>
        N
      </Label>
      <Label x={380} y={56}>
        C
      </Label>
      <Label x={356} y={152}>
        parada
      </Label>

      {/* C: múltipla passagem */}
      <Label x={565} y={24} anchor="middle" strong>
        múltipla passagem
      </Label>
      <Label x={565} y={40} anchor="middle" muted>
        início e parada alternados
      </Label>
      <Cadeia d="M498 70 q-10 30 12 56" />
      <Cadeia d="M510 166 q20 34 30 0" />
      <Cadeia d="M540 126 q20 -42 30 0" />
      <Cadeia d="M570 166 q20 34 30 0" />
      <Cadeia d="M600 126 q4 -30 22 -50" />
      <Helice x={510} y={126} />
      <Helice x={540} y={126} />
      <Helice x={570} y={126} />
      <Helice x={600} y={126} />
      <Label x={488} y={66}>
        N
      </Label>
      <Label x={628} y={74}>
        C
      </Label>

      <Label x={14} y={226} muted>
        lúmen do RE
      </Label>
      <Label x={14} y={242} muted>
        (= lado de fora)
      </Label>
      <Label x={340} y={298} anchor="middle" muted>
        o lado de cada trecho é decidido no RE e não muda até a membrana plasmática
      </Label>
    </svg>
  );
}

/* ----------------------------- 3. glicosilação N-ligada e calnexina */

/**
 * O oligossacarídeo de 14 açúcares, simplificado: 2 N-acetilglicosaminas
 * (quadrados), 9 manoses (círculos) e até 3 glicoses (triângulos) num ramo.
 */
function Arvore({ x, y, glc, man = 9 }: { x: number; y: number; glc: number; man?: number }) {
  const mans: [number, number][] = [
    [0, -26],
    [-12, -38],
    [-12, -50],
    [-12, -62],
    [12, -38],
    [6, -50],
    [18, -50],
    [6, -62],
    [18, -62],
  ];
  const glcs: [number, number][] = [
    [-12, -74],
    [-12, -86],
    [-12, -98],
  ];
  return (
    <g>
      <line
        x1={x - 26}
        y1={y + 14}
        x2={x + 26}
        y2={y + 14}
        strokeWidth={2.2}
        className="stroke-danger"
      />
      <line x1={x} y1={y + 14} x2={x} y2={y - 26} strokeWidth={1.2} className="stroke-ink-faint" />
      <line
        x1={x}
        y1={y - 26}
        x2={x - 12}
        y2={y - 38}
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <line
        x1={x}
        y1={y - 26}
        x2={x + 12}
        y2={y - 38}
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <line
        x1={x - 12}
        y1={y - 38}
        x2={x - 12}
        y2={y - 62 - 12 * glc}
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <line
        x1={x + 12}
        y1={y - 38}
        x2={x + 6}
        y2={y - 62}
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <line
        x1={x + 12}
        y1={y - 38}
        x2={x + 18}
        y2={y - 62}
        strokeWidth={1.2}
        className="stroke-ink-faint"
      />
      <rect
        x={x - 4.5}
        y={y - 4.5}
        width={9}
        height={9}
        className="fill-primary-soft stroke-primary"
      />
      <rect
        x={x - 4.5}
        y={y - 17.5}
        width={9}
        height={9}
        className="fill-primary-soft stroke-primary"
      />
      {mans.slice(0, man).map(([dx, dy]) => (
        <circle
          key={`${dx},${dy}`}
          cx={x + dx}
          cy={y + dy}
          r={4.5}
          strokeWidth={1}
          className="fill-sage-soft stroke-sage"
        />
      ))}
      {glcs.slice(0, glc).map(([dx, dy]) => (
        <polygon
          key={dy}
          points={`${x + dx},${y + dy - 5} ${x + dx - 5},${y + dy + 4} ${x + dx + 5},${y + dy + 4}`}
          strokeWidth={1}
          className="fill-gold stroke-gold-deep"
        />
      ))}
    </g>
  );
}

function GlicosilacaoCalnexina() {
  const base = 170;
  return (
    <svg viewBox="0 0 680 400">
      {/* legenda */}
      <rect x={14} y={10} width={9} height={9} className="fill-primary-soft stroke-primary" />
      <Label x={28} y={19} muted>
        N-acetilglicosamina
      </Label>
      <circle cx={180} cy={15} r={4.5} className="fill-sage-soft stroke-sage" />
      <Label x={190} y={19} muted>
        manose
      </Label>
      <polygon points="256,10 251,19 261,19" className="fill-gold stroke-gold-deep" />
      <Label x={266} y={19} muted>
        glicose
      </Label>
      <Label x={330} y={19} muted>
        — cadeia, presa pela Asn
      </Label>

      <Arvore x={80} y={base} glc={3} />
      <Label x={80} y={212} anchor="middle" strong>
        1. o bloco de 14
      </Label>
      <Label x={80} y={228} anchor="middle" muted>
        vem do dolicol (OST)
      </Label>

      <Arrow x1={118} y1={120} x2={178} y2={120} />
      <Label x={148} y={108} anchor="middle" muted>
        −2 glicoses
      </Label>

      <Arvore x={220} y={base} glc={1} />
      <Label x={220} y={212} anchor="middle" strong>
        2. sobra 1 glicose
      </Label>

      <Arrow x1={258} y1={120} x2={318} y2={120} />

      {/* a calnexina abraça o ramo com 1 glicose */}
      <path
        d="M340 70 q-28 30 0 60"
        fill="none"
        strokeWidth={10}
        strokeLinecap="round"
        className="stroke-accent"
      />
      <Arvore x={366} y={base} glc={1} />
      <Label x={366} y={212} anchor="middle" strong>
        3. a calnexina segura
      </Label>
      <Label x={366} y={228} anchor="middle" muted>
        e ajuda a dobrar
      </Label>

      <Arrow x1={406} y1={120} x2={466} y2={120} />
      <Label x={436} y={108} anchor="middle" muted>
        −1 glicose
      </Label>

      <Arvore x={508} y={base} glc={0} />
      <Label x={508} y={212} anchor="middle" strong>
        4. sem glicose: solta
      </Label>

      <Arrow x1={540} y1={112} x2={584} y2={86} className="stroke-sage fill-sage" />
      <Label x={668} y={60} anchor="end" strong>
        dobrou:
      </Label>
      <Label x={668} y={76} anchor="end">
        segue ao Golgi
      </Label>

      {/* o ciclo: mal dobrada volta a ganhar uma glicose */}
      <line x1={508} y1={238} x2={508} y2={266} strokeWidth={1.8} className="stroke-danger" />
      <line x1={508} y1={266} x2={366} y2={266} strokeWidth={1.8} className="stroke-danger" />
      <Arrow x1={366} y1={266} x2={366} y2={238} className="stroke-danger fill-danger" />
      <Label x={437} y={286} anchor="middle">
        não dobrou: a glicosiltransferase
      </Label>
      <Label x={437} y={302} anchor="middle">
        devolve 1 glicose e o ciclo recomeça
      </Label>

      <rect
        x={14}
        y={324}
        width={652}
        height={62}
        rx={10}
        strokeWidth={1.2}
        className="fill-danger-soft stroke-danger"
      />
      <Label x={28} y={348}>
        muito tempo sem dobrar: uma manosidase lenta tira manoses (o cronômetro);
      </Label>
      <Label x={28} y={370}>
        a cadeia volta ao citosol pelo translócon, ganha ubiquitina e vai ao proteassomo
      </Label>
    </svg>
  );
}

/* ---------------------------------------- 4. COPII, COPI e o KDEL */

function CopiiCopi() {
  return (
    <svg viewBox="0 0 680 320">
      {/* RE */}
      <Label x={80} y={40} anchor="middle" strong>
        RE
      </Label>
      <Label x={80} y={56} anchor="middle" muted>
        sítios de saída
      </Label>
      {[80, 122, 164].map((y) => (
        <rect
          key={y}
          x={14}
          y={y}
          width={132}
          height={22}
          rx={11}
          strokeWidth={1.6}
          className="fill-primary-soft stroke-primary"
        />
      ))}

      {/* compartimento intermediário */}
      <Label x={320} y={40} anchor="middle" strong>
        compartimento
      </Label>
      <Label x={320} y={56} anchor="middle" muted>
        intermediário RE-Golgi
      </Label>
      {[
        [296, 112],
        [326, 128],
        [302, 146],
        [338, 102],
        [342, 152],
      ].map(([x, y]) => (
        <rect
          key={`${x},${y}`}
          x={(x ?? 0) - 14}
          y={(y ?? 0) - 7}
          width={28}
          height={14}
          rx={7}
          strokeWidth={1.4}
          className="fill-accent-soft stroke-accent"
        />
      ))}

      {/* Golgi cis */}
      <Label x={590} y={40} anchor="middle" strong>
        Golgi
      </Label>
      <Label x={590} y={56} anchor="middle" muted>
        face cis
      </Label>
      {[86, 118, 150].map((y) => (
        <Cisterna key={y} d={`M520 ${y + 14} Q590 ${y - 10} 660 ${y + 14}`} w={11} />
      ))}

      {/* ida: COPII */}
      <Arrow x1={152} y1={98} x2={270} y2={98} className="stroke-sage fill-sage" />
      <Vesicula x={210} y={98} capa="copii" />
      <Label x={210} y={76} anchor="middle" strong>
        COPII (Sar1)
      </Label>
      <Arrow x1={364} y1={120} x2={512} y2={120} />
      <Label x={438} y={110} anchor="middle" muted>
        em microtúbulos
      </Label>

      {/* volta: COPI */}
      <Arrow x1={540} y1={206} x2={152} y2={206} className="stroke-accent fill-accent" />
      <Vesicula x={440} y={206} capa="copi" />
      <Vesicula x={250} y={206} capa="copi" />
      <circle cx={250} cy={206} r={4} className="fill-gold stroke-gold-deep" />
      <circle cx={440} cy={206} r={4} className="fill-gold stroke-gold-deep" />
      <Label x={345} y={190} anchor="middle" strong>
        COPI (ARF): volta ao RE
      </Label>

      <Label x={14} y={252}>
        ida (anterógrado): COPII · volta (retrógrado): COPI
      </Label>
      <Label x={14} y={274} muted>
        o receptor de KDEL prende a proteína do RE que escapou (pH mais ácido no Golgi)
      </Label>
      <Label x={14} y={292} muted>
        e a solta de volta no RE (pH neutro). KDEL: solúveis, como a BiP · KKXX: de membrana
      </Label>
    </svg>
  );
}

/* ------------------------------------- 5. os compartimentos do Golgi */

const GOLGI_ROWS = [
  {
    y: 88,
    name: "rede trans (TGN)",
    what: "separa: lisossomo, grânulos de secreção, membrana",
  },
  { y: 140, name: "cisterna trans", what: "põe galactose e ácido siálico; sulfatação" },
  { y: 192, name: "cisterna média", what: "tira manoses e põe N-acetilglicosamina" },
  { y: 244, name: "cisterna cis", what: "tira manoses" },
  {
    y: 296,
    name: "rede cis (CGN)",
    what: "recebe do RE, devolve ao RE (COPI); marca manose-6-fosfato",
  },
] as const;

function GolgiCompartimentos() {
  return (
    <svg viewBox="0 0 680 380">
      <Label x={130} y={22} anchor="middle" muted>
        para a membrana, grânulos e lisossomos
      </Label>
      <Arrow x1={130} y1={66} x2={130} y2={32} />
      <Label x={130} y={372} anchor="middle" muted>
        vindo do RE (perto do núcleo)
      </Label>
      <Arrow x1={130} y1={350} x2={130} y2={318} />

      {GOLGI_ROWS.map((row, i) => (
        <g key={row.name}>
          {i === 0 || i === GOLGI_ROWS.length - 1 ? (
            // as redes: túbulos e vesículas, não uma cisterna inteira
            <g>
              <line
                x1={50}
                y1={row.y}
                x2={210}
                y2={row.y}
                strokeWidth={5}
                className="stroke-primary"
              />
              {[50, 82, 114, 146, 178, 210].map((x) => (
                <circle
                  key={x}
                  cx={x}
                  cy={row.y}
                  r={9}
                  strokeWidth={1.4}
                  className="fill-primary-soft stroke-primary"
                />
              ))}
            </g>
          ) : (
            <Cisterna d={`M34 ${row.y + 10} Q130 ${row.y - 14} 226 ${row.y + 10}`} />
          )}
          <line
            x1={240}
            y1={row.y}
            x2={262}
            y2={row.y}
            strokeWidth={1}
            strokeDasharray="3 3"
            className="stroke-line-strong"
          />
          <Label x={270} y={row.y - 4} strong>
            {row.name}
          </Label>
          <Label x={270} y={row.y + 13} muted>
            {row.what}
          </Label>
        </g>
      ))}
    </svg>
  );
}

/* ---------------------------------------------- 6. a fusão por SNARE */

function FusaoSnare() {
  const mem = 214;
  return (
    <svg viewBox="0 0 680 330">
      <Mem x0={0} x1={680} y={mem} />
      <Label x={14} y={262} muted>
        membrana-alvo
      </Label>

      {/* 1. ancoragem */}
      <Label x={110} y={24} anchor="middle" strong>
        1. a Rab ancora
      </Label>
      <Label x={110} y={40} anchor="middle" muted>
        a vesícula ao alvo certo
      </Label>
      <circle cx={110} cy={110} r={36} strokeWidth={2} className="fill-surface stroke-primary" />
      <circle cx={140} cy={92} r={5} className="fill-gold stroke-gold-deep" />
      <path
        d="M144 96 q30 40 6 118"
        fill="none"
        strokeWidth={1.6}
        strokeDasharray="4 3"
        className="stroke-gold-deep"
      />
      <line x1={110} y1={146} x2={110} y2={170} strokeWidth={3} className="stroke-danger" />
      <line x1={96} y1={214} x2={96} y2={186} strokeWidth={3} className="stroke-sage" />
      <line x1={124} y1={214} x2={124} y2={186} strokeWidth={3} className="stroke-sage" />

      {/* 2. o feixe de quatro hélices */}
      <Label x={340} y={24} anchor="middle" strong>
        2. as SNAREs se enrolam
      </Label>
      <Label x={340} y={40} anchor="middle" muted>
        e puxam as membranas
      </Label>
      <circle cx={340} cy={156} r={36} strokeWidth={2} className="fill-surface stroke-primary" />
      <path
        d="M334 192 q12 6 0 11 q-12 6 0 11"
        fill="none"
        strokeWidth={3}
        className="stroke-danger"
      />
      <path
        d="M346 192 q-12 6 0 11 q12 6 0 11"
        fill="none"
        strokeWidth={3}
        className="stroke-sage"
      />

      {/* 3. fusão e desmontagem */}
      <Label x={570} y={24} anchor="middle" strong>
        3. fusão; a NSF desmonta
      </Label>
      <Label x={570} y={40} anchor="middle" muted>
        as SNAREs gastando ATP
      </Label>
      <path
        d="M530 214 Q530 170 570 170 Q610 170 610 214"
        fill="none"
        strokeWidth={2}
        className="stroke-primary"
      />
      <rect x={532} y={212} width={76} height={28} className="fill-surface-sunken" />
      {[548, 566, 584, 556, 576].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={256 + (i % 2) * 18}
          r={4}
          className="fill-gold stroke-gold-deep"
        />
      ))}
      <rect
        x={620}
        y={150}
        width={44}
        height={24}
        rx={12}
        strokeWidth={1.4}
        className="fill-accent-soft stroke-accent"
      />
      <Label x={642} y={167} anchor="middle" strong>
        NSF
      </Label>
      <Label x={570} y={306} anchor="middle" muted>
        o conteúdo sai do outro lado
      </Label>

      <line x1={14} y1={300} x2={34} y2={300} strokeWidth={3} className="stroke-danger" />
      <Label x={40} y={304} muted>
        v-SNARE (da vesícula)
      </Label>
      <line x1={14} y1={320} x2={34} y2={320} strokeWidth={3} className="stroke-sage" />
      <Label x={40} y={324} muted>
        t-SNARE (do alvo)
      </Label>
      <circle cx={210} cy={316} r={5} className="fill-gold stroke-gold-deep" />
      <Label x={220} y={320} muted>
        Rab
      </Label>
    </svg>
  );
}

/* --------------------------- 7. secreção constitutiva e regulada */

function SecrecaoRegulada() {
  return (
    <svg viewBox="0 0 680 370">
      <Label x={340} y={22} anchor="middle" muted>
        lúmen da glândula (ápice)
      </Label>
      <rect
        x={190}
        y={34}
        width={300}
        height={310}
        rx={18}
        strokeWidth={2}
        className="fill-surface stroke-line-strong"
      />

      {/* núcleo e RER na base */}
      <ellipse
        cx={340}
        cy={292}
        rx={52}
        ry={32}
        strokeWidth={1.6}
        className="fill-primary-soft stroke-primary"
      />
      <Label x={340} y={297} anchor="middle" muted>
        núcleo
      </Label>
      {[256, 268, 280].map((y) => (
        <g key={y}>
          <line x1={206} y1={y} x2={278} y2={y} strokeWidth={2} className="stroke-sage" />
          <line x1={402} y1={y} x2={474} y2={y} strokeWidth={2} className="stroke-sage" />
        </g>
      ))}
      <Label x={242} y={246} anchor="middle" muted>
        RER
      </Label>

      {/* Golgi */}
      {[200, 212, 224].map((y) => (
        <path
          key={y}
          d={`M300 ${y + 6} Q340 ${y - 6} 380 ${y + 6}`}
          fill="none"
          strokeWidth={6}
          strokeLinecap="round"
          className="stroke-primary"
        />
      ))}
      <Label x={392} y={220} muted>
        Golgi
      </Label>

      {/* grânulos imaturos e maduros */}
      <circle
        cx={330}
        cy={168}
        r={14}
        strokeWidth={1.6}
        strokeDasharray="4 3"
        className="fill-gold stroke-gold-deep"
        opacity={0.45}
      />
      <circle
        cx={366}
        cy={150}
        r={13}
        strokeWidth={1.6}
        strokeDasharray="4 3"
        className="fill-gold stroke-gold-deep"
        opacity={0.45}
      />
      {[
        [290, 70],
        [320, 92],
        [356, 74],
        [386, 98],
        [420, 70],
      ].map(([x, y]) => (
        <circle
          key={`${x},${y}`}
          cx={x}
          cy={y}
          r={12}
          strokeWidth={1.6}
          className="fill-gold-deep stroke-gold-deep"
        />
      ))}
      {/* um grânulo se fundindo no ápice */}
      <path
        d="M440 34 Q440 56 456 56 Q472 56 472 34"
        fill="none"
        strokeWidth={2}
        className="stroke-gold-deep"
      />
      <Arrow x1={456} y1={40} x2={456} y2={10} className="stroke-gold-deep fill-gold-deep" />

      {/* via constitutiva: vesículas pequenas para a lateral */}
      <Vesicula x={262} y={176} r={7} />
      <Vesicula x={232} y={150} r={7} />
      <Arrow x1={300} y1={196} x2={194} y2={130} className="stroke-sage fill-sage" />

      <Label x={14} y={110} strong>
        via constitutiva
      </Label>
      <Label x={14} y={128} muted>
        sai o tempo todo,
      </Label>
      <Label x={14} y={144} muted>
        sem esperar sinal
      </Label>
      <Label x={14} y={160} muted>
        (colágeno, proteínas
      </Label>
      <Label x={14} y={176} muted>
        do soro)
      </Label>

      <Label x={502} y={72} strong>
        via regulada
      </Label>
      <Label x={502} y={90} muted>
        grânulos concentrados
      </Label>
      <Label x={502} y={106} muted>
        esperam o sinal (Ca²⁺)
      </Label>
      <Label x={502} y={122} muted>
        (enzimas, hormônios,
      </Label>
      <Label x={502} y={138} muted>
        neurotransmissores)
      </Label>

      <Label x={502} y={166} muted>
        imaturo → maduro:
      </Label>
      <Label x={502} y={182} muted>
        o conteúdo se concentra
      </Label>
      <Label x={340} y={362} anchor="middle" muted>
        base (lâmina basal e vaso)
      </Label>
    </svg>
  );
}

export function EndomembraneDrawing({ kind }: { kind: EndomembraneKind }) {
  switch (kind) {
    case "sinal-srp":
      return <SinalSrp />;
    case "topologia-membrana":
      return <TopologiaMembrana />;
    case "glicosilacao-calnexina":
      return <GlicosilacaoCalnexina />;
    case "copii-copi":
      return <CopiiCopi />;
    case "golgi-compartimentos":
      return <GolgiCompartimentos />;
    case "fusao-snare":
      return <FusaoSnare />;
    case "secrecao-regulada":
      return <SecrecaoRegulada />;
  }
}
