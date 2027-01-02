"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, BookX, CalendarDays, ChevronRight, Plus, Search, Sparkles, Upload, X } from "lucide-react";
import type { DeckSummary } from "@/lib/domain/flashcard-types";
import { loadOwnDecks, type OwnDeck } from "@/lib/flashcard-storage";
import { normalizeAnswer } from "@/lib/domain/typed-answer";
import { cn } from "@/lib/utils";
import { ButtonLink, ToggleChip } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/tabs";
import { DeckList, DeckUnits, deckStats, useReviews, type DeckUnitView } from "./deck-units";

/**
 * Os baralhos, organizados para achar em vez de rolar.
 *
 * Uma busca por nome no topo e quatro abas: o que vence hoje (o que mais
 * se procura), por matéria (uma de cada vez, com as unidades do plano
 * recolhidas), os seus e os da turma. Ao buscar, as abas dão lugar a uma
 * lista só com tudo o que bate.
 */

export interface HubDiscipline {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly color?: string;
}

export interface HubGroup {
  readonly discipline: HubDiscipline;
  readonly units: readonly DeckUnitView[];
  /** A próxima prova da matéria, quando há. */
  readonly nextExam?: { readonly id: string; readonly label: string; readonly when: string };
}

function ownToSummary(deck: OwnDeck): DeckSummary {
  return {
    id: `meu:${deck.id}`,
    slug: deck.id,
    origin: "meu",
    title: deck.title,
    description: deck.description || `${deck.cards.length} cartões escritos por você.`,
    disciplineId: deck.disciplineId,
    cardIds: deck.cards.map((c) => c.id),
    imageCards: 0,
    updatedAt: deck.updatedAt,
    href: `/flashcards/meus/${deck.id}`,
  };
}

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("glass rounded-panel overflow-hidden p-1", className)}>{children}</div>;
}

function Empty({ children }: { children: ReactNode }) {
  return (
    <p className="text-ink-muted glass rounded-panel p-6 text-center text-sm leading-relaxed">
      {children}
    </p>
  );
}

