import Link from "next/link";
import { Fragment } from "react";
import type { CSSProperties } from "react";
import {
  TriangleAlert,
  ArrowDown,
  ArrowRight,
  Diamond,
  Star,
  Cable,
  Brain,
  ClipboardCheck,
  Layers,
  ListChecks,
  NotebookPen,
  PersonStanding,
  Route,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SourceList } from "@/components/ui/source-list";
import { EntityLink } from "./entity-drawer";
import { Esquema } from "./esquemas";
import { Topic3D } from "./topic-3d";
import type { FigureCredit, SummaryBlock } from "@/lib/domain/topic-types";
import { splitEntityLinks } from "@/lib/domain/entity-text";
import { entityHref } from "@/lib/entity-links";
import { resolveLink, type LinkKind, type ResolvedLink } from "@/lib/topic-links";
import { cn } from "@/lib/utils";

/**
 * O resumo nativo de um tópico. Componente de servidor: as ligações são
 * resolvidas aqui (nome do baralho, região do corpo), sem mandar o catálogo
 * inteiro para o navegador. Também é o que sai no PDF — por isso as
 * perguntas usam <details> (abertas na impressão) e os atalhos somem no
 * papel.
 */

export const LINK_ICONS: Record<LinkKind, LucideIcon> = {
  baralho: Layers,
  questoes: ListChecks,
  corpo3d: PersonStanding,
  pratica: Stethoscope,
  nervo: Cable,
  topico: Route,
  ferramenta: Wrench,
};

const TONES = {
  memorize: { icon: Brain, box: "border-gold-deep/40 bg-accent-soft", title: "text-accent" },
  atencao: { icon: TriangleAlert, box: "border-danger/30 bg-danger-soft", title: "text-danger" },
  clinica: { icon: Stethoscope, box: "border-sage/30 bg-sage-soft", title: "text-sage" },
  prova: { icon: ClipboardCheck, box: "border-line bg-surface-sunken", title: "text-ink" },
  conceito: { icon: Star, box: "border-sage/30 bg-sage-soft", title: "text-sage" },
  aprofundar: { icon: Diamond, box: "border-line bg-surface-sunken", title: "text-ink" },
} as const;

/** A cor de destaque do resumo original, para as classes accent-x-*. */
const accent = (color: string | null | undefined): CSSProperties | undefined =>
  color ? ({ "--accent-x": color } as CSSProperties) : undefined;

export function LinkCard({ link, compact = false }: { link: ResolvedLink; compact?: boolean }) {
  const Icon = LINK_ICONS[link.kind];
  const body = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full",
          link.href ? "bg-surface-sunken" : "bg-surface-sunken text-ink-faint",
        )}
      >
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-sm font-medium", !compact && "text-[0.95rem]")}>
          {link.title}
        </span>
        <span className="text-ink-faint block text-xs">{link.hint}</span>
      </span>
      {link.href ? (
        <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
      ) : null}
    </>
  );
  const cls = "flex items-center gap-3 rounded-xl px-3 py-2.5";
  return link.href ? (
    <Link href={link.href} className={cn(cls, "hover:bg-surface-sunken")}>
      {body}
    </Link>
  ) : (
    <div className={cn(cls, "opacity-70")}>{body}</div>
  );
}

/**
 * `**negrito**`, `*itálico*` e os dois juntos (`***x***`, ou um itálico dentro
 * de um negrito) num trecho sem ligações: cada marcador liga ou desliga o
 * seu estilo, como no texto dos resumos convertidos.
 */
