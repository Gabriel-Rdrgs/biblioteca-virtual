import Link from "next/link";
import {
  TriangleAlert,
  ArrowRight,
  Cable,
  Brain,
  ClipboardCheck,
  Layers,
  ListChecks,
  PersonStanding,
  Stethoscope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { RichText } from "@/components/flashcards/rich-text";
import { SourceList } from "@/components/ui/source-list";
import { Topic3D } from "./topic-3d";
import type { SummaryBlock } from "@/lib/domain/topic-types";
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
  ferramenta: Wrench,
};

const TONES = {
  memorize: { icon: Brain, box: "border-gold-deep/40 bg-accent-soft", title: "text-accent" },
  atencao: { icon: TriangleAlert, box: "border-danger/30 bg-danger-soft", title: "text-danger" },
  clinica: { icon: Stethoscope, box: "border-sage/30 bg-sage-soft", title: "text-sage" },
  prova: { icon: ClipboardCheck, box: "border-line bg-surface-sunken", title: "text-ink" },
} as const;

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

function Block({ block }: { block: SummaryBlock }) {
  switch (block.type) {
    case "secao":
      return (
        <h2 className="mt-10 mb-3 text-xl font-medium tracking-[-0.02em] first:mt-0 print:mt-6">
          {block.title}
        </h2>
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
        <dl className="border-line divide-line divide-y overflow-hidden rounded-panel border">
          {block.rows.map((row) => (
            <div key={row.label} className="grid gap-1 p-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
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
        <aside className={cn("rounded-panel border p-4 break-inside-avoid", tone.box)}>
          <p className={cn("flex items-center gap-2 text-sm font-semibold", tone.title)}>
            <Icon className="size-4" aria-hidden="true" />
            {block.title}
          </p>
          <RichText text={block.text} className="mt-1.5 leading-relaxed" />
        </aside>
      );
    }
    case "fluxo":
      return (
        <ol className="space-y-2">
          {block.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span
                aria-hidden="true"
                className="bg-night text-gold grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold"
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
        <ul id="perguntas" className="space-y-2">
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
            "grid gap-3",
            block.items.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2",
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
              </figcaption>
            </figure>
          ))}
        </div>
      );
    case "corpo3d":
      return <Topic3D structures={block.structures} />;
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
        <Block key={i} block={block} />
      ))}
    </article>
  );
}
