"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import { LogOut } from "lucide-react";
import { SPRING_SNAPPY } from "@/components/motion/primitives";
import { CommandPalette } from "@/components/search/command-palette";
import { Brasao } from "@/components/ui/brasao";
import { isActive, navItems } from "@/lib/navigation";
import { FocusPill } from "./focus-pill";
import { QuickLauncher } from "./quick-launcher";
import { SessionPill } from "./session-pill";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

/**
 * A barra de cima, como a do Córtex: o brasão e o nome à esquerda, os
 * destinos numa pílula no meio (com transição elástica via layoutId) e o
 * acesso rápido + busca + foco à direita.
 */
export function Header({ gated }: { gated: boolean }) {
  const pathname = usePathname();
  const isAuthScreen = pathname === "/entrar" || pathname === "/admin/entrar";

  return (
    <header className="glass-bar border-line/70 sticky top-0 z-40 border-b print:hidden">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 md:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
        <Link
          href="/"
          aria-label="Atlas, início"
          className="text-ink group flex w-fit shrink-0 items-center gap-2.5"
        >
          <span className="transition-transform duration-300 group-hover:scale-105">
            <Brasao size={34} decorative priority />
          </span>
          {/* No celular o brasão basta: o espaço vai para o relógio do foco e a sessão. */}
          <span className="hidden text-[1.2rem] font-medium tracking-[-0.02em] min-[400px]:inline md:hidden lg:inline">
            Atlas
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="bg-surface-sunken/85 border-line hidden items-center gap-0.5 rounded-full border p-1 backdrop-blur-md md:flex"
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
                  "relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.8125rem] whitespace-nowrap transition-colors duration-150 lg:px-3.5",
                  active ? "text-on-primary font-medium" : "text-ink-muted hover:text-ink",
                )}
              >
                {active ? (
                  <m.span
                    layoutId="header-nav-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="bg-primary absolute inset-0 -z-10 rounded-full shadow-sm"
                  />
                ) : null}
                <Icon className="hidden size-3.5 lg:block" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-1.5 whitespace-nowrap sm:gap-2">
          <SessionPill />
          <FocusPill />
          {!isAuthScreen ? <QuickLauncher /> : null}
          {!isAuthScreen ? <CommandPalette /> : null}
          <ThemeToggle />
          {gated && !isAuthScreen ? (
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