export function DeckHub({
  groups,
  shared,
  initialFilter,
}: {
  groups: readonly HubGroup[];
  /** Os baralhos publicados pela turma. */
  shared: readonly DeckSummary[];
  initialFilter?: string;
}) {
  const reviews = useReviews();
  const [own, setOwn] = useState<OwnDeck[]>([]);
  const [query, setQuery] = useState("");
  const [discipline, setDiscipline] = useState<string>(
    initialFilter && groups.some((g) => g.discipline.id === initialFilter)
      ? initialFilter
      : (groups[0]?.discipline.id ?? ""),
  );

  useEffect(() => setOwn(loadOwnDecks()), []);

  const ownDecks = useMemo(() => own.map(ownToSummary), [own]);
  const colorOf = useMemo(
    () => new Map(groups.map((g) => [g.discipline.id, g.discipline.color])),
    [groups],
  );
  const nameOf = useMemo(
    () => new Map(groups.map((g) => [g.discipline.id, g.discipline.shortName])),
    [groups],
  );
  const official = useMemo(
    () => groups.flatMap((g) => g.units.flatMap((u) => u.decks)),
    [groups],
  );
  // Um baralho da turma também aparece na matéria dele; aqui conta uma vez.
  const everything = useMemo(() => {
    const seen = new Set<string>();
    return [...official, ...shared, ...ownDecks].filter((d) => {
      if (seen.has(d.id)) return false;
      seen.add(d.id);
      return true;
    });
  }, [official, shared, ownDecks]);

  const due = useMemo(
    () =>
      everything
        .map((deck) => ({ deck, due: deckStats(deck, reviews)?.due ?? 0 }))
        .filter((x) => x.due > 0)
        .sort((a, b) => b.due - a.due),
    [everything, reviews],
  );
  const dueTotal = due.reduce((n, x) => n + x.due, 0);

  const q = normalizeAnswer(query);
  const results = q
    ? everything.filter((d) =>
        normalizeAnswer(`${d.title} ${d.collection ?? ""} ${nameOf.get(d.disciplineId) ?? ""}`).includes(q),
      )
    : [];

  const metaFor = (deck: DeckSummary) => nameOf.get(deck.disciplineId);
  const group = groups.find((g) => g.discipline.id === discipline);

  // Antes de ler o progresso, a aba inicial não está decidida: espera um instante.
  if (!reviews) return <div className="min-h-96" aria-hidden="true" />;

  const search = (
    <div className="relative mb-6">
      <Search
        className="text-ink-faint pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
        aria-hidden="true"
      />
      <label htmlFor="busca-baralhos" className="sr-only">
        Buscar baralho
      </label>
      <input
        id="busca-baralhos"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar baralho: crânio, plexo braquial, epitélio…"
        className="bg-surface border-line focus-visible:border-accent min-h-12 w-full rounded-full border pr-11 pl-11 text-base focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ring)]"
      />
      {query ? (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Limpar a busca"
          className="text-ink-faint hover:text-ink absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-full"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );

  if (q) {
    return (
      <div>
        {search}
        <p className="text-ink-muted mb-3 text-sm" role="status">
          {results.length} {results.length === 1 ? "baralho" : "baralhos"} para “{query}”
        </p>
        {results.length ? (
          <Panel>
            <DeckList decks={results} reviews={reviews} metaFor={metaFor} />
          </Panel>
        ) : (
          <Empty>Nenhum baralho com esse nome. Tente uma parte do nome, sem acento.</Empty>
        )}
      </div>
    );
  }

  const reviewTab = (
    <div className="space-y-4">
      {due.length ? (
        <>
          <div className="bg-night flex flex-wrap items-center gap-4 rounded-panel p-5 text-white">
            <div className="min-w-0 flex-1">
              <p className="text-3xl font-light tabular-nums">{dueTotal}</p>
              <p className="text-sm text-white/70">
                {dueTotal === 1 ? "cartão vence" : "cartões vencem"} hoje em {due.length}{" "}
                {due.length === 1 ? "baralho" : "baralhos"}
              </p>
            </div>
            <Link
              href="/estudar/agora"
              className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Revisar numa sessão
            </Link>
          </div>
          <Panel>
            <DeckList decks={due.map((x) => x.deck)} reviews={reviews} metaFor={metaFor} />
          </Panel>
        </>
      ) : (
        <Empty>
          Nada vencido hoje. Os cartões que você estudar voltam aqui no dia certo — comece um
          baralho na aba Por matéria.
        </Empty>
      )}
    </div>
  );

  const subjectTab = (
    <div className="space-y-5">
      {groups.length > 1 ? (
        <ul className="flex flex-wrap gap-2" aria-label="Matéria">
          {groups.map((g) => (
            <li key={g.discipline.id}>
              <ToggleChip
                pressed={g.discipline.id === discipline}
                onClick={() => setDiscipline(g.discipline.id)}
              >
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block size-2 rounded-full align-middle"
                  style={{ background: g.discipline.color ?? "var(--ink-faint)" }}
                />
                {g.discipline.shortName}
              </ToggleChip>
            </li>
          ))}
        </ul>
      ) : null}
      {group ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-ink-muted text-sm">
              {group.discipline.name} · na ordem do plano de ensino
            </p>
            {group.nextExam ? (
              <Link
                href={`/provas/${group.nextExam.id}`}
                className="bg-surface-sunken hover:bg-surface-sunken-2 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                <span className="font-medium">{group.nextExam.label}</span>
                <span className="text-ink-muted">{group.nextExam.when}</span>
                <ArrowRight className="text-ink-faint size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
          <DeckUnits
            key={group.discipline.id}
            units={group.units}
            {...(colorOf.get(group.discipline.id) ? { color: colorOf.get(group.discipline.id) } : {})}
          />
        </>
      ) : (
        <Empty>Nenhuma matéria com baralho ainda.</Empty>
      )}
    </div>
  );

  const mineTab = (
    <div className="space-y-4">
      <Panel>
        <ul>
          <li>
            <Link
              href="/estudar/erros?modo=cartoes"
              className="hover:bg-surface-sunken group flex items-center gap-3 rounded-xl px-3 py-2.5"
            >
              <BookX className="text-danger size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.95rem] font-medium">Meus erros</span>
                <span className="text-ink-faint block text-xs">
                  Cada questão que você errou, em cartão
                </span>
              </span>
              <ChevronRight className="text-ink-faint size-4" aria-hidden="true" />
            </Link>
          </li>
        </ul>
        {ownDecks.length ? (
          <DeckList
            decks={ownDecks}
            reviews={reviews}
            metaFor={metaFor}
            className="border-line border-t"
          />
        ) : null}
      </Panel>
      {ownDecks.length === 0 ? (
        <Empty>
          Os baralhos que você criar — ou os trechos que transformar em cartão lendo um resumo —
          ficam aqui, neste aparelho.
        </Empty>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <ButtonLink href="/flashcards/novo" size="sm">
          <Plus className="size-4" aria-hidden="true" />
          Criar baralho
        </ButtonLink>
        <ButtonLink href="/flashcards/novo?importar=1" variant="secundario" size="sm">
          <Upload className="size-4" aria-hidden="true" />
          Importar do Anki ou arquivo
        </ButtonLink>
      </div>
    </div>
  );

  const classTab = shared.length ? (
    <Panel>
      <DeckList
        decks={shared}
        reviews={reviews}
        metaFor={(d) => [nameOf.get(d.disciplineId), d.author ? `por ${d.author}` : null].filter(Boolean).join(" · ")}
      />
    </Panel>
  ) : (
    <Empty>
      Ninguém publicou um baralho ainda. Crie o seu em Meus e publique para a turma.
    </Empty>
  );

  return (
    <div>
      {search}
      <Tabs
        label="Baralhos"
        initial={initialFilter ? "materias" : dueTotal > 0 ? "revisar" : "materias"}
        items={[
          { id: "revisar", label: "Para revisar", count: dueTotal, content: reviewTab },
          { id: "materias", label: "Por matéria", content: subjectTab },
          { id: "meus", label: "Meus", count: ownDecks.length, content: mineTab },
          { id: "turma", label: "Da turma", count: shared.length, content: classTab },
        ]}
      />
    </div>
  );
}
