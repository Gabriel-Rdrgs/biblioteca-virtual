import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PenLine } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/primitives";
import { LinkCard, SummaryView } from "@/components/topics/summary-view";
import { TopicTrail, type TrailDeck } from "@/components/topics/topic-trail";
import { PrintButton, ReadSentinel } from "@/components/topics/topic-tools";
import { seedDecks } from "@/lib/data/flashcards";
import { bankQuestions } from "@/lib/data/questions";
import { trailTargets, type TrailScope } from "@/lib/domain/topic-trail";
import { getDisciplines } from "@/lib/repository";
import { deckHref } from "@/lib/repository/flashcards";
import { getTopic } from "@/lib/repository/topics";
import { resolveLink, type ResolvedLink } from "@/lib/topic-links";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return { title: "Tópico não encontrado" };
  return { title: `${topic.title} · ${topic.area}`, description: topic.lead };
}

/**
 * Um tópico de estudo: a trilha no topo, o resumo nativo no meio e, ao
 * lado, tudo o que se liga a ele — baralhos, questões, o corpo 3D, a prova
 * prática e as ferramentas que vêm aí. O resumo sai em PDF pela impressão.
 */
export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const discipline = (await getDisciplines()).find((d) => d.id === topic.disciplineId);

  const decks: TrailDeck[] = topic.decks.flatMap((id) => {
    const deck = seedDecks.find((d) => d.id === id);
    return deck ? [{ id: deck.id, title: deck.title, href: deckHref(deck) }] : [];
  });
  const cardCount = topic.decks.reduce(
    (n, id) => n + (seedDecks.find((d) => d.id === id)?.cards.length ?? 0),
    0,
  );
  const axisIds = topic.questionAxes.map((a) => a.axisId);
  const questionCount = bankQuestions.filter(
    (q) =>
      q.kind === "objetiva" &&
      topic.questionAxes.some((a) => a.areaId === q.areaId && a.axisId === q.axisId),
  ).length;
  const targets = trailTargets(cardCount, questionCount);
  const scope: TrailScope = {
    decks: decks.map((d) => d.id),
    cardTarget: targets.cardTarget,
    axes: axisIds,
    questionTarget: targets.questionTarget,
    ...(topic.practiceTopic ? { practiceTopic: topic.practiceTopic } : {}),
  };

  const links = topic.links
    .map(resolveLink)
    .filter((l): l is ResolvedLink => l !== null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="print:hidden">
        <Breadcrumbs
          trail={[
            { label: "Tópicos", href: "/topicos" },
            ...(discipline ? [{ label: discipline.shortName, href: `/topicos#${discipline.id}` }] : []),
            { label: topic.title },
          ]}
        />
      </div>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-3xl">
          <p className="text-ink-faint text-sm">
            {discipline ? `${discipline.shortName} · ` : ""}
            {topic.area}
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.03em] sm:text-[2.4rem]">{topic.title}</h1>
          <p className="text-ink-muted mt-2 leading-relaxed text-pretty">{topic.lead}</p>
        </div>
        <PrintButton />
      </header>

      <TopicTrail
        slug={topic.slug}
        title={topic.title}
        scope={scope}
        decks={decks}
        questionsHref={
          axisIds.length ? `/estudar/rapido?eixos=${axisIds.join(",")}&n=${targets.questionTarget}` : null
        }
        practiceHref={topic.practiceTopic ? `/estudar/pratica/tema/${topic.practiceTopic}` : null}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div id="resumo" className="min-w-0 scroll-mt-24">
          {topic.draft ? (
            <p className="bg-accent-soft text-accent mb-6 flex items-start gap-2 rounded-xl px-4 py-3 text-sm print:hidden">
              <PenLine className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Resumo em construção: por enquanto, os pontos-chave e o que a prova cobra. O texto
              corrido entra nas próximas versões.
            </p>
          ) : null}
          <SummaryView blocks={topic.summary} />
          <ReadSentinel slug={topic.slug} />
          {topic.sources.length ? (
            <p className="text-ink-faint mt-10 text-xs leading-relaxed">
              Fonte: {topic.sources.join(" · ")}
            </p>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start print:hidden">
          <section className="glass rounded-panel p-2" aria-labelledby="neste-topico">
            <h2 id="neste-topico" className="px-3 pt-2 pb-1 text-sm font-semibold">
              Neste tópico
            </h2>
            <ul>
              {links.map((link, i) => (
                <li key={`${link.kind}-${i}`}>
                  <LinkCard link={link} compact />
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
