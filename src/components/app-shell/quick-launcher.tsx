"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Baby,
  BookMarked,
  CalendarDays,
  ClipboardCheck,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  LayoutGrid,
  Microscope,
  PersonStanding,
  Route,
  Sparkles,
  Target,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { EASE_LUXURY } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

interface QuickPortal {
  readonly label: string;
  readonly hint: string;
  readonly href: string;
  readonly icon: LucideIcon;
  readonly tone: string;
  readonly sublinks?: readonly { readonly label: string; readonly href: string }[];
}

const LAB_PORTALS: readonly QuickPortal[] = [
  {
    label: "Atlas 3D",
    hint: "205 estruturas · 44 nervos",
    href: "/anatomia/atlas",
    icon: PersonStanding,
    tone: "bg-domain-anatomy-soft text-domain-anatomy",
    sublinks: [
      { label: "Lições", href: "/anatomia/licoes" },
      { label: "Nervos", href: "/anatomia/nervos" },
      { label: "Quiz", href: "/anatomia/quiz" },
    ],
  },
  {
    label: "Microscópio",
    hint: "26 lâminas · 4× a 100×",
    href: "/histologia",
    icon: Microscope,
    tone: "bg-domain-histology-soft text-domain-histology",
    sublinks: [
      { label: "Nomear", href: "/histologia/nomear" },
      { label: "Quiz", href: "/histologia/quiz" },
    ],
  },
  {
    label: "Embriologia 3D",
    hint: "Dia 0 ao Dia 28 + clínico",
    href: "/embriologia",
    icon: Baby,
    tone: "bg-domain-embryology-soft text-domain-embryology",
  },
  {
    label: "Todos os Labs",
    hint: "Hub da graduação",
    href: "/ferramentas",
    icon: FlaskConical,
    tone: "bg-accent-soft text-accent",
  },
];

const STUDY_PORTALS: readonly QuickPortal[] = [
  {
    label: "Estudar Agora",
    hint: "Sessão guiada imediata",
    href: "/estudar/agora",
    icon: Sparkles,
    tone: "bg-accent-soft text-accent",
  },
  {
    label: "Modo Rápido",
    hint: "Questões direto ao ponto",
    href: "/estudar/rapido",
    icon: Zap,
    tone: "bg-domain-clinical-soft text-domain-clinical",
  },
  {
    label: "Caderno de Erros",
    hint: "Fila de revisão ativa",
    href: "/estudar/erros",
    icon: Target,
    tone: "bg-domain-anatomy-soft text-domain-anatomy",
  },
  {
    label: "Prova Prática",
    hint: "Estações cronometradas",
    href: "/estudar/pratica",
    icon: ClipboardCheck,
    tone: "bg-domain-physiology-soft text-domain-physiology",
  },
  {
    label: "Flashcards",
    hint: "Repetição espaçada",
    href: "/flashcards",
    icon: Layers,
    tone: "bg-domain-pharma-soft text-domain-pharma",
  },
  {
    label: "Simulados",
    hint: "Provas completas",
    href: "/simulados",
    icon: GraduationCap,
    tone: "bg-surface-sunken text-ink",
  },
];

const LIBRARY_LINKS: readonly { readonly label: string; readonly href: string; readonly icon: LucideIcon }[] = [
  { label: "Tópicos", href: "/topicos", icon: Route },
  { label: "Resumos", href: "/resumos", icon: FileText },
  { label: "Matérias", href: "/disciplinas", icon: Layers },
  { label: "Biblioteca", href: "/livros", icon: BookMarked },
  { label: "Agenda", href: "/calendario", icon: CalendarDays },
  { label: "Notas", href: "/notas", icon: GraduationCap },
];

/**
 * Central de Acesso em 1 Clique: elimina a "caça ao tesouro" permitindo saltar
 * direto para qualquer laboratório, modo de treino ou acervo de qualquer tela.
 */
export function QuickLauncher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (open && panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onOutside);
    };
  }, [open]);

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Acesso rápido a todas as ferramentas (Ctrl+J)"
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-all duration-200 sm:px-3",
          open
            ? "bg-night border-gold/50 text-gold shadow-[0_0_0_2px_rgb(226_181_82/0.18)]"
            : "bg-surface-sunken border-line text-ink hover:border-line-strong hover:bg-surface-elevated",
        )}
      >
        <LayoutGrid className="size-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">Ferramentas</span>
      </button>

      <AnimatePresence>
        {open ? (
          <m.div
            role="dialog"
            aria-label="Acesso rápido às ferramentas do Atlas"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_LUXURY }}
            className="spatial-glass rounded-hero fixed inset-x-3 top-20 z-50 mx-auto max-h-[82dvh] max-w-3xl overflow-y-auto p-4 sm:p-5 md:absolute md:inset-x-auto md:top-12 md:right-0 md:w-[min(92vw,44rem)]"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-ink-faint font-mono text-[0.68rem] uppercase">
                  Acesso direto · 1 clique
                </p>
                <p className="text-ink text-sm font-semibold">
                  Para onde você quer ir agora?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar acesso rápido"
                className="text-ink-muted hover:text-ink hover:bg-surface-sunken inline-flex size-8 items-center justify-center rounded-full transition-colors"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-ink-faint px-1 font-mono text-[0.68rem] uppercase">
                  Laboratórios visuais
                </p>
                <div className="space-y-2">
                  {LAB_PORTALS.map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <div
                        key={portal.href}
                        className="bg-surface/85 border-line hover:border-line-strong rounded-card border p-2.5 transition-colors"
                      >
                        <Link
                          href={portal.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-center gap-3"
                        >
                          <span
                            className={cn(
                              "inline-flex size-9 shrink-0 items-center justify-center rounded-xl",
                              portal.tone,
                            )}
                          >
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="text-ink block truncate text-sm font-semibold">
                              {portal.label}
                            </span>
                            <span className="text-ink-faint block truncate text-xs">
                              {portal.hint}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="text-ink-faint group-hover:text-ink size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>

                        {portal.sublinks ? (
                          <div className="mt-2 flex flex-wrap gap-1.5 pl-12">
                            {portal.sublinks.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpen(false)}
                                className="bg-surface-sunken text-ink-muted hover:bg-night hover:text-gold rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-ink-faint px-1 font-mono text-[0.68rem] uppercase">
                  Treino & revisão imediata
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {STUDY_PORTALS.map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <Link
                        key={portal.href}
                        href={portal.href}
                        onClick={() => setOpen(false)}
                        className="bg-surface/85 border-line hover:border-line-strong hover:bg-surface rounded-card group flex flex-col gap-1.5 border p-2.5 transition-all hover:-translate-y-0.5"
                      >
                        <span
                          className={cn(
                            "inline-flex size-8 items-center justify-center rounded-lg",
                            portal.tone,
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="text-ink text-xs font-semibold leading-tight">
                          {portal.label}
                        </span>
                        <span className="text-ink-faint text-[0.7rem] leading-tight">
                          {portal.hint}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-line mt-4 flex flex-wrap items-center gap-1.5 border-t pt-3">
              {LIBRARY_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="bg-surface-sunken text-ink-muted hover:text-ink hover:bg-surface-sunken-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors"
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
