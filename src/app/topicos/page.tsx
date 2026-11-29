import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { TopicList } from "@/components/topics/topic-list";
import { isExam } from "@/lib/domain/assessment-types";
import { getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { topicSummaries } from "@/lib/repository/topics";

export const metadata: Metadata = {
  title: "Tópicos",
  description:
    "Cada assunto da prova com resumo, cartões, questões e revisões agendadas, numa trilha só.",
};
export const dynamic = "force-dynamic";

/**
 * Os tópicos de estudo, por matéria — a da próxima prova primeiro — e,
 * dentro dela, por área (Anatomia, Embriologia, Histologia…).
 */
export default async function TopicsPage() {
  const [disciplines, upcoming] = await Promise.all([getDisciplines(), getUpcomingAssessments()]);
  const topics = topicSummaries();
  const soon = (id: string) =>
    upcoming.find((u) => u.assessment.disciplineId === id && isExam(u.assessment))?.daysLeft ??
    Number.POSITIVE_INFINITY;

  const groups = disciplines
    .map((discipline) => {
      const own = topics.filter((t) => t.disciplineId === discipline.id);
      const areas = [...new Set(own.map((t) => t.area))].map((area) => ({
        area,
        topics: own.filter((t) => t.area === area),
      }));
      return { discipline, areas, total: own.length };
    })
    .filter((g) => g.total > 0)
    .sort((a, b) => soon(a.discipline.id) - soon(b.discipline.id));

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Tópicos"
        description="Cada assunto numa trilha: resumo, cartões, questões no estilo da prova — e as revisões agendadas."
      />
      <div className="space-y-10">
        {groups.map(({ discipline, areas, total }) => (
          <section key={discipline.id} id={discipline.id} aria-labelledby={`t-${discipline.id}`} className="scroll-mt-24">
            <div className="mb-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-8 w-1.5 rounded-full"
                style={{ background: discipline.color }}
              />
              <div>
                <h2 id={`t-${discipline.id}`} className="text-xl font-medium">
                  {discipline.shortName}
                </h2>
                <p className="text-ink-faint text-xs">
                  {total} {total === 1 ? "tópico" : "tópicos"} · {discipline.name}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {areas.map(({ area, topics: list }) => (
                <div key={area} className="glass rounded-panel p-2">
                  <h3 className="text-ink-muted px-3 pt-2 pb-1 text-sm font-semibold">{area}</h3>
                  <TopicList topics={list} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
