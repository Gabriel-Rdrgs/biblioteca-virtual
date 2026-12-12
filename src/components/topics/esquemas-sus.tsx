import type { EsquemaKind } from "@/lib/domain/esquema";
import { Arrow, Label } from "./esquema-pecas";

/**
 * Os esquemas de IESCG I (SUS e atenção primária): linhas do tempo e quadros
 * comparativos desenhados por código, com os rótulos tirados das normas lidas
 * para a aula (nenhum vem de figura do Ministério da Saúde nem de livro). Só
 * os tokens do tema, para valer no claro e no escuro.
 */

export const SUS_KINDS = [
  "sus-linha-tempo",
  "sus-caixas-inamps",
  "sus-acesso-antes-depois",
  "sus-dois-ministerios",
  "sus-financiamento-caixas",
] as const;
export type SusKind = (typeof SUS_KINDS)[number];

export function isSusKind(kind: EsquemaKind): kind is SusKind {
  return (SUS_KINDS as readonly string[]).includes(kind);
}

/* ---------------------------------------------------------------- peças */

type Tone = "primary" | "gold" | "sage" | "accent" | "danger" | "sus" | "transicao";

const BOX: Record<Tone, string> = {
  // Só para os marcadores da linha do tempo: SUS cheio, transição vazada.
  sus: "fill-primary stroke-primary",
  transicao: "fill-surface stroke-gold-deep",
  primary: "fill-primary-soft stroke-primary",
  gold: "fill-gold/20 stroke-gold-deep",
  sage: "fill-sage-soft stroke-sage",
  accent: "fill-accent-soft stroke-accent",
  danger: "fill-danger-soft stroke-danger",
};

/** Uma caixa com título em negrito e até três linhas de texto. */
function Caixa({
  x,
  y,
  w,
  h,
  tone,
  title,
  lines = [],
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone: Tone;
  title: string;
  lines?: readonly string[];
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} strokeWidth={1.4} className={BOX[tone]} />
      <Label x={x + w / 2} y={y + 20} anchor="middle" strong>
        {title}
      </Label>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + 38 + i * 16}
          fontSize={12}
          textAnchor="middle"
          className="fill-ink-muted"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/* ------------------------------------------------------------ desenhos */

const MARCOS = [
  { ano: "1923", texto: ["caixas (CAPs)", "dos ferroviários"], tone: "gold" },
  { ano: "1935", texto: ["institutos e caixas:", "contribuição tripla"], tone: "gold" },
  { ano: "1953", texto: ["criado o", "Ministério da Saúde"], tone: "sage" },
  { ano: "1966", texto: ["INPS unifica", "os institutos"], tone: "gold" },
  { ano: "1975", texto: ["Sistema Nacional", "de Saúde"], tone: "sage" },
  { ano: "1977", texto: ["SINPAS cria", "o INAMPS"], tone: "gold" },
  { ano: "1987", texto: ["SUDS nos", "estados"], tone: "transicao" },
  { ano: "1988", texto: ["Constituição:", "saúde, direito de todos"], tone: "sus" },
  { ano: "1990", texto: ["Leis 8.080", "e 8.142"], tone: "sus" },
  { ano: "1993", texto: ["INAMPS", "extinto"], tone: "sus" },
] as const;

