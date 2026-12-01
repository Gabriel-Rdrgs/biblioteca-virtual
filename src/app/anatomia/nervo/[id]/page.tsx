import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowRight, Cable, GitBranch, PenLine, Route, TriangleAlert } from "lucide-react";
import { ReviewBadge } from "@/components/book/book-badge";
import { Topic3D } from "@/components/topics/topic-3d";
import { Breadcrumbs } from "@/components/ui/primitives";
import { SourceList } from "@/components/ui/source-list";
import { anatomyData, musclesOfNerveId, nerveIndex, regionsOfNerve } from "@/lib/data/anatomia";
import { getNerve, nerves } from "@/lib/data/anatomia/nervos";
import { nerveLines } from "@/lib/data/anatomia/nervos-atlas";
import { lessonsMentioning } from "@/lib/data/topicos/aulas";
import { getTopic } from "@/lib/repository/topics";
import { NERVE_GROUP_LABELS, hasClinicalCard } from "@/lib/domain/nerves";
import { toSourceRefs } from "@/lib/domain/provenance";

export function generateStaticParams() {
  return nerves.map((n) => ({ id: n.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const nerve = getNerve(id);
  if (!nerve) return { title: "Nervo não encontrado" };
  return {
    title: `${nerve.name} · Anatomia`,
    description: nerve.motor ?? `${nerve.name}: os músculos que inerva no atlas.`,
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
        {title}
      </h2>
      <div className="mt-1.5 leading-relaxed">{children}</div>
    </section>
  );
}

/**
 * A ficha de um nervo. Os músculos vêm das fichas dos músculos (índice
 * derivado); o texto clínico, do livro, com a fonte e o selo de revisão.
 */
export default async function NervePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const nerve = getNerve(id);
  if (!nerve) notFound();

  const parent = nerve.parent ? getNerve(nerve.parent) : undefined;
  const branches = (nerveIndex.branches.get(nerve.id) ?? []).flatMap((b) => getNerve(b) ?? []);
  const muscles = musclesOfNerveId(nerve.id);
  const direct = new Set(nerveIndex.direct.get(nerve.id) ?? []);
  const regions = regionsOfNerve(nerve.id);
  const regionName = new Map(anatomyData.regions.map((r) => [r.id, r.name]));
  const clinical = hasClinicalCard(nerve);
  // As aulas que falam deste nervo: a volta das ligações do texto.
  const lessonTopics = lessonsMentioning("nervo", nerve.id).flatMap(
    (l) => getTopic(`${l.areaId}-${l.axisId}`) ?? [],
  );
  // O ramo por onde cada músculo chega (quando não é direto).
  const viaBranch = (muscleId: string) =>
    branches.find((b) => (nerveIndex.direct.get(b.id) ?? []).includes(muscleId)) ??
    branches.find((b) =>
      (nerveIndex.branches.get(b.id) ?? []).some((g) =>
        (nerveIndex.direct.get(g) ?? []).includes(muscleId),
      ),
    );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <Breadcrumbs
        trail={[
          { label: "Anatomia 3D", href: "/anatomia" },
          { label: "Nervos", href: "/anatomia/nervos" },
          { label: nerve.name },
        ]}
      />
      <header className="mb-6">
        <p className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
          {NERVE_GROUP_LABELS[nerve.group]}
          {nerve.roots ? ` · ${nerve.roots}` : ""}
        </p>
        <h1 className="mt-1 text-3xl font-medium tracking-[-0.03em]">{nerve.name}</h1>
        {parent || branches.length ? (
          <p className="text-ink-muted mt-2 flex flex-wrap items-center gap-2 text-sm">
            <GitBranch className="size-4" aria-hidden="true" />
            {parent ? (
              <>
                Ramo do{" "}
                <Link
                  href={`/anatomia/nervo/${parent.id}`}
                  className="text-ink font-medium hover:underline"
                >
                  {parent.name.replace(/^Nervo /, "nervo ")}
                </Link>
              </>
            ) : null}
            {parent && branches.length ? <span aria-hidden="true">·</span> : null}
            {branches.length ? (
              <>
                Ramos:{" "}
                {branches.map((b, i) => (
                  <span key={b.id}>
                    <Link
                      href={`/anatomia/nervo/${b.id}`}
                      className="text-ink font-medium hover:underline"
                    >
                      {b.name.replace(/^Nervo /, "")}
                    </Link>
                    {i < branches.length - 1 ? ", " : ""}
                  </span>
                ))}
              </>
            ) : null}
          </p>
        ) : null}
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-6">
          {nerve.reviewStatus === "pendente" ? (
            <div className="bg-danger-soft rounded-xl px-4 py-3 text-sm">
              <ReviewBadge />
              <p className="text-ink mt-2 leading-relaxed">
                Ficha escrita a partir da bibliografia e ainda não revisada pela turma. Cada parte
                traz a fonte, com link para o livro aberto na página.
              </p>
            </div>
          ) : null}

          {clinical ? (
            <article className="glass rounded-panel space-y-5 p-5 sm:p-6">
              {nerve.origin ? <Section title="Origem">{nerve.origin}</Section> : null}
              {nerve.course ? <Section title="Trajeto">{nerve.course}</Section> : null}
              {nerve.motor ? <Section title="Função motora">{nerve.motor}</Section> : null}
              {nerve.sensory ? (
                <Section title="Território sensitivo">{nerve.sensory}</Section>
              ) : null}
              {nerve.provenance?.length ? (
                <SourceList
                  sources={toSourceRefs(nerve.provenance)}
                  className="border-line/60 border-t pt-3"
                />
              ) : null}
            </article>
          ) : (
            <p className="bg-accent-soft text-accent flex items-start gap-2 rounded-xl px-4 py-3 text-sm">
              <PenLine className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Ficha clínica em construção: por enquanto, os músculos que este nervo inerva, segundo
              as fichas do atlas.
            </p>
          )}

          {nerve.injuries?.length ? (
            <section aria-labelledby="lesoes">
              <h2 id="lesoes" className="mb-3 flex items-center gap-2 text-lg font-medium">
                <TriangleAlert className="text-danger size-5" aria-hidden="true" />
                Lesões típicas
              </h2>
              <ul className="space-y-3">
                {nerve.injuries.map((injury) => (
                  <li key={injury.cause} className="border-line rounded-panel border p-4">
                    <p className="font-medium">{injury.cause}</p>
                    <p className="text-ink-muted mt-1 text-sm leading-relaxed">{injury.deficit}</p>
                    {injury.sign ? (
                      <p className="bg-night text-gold mt-3 inline-block rounded-full px-3 py-1 text-sm font-medium">
                        {injury.sign}
                      </p>
                    ) : null}
                    <SourceList sources={toSourceRefs(injury.provenance)} className="mt-3" />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="musculos">
            <h2 id="musculos" className="mb-1 text-lg font-medium">
              Músculos que inerva
            </h2>
            <p className="text-ink-faint mb-3 text-xs">
              Das fichas dos músculos do atlas
              {regions.length ? ` · ${regions.map((r) => r.name).join(", ")}` : ""}.
            </p>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {muscles.map((m) => {
                const via = direct.has(m.id) ? null : viaBranch(m.id);
                return (
                  <li key={m.id}>
                    <Link
                      href={`/anatomia/atlas?estrutura=${m.id}`}
                      className="hover:bg-surface-sunken group flex items-center gap-2 rounded-xl px-3 py-2 text-sm"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{m.namePt}</span>
                        <span className="text-ink-faint block text-xs">
                          {regionName.get(m.region) ?? m.region}
                          {via ? ` · pelo ${via.name.replace(/^Nervo /, "")}` : ""}
                        </span>
                      </span>
                      <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="space-y-3">
          {lessonTopics.length ? (
            <section aria-labelledby="nas-aulas" className="glass rounded-panel p-2">
              <h2 id="nas-aulas" className="px-3 pt-2 pb-1 text-sm font-medium">
                Aparece nas aulas
              </h2>
              <ul>
                {lessonTopics.map((topic) => (
                  <li key={topic.slug}>
                    <Link
                      href={`/topicos/${topic.slug}`}
                      className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-2.5"
                    >
                      <Route className="text-accent size-4 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{topic.title}</span>
                        <span className="text-ink-faint block text-xs">{topic.area}</span>
                      </span>
                      <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {nerveLines(nerve.id) ? (
            <Link
              href={`/anatomia/atlas?nervo=${nerve.id}`}
              className="bg-night flex items-center gap-3 rounded-panel p-4 text-white"
            >
              <span className="bg-gold grid size-10 shrink-0 place-items-center rounded-full text-[#241703]">
                <Cable className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">Ver o trajeto no atlas 3D</span>
                <span className="block text-xs text-white/65">
                  O nervo desenhado no corpo, com os músculos que inerva acesos
                </span>
              </span>
              <ArrowRight className="size-4 text-white/60" aria-hidden="true" />
            </Link>
          ) : null}
          {muscles.length ? (
            <section aria-label="Território motor no corpo 3D">
              <h2 className="mb-2 text-sm font-medium">O território motor, no corpo 3D</h2>
              <Topic3D
                structures={muscles.map((m) => ({ id: m.id, label: m.namePt, keys: m.parts }))}
              />
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
