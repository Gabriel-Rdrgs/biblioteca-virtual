"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isImmersivePath } from "./study-nav";
import { isActive, navItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * A barra de baixo, no celular.
 *
 * Lê os mesmos destinos do cabeçalho, some em telas imersivas (simulado em
 * andamento, prova prática, leitor de PDF) e na tela de entrada, e usa o
 * acabamento Spatial Glass do Córtex v2.
 */
export function MobileNav() {
  const pathname = usePathname();
  if (
    isImmersivePath(pathname) ||
    pathname === "/entrar" ||
    pathname === "/admin/entrar"
  ) {
    return null;
  }

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[env(safe-area-inset-bottom)] md:hidden print:hidden"
    >
      <ul className="spatial-glass mx-auto mb-2 flex max-w-lg items-stretch gap-0.5 rounded-full p-1">
        {navItems.map((item) => {
          const active = isActive(item, pathname);
          const Icon = item.icon;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-micro flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 font-medium transition-all duration-150",
                  active
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
