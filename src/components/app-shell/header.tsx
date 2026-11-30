"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Search } from "lucide-react";
import { Brasao } from "@/components/ui/brasao";
import { isActive, navItems } from "@/lib/navigation";
import { FocusPill } from "./focus-pill";
import { SessionPill } from "./session-pill";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

/**
 * A barra de cima, como a do Córtex: o brasão e o nome à esquerda, os
 * destinos numa pílula no meio (o ativo em tinta cheia) e as ferramentas em
 * botões redondos à direita. Gruda no topo ao rolar, com o fundo quase
 * opaco para o conteúdo não atravessar.
 */
export function Header({ gated }: { gated: boolean }) {
  const pathname = usePathname();

  return (
    <header className="glass-bar border-line/70 sticky top-0 z-40 border-b print:hidden">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 md:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
        <Link
          href="/"
          aria-label="Atlas, início"
          className="text-ink flex w-fit shrink-0 items-center gap-2.5"
        >
          <Brasao size={34} decorative priority />
          {/* No celular o brasão basta: o espaço vai para o relógio do foco e a sessão. */}
          <span className="hidden text-[1.2rem] font-medium tracking-[-0.02em] min-[400px]:inline md:hidden lg:inline">
            Atlas
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="bg-surface-sunken border-line hidden items-center gap-0.5 rounded-full border p-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item, pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.8125rem] whitespace-nowrap transition-colors lg:px-3.5",
                  active ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink",
                )}
              >
                <Icon className="hidden size-3.5 lg:block" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2 whitespace-nowrap">
          <SessionPill />
          <FocusPill />
          <Link
            href="/busca"
            className="bg-surface-sunken border-line text-ink hover:bg-surface-sunken-2 inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[0.8125rem] transition-colors"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline">Buscar</span>
            <span className="sr-only xl:hidden">Buscar</span>
          </Link>
          <ThemeToggle />
          {gated ? (
            <form method="post" action="/api/sair">
              <button
                type="submit"
                className="bg-surface-sunken border-line text-ink hover:bg-surface-sunken-2 inline-flex size-9 items-center justify-center rounded-full border transition-colors"
                aria-label="Sair da biblioteca"
                title="Sair"
              >
                <LogOut className="size-4" aria-hidden="true" />
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </header>
  );
}
