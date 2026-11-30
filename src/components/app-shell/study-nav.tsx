"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * A barra de abas de cada seção do menu.
 *
 * Cada destino do menu de cima (Estudar, Matérias, Biblioteca, Agenda) tem
 * mais de uma tela; esta barra, logo abaixo do cabeçalho, mostra todas elas
 * e marca onde a pessoa está — sempre no mesmo lugar, sempre igual. Some nas
 * telas de prova em andamento, que pedem a tela inteira.
 */

export interface SectionTab {
  readonly href: string;
  readonly label: string;
  /** Outras rotas que pertencem a esta aba. */
  readonly match?: readonly string[];
}

export interface Section {
  readonly label: string;
  /** Rotas que mostram a barra desta seção. */
  readonly roots: readonly string[];
  readonly tabs: readonly SectionTab[];
}

const SECTIONS: readonly Section[] = [
  {
    label: "Seções de estudo",
    roots: ["/estudar", "/topicos", "/flashcards", "/simulados", "/anatomia", "/histologia", "/progresso"],
    tabs: [
      { href: "/estudar", label: "Visão geral", match: ["/estudar/agora"] },
      { href: "/topicos", label: "Tópicos" },
      { href: "/flashcards", label: "Flashcards" },
      { href: "/simulados", label: "Questões", match: ["/estudar/rapido", "/estudar/erros"] },
      { href: "/estudar/pratica", label: "Prova prática", match: ["/estudar/imagem"] },
      { href: "/anatomia", label: "Anatomia 3D" },
      { href: "/histologia", label: "Histologia" },
      { href: "/progresso", label: "Desempenho" },
    ],
  },
  {
    label: "Matérias",
    roots: ["/disciplinas", "/planos-de-ensino"],
    tabs: [
      { href: "/disciplinas", label: "Matérias" },
      { href: "/planos-de-ensino", label: "Planos de ensino" },
    ],
  },
  {
    label: "Biblioteca",
    roots: ["/livros", "/resumos"],
    tabs: [
      { href: "/livros", label: "Livros" },
      { href: "/resumos", label: "Resumos" },
    ],
  },
  {
    label: "Agenda",
    roots: ["/calendario", "/notas", "/provas"],
    tabs: [
      { href: "/calendario", label: "Datas", match: ["/provas"] },
      { href: "/notas", label: "Minhas notas" },
    ],
  },
];

/** Telas de prova e leitura: o cronômetro, as questões e o livro pedem a tela inteira. */
const IMMERSIVE = [
  /^\/simulados\/[^/]+\/fazer/,
  /^\/estudar\/pratica\/simulado/,
  /^\/livros\/[^/]+\/ler/,
  /^\/resumos\/[^/]+/,
];

function under(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * A barra de um endereço: a seção e a aba acesa, ou null quando a tela não
 * tem barra (fora das seções, ou prova em andamento). Pura, para o teste.
 */
export function sectionNavFor(
  pathname: string,
): { readonly section: Section; readonly active: string | null } | null {
  if (IMMERSIVE.some((re) => re.test(pathname))) return null;
  const section = SECTIONS.find((s) => s.roots.some((r) => under(pathname, r)));
  if (!section) return null;
  // A aba mais específica ganha: /estudar/pratica é "Prova prática", não "Visão geral".
  const ranked = [...section.tabs].sort((a, b) => b.href.length - a.href.length);
  const active =
    ranked.find(
      (t) => under(pathname, t.href) || (t.match ?? []).some((m) => under(pathname, m)),
    )?.href ?? null;
  return { section, active };
}

export function StudyNav() {
  const pathname = usePathname();
  const nav = sectionNavFor(pathname);
  if (!nav) return null;
  const { section, active } = nav;

  return (
    <nav aria-label={section.label} className="border-line/70 bg-canvas border-b print:hidden">
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6">
        {section.tabs.map((tab) => {
          const on = tab.href === active;
          return (
            <li key={tab.href} className="shrink-0">
              <Link
                href={tab.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "-mb-px inline-flex border-b-2 px-3 py-3 text-sm whitespace-nowrap transition-colors",
                  on
                    ? "border-gold-deep text-ink font-medium"
                    : "text-ink-muted hover:text-ink border-transparent",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
