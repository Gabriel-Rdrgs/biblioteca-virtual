import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, Download, FileText, Users } from "lucide-react";
import { BookGrid } from "@/components/book/book-grid";
import { DisciplineGrades } from "@/components/grades/discipline-grades";
import { bibliographyLabels } from "@/components/book/book-badge";
import { MotifArtwork, motifPalettes, seedOf } from "@/components/book/cover-motifs";
import { periodLabel, type BibliographyType } from "@/lib/domain/types";
import {
  assessmentLabel,
  countdownLabel,
  formatAssessmentDate,
  isExam,
} from "@/lib/domain/assessment-types";
import { getAssessments, getAssessmentsForDiscipline } from "@/lib/repository/assessments";
import {
  getBooksForDiscipline,
  getDisciplineBySlug,
  getDisciplines,
  getTeachingPlanForDiscipline,
  toCatalogEntries,
} from "@/lib/repository";
import { getSummaries } from "@/lib/repository/summaries";
import { DeckUnits } from "@/components/flashcards/deck-units";
import { Tabs } from "@/components/ui/tabs";
import { ModuleBrowser } from "@/components/topics/module-browser";
import { ModuleCredits } from "@/components/topics/module-credits";
import { getModuleTracks, moduleCredits } from "@/lib/repository/modules";
import { SummaryTimeline } from "@/components/summaries/summary-timeline";
import { orderDecks } from "@/lib/repository/flashcards";
import { getDeckSummaries } from "@/lib/repository/flashcards";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const discipline = await getDisciplineBySlug(slug);
  if (!discipline) notFound();

  return {
    title: discipline.name,
    description: discipline.description.slice(0, 180),
  };
}

const order: BibliographyType[] = [
  "basica",
  "basica_virtual",
  "complementar",
  "outras_referencias",
  "acervo_da_turma",
];

// The catalogue is edited at runtime by the admin area; render per request.
export const dynamic = "force-dynamic";

