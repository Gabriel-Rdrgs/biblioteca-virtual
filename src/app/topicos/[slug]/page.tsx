import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowRight, Layers, PenLine, Stethoscope } from "lucide-react";
import { QuickRunner } from "@/components/exam/quick-runner";
import { SlideExplorer } from "@/components/histologia/slide-explorer";
import { FlashcardSession } from "@/components/flashcards/flashcard-session";
import { Breadcrumbs } from "@/components/ui/primitives";
import { KeyPointQuiz } from "@/components/topics/key-point-quiz";
import { ModuleBand } from "@/components/topics/module-band";
import { LinkCard, SummaryView } from "@/components/topics/summary-view";
import { TopicTrail, type TrailContext } from "@/components/topics/topic-trail";
import { PrintButton, ReadSentinel } from "@/components/topics/topic-tools";
import { seedDecks } from "@/lib/repository/flashcards";
import { loadSlide } from "@/lib/repository/histologia";
import { bankQuestions } from "@/lib/repository/exams";
import { trailTargets, type TrailScope } from "@/lib/domain/topic-trail";
import { getDisciplines } from "@/lib/repository";
import { pickQuickQuestions } from "@/lib/repository/exams";
import { deckHref } from "@/lib/repository/flashcards";
import { getTopicPlace, moduleHref } from "@/lib/repository/modules";
import { getTopic } from "@/lib/repository/topics";
import { resolveLink, type ResolvedLink } from "@/lib/topic-links";
import { stripEntityLinks } from "@/lib/domain/entity-text";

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
 * Um tópico de estudo, conduzido: a trilha mostra um passo por vez — o
 * resumo (com figuras e o corpo 3D), os cartões jogáveis ali mesmo, as
 * questões no estilo da prova ali mesmo — e fecha agendando as revisões.
 * Vinda da agenda (`?revisao=`, `?tarefa=`, `?seq=`), a volta cumpre aquela
 * revisão ou tarefa e segue para o próximo tópico da sequência.
 */
