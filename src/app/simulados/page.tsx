import type { Metadata } from "next";
import Link from "next/link";
import {
  BookX,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileText,
  ImageIcon,
  Shuffle,
  Stethoscope,
  WalletCards,
  Zap,
} from "lucide-react";
import { DrillBuilder } from "@/components/exam/drill-builder";
import { PageHeader } from "@/components/ui/primitives";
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

/** Os outros jeitos de praticar, além do modo rápido. */
const MODES = [
  {
    href: "/flashcards",
    icon: WalletCards,
    title: "Flashcards",
    hint: "Cada cartão volta no dia certo",
    tone: "bg-accent-soft text-accent",
  },
  {
    href: "/estudar/erros",
    icon: BookX,
    title: "Meus erros",
    hint: "O que você errou, até acertar duas vezes",
    tone: "bg-danger-soft text-danger",
  },
  {
    href: "/estudar/pratica",
    icon: Stethoscope,
    title: "Prova prática",
    hint: "Estações cronometradas, como no dia",
    tone: "bg-surface-sunken-2 text-ink",
  },
  {
    href: "/estudar/imagem",
    icon: ImageIcon,
    title: "Simulado de imagem",
    hint: "Nomeie a estrutura na figura",
    tone: "bg-surface-sunken-2 text-ink",
  },
] as const;

/**
 * Praticar: tudo o que é resolver, num lugar só.
 *
 * Em cima, os modos (uma objetiva por vez, cartões, os erros, as estações,
 * as figuras). Embaixo, por matéria e recolhidos, os simulados completos e
 * o montador de treino — a matéria da próxima prova vem aberta.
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
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Praticar"
        description={`${total} questões no banco da turma, com gabarito comentado, e os outros jeitos de treinar.`}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/estudar/rapido"
          className="bg-night group flex items-center gap-4 rounded-panel p-5 text-white sm:col-span-2"
        >
          <span className="bg-gold grid size-11 shrink-0 place-items-center rounded-full text-[#241703]">
            <Zap className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-medium">Modo rápido</span>
            <span className="block text-sm text-white/65">
              Uma objetiva por vez, corrigida na hora
            </span>
          </span>
          <ChevronRight className="size-4 text-white/50" aria-hidden="true" />
        </Link>
        {MODES.map((mode) => (
          <Link
            key={mode.href}
            href={mode.href}
            className="glass hover:glass-strong group flex items-center gap-4 rounded-panel p-5"
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-full ${mode.tone}`}
            >
              <mode.icon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{mode.title}</span>
              <span className="text-ink-muted block text-sm">{mode.hint}</span>
            </span>
            <ChevronRight className="text-ink-faint size-4" aria-hidden="true" />
          </Link>
        ))}
      </div>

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