export default async function DisciplinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const discipline = await getDisciplineBySlug(slug);
  const all = await getDisciplines();
  if (!discipline) {
    const byId = all.find((d) => d.id.toLowerCase() === slug.toLowerCase());
    if (byId) permanentRedirect(`/disciplinas/${byId.slug}`);
    notFound();
  }
  const index = all.findIndex((d) => d.id === discipline.id);
  const previous = index > 0 ? all[index - 1] : all[all.length - 1];
  const next = index < all.length - 1 ? all[index + 1] : all[0];

  const books = await getBooksForDiscipline(discipline.id);
  const plan = await getTeachingPlanForDiscipline(discipline.id);
  const summaries = await getSummaries(discipline.id);
  /*
    Os resumos entram como índice: agrupados pela prova em que caem, na
    ordem das aulas, com o grupo da próxima prova aberto. Antes eram uma
    nuvem de pílulas com seis aulas "perto de hoje" — e ninguém achava a
    aula 3 sem ir a /resumos.
  */
  const cycles = (await getAssessments(discipline.id)).map((a) => ({
    id: a.id,
    label: assessmentLabel(a),
    date: a.date,
  }));
  // Os módulos de estudo: a ação principal da aba Estudar.
  const tracks = getModuleTracks(discipline.id);
  const deckSummaries = await getDeckSummaries();
  const deckUnits = orderDecks(
    discipline.id,
    [...deckSummaries.oficiais, ...deckSummaries.banco, ...deckSummaries.turma].filter(
      (deck) => deck.disciplineId === discipline.id,
    ),
  );
  // The next three dates that are ahead; a whole term of them would
  // bury the ementa under a wall of chips.
  const assessments = (await getAssessmentsForDiscipline(discipline.id))
    .filter((a) => !a.past)
    .slice(0, 3);
  const proximaProva = assessments.find(({ assessment }) => isExam(assessment));
  const palette = motifPalettes[discipline.motif];

  const grouped = order
    .map((type) => ({
      type,
      entries: toCatalogEntries(
        books.filter((entry) =>
          entry.links.some(
            (link) => link.disciplineId === discipline.id && link.bibliographyType === type,
          ),
        ),
      ),
    }))
    .filter((group) => group.entries.length > 0);

  return (
    <div>
      {/* Themed header, coloured by the discipline itself. */}
      <header
        className="border-line relative overflow-hidden border-b"
        style={{ backgroundColor: discipline.color }}
      >
        <svg
          viewBox="0 0 300 450"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g style={{ color: palette.art }}>
            <MotifArtwork motif={discipline.motif} seed={seedOf(discipline.id)} />
          </g>
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-white/75 uppercase">
            <span>{discipline.shortName}</span>
            {discipline.code ? <span>· {discipline.code}</span> : null}
            <span>· {periodLabel(discipline.period)}</span>
            <span>· {discipline.semester}</span>
            {discipline.workload ? <span>· {discipline.workload}</span> : null}
          </div>

          <h1 className="mt-3 max-w-3xl text-3xl font-semibold text-white sm:text-[2.6rem]">
            {discipline.name}
          </h1>

          {discipline.teachers.length > 0 ? (
            <p className="mt-4 flex items-start gap-2 text-sm text-white/85">
              <Users className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {discipline.teachers.join(" · ")}
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap gap-3">
            {plan ? (
              <>
                <a
                  href={plan.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink rounded-control inline-flex items-center gap-2 bg-white px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{ color: discipline.color }}
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Ver plano de ensino
                </a>
                <a
                  href={plan.fileUrl}
                  download
                  className="rounded-control inline-flex items-center gap-2 border border-white/40 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Baixar PDF
                </a>
              </>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {assessments.length > 0 ? (
          <ul className="mb-8 flex flex-wrap gap-2" aria-label="Datas de prova">
            {assessments.map(({ assessment, daysLeft }) => (
              <li key={assessment.id}>
                <Link
                  href={`/provas/${assessment.id}`}
                  className="glass hover:glass-strong inline-flex items-center gap-2.5 rounded-full py-2 pr-3 pl-4 text-sm transition-colors"
                >
                  <span className="font-semibold">{assessmentLabel(assessment)}</span>
                  <span className="text-ink-muted">{formatAssessmentDate(assessment.date)}</span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      daysLeft <= 7 && isExam(assessment)
                        ? "bg-danger-soft text-danger"
                        : "glass-strong text-ink-muted",
                    )}
                  >
                    {countdownLabel(daysLeft)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        <Tabs
          label={`Seções de ${discipline.shortName}`}
          initial={
            deckUnits.length > 0 || summaries.length > 0 || tracks.length > 0 ? "estudar" : "plano"
          }
          items={[
            {
              id: "estudar",
              label: "Estudar",
              content: (
                <div className="space-y-10">
                  {tracks.length > 0 ? (
                    <section aria-labelledby="modulos-da-materia">
                      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
                        <h2 id="modulos-da-materia" className="text-xl font-medium">
                          Módulos de estudo
                        </h2>
                        <span className="text-ink-faint text-sm">
                          Na ordem de aprender: resumo, cartões e questões em cada tópico
                        </span>
                      </div>
                      <ModuleBrowser
                        chooseDiscipline={false}
                        disciplines={[
                          {
                            id: discipline.id,
                            shortName: discipline.shortName,
                            name: discipline.name,
                            motif: discipline.motif,
                            tracks,
                          },
                        ]}
                      />
                    </section>
                  ) : null}
                  {deckUnits.length > 0 ? (
                    <section aria-labelledby="flashcards-da-materia">
                      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
                        <h2 id="flashcards-da-materia" className="text-xl font-medium">
                          Flashcards
                        </h2>
                        <Link
                          href={`/flashcards?materia=${discipline.id}#materias`}
                          className="text-ink-muted hover:text-ink text-sm"
                        >
                          Abrir em Flashcards
                        </Link>
                      </div>
                      <DeckUnits units={deckUnits} color={discipline.color} />
                    </section>
                  ) : null}
                  {summaries.length > 0 ? (
                    <details className="group" aria-labelledby="resumos-da-materia">
                      <summary className="mb-3 flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-3 [&::-webkit-details-marker]:hidden">
                        <h2 id="resumos-da-materia" className="text-xl font-medium">
                          Resumos das aulas{" "}
                          <span className="text-ink-faint text-base font-normal group-open:hidden">
                            (abrir)
                          </span>
                        </h2>
                        <span className="text-ink-faint text-sm">
                          {summaries.length} {summaries.length === 1 ? "resumo" : "resumos"}
                        </span>
                      </summary>
                      <SummaryTimeline
                        summaries={summaries}
                        cycles={cycles}
                        {...(proximaProva
                          ? { openKey: assessmentLabel(proximaProva.assessment).split(" — ")[0] }
                          : {})}
                        color={discipline.color}
                      />
                    </details>
                  ) : null}
                  {tracks.length > 0 ? (
                    <ModuleCredits credits={moduleCredits(discipline.id)} />
                  ) : null}
                  {deckUnits.length === 0 && summaries.length === 0 && tracks.length === 0 ? (
                    <p className="text-ink-muted glass rounded-panel p-6 text-sm">
                      Ainda não há flashcards nem resumos desta matéria.
                    </p>
                  ) : null}
                </div>
              ),
            },
            {
              id: "notas",
              label: "Notas",
              content: (
                <DisciplineGrades
                  disciplineId={discipline.id}
                  disciplineName={discipline.name}
                  color={discipline.color}
                />
              ),
            },
            {
              id: "plano",
              label: "Plano de ensino",
              content: (
                <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
                  <div className="min-w-0">
                    <section>
                      <h2 className="text-xl font-medium">Ementa</h2>
                      <p className="text-ink-muted mt-3 leading-relaxed text-pretty">
                        {discipline.description}
                      </p>
                    </section>

                    {discipline.syllabus.length > 0 ? (
                      <section className="mt-10">
                        <h2 className="text-xl font-medium">Conteúdos</h2>
                        <div className="mt-4 space-y-3">
                          {discipline.syllabus.map((unit) => (
                            <details
                              key={unit.title}
                              className="glass rounded-panel group/conteudo overflow-hidden"
                            >
                              <summary className="hover:bg-surface-sunken flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                                <span className="min-w-0 flex-1 font-medium">{unit.title}</span>
                                <span className="text-ink-faint text-xs">{unit.items.length}</span>
                                <ChevronDown
                                  className="text-ink-faint size-4 transition-transform group-open/conteudo:rotate-180"
                                  aria-hidden="true"
                                />
                              </summary>
                              <ul className="border-line space-y-1.5 border-t px-4 py-3">
                                {unit.items.map((item) => (
                                  <li
                                    key={item}
                                    className="text-ink-muted flex gap-2.5 text-sm leading-relaxed"
                                  >
                                    <span
                                      className="mt-[0.5rem] size-1 shrink-0 rounded-full"
                                      style={{ backgroundColor: discipline.color }}
                                      aria-hidden="true"
                                    />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </details>
                          ))}
                        </div>
                      </section>
                    ) : null}
                  </div>

                  <aside className="space-y-6">
                    <div className="glass rounded-panel p-5">
                      <h2 className="text-sm font-semibold">Ficha</h2>
                      <dl className="mt-3 space-y-2.5 text-sm">
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-faint">Período</dt>
                          <dd className="text-right">{periodLabel(discipline.period)}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-faint">Semestre</dt>
                          <dd className="text-right">{discipline.semester}</dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-faint">Carga horária</dt>
                          <dd className="text-right">{discipline.workload ?? "Não informada"}</dd>
                        </div>
                        {discipline.weeklyWorkload ? (
                          <div className="flex justify-between gap-3">
                            <dt className="text-ink-faint">CH semanal</dt>
                            <dd className="text-right">{discipline.weeklyWorkload}</dd>
                          </div>
                        ) : null}
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-faint">Código</dt>
                          <dd className="text-right">{discipline.code ?? "Não informado"}</dd>
                        </div>
                      </dl>
                    </div>

                    {discipline.notes && discipline.notes.length > 0 ? (
                      <div className="bg-surface-sunken rounded-panel p-5">
                        <h2 className="text-sm font-semibold">Observações do plano</h2>
                        <ul className="mt-3 space-y-2.5">
                          {discipline.notes.map((note) => (
                            <li
                              key={note}
                              className="text-ink-muted text-sm leading-relaxed text-pretty"
                            >
                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </aside>
                </div>
              ),
            },
            {
              id: "bibliografia",
              label: "Bibliografia",
              count: books.length,
              content: (
                <div className="space-y-12">
                  <p className="text-ink-muted text-sm">
                    {books.length} {books.length === 1 ? "título" : "títulos"}, conforme o plano de
                    ensino de {discipline.semester}.
                  </p>
                  {grouped.map((group) => (
                    <div key={group.type}>
                      <h3 className="border-line mb-4 flex items-baseline gap-2 border-b pb-2 text-lg font-medium">
                        {bibliographyLabels[group.type]}
                        <span className="text-ink-faint text-sm font-normal">
                          {group.entries.length}
                        </span>
                      </h3>
                      <BookGrid
                        entries={group.entries}
                        hideDisciplines
                        className="sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4"
                        label={`Bibliografia ${bibliographyLabels[group.type].toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
              ),
            },
          ]}
        />

        <nav
          aria-label="Outras matérias"
          className="border-line mt-12 flex justify-between gap-3 border-t pt-6"
        >
          {previous ? (
            <Link
              href={`/disciplinas/${previous.slug}`}
              className="hover:bg-surface-sunken flex items-center gap-2 rounded-xl px-3 py-2 text-sm"
            >
              <ArrowLeft className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="text-ink-faint block text-xs">Anterior</span>
                <span className="font-medium">{previous.shortName}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/disciplinas/${next.slug}`}
              className="hover:bg-surface-sunken flex items-center gap-2 rounded-xl px-3 py-2 text-right text-sm"
            >
              <span>
                <span className="text-ink-faint block text-xs">Próxima</span>
                <span className="font-medium">{next.shortName}</span>
              </span>
              <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
