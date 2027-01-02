"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Abas dentro de uma página.
 *
 * Servem para o que é a mesma coisa vista de jeitos diferentes (os baralhos
 * para revisar, por matéria, os seus) — nunca para esconder navegação. A
 * aba aberta fica no endereço (`#aba`), então voltar, recarregar e mandar
 * o link para um colega abrem no mesmo lugar. Teclado como pede o padrão:
 * setas trocam de aba, Home e End vão às pontas.
 */

export interface TabItem {
  readonly id: string;
  readonly label: string;
  /** Um número ao lado do nome (vencidos, itens). */
  readonly count?: number;
  readonly content: ReactNode;
}

export function Tabs({
  items,
  initial,
  label,
  className,
}: {
  items: readonly TabItem[];
  /** A aba quando o endereço não diz nenhuma. */
  initial?: string;
  /** Nome do grupo, para leitor de tela. */
  label: string;
  className?: string;
}) {
  const base = useId();
  const first = items[0]?.id ?? "";
  const [active, setActive] = useState(
    initial && items.some((t) => t.id === initial) ? initial : first,
  );
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // O endereço manda, quando diz algo: abre na aba do link — na chegada e
  // quando um link da própria página (href="#plano") pede outra aba.
  useEffect(() => {
    const follow = () => {
      const fromHash = decodeURIComponent(window.location.hash.slice(1));
      if (fromHash && items.some((t) => t.id === fromHash)) setActive(fromHash);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
    // As abas não mudam enquanto a página está aberta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function select(id: string, focus = false) {
    setActive(id);
    try {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
    } catch {
      // Sem history (iframe restrito): a aba troca, só não fica no endereço.
    }
    if (focus) refs.current[items.findIndex((t) => t.id === id)]?.focus();
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    const id = items[next]?.id;
    if (id) select(id, true);
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="border-line -mx-4 flex gap-1 overflow-x-auto border-b px-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
      >
        {items.map((tab, i) => {
          const on = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${tab.id}`}
              aria-selected={on}
              aria-controls={`${base}-panel-${tab.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "relative -mb-px inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm whitespace-nowrap transition-colors",
                on
                  ? "border-ink text-ink font-medium"
                  : "text-ink-muted hover:text-ink border-transparent",
              )}
            >
              {tab.label}
              {tab.count !== undefined && tab.count > 0 ? (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-px text-[0.7rem] font-semibold tabular-nums",
                    on ? "bg-primary text-on-primary" : "bg-surface-sunken-2 text-ink-muted",
                  )}
                >
                  {tab.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      {items.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${base}-panel-${tab.id}`}
          aria-labelledby={`${base}-tab-${tab.id}`}
          hidden={tab.id !== active}
          tabIndex={0}
          className="rounded-control pt-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
        >
          {tab.id === active ? tab.content : null}
        </div>
      ))}
    </div>
  );
}