function LinhaTempo() {
  const x0 = 40;
  const step = 66;
  const y = 180;
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        de 1923 a 1993: da caixa por empresa ao sistema único
      </Label>
      <Arrow x1={20} y1={y} x2={665} y2={y} className="stroke-line-strong fill-line-strong" />
      {MARCOS.map((m, i) => {
        const x = x0 + i * step;
        const up = i % 2 === 0;
        const ty = up ? y - 70 : y + 52;
        return (
          <g key={m.ano}>
            <line
              x1={x}
              y1={y}
              x2={x}
              y2={up ? y - 40 : y + 22}
              strokeWidth={1.2}
              className="stroke-line-strong"
            />
            <circle cx={x} cy={y} r={7} strokeWidth={1.4} className={BOX[m.tone]} />
            <Label x={x} y={up ? y - 46 : y + 40} anchor="middle" strong>
              {m.ano}
            </Label>
            {m.texto.map((t, j) => (
              <text
                key={t}
                x={x}
                y={ty - (up ? 16 - j * 16 : -j * 16)}
                fontSize={11}
                textAnchor="middle"
                className="fill-ink-muted"
              >
                {t}
              </text>
            ))}
          </g>
        );
      })}
      <rect x={30} y={318} width={12} height={12} rx={2} className={BOX.gold} />
      <Label x={48} y={329} muted>
        previdência
      </Label>
      <rect x={150} y={318} width={12} height={12} rx={2} className={BOX.sage} />
      <Label x={168} y={329} muted>
        saúde pública
      </Label>
      <rect x={284} y={318} width={12} height={12} rx={2} className={BOX.transicao} />
      <Label x={302} y={329} muted>
        transição
      </Label>
      <rect x={392} y={318} width={12} height={12} rx={2} className={BOX.sus} />
      <Label x={410} y={329} muted>
        SUS
      </Label>
    </svg>
  );
}

function CaixasInamps() {
  const etapas = [
    { t: "Caixas (CAPs)", l: ["uma por empresa", "ferroviária · 1923"], tone: "gold" },
    { t: "Institutos e Caixas", l: ["empregado, empregador", "e União · 1935"], tone: "gold" },
    { t: "INPS", l: ["unifica os", "institutos · 1966"], tone: "gold" },
    { t: "INAMPS", l: ["assistência médica", "do SINPAS · 1977"], tone: "accent" },
    { t: "INAMPS no MS", l: ["sai da Previdência,", "vai à Saúde · 1990"], tone: "accent" },
    { t: "INAMPS extinto", l: ["funções às três", "esferas do SUS · 1993"], tone: "primary" },
  ] as const;
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        a assistência médica previdenciária, da caixa à extinção
      </Label>
      {etapas.map((e, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 20 + col * 222;
        const y = 50 + row * 150;
        return (
          <g key={e.t}>
            <Caixa x={x} y={y} w={196} h={78} tone={e.tone} title={e.t} lines={e.l} />
            {col < 2 ? <Arrow x1={x + 198} y1={y + 39} x2={x + 220} y2={y + 39} /> : null}
          </g>
        );
      })}
      <Arrow x1={562} y1={130} x2={118} y2={198} />
      <Label x={340} y={322} anchor="middle" muted>
        até 1990, quem tinha direito era o contribuinte e a família dele
      </Label>
    </svg>
  );
}

function AcessoAntesDepois() {
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        quem era atendido onde: antes e depois de 1988
      </Label>
      <Label x={170} y={52} anchor="middle" strong>
        antes de 1988
      </Label>
      <Caixa
        x={20}
        y={64}
        w={300}
        h={70}
        tone="gold"
        title="Trabalhador com registro"
        lines={["contribui → INAMPS (próprios", "e contratados) e família"]}
      />
      <Caixa
        x={20}
        y={146}
        w={300}
        h={70}
        tone="accent"
        title="Empresa grande ou quem pagava"
        lines={["planos de saúde e", "serviço particular"]}
      />
      <Caixa
        x={20}
        y={228}
        w={300}
        h={86}
        tone="danger"
        title="Sem registro nem renda"
        lines={["filantropia e caridade;", "Estado: campanhas, epidemias,", "algumas doenças"]}
      />
      <line x1={340} y1={50} x2={340} y2={320} strokeWidth={1} className="stroke-line" />
      <Label x={510} y={52} anchor="middle" strong>
        depois de 1988
      </Label>
      <Caixa
        x={360}
        y={64}
        w={300}
        h={110}
        tone="primary"
        title="Todos: o SUS"
        lines={[
          "direito de todos e dever do Estado,",
          "acesso universal e igualitário",
          "(CF, art. 196)",
        ]}
      />
      <Caixa
        x={360}
        y={196}
        w={300}
        h={118}
        tone="sage"
        title="Privado: livre e complementar"
        lines={[
          "entra no SUS por contrato ou",
          "convênio, com preferência às",
          "filantrópicas (art. 199, § 1º)",
        ]}
      />
    </svg>
  );
}

