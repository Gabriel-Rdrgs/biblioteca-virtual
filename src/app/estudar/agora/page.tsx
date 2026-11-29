import type { Metadata } from "next";
import { Breadcrumbs, SectionHeading } from "@/components/ui/primitives";
import { StudyNow, type StudyNowDeck, type StudyNowExam } from "@/components/exam/study-now";
import { WeeklySummaryCard } from "@/components/exam/weekly-summary";
import { assessmentLabel, isExam } from "@/lib/domain/assessment-types";
import { getCurrentPeriod, getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { getQuestionAreas } from "@/lib/repository/exams";
import { getDeckSummaries } from "@/lib/repository/flashcards";

export const metadata: Metadata = {
  title: "Estudar agora",
  description:
    "A sessão do dia, montada para o tempo que você tem: erros, cartões vencidos, revisões e a próxima prova.",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default async function StudyNowPage() {
  const [decks, upcoming, disciplines, period] = await Promise.all([
    getDeckSummaries(),
    getUpcomingAssessments(),
    getDisciplines(),
    getCurrentPeriod(),
  ]);

  // Para a sessão dizer o nome e o endereço de cada baralho com cartão vencido.
  const deckRefs: Record<string, StudyNowDeck> = Object.fromEntries(
    [...decks.oficiais, ...decks.turma].map((d) => [d.id, { title: d.title, href: d.href }]),
  );

  const next = upcoming.find((u) => isExam(u.assessment));
  const discipline = next ? disciplines.find((d) => d.id === next.assessment.disciplineId) : undefined;
  const nextExam: StudyNowExam | undefined = next
    ? {
        id: next.assessment.id,
        label: `${assessmentLabel(next.assessment)}${discipline ? ` de ${discipline.shortName}` : ""}`,
        daysLeft: next.daysLeft,
        areaIds: getQuestionAreas(next.assessment.disciplineId).map((a) => a.id),
      }
    : undefined;
  const current = new Set(disciplines.filter((d) => d.period === period).map((d) => d.id));
  const fallbackAreaIds = getQuestionAreas()
    .filter((a) => current.has(a.disciplineId))
    .map((a) => a.id);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Breadcrumbs
        trail={[
          { label: "Início", href: "/" },
          { label: "Estudar", href: "/estudar" },
          { label: "Estudar agora" },
        ]}
      />
      <SectionHeading
        as="h1"
        title="Estudar agora"
        description="Diga quanto tempo você tem: o Atlas junta a fila de erros, os cartões vencidos, as revisões de hoje e questões da próxima prova, nessa ordem."
      />
      <StudyNow
        decks={deckRefs}
        {...(nextExam ? { nextExam } : {})}
        fallbackAreaIds={fallbackAreaIds}
      />
      <div className="mt-10">
        <WeeklySummaryCard />
      </div>
    </div>
  );
}
