import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Shuffle,
} from "lucide-react";
import { DrillBuilder } from "@/components/exam/drill-builder";
import { PracticeLauncher } from "@/components/exam/practice-launcher";
import { bankQuestions } from "@/lib/repository/exams";
import { getImageDecks } from "@/lib/repository/flashcards";
import { getTopics } from "@/lib/repository/topics";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { isExam } from "@/lib/domain/assessment-types";
import { getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { countAreaQuestions, getExams, getQuestionAreas, loadExam } from "@/lib/repository/exams";

export const metadata: Metadata = {
  title: "Praticar",
  description:
    "Modo rápido, cartões, meus erros, prova prática, simulados completos e treinos montados do banco da turma.",
};
export const dynamic = "force-dynamic";

/**
 * Praticar: tudo o que é resolver, num lugar só.
 */
export default async function QuestoesPage() {
  const [disciplines, upcoming] = await Promise.all([getDisciplines(), getUpcomingAssessments()]);
  const exams = getExams();
  const areas = getQuestionAreas();

  const soon = (id: string) =>
    upcoming.find((u) => u.assessment.disciplineId === id && isExam(u.assessment))?.daysLeft ??
    Number.POSITIVE_INFINITY;

  const groups = disciplines
    .map((discipline) => {
      const areasOf = areas.filter((a) => a.disciplineId === discipline.id);
      const questions = areasOf.reduce((n, a) => {
        const c = countAreaQuestions(a.id);
        return n + c.objetivas + c.discursivas;
      }, 0);
      return {
        discipline,
        exams: exams.filter((e) => e.disciplineId === discipline.id),
        areas: areasOf,
        questions,
      };
    })
    .filter((g) => g.exams.length > 0 || g.areas.length > 0)
    .sort((a, b) => soon(a.discipline.id) - soon(b.discipline.id));

  const total = groups.reduce((n, g) => n + g.questions, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-treino.jpg"
        eyebrow="Arena de Provas & Simulados"
        title="Praticar em Alto Nível"
        description="Resolva questões comentadas, monte simulados sob medida por eixo temático ou encare a bancada cronometrada da prova prática."
        metrics={[
          { value: total.toLocaleString("pt-BR"), label: "Questões" },
          { value: String(exams.length), label: "Simulados" },
          { value: String(groups.length), label: "Matérias" },
        ]}
        actions={[
          { label: "Modo Rápido", href: "/estudar/rapido", primary: true },
          { label: "Caderno de Erros", href: "/estudar/erros" },
          { label: "Prova Prática", href: "/estudar/pratica" },
          { label: "Flashcards", href: "/flashcards" },
        ]}
      />

      <Reveal>
        <PracticeLauncher
        subjects={groups
          .filter((g) => g.areas.length > 0)
          .map((g) => ({
            id: g.discipline.id,
            name: g.discipline.shortName,
            areas: g.areas.map((area) => ({
              id: area.id,
              label: area.shortLabel,
              axes: area.axes.map((axis) => ({
                id: axis.id,
                label: axis.label,
                count: bankQuestions.filter(
                  (q) => q.areaId === area.id && q.axisId === axis.id && q.kind === "objetiva",
                ).length,
              })),
            })),
            images: getImageDecks().some((d) => d.disciplineId === g.discipline.id),
            atlas: g.areas.some((a) => a.id === "anatomia"),
            slides: getTopics(g.discipline.id).some((t) => t.area === "Histologia"),
            stations: getTopics(g.discipline.id).some((t) => Boolean(t.practiceTopic)),
          }))}
        />
      </Reveal>

      <h2 className="mt-10 mb-4 text-xl font-medium">Simulados e treinos por matéria</h2>
      <div className="space-y-3">
        {groups.map(({ discipline, exams: list, areas: areasOf, questions }, i) => (
          <details
            key={discipline.id}
            open={i === 0}
            className="glass rounded-panel group/m overflow-hidden"
          >
            <summary className="hover:bg-surface-sunken flex cursor-pointer list-none items-center gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden="true"
                className="h-9 w-1.5 shrink-0 rounded-full"
                style={{ background: discipline.color }}
              />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{discipline.shortName}</span>
                <span className="text-ink-faint block truncate text-xs">
                  {list.length} {list.length === 1 ? "simulado" : "simulados"} · {questions}{" "}
                  questões · {discipline.name}
                </span>
              </span>
              <ChevronDown
                className="text-ink-faint size-4 shrink-0 transition-transform group-open/m:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="border-line border-t">
              {list.length > 0 ? (
                <ul className="divide-line divide-y px-1 py-1">
                  {list.map((exam) => {
                    const loaded = loadExam(exam);
                    return (
                      <li key={exam.id} className="flex items-center gap-2 pr-2">
                        <Link
                          href={`/simulados/${exam.slug}`}
                          className="hover:bg-surface-sunken flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-2.5"
                        >
                          <ClipboardCheck className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[0.95rem] font-medium">
                              {exam.title}
                            </span>
                            <span className="text-ink-faint block text-xs">
                              {exam.assessment} · {exam.semester} · {loaded.questions.length} questões
                              {exam.suggestedMinutes
                                ? ` · ${Math.round(exam.suggestedMinutes / 60)} h`
                                : ""}
                            </span>
                          </span>
                          <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                        </Link>
                        {exam.pdfPath ? (
                          <a
                            href={`/api/simulados/${exam.pdfPath}?baixar=1`}
                            className="text-ink-faint hover:text-ink hover:bg-surface-sunken grid size-9 shrink-0 place-items-center rounded-lg"
                            aria-label={`Imprimir ${exam.title}`}
                            title="Imprimir"
                          >
                            <FileText className="size-4" aria-hidden="true" />
                          </a>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              ) : null}

              {areasOf.length > 0 ? (
                <div
                  id={i === 0 ? "treino" : undefined}
                  className="border-line bg-surface-sunken/50 scroll-mt-24 border-t px-5 py-5"
                >
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                    <Shuffle className="size-4" aria-hidden="true" />
                    Montar um treino de {discipline.shortName}
                  </h3>
                  <DrillBuilder
                    disciplineId={discipline.id}
                    areas={areasOf.map((area) => ({
                      id: area.id,
                      label: area.label,
                      ...countAreaQuestions(area.id),
                    }))}
                  />
                </div>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
