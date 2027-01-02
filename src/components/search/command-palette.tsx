"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Baby,
  BookMarked,
  Cable,
  FlaskConical,
  Layers,
  Microscope,
  PersonStanding,
  Route,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { GlobalSearchHit, GlobalSearchKind } from "@/lib/domain/global-search";
import { cn } from "@/lib/utils";

const KIND_META: Record<
  GlobalSearchKind,
  { label: string; icon: typeof Search; badgeClass: string }
> = {
  anatomia: {
    label: "Atlas 3D",
    icon: PersonStanding,
    badgeClass: "bg-domain-anatomy-soft text-domain-anatomy",
  },
  nervo: {
    label: "Nervo 3D",
    icon: Cable,
    badgeClass: "bg-domain-anatomy-soft text-domain-anatomy",
  },
  histologia: {
    label: "Microscópio",
    icon: Microscope,
    badgeClass: "bg-domain-histology-soft text-domain-histology",
  },
  embriologia: {
    label: "Embriologia",
    icon: Baby,
    badgeClass: "bg-domain-embryology-soft text-domain-embryology",
  },
  topico: {
    label: "Tópico",
    icon: Route,
    badgeClass: "bg-accent-soft text-accent",
  },
  flashcard: {
    label: "Flashcards",
    icon: Sparkles,
    badgeClass: "bg-domain-clinical-soft text-domain-clinical",
  },
  disciplina: {
    label: "Matéria",
    icon: Layers,
    badgeClass: "bg-domain-physiology-soft text-domain-physiology",
  },
  livro: {
    label: "Livro",
    icon: BookMarked,
    badgeClass: "bg-surface-sunken text-ink-muted",
  },
};

const QUICK_LINKS = [
  { label: "Atlas de Anatomia 3D", href: "/anatomia/atlas", icon: PersonStanding },
  { label: "Microscópio Virtual", href: "/histologia", icon: Microscope },
  { label: "Embriologia 2D/3D", href: "/embriologia", icon: Baby },
  { label: "Laboratórios da Graduação", href: "/ferramentas", icon: FlaskConical },
  { label: "Estudar Agora (Sessão Guiada)", href: "/estudar/agora", icon: Sparkles },
];

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GlobalSearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(0);

  // Atalho global Cmd+K / Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 20);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSelected(0);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/busca?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as { results?: GlobalSearchHit[] };
        setResults(data.results ?? []);
        setSelected(0);
      } catch {
        // abort ou rede
      } finally {
        setLoading(false);
      }
    }, 140);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function navigate(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    const listLen = query.trim().length >= 2 ? results.length : QUICK_LINKS.length;
    if (e.key === "ArrowDown" && listLen > 0) {
      e.preventDefault();
      setSelected((prev) => (prev + 1) % listLen);
    } else if (e.key === "ArrowUp" && listLen > 0) {
      e.preventDefault();
      setSelected((prev) => (prev - 1 + listLen) % listLen);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (query.trim().length >= 2) {
        const hit = results[selected];
        if (hit) navigate(hit.href);
        else navigate(`/busca?q=${encodeURIComponent(query.trim())}`);
      } else {
        const quick = QUICK_LINKS[selected];
        if (quick) navigate(quick.href);
      }
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buscar em todo o Atlas (Ctrl+K)"
        className="bg-surface-sunken border-line text-ink hover:bg-surface-sunken-2 hover:border-line-strong inline-flex h-9 items-center gap-2 rounded-full border px-3 text-[0.8125rem] transition-all duration-150"
      >
        <Search className="size-4 shrink-0" aria-hidden="true" />
        <span className="text-ink-muted hidden xl:inline">Buscar…</span>
        <kbd className="bg-surface border-line text-ink-faint hidden rounded px-1.5 py-0.5 font-mono text-[0.65rem] border xl:inline">
          ⌘K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(false);
        }}
        aria-label="Busca global do Atlas"
        className="bg-surface border-line text-ink m-auto mt-[10vh] w-[min(94vw,40rem)] overflow-hidden rounded-panel border p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        <div className="border-line flex items-center gap-3 border-b px-4 py-3.5">
          <Search className="text-ink-faint size-5 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="searchbox"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Busque músculo, nervo, lâmina, tópico, baralho ou livro…"
            className="text-ink placeholder:text-ink-faint min-w-0 flex-1 bg-transparent text-base focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar busca"
            className="text-ink-muted hover:text-ink hover:bg-surface-sunken inline-flex size-8 items-center justify-center rounded-full transition-colors"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim().length < 2 ? (
            <div className="space-y-1 p-1">
              <p className="text-ink-faint px-3 py-1.5 font-mono text-[0.68rem] uppercase">
                Atalhos rápidos
              </p>
              {QUICK_LINKS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigate(item.href)}
                    onMouseEnter={() => setSelected(idx)}
                    className={cn(
                      "rounded-card flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm transition-colors",
                      selected === idx
                        ? "bg-surface-sunken text-ink font-medium"
                        : "text-ink-muted hover:bg-surface-sunken/60",
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="text-accent size-4 shrink-0" aria-hidden="true" />
                      {item.label}
                    </span>
                    <ArrowRight className="text-ink-faint size-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : loading ? (
            <p className="text-ink-muted px-4 py-8 text-center text-sm">Buscando em todo o Atlas…</p>
          ) : results.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-ink text-sm font-medium">Nenhum resultado para “{query.trim()}”</p>
              <button
                type="button"
                onClick={() => navigate(`/busca?q=${encodeURIComponent(query.trim())}`)}
                className="text-accent mt-2 text-xs font-semibold hover:underline"
              >
                Abrir página completa de busca →
              </button>
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {results.map((hit, idx) => {
                const meta = KIND_META[hit.kind];
                const Icon = meta.icon;
                return (
                  <li key={hit.id} role="option" aria-selected={selected === idx}>
                    <button
                      type="button"
                      onClick={() => navigate(hit.href)}
                      onMouseEnter={() => setSelected(idx)}
                      className={cn(
                        "rounded-card flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors",
                        selected === idx ? "bg-surface-sunken" : "hover:bg-surface-sunken/60",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex size-8 shrink-0 items-center justify-center rounded-xl",
                            meta.badgeClass,
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="text-ink block truncate text-sm font-medium">
                            {hit.title}
                          </span>
                          <span className="text-ink-muted block truncate text-xs">
                            {hit.subtitle}
                          </span>
                        </span>
                      </span>
                      <span className="text-ink-faint shrink-0 font-mono text-[0.68rem]">
                        {meta.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-line bg-surface-sunken/50 text-ink-faint flex items-center justify-between border-t px-4 py-2 text-[0.72rem]">
          <span>↑↓ navegar · Enter abrir · Esc fechar</span>
          <button
            type="button"
            onClick={() => navigate(`/busca${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`)}
            className="text-accent font-medium hover:underline"
          >
            Busca avançada
          </button>
        </div>
      </dialog>
    </>
  );
}
