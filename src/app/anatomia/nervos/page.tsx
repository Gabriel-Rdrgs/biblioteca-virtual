import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cable } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/primitives";
import { musclesOfNerveId } from "@/lib/repository/anatomia";
import { nerves } from "@/lib/repository/anatomia";
import { NERVE_GROUPS, NERVE_GROUP_LABELS, hasClinicalCard } from "@/lib/domain/nerves";

export const metadata: Metadata = {
  title: "Nervos · Anatomia",
  description:
    "Os nervos do atlas por plexo: raízes, trajeto, músculos que inervam, território sensitivo e lesões típicas.",
};

/**
 * Os nervos, por plexo. Cada um mostra as raízes e quantos músculos inerva —
 * a lista sai das fichas dos músculos, então cresce sozinha com o atlas — e
 * diz se a ficha clínica (trajeto, território, lesões) já está escrita.
 */
export default function NervesPage() {
  const groups = NERVE_GROUPS.map((group) => ({
    group,
    items: nerves
      .filter((n) => n.group === group)
      .map((n) => ({ nerve: n, muscles: musclesOfNerveId(n.id).length })),
  })).filter((g) => g.items.length > 0);
  const withCard = nerves.filter(hasClinicalCard).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <Breadcrumbs trail={[{ label: "Anatomia 3D", href: "/anatomia" }, { label: "Nervos" }]} />
      <header className="mb-6">
        <p className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
          Sistema nervoso periférico
        </p>
        <h1 className="mt-1 text-3xl font-medium tracking-[-0.03em]">Nervos</h1>
        <p className="text-ink-muted mt-1 max-w-2xl leading-relaxed">
          {nerves.length} nervos, ligados aos músculos que inervam no atlas. {withCard} já têm a
          ficha clínica — origem, trajeto, território sensitivo e lesões típicas —, cada uma com a
          fonte no livro.
        </p>
      </header>

      <nav aria-label="Grupos" className="mb-6 flex flex-wrap gap-2">
        {groups.map((g) => (
          <a
            key={g.group}
            href={`#${g.group}`}
            className="border-line hover:bg-surface-sunken rounded-full border px-3 py-1.5 text-sm"
          >
            {NERVE_GROUP_LABELS[g.group]} <span className="text-ink-faint">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="space-y-8">
        {groups.map((g) => (
          <section
            key={g.group}
            id={g.group}
            aria-labelledby={`h-${g.group}`}
            className="scroll-mt-24"
          >
            <h2 id={`h-${g.group}`} className="mb-3 text-lg font-medium">
              {NERVE_GROUP_LABELS[g.group]}
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {g.items.map(({ nerve, muscles }) => (
                <li key={nerve.id}>
                  <Link
                    href={`/anatomia/nervo/${nerve.id}`}
                    className="glass hover:glass-strong group flex h-full items-center gap-3 rounded-2xl p-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-gold/15 text-gold-deep grid size-10 shrink-0 place-items-center rounded-xl"
                    >
                      <Cable className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block leading-snug font-medium">{nerve.name}</span>
                      <span className="text-ink-faint block text-xs">
                        {[
                          nerve.roots,
                          `${muscles} ${muscles === 1 ? "músculo" : "músculos"}`,
                          hasClinicalCard(nerve) ? "ficha clínica" : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </span>
                    <ArrowRight
                      className="text-ink-faint size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
