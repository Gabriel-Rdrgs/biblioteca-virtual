"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Cable, GitBranch, Route, TriangleAlert } from "lucide-react";
import { ReviewBadge } from "@/components/book/book-badge";
import { SourceList } from "@/components/ui/source-list";
import type { AnatomyStructure } from "@/lib/domain/anatomy-types";
import { NERVE_GROUP_LABELS, type AtlasNerve } from "@/lib/domain/nerves";

/**
 * A ficha do nervo dentro do atlas 3D: o que ele faz, por onde passa, os
 * músculos que inerva (um toque acende o músculo) e as lesões clássicas. A
 * ficha inteira continua em /anatomia/nervo/<id>; aqui é o painel, sem
 * trocar de página.
 */

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-relaxed text-pretty">{children}</dd>
    </div>
  );
}

const chip =
  "bg-surface-sunken hover:bg-surface-sunken-2 inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium";

export function NerveCard({
  nerve,
  byId,
  structures,
  onMuscle,
  onNerve,
}: {
  nerve: AtlasNerve;
  byId: ReadonlyMap<string, AtlasNerve>;
  structures: ReadonlyMap<string, AnatomyStructure>;
  onMuscle: (id: string) => void;
  onNerve: (id: string) => void;
}) {
  const parent = nerve.parent ? byId.get(nerve.parent) : undefined;
  const branches = nerve.branches.flatMap((id) => byId.get(id) ?? []);
  const muscles = nerve.muscles.flatMap((id) => structures.get(id) ?? []);

  return (
    <article className="space-y-5">
      <header>
        <p className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
          {NERVE_GROUP_LABELS[nerve.group]}
          {nerve.roots ? ` · ${nerve.roots}` : ""}
        </p>
        <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold">
          <Cable className="text-gold-deep size-5 shrink-0" aria-hidden="true" />
          {nerve.name}
        </h2>
        <p className="text-ink-faint mt-2 flex items-start gap-1.5 text-xs leading-snug">
          <Route className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {nerve.path
            ? "Trajeto esquemático, desenhado sobre o modelo a partir da descrição do livro: a posição é aproximada."
            : "Este nervo ainda não tem trajeto desenhado no 3D; os músculos que ele inerva estão acesos."}
        </p>
      </header>

      {parent || branches.length ? (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <GitBranch className="text-ink-faint size-3.5" aria-hidden="true" />
          {parent ? (
            <>
              <span className="text-ink-faint">Ramo do</span>
              <button type="button" className={chip} onClick={() => onNerve(parent.id)}>
                {parent.name}
              </button>
            </>
          ) : null}
          {branches.length ? <span className="text-ink-faint">Ramos:</span> : null}
          {branches.map((b) => (
            <button key={b.id} type="button" className={chip} onClick={() => onNerve(b.id)}>
              {b.name.replace(/^Nervo /, "")}
            </button>
          ))}
        </div>
      ) : null}

      {nerve.review === "pendente" ? <ReviewBadge /> : null}

      {nerve.course || nerve.motor || nerve.sensory ? (
        <dl className="space-y-4">
          {nerve.course ? <Row label="Trajeto">{nerve.course}</Row> : null}
          {nerve.motor ? <Row label="Função motora">{nerve.motor}</Row> : null}
          {nerve.sensory ? <Row label="Território sensitivo">{nerve.sensory}</Row> : null}
        </dl>
      ) : null}

      {muscles.length ? (
        <section aria-label="Músculos que inerva">
          <p className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
            Músculos que inerva · {muscles.length}
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {muscles.map((m) => (
              <li key={m.id}>
                <button type="button" className={chip} onClick={() => onMuscle(m.id)}>
                  {m.namePt}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {nerve.injuries.length ? (
        <section aria-label="Lesões típicas" className="space-y-2">
          <p className="text-danger flex items-center gap-1.5 text-sm font-semibold">
            <TriangleAlert className="size-4" aria-hidden="true" />
            Lesões típicas
          </p>
          <ul className="space-y-2">
            {nerve.injuries.map((injury) => (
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

      <SourceList sources={nerve.sources} className="border-line/60 border-t pt-3" />

      <Link
        href={`/anatomia/nervo/${nerve.id}`}
        className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
      >
        Ficha completa do nervo
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