export default async function TopicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ seq?: string; revisao?: string; tarefa?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const discipline = (await getDisciplines()).find((d) => d.id === topic.disciplineId);
  // O módulo do tópico: as migalhas, a faixa com o progresso e o anterior/próximo.
  const place = getTopicPlace(topic.slug);

  // ------------------------------------------------------- o contexto
  const sequence = (query.seq ?? "")
    .split(",")
    .map((s) => getTopic(s.trim()))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => ({ slug: t.slug, title: t.title }));
  const context: TrailContext = {
    ...(query.revisao ? { reviewOf: query.revisao } : {}),
    ...(!query.revisao && query.tarefa ? { taskOf: query.tarefa } : {}),
    ...(sequence.length > 1 ? { sequence } : {}),
  };

  // ------------------------------------------------- o que o tópico usa
  const decks = topic.decks.flatMap((id) => {
    const deck = seedDecks.find((d) => d.id === id);
    return deck ? [deck] : [];
  });
  const cardCount = decks.reduce((n, d) => n + d.cards.length, 0);
  const questionCount = bankQuestions.filter(
    (q) =>
      q.kind === "objetiva" &&
      topic.questionAxes.some((a) => a.areaId === q.areaId && a.axisId === q.axisId),
  ).length;
  const targets = trailTargets(cardCount, questionCount);
  // Histologia: o tema é uma lâmina, e a trilha ganha o passo do microscópio.
  const slideRef = topic.links.find((l) => l.kind === "ferramenta" && l.tool === "histologia");
  const slideHref = slideRef ? resolveLink(slideRef)?.href : null;
  const slide = slideHref?.startsWith("/histologia/")
    ? await loadSlide(slideHref.slice("/histologia/".length))
    : undefined;
  const slideStructures = slide ? slide.structures.filter((s) => s.pieces.length).length : 0;
  const scope: TrailScope = {
    decks: decks.map((d) => d.id),
    cardTarget: targets.cardTarget,
    axes: topic.questionAxes.map((a) => a.axisId),
    questionTarget: targets.questionTarget,
    ...(topic.practiceTopic ? { practiceTopic: topic.practiceTopic } : {}),
    ...(slide && slideStructures
      ? { slide: { slug: slide.slug, target: Math.min(5, slideStructures) } }
      : {}),
  };
  const links = topic.links.map(resolveLink).filter((l): l is ResolvedLink => l !== null);
  // O quiz dos pontos-chave roda no navegador: vai sem a marcação das ligações.
  const reviewItems = topic.summary.flatMap((b) =>
    b.type === "perguntas"
      ? b.items.map((item) => ({
          ...item,
          q: stripEntityLinks(item.q),
          a: stripEntityLinks(item.a),
        }))
      : [],
  );

  // ------------------------------------------------------ os passos
  const resumo = (
    <div id="resumo">
      {topic.draft ? (
        <p className="bg-accent-soft text-accent mb-6 flex items-start gap-2 rounded-xl px-4 py-3 text-sm print:hidden">
          <PenLine className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Resumo em construção: por enquanto, os pontos-chave, as figuras e o que a prova cobra. O
          texto corrido entra nas próximas versões.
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
  );

  const primary = decks[0];
  const cards = primary ? (
    <div className="space-y-4">
      {decks.length > 1 ? (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink-faint">Outros baralhos do tópico:</span>
          {decks.slice(1).map((deck) => (
            <Link
              key={deck.id}
              href={deckHref(deck)}
              className="bg-surface-sunken hover:bg-surface-sunken-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
            >
              <Layers className="size-3.5" aria-hidden="true" />
              {deck.title}
            </Link>
          ))}
        </div>
      ) : null}
      <FlashcardSession deck={primary} groupLabel={discipline?.shortName ?? topic.area} />
    </div>
  ) : reviewItems.length ? (
    <KeyPointQuiz slug={topic.slug} items={reviewItems} />
  ) : (
    <p className="text-ink-muted glass rounded-panel p-6 text-sm">
      Este tópico ainda não tem cartões. Siga para as questões.
    </p>
  );

  let questions: ReactNode;
  if (topic.questionAxes.length && questionCount > 0) {
    const pick = pickQuickQuestions({
      areaIds: [...new Set(topic.questionAxes.map((a) => a.areaId))],
      axisIds: topic.questionAxes.map((a) => a.axisId),
      count: Math.min(10, questionCount),
    });
    questions = (
      <QuickRunner
        questions={pick.questions}
        areas={pick.areas}
        figures={pick.figures}
        title={`Questões · ${topic.title}`}
      />
    );
  } else if (topic.practiceTopic) {
    questions = (
      <Link
        href={`/estudar/pratica/tema/${topic.practiceTopic}`}
        className="bg-night rounded-panel flex items-center gap-4 p-6 text-white"
      >
        <span className="bg-gold grid size-12 shrink-0 place-items-center rounded-full text-[#241703]">
          <Stethoscope className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg">Treinar no formato da prova prática</span>
          <span className="block text-sm text-white/65">
            A estação do tema, as perguntas e as pegadinhas. Volte aqui e siga para concluir.
          </span>
        </span>
        <ArrowRight className="size-5 text-white/60" aria-hidden="true" />
      </Link>
    );
  } else {
    questions = (
      <p className="text-ink-muted glass rounded-panel p-6 text-sm">
        Ainda não há questões deste tópico no banco. Siga para concluir.
      </p>
    );
  }

  const side = (
    <aside className="space-y-4 lg:sticky lg:top-24">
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
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="print:hidden">
        <Breadcrumbs
          trail={[
            { label: "Tópicos", href: "/topicos" },
            ...(discipline
              ? [{ label: discipline.shortName, href: `/topicos?materia=${discipline.id}` }]
              : []),
            ...(place
              ? [
                  {
                    label: `${place.areaName} · Módulo ${place.module.order}`,
                    href: moduleHref(place.module),
                  },
                  { label: place.number },
                ]
              : [{ label: topic.title }]),
          ]}
        />
      </div>

      <header className="print-editorial-header mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl min-w-0">
          <p className="print-eyebrow text-ink-faint text-sm">
            {discipline ? `${discipline.shortName} · ` : ""}
            {topic.area}
            {place ? ` · ${place.number}` : ""}
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.03em] sm:text-[2.4rem]">
            {topic.title}
          </h1>
          <p className="print-lead text-ink-muted mt-2 leading-relaxed text-pretty">{topic.lead}</p>
        </div>
        <PrintButton />
      </header>

      {place ? (
        <ModuleBand
          href={moduleHref(place.module)}
          label={`${place.areaName} · Módulo ${place.module.order}`}
          title={place.module.title}
          slugs={place.module.topics.filter((t) => !t.planned).map((t) => t.slug)}
          prev={
            place.prev
              ? { slug: place.prev.slug, number: place.prev.number, title: place.prev.title }
              : null
          }
          next={
            place.next
              ? { slug: place.next.slug, number: place.next.number, title: place.next.title }
              : null
          }
        />
      ) : null}

      <TopicTrail
        slug={topic.slug}
        title={topic.title}
        scope={scope}
        context={context}
        resumo={resumo}
        cards={cards}
        questions={questions}
        slide={
          slide ? (
            <SlideExplorer
              slide={{
                slug: slide.slug,
                title: slide.title,
                width: slide.width,
                height: slide.height,
                mpp: slide.mpp,
              }}
              structures={slide.structures}
              initialMode="prova"
              caption={
                <p className="text-ink-faint mt-2 text-xs">
                  Ache cada estrutura e toque nela. Lâmina: {slide.source.credit} ·{" "}
                  {slide.source.license}.{" "}
                  <Link href={`/histologia/${slide.slug}`} className="underline underline-offset-2">
                    Abrir a lâmina inteira
                  </Link>
                </p>
              }
            />
          ) : undefined
        }
        side={side}
      />
    </div>
  );
}
