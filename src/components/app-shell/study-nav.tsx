"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import {
  Baby,
  FlaskConical,
  HeartPulse,
  Microscope,
  PersonStanding,
  type LucideIcon,
} from "lucide-react";
import { SPRING_SNAPPY } from "@/components/motion/primitives";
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
    roots: [
      "/estudar",
      "/topicos",
      "/flashcards",
      "/simulados",
      "/anatomia",
      "/histologia",
      "/embriologia",
      "/ferramentas",
      "/progresso",
    ],
    // Quatro abas (eram oito, e no celular metade ficava fora da tela):
    // o caminho, o treino, as ferramentas e como você está.
    tabs: [
      { href: "/estudar", label: "Visão geral", match: ["/estudar/agora", "/topicos"] },
      {
        href: "/simulados",
        label: "Praticar",
        match: ["/flashcards", "/estudar/rapido", "/estudar/erros", "/estudar/pratica", "/estudar/imagem"],
      },
      { href: "/anatomia", label: "Atlas", match: ["/histologia", "/embriologia", "/ferramentas"] },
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

export function isImmersivePath(pathname: string): boolean {
  return IMMERSIVE.some((re) => re.test(pathname));
}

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
  if (isImmersivePath(pathname)) return null;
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
    <nav
      aria-label={section.label}
      className="border-line/70 bg-canvas/75 border-b backdrop-blur-md print:hidden"
    >
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6">
        {section.tabs.map((tab) => {
          const on = tab.href === active;
          return (
            <li key={tab.href} className="shrink-0">
              <Link
                href={tab.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative inline-flex px-3 py-3 text-sm whitespace-nowrap transition-colors",
                  on ? "text-ink font-medium" : "text-ink-muted hover:text-ink",
                )}
              >
                {tab.label}
                {on ? (
                  <m.span
                    layoutId="study-tab-underline"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="bg-gold-deep absolute right-2 bottom-0 left-2 h-0.5 rounded-full"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
      {active === "/anatomia" ? <AtlasTools pathname={pathname} /> : null}
    </nav>
  );
}

/**
 * As ferramentas do Atlas, numa segunda linha que só aparece dentro dele.
 * Embriologia 2D/3D agora está destravada e o hub Laboratórios reúne todas as
 * ferramentas da graduação.
 */
export const ATLAS_TOOLS: readonly {
  readonly label: string;
  readonly href: string | null;
  readonly root: string | null;
  readonly icon: LucideIcon;
}[] = [
  { label: "Anatomia 3D", href: "/anatomia", root: "/anatomia", icon: PersonStanding },
  { label: "Microscópio", href: "/histologia", root: "/histologia", icon: Microscope },
  { label: "Embriologia 2D/3D", href: "/embriologia", root: "/embriologia", icon: Baby },
  { label: "Laboratórios", href: "/ferramentas", root: "/ferramentas", icon: FlaskConical },
  { label: "HA · ausculta", href: null, root: null, icon: HeartPulse },
];

function AtlasTools({ pathname }: { pathname: string }) {
  return (
    <ul
      aria-label="Ferramentas do Atlas"
      className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 pb-2.5 [scrollbar-width:none] sm:px-6"
    >
      {ATLAS_TOOLS.map((tool) => {
        const Icon = tool.icon;
        const on = tool.root ? under(pathname, tool.root) : false;
        const body = (
          <>
            <Icon className="size-3.5" aria-hidden="true" />
            {tool.label}
            {tool.href ? null : <span className="text-ink-faint text-[0.7rem]">em breve</span>}
          </>
        );
        return (
          <li key={tool.label} className="shrink-0">
            {tool.href ? (
              <Link
                href={tool.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm whitespace-nowrap transition-all duration-150",
                  on
                    ? "bg-night text-gold ring-gold/30 font-medium shadow-sm ring-1"
                    : "bg-surface-sunken text-ink-muted hover:text-ink hover:bg-surface-sunken-2",
                )}
              >
                {body}
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="border-line text-ink-faint inline-flex min-h-9 items-center gap-1.5 rounded-full border border-dashed px-3 text-sm whitespace-nowrap"
              >
                {body}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