function bold(text: string, key: string) {
  const parts: { text: string; b: boolean; i: boolean }[] = [];
  let b = false;
  let it = false;
  let buf = "";
  const push = () => {
    if (buf) parts.push({ text: buf, b, i: it });
    buf = "";
  };
  for (let k = 0; k < text.length; ) {
    if (text.startsWith("***", k)) {
      push();
      b = !b;
      it = !it;
      k += 3;
    } else if (text.startsWith("**", k)) {
      push();
      b = !b;
      k += 2;
    } else if (text[k] === "*") {
      push();
      it = !it;
      k += 1;
    } else {
      buf += text[k];
      k += 1;
    }
  }
  push();
  return parts.map((part, n) => {
    const node = part.i ? <em key={`${key}-i${n}`}>{part.text}</em> : part.text;
    return part.b ? (
      <strong key={`${key}-${n}`} className="text-ink font-semibold">
        {node}
      </strong>
    ) : (
      <Fragment key={`${key}-${n}`}>{node}</Fragment>
    );
  });
}

/** Uma linha: negrito e as ligações `[rótulo](tipo:id)` para o resto do atlas. */
function Inline({ line, k }: { line: string; k: string }) {
  return (
    <>
      {splitEntityLinks(line).map((part, i) => {
        if (part.type === "text") return <Fragment key={i}>{bold(part.text, `${k}-${i}`)}</Fragment>;
        const href = entityHref(part.ref);
        if (!href) return <Fragment key={i}>{bold(part.label, `${k}-${i}`)}</Fragment>;
        const style =
          "text-ink decoration-gold-deep/60 hover:decoration-gold-deep underline decoration-1 underline-offset-[3px] print:no-underline";
        // Nervo e músculo abrem a ficha no painel, sem sair da leitura; tópico é outra página.
        if (part.ref.kind === "nervo" || part.ref.kind === "musculo") {
          return (
            <EntityLink key={i} kind={part.ref.kind} id={part.ref.id} href={href} className={style}>
              {bold(part.label, `${k}-${i}`)}
            </EntityLink>
          );
        }
        return (
          <Link key={i} href={href} className={style}>
            {bold(part.label, `${k}-${i}`)}
          </Link>
        );
      })}
    </>
  );
}

/**
 * O texto de um resumo: parágrafos, quebras, negrito e ligações. Monta
 * elementos React, nunca HTML (como o RichText dos cartões).
 */