function DoisMinisterios() {
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        dois ministérios em 1975; uma direção por esfera depois de 1990
      </Label>
      <Caixa
        x={20}
        y={50}
        w={300}
        h={92}
        tone="sage"
        title="Ministério da Saúde"
        lines={[
          "política nacional de saúde e",
          "ações de interesse coletivo",
          "(Lei 6.229/1975, art. 1º, I)",
        ]}
      />
      <Caixa
        x={360}
        y={50}
        w={300}
        h={92}
        tone="gold"
        title="Previdência e Assistência Social"
        lines={[
          "atendimento médico-assistencial",
          "individualizado (INAMPS)",
          "(Lei 6.229/1975, art. 1º, II)",
        ]}
      />
      <Arrow x1={170} y1={146} x2={300} y2={204} />
      <Arrow x1={510} y1={146} x2={380} y2={204} />
      <Caixa
        x={130}
        y={208}
        w={420}
        h={56}
        tone="primary"
        title="Sistema Único de Saúde"
        lines={["direção única em cada esfera de governo (art. 9º)"]}
      />
      {(
        [
          "União · Ministério da Saúde",
          "Estado e DF · Secretaria",
          "Município · Secretaria",
        ] as const
      ).map((t, i) => (
        <g key={t}>
          <Arrow x1={340} y1={266} x2={110 + i * 230} y2={292} />
          <rect
            x={20 + i * 230}
            y={294}
            width={180}
            height={30}
            rx={6}
            strokeWidth={1.2}
            className={BOX.primary}
          />
          <text x={110 + i * 230} y={314} fontSize={12} textAnchor="middle" className="fill-ink">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FinanciamentoCaixas() {
  const col = [
    {
      t: "1923 · Caixa ferroviária",
      tone: "gold",
      l: [
        "empregado: 3% do salário",
        "empresa: 1% da renda bruta",
        "+ 1,5% nas tarifas",
        "(Decreto 4.682, art. 3º)",
      ],
    },
    {
      t: "1935 · Institutos e Caixas",
      tone: "gold",
      l: [
        "empregado: 3% a 8%",
        "empregador: o mesmo valor",
        "União: parte igual",
        "(Lei 159, arts. 1º a 3º)",
      ],
    },
    {
      t: "1988 · SUS",
      tone: "primary",
      l: [
        "orçamento da seguridade",
        "social, União, estados,",
        "DF e municípios + outras",
        "(CF, art. 198, § 1º)",
      ],
    },
  ] as const;
  return (
    <svg viewBox="0 0 680 360">
      <Label x={14} y={24} strong>
        quem pagava: da contribuição do trabalhador ao orçamento público
      </Label>
      {col.map((c, i) => (
        <g key={c.t}>
          <rect
            x={20 + i * 222}
            y={48}
            width={196}
            height={200}
            rx={8}
            strokeWidth={1.4}
            className={BOX[c.tone]}
          />
          <Label x={118 + i * 222} y={72} anchor="middle" strong>
            {c.t}
          </Label>
          {c.l.map((line, j) => (
            <text
              key={line}
              x={118 + i * 222}
              y={104 + j * 30}
              fontSize={12}
              textAnchor="middle"
              className={j === 3 ? "fill-ink-faint" : "fill-ink"}
            >
              {line}
            </text>
          ))}
          {i < 2 ? <Arrow x1={218 + i * 222} y1={148} x2={240 + i * 222} y2={148} /> : null}
        </g>
      ))}
      <Label x={340} y={290} anchor="middle" muted>
        antes: o direito acompanhava a contribuição
      </Label>
      <Label x={340} y={312} anchor="middle" muted>
        depois: o direito vem da cidadania, e o custeio é de todos os entes
      </Label>
    </svg>
  );
}

export function SusDrawing({ kind }: { kind: SusKind }) {
  switch (kind) {
    case "sus-linha-tempo":
      return <LinhaTempo />;
    case "sus-caixas-inamps":
      return <CaixasInamps />;
    case "sus-acesso-antes-depois":
      return <AcessoAntesDepois />;
    case "sus-dois-ministerios":
      return <DoisMinisterios />;
    case "sus-financiamento-caixas":
      return <FinanciamentoCaixas />;
  }
}
