"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Cable, PersonStanding, TriangleAlert, X } from "lucide-react";
import { ReviewBadge } from "@/components/book/book-badge";
import { SourceList } from "@/components/ui/source-list";
import type { EntitySummary } from "@/lib/entity-summary";
import { cn } from "@/lib/utils";

/**
 * O painel das estruturas: tocar num nome dentro de uma aula ("o nervo
 * axilar", "o deltoide") abre a ficha resumida ao lado — no celular, de
 * baixo para cima — sem sair da leitura. Dentro do painel, um toque num
 * músculo ou nervo ligado troca a ficha (com volta). A ficha completa e o
 * atlas 3D ficam a um botão.
 *
 * Sem o provedor (ou com Ctrl/⌘), o link é um link comum: abre a página.
 */

type Ref = { readonly kind: "nervo" | "musculo"; readonly id: string };

interface DrawerApi {
  open: (ref: Ref) => void;
}

const DrawerContext = createContext<DrawerApi | null>(null);

const cache = new Map<string, EntitySummary | null>();

async function fetchSummary(ref: Ref): Promise<EntitySummary | null> {
  const key = `${ref.kind}:${ref.id}`;
  if (cache.has(key)) return cache.get(key) ?? null;
  const res = await fetch(`/api/anatomia/ficha?tipo=${ref.kind}&id=${encodeURIComponent(ref.id)}`);
  const data = res.ok ? ((await res.json()) as EntitySummary) : null;
  cache.set(key, data);
  return data;
}

export function EntityDrawerProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Ref[]>([]);
  const [summary, setSummary] = useState<EntitySummary | null | "loading" | "error">(null);
  const panel = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const current = stack[stack.length - 1];

  const open = useCallback((ref: Ref) => {
    if (!returnTo.current) returnTo.current = document.activeElement as HTMLElement | null;
    setStack([ref]);
  }, []);
  const push = (ref: Ref) => setStack((s) => [...s, ref]);
  const back = () => setStack((s) => s.slice(0, -1));
  const close = useCallback(() => {
    setStack([]);
    returnTo.current?.focus?.();
    returnTo.current = null;
  }, []);

  useEffect(() => {
    if (!current) return setSummary(null);
    let alive = true;
    setSummary("loading");
    fetchSummary(current)
      .then((data) => alive && setSummary(data ?? "error"))
      .catch(() => alive && setSummary("error"));
    return () => {
      alive = false;
    };
  }, [current]);

  // Esc fecha; o foco vai para o painel ao abrir.
  useEffect(() => {
    if (!current) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, close]);

  // Mudou de página (a ficha completa, o atlas): o painel fecha.
  const pathname = usePathname();
  useEffect(() => {
    setStack([]);
    returnTo.current = null;
  }, [pathname]);

  const api = useMemo(() => ({ open }), [open]);

  return (
    <DrawerContext.Provider value={api}>
      {children}
      {current ? (
        <div className="fixed inset-0 z-[60] print:hidden">
          <button
            type="button"
            aria-label="Fechar a ficha"
            onClick={close}
            className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"
          />
          <div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={typeof summary === "object" && summary ? summary.title : "Ficha"}
            className={cn(
              "bg-canvas border-line absolute flex flex-col shadow-2xl outline-none",
              // Celular: de baixo para cima; computador: na lateral direita.
              "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-3xl border-t",
              "sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[26rem] sm:rounded-none sm:border-t-0 sm:border-l",
            )}
          >
            <div className="flex items-center gap-2 px-4 pt-3 pb-2">
              {stack.length > 1 ? (
                <button
                  type="button"
                  onClick={back}
                  className="text-ink-muted hover:text-ink grid size-9 place-items-center rounded-full"
                  aria-label="Voltar à ficha anterior"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
              ) : null}
              <span className="flex-1" />
              <button
                type="button"
                onClick={close}
                className="text-ink-muted hover:text-ink grid size-9 place-items-center rounded-full"
                aria-label="Fechar"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
              {summary === "loading" || summary === null ? (
                <p className="text-ink-muted py-10 text-center text-sm">Abrindo a ficha…</p>
              ) : summary === "error" ? (
                <p className="text-ink-muted py-10 text-center text-sm">
                  Não deu para abrir a ficha agora. Verifique a conexão.
                </p>
              ) : (
                <SummaryBody summary={summary} onRelated={push} />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </DrawerContext.Provider>
  );
}

function SummaryBody({ summary, onRelated }: { summary: EntitySummary; onRelated: (ref: Ref) => void }) {
  return (
    <article className="space-y-5">
      <header>
        <p className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">{summary.eyebrow}</p>
        <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold">
          {summary.kind === "nervo" ? <Cable className="text-gold-deep size-5 shrink-0" aria-hidden="true" /> : null}
          {summary.title}
        </h2>
        {summary.subtitle ? <p className="text-ink-muted mt-1 text-sm italic">{summary.subtitle}</p> : null}
        {summary.review === "pendente" ? <ReviewBadge className="mt-2" /> : null}
      </header>

      <div className="grid grid-cols-2 gap-2">
        <Link
          href={summary.atlasHref}
          className="bg-night inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium text-white"
        >
          <PersonStanding className="size-4" aria-hidden="true" />
          No atlas 3D
        </Link>
        {summary.pageHref ? (
          <Link
            href={summary.pageHref}
            className="glass-strong inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium"
          >
            Ficha completa
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>

      {summary.rows.length ? (
        <dl className="space-y-4">
          {summary.rows.map((row) => (
            <div key={row.label}>
              <dt className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">{row.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-pretty">{row.text}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {summary.related ? (
        <section aria-label={summary.related.label}>
          <p className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">{summary.related.label}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {summary.related.items.map((item) => (
              <li key={`${item.kind}:${item.id}`}>
                <button
                  type="button"
                  onClick={() => onRelated({ kind: item.kind, id: item.id })}
                  className="bg-surface-sunken hover:bg-surface-sunken-2 inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium"
                >
                  {item.kind === "nervo" ? <Cable className="size-3" aria-hidden="true" /> : null}
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {summary.injuries.length ? (
        <section aria-label="Lesões típicas" className="space-y-2">
          <p className="text-danger flex items-center gap-1.5 text-sm font-semibold">
            <TriangleAlert className="size-4" aria-hidden="true" />
            Lesões típicas
          </p>
          <ul className="space-y-2">
            {summary.injuries.map((injury) => (
              <li key={injury.cause} className="border-line rounded-xl border px-3 py-2 text-sm">
                {injury.cause}
                {injury.sign ? (
                  <span className="bg-night text-gold mt-1.5 block w-fit rounded-full px-2.5 py-0.5 text-xs font-medium">
                    {injury.sign}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <SourceList sources={summary.sources} className="border-line/60 border-t pt-3" />
    </article>
  );
}

/**
 * Um nome no texto que abre o painel. É um link de verdade (para a ficha ou
 * o atlas): com Ctrl/⌘, no meio do mouse, sem JavaScript ou fora do
 * provedor, abre a página.
 */
export function EntityLink({
  kind,
  id,
  href,
  className,
  children,
}: {
  kind: "nervo" | "musculo";
  id: string;
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const drawer = useContext(DrawerContext);
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!drawer || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    drawer.open({ kind, id });
  };
  return (
    <Link href={href} onClick={onClick} className={className} aria-haspopup="dialog">
      {children}
    </Link>
  );
}