function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className}>
      {text.split(/\n{2,}/).map((paragraph, p) => (
        <p key={p} className={p > 0 ? "mt-3" : undefined}>
          {paragraph.split("\n").map((line, l) => (
            <Fragment key={l}>
              {l > 0 ? <br /> : null}
              <Inline line={line} k={`${p}-${l}`} />
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

/** "Imagem: autor · licença", com os links quando há (CC BY e BY-SA pedem a atribuição junto). */
function CreditLine({ credit }: { credit: FigureCredit }) {
  return (
    <span className="text-ink-faint mt-0.5 block">
      Imagem:{" "}
      {credit.url ? (
        <a href={credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {credit.author}
        </a>
      ) : (
        credit.author
      )}{" "}
      ·{" "}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
    </span>
  );
}

function Block({ block, path }: { block: SummaryBlock; path: string }) {
  switch (block.type) {
    case "secao":
      return (
        <div
          style={accent(block.color)}
          className={cn(
            "print-secao mt-10 mb-3 first:mt-0 print:mt-6",
            block.eyebrow && "accent-x-border border-b-2 pb-2",
          )}
        >
          {block.eyebrow ? (
            <span className="print-secao-eyebrow accent-x-bg mb-1.5 inline-block rounded-md px-2 py-0.5 text-[0.65rem] font-semibold tracking-[0.12em] text-white uppercase">
              {block.eyebrow}
            </span>
          ) : null}
          <h2 className={cn("text-xl font-medium tracking-[-0.02em]", block.color && "accent-x-text font-semibold")}>
            <Inline line={block.title} k="t" />
          </h2>
        </div>
      );
    case "subsecao":
      return (
        <h3
          style={accent(block.color)}
          className="print-subsecao accent-x-text mt-6 flex items-center gap-2 text-base font-semibold"
        >
          <span aria-hidden="true" className="accent-x-bg size-2 shrink-0 rounded-[2px]" />
          <Inline line={block.title} k="s" />
        </h3>
      );
    case "panorama":
      return (
        <ul className="print-panorama grid gap-2 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <li key={i} style={accent(item.color)} className="bg-surface-sunken rounded-xl px-4 py-3">
              <span className="accent-x-text block text-[0.65rem] font-semibold tracking-[0.12em] uppercase">
                {item.eyebrow}
              </span>
              <span className="mt-0.5 block text-sm font-semibold">
                <Inline line={item.title} k={`p${i}`} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "cartoes":
      return (
        <div
          className={cn(
            "print-cartoes grid gap-3",
            block.items.length >= 3
              ? "md:grid-cols-3 print:grid-cols-3"
              : block.items.length === 2
                ? "md:grid-cols-2 print:grid-cols-2"
                : "",
          )}
        >
          {block.items.map((item, i) => (
            <section
              key={i}
              style={accent(item.color)}
              className="border-line accent-x-border bg-surface rounded-panel min-w-0 border border-t-[3px] p-4 break-inside-avoid"
            >
              {item.title ? (
                <h3 className="accent-x-text mb-2 text-[0.95rem] font-semibold leading-snug">
                  <Inline line={item.title} k={`c${i}`} />
                </h3>
              ) : null}
              {item.blocks[0]?.type === "figura" && item.blocks.length > 1 && block.items.length === 1 ? (
                // Figura com legenda ao lado, como no resumo original.
                <div className="grid gap-4 text-[0.95rem] md:grid-cols-2 md:items-start">
                  <Block block={item.blocks[0]} path={`${path}-${i}-0`} />
                  <div className="space-y-3">
                    {item.blocks.slice(1).map((b, j) => (
                      <Block key={j} block={b} path={`${path}-${i}-${j + 1}`} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-[0.95rem]">
                  {item.blocks.map((b, j) => (
                    <Block key={j} block={b} path={`${path}-${i}-${j}`} />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      );
    case "etapas":
      return (
        <ol className="print-etapas flex flex-col gap-2 lg:flex-row lg:items-stretch">
          {block.items.map((item, i) => (
            <li key={i} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
              <div className="print-etapa-box bg-accent-soft w-full flex-1 rounded-xl px-3 py-2.5 text-sm lg:self-stretch">
                {item.title ? (
                  <p className="text-accent font-semibold">
                    <Inline line={item.title} k={`e${i}`} />
                  </p>
                ) : null}
                <RichText text={item.text} className="text-ink-muted leading-snug" />
              </div>
              {i < block.items.length - 1 ? (
                <>
                  <ArrowRight className="text-ink-faint hidden size-4 shrink-0 lg:block print:block" aria-hidden="true" />
                  <ArrowDown className="text-ink-faint size-4 shrink-0 lg:hidden print:hidden" aria-hidden="true" />
                </>
              ) : null}
            </li>
          ))}
        </ol>
      );
    case "numeros":
      return (
        <ul className="print-numeros grid grid-cols-2 gap-2 md:grid-cols-4 print:grid-cols-4">
          {block.items.map((item, i) => (
            <li key={i} className="bg-surface-sunken rounded-xl px-3 py-3 text-center">
              <span className="block text-2xl font-semibold tabular-nums">{item.value}</span>
              <RichText text={item.label} className="text-ink-muted text-sm leading-snug" />
            </li>
          ))}
        </ul>
      );
    case "colunas":
      return (
        <div
          className={cn(
            "print-colunas grid gap-4",
            block.columns.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2",
          )}
        >
          {block.columns.map((column, i) => (
            <div key={i} className="min-w-0 space-y-3">
              {column.map((b, j) => (
                <Block key={j} block={b} path={`${path}-${i}-${j}`} />
              ))}
            </div>
          ))}
        </div>
      );
    case "figura":
      return (
        <figure className="print-figura break-inside-avoid">
          <a href={block.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl bg-white">
            {/* Figura atrás da senha, servida pela rota dos resumos: o otimizador não a alcança. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={block.src}
              alt={block.caption ? block.caption.replace(/\*/g, "") : "Figura do resumo"}
              width={block.width}
              height={block.height}
              loading="lazy"
              style={{ aspectRatio: `${block.width} / ${block.height}` }}
              className="mx-auto h-auto max-h-[28rem] w-auto max-w-full object-contain"
            />
          </a>
          {block.caption || block.credit ? (
            <figcaption className="text-ink-muted mt-1.5 text-xs leading-snug">
              {block.caption ? <Inline line={block.caption} k="fc" /> : null}
              {block.credit ? <CreditLine credit={block.credit} /> : null}
            </figcaption>
          ) : null}
        </figure>
      );
    case "esquema":
      return (
        <Esquema
          id={`esquema-${path}`}
          spec={block.spec}
          caption={<Inline line={block.caption} k="ec" />}
        />
      );
    case "rodape":
      return (
        <p className="text-ink-faint text-xs leading-relaxed">
          <Inline line={block.text} k="r" />
        </p>
      );
    case "texto":
      return <RichText text={block.text} className="text-ink-muted leading-relaxed" />;
    case "lista": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={cn(
            "text-ink-muted space-y-1.5 pl-5 leading-relaxed",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case "ficha":
      return (
        <dl className="print-ficha border-line divide-line divide-y overflow-hidden rounded-panel border">
          {block.rows.map((row) => (
            <div key={row.label} className="grid gap-1 p-4 sm:grid-cols-[10rem_1fr] sm:gap-4 print:grid-cols-[11rem_1fr] print:gap-3">
              <dt className="text-ink-faint text-xs font-semibold tracking-[0.08em] uppercase sm:pt-0.5">
                {row.label}
              </dt>
              <dd className="leading-relaxed">
                <RichText text={row.text} />
              </dd>
            </div>
          ))}
        </dl>
      );
    case "destaque": {
      const tone = TONES[block.tone];
      const Icon = tone.icon;
      return (
        <aside
          data-tone={block.tone}
          style={
            block.color
              ? {
                  ...accent(block.color),
                  // O fundo sai da própria cor do resumo original, bem clara.
                  backgroundColor: `color-mix(in oklab, ${block.color} 9%, var(--surface))`,
                }
              : undefined
          }
          className={cn(
            "print-destaque rounded-panel border p-4 break-inside-avoid",
            block.color ? "accent-x-border border-l-4" : tone.box,
          )}
        >
          {block.title ? (
            <p
              className={cn(
                "flex items-center gap-2 text-sm font-semibold",
                block.color ? "accent-x-text" : tone.title,
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {block.title}
            </p>
          ) : null}
          <RichText text={block.text} className={cn("leading-relaxed", block.title && "mt-1.5")} />
        </aside>
      );
    }
    case "fluxo":
      return (
        <ol className="print-fluxo space-y-2">
          {block.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span
                aria-hidden="true"
                className="print-step-badge bg-night text-gold grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold"
              >
                {i + 1}
              </span>
              <RichText text={step} className="leading-relaxed" />
            </li>
          ))}
        </ol>
      );
    case "perguntas":
      return (
        <ul id="perguntas" className="print-perguntas space-y-2">
          {block.items.map((item, i) => (
            <li key={i}>
              <details className="glass rounded-xl px-4 py-3 break-inside-avoid [&[open]_summary]:mb-2">
                <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                  <RichText text={item.q} />
                </summary>
                <RichText text={item.a} className="text-ink-muted leading-relaxed" />
                {item.sources?.length ? (
                  <SourceList sources={item.sources} className="border-line/60 mt-3 border-t pt-2" />
                ) : null}
              </details>
            </li>
          ))}
        </ul>
      );
    case "figuras":
      return (
        <div
          className={cn(
            "print-figuras grid gap-3",
            block.items.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 print:grid-cols-2",
          )}
        >
          {block.items.map((figure) => (
            <figure key={figure.src} className="glass rounded-panel overflow-hidden break-inside-avoid">
              <a href={figure.src} target="_blank" rel="noopener noreferrer" className="block bg-white">
                {/* Figura atrás da senha, servida pela rota da turma: o otimizador não a alcança. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={figure.src}
                  alt={figure.caption}
                  width={figure.width}
                  height={figure.height}
                  loading="lazy"
                  className="mx-auto h-auto max-h-80 w-auto object-contain"
                />
              </a>
              <figcaption className="text-ink-muted px-3 py-2 text-xs leading-snug">
                {figure.caption}
                {figure.credit ? <CreditLine credit={figure.credit} /> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      );
    case "corpo3d":
      return <Topic3D structures={block.structures} />;
    case "tabela":
      return (
        <figure className="print-tabela border-line overflow-hidden rounded-panel border break-inside-avoid print:break-inside-auto">
          {/* No celular, cada linha vira um cartão: a primeira célula é o título. */}
          <ul className="divide-line divide-y sm:hidden print:hidden">
            {block.rows.map((row, r) => (
              <li key={r} className="p-4">
                <p className="text-ink font-medium">
                  <Inline line={row[0] ?? ""} k={`m${r}`} />
                </p>
                <dl className="mt-2 space-y-2 text-sm">
                  {row.slice(1).map((cell, c) => (
                    <div key={c}>
                      <dt className="text-ink-faint text-micro font-semibold tracking-[0.08em] uppercase">
                        {block.head[c + 1]}
                      </dt>
                      <dd className="text-ink-muted leading-relaxed">
                        <Inline line={cell} k={`m${r}-${c}`} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto sm:block print:block">
            <table
              className={cn(
                "w-full border-collapse text-left text-sm",
                block.head.length >= 4 && "min-w-[32rem]",
              )}
            >
              <thead
                className={cn(!block.color && "bg-surface-sunken")}
                style={block.color ? { backgroundColor: block.color } : undefined}
              >
                <tr>
                  {block.head.map((cell) => (
                    <th
                      key={cell}
                      scope="col"
                      className={cn(
                        "px-4 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase",
                        block.color ? "text-white" : "text-ink-faint",
                      )}
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-line divide-y">
                {block.rows.map((row, r) => (
                  <tr key={r} className="align-top">
                    {row.map((cell, c) => {
                      const Cell = c === 0 ? "th" : "td";
                      return (
                        <Cell
                          key={c}
                          {...(c === 0 ? { scope: "row" as const } : {})}
                          className={cn(
                            "px-4 py-3 leading-relaxed",
                            c === 0 ? "text-ink font-medium" : "text-ink-muted font-normal",
                          )}
                        >
                          <Inline line={cell} k={`${r}-${c}`} />
                        </Cell>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? (
            <figcaption className="text-ink-faint border-line border-t px-4 py-2 text-xs">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "caderno":
      return (
        <aside className="print-caderno bg-night rounded-panel p-5 text-white break-inside-avoid sm:p-6">
          <p className="text-gold flex items-center gap-2 text-sm font-semibold">
            <NotebookPen className="size-4" aria-hidden="true" />
            {block.title}
          </p>
          <pre className="mt-3 overflow-x-auto font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap text-white/85">
            {block.lines.join("\n")}
          </pre>
        </aside>
      );
    case "fontes":
      return <SourceList sources={block.sources} className="print-fontes border-line/60 border-t pt-2" />;
    case "ligacao": {
      const link = resolveLink(block.link);
      if (!link) return null;
      return (
        <div className="glass rounded-panel p-1 print:hidden">
          <LinkCard link={link} />
        </div>
      );
    }
  }
}

export function SummaryView({ blocks }: { blocks: readonly SummaryBlock[] }) {
  return (
    <article className="summary-print space-y-4">
      {blocks.map((block, i) => (
        <Block key={i} block={block} path={String(i)} />
      ))}
    </article>
  );
}
