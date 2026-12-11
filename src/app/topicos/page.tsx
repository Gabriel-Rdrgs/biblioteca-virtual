import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ModuleBrowser } from "@/components/topics/module-browser";
import { ModuleCredits } from "@/components/topics/module-credits";
import { isExam } from "@/lib/domain/assessment-types";
import { getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { getModuleTracks, moduleCredits } from "@/lib/repository/modules";

export const metadata: Metadata = {
  title: "Tópicos",
  description:
    "Cada matéria em módulos numerados, do básico ao integrado: resumo, cartões, questões e revisões numa trilha.",
};
export const dynamic = "force-dynamic";

/**
 * Os módulos de estudo de cada matéria — a da próxima prova primeiro. A
 * matéria e a área se escolhem por chips; cada módulo abre ali mesmo com os
 * tópicos numerados. `?materia=` escolhe a matéria na chegada.
 */
export default async function TopicsPage({
  searchParams,
}: {
  searchParams: Promise<{ materia?: string }>;
}) {
  const [{ materia }, disciplines, upcoming] = await Promise.all([
    searchParams,
    getDisciplines(),
    getUpcomingAssessments(),
  ]);
  const soon = (id: string) =>
    upcoming.find((u) => u.assessment.disciplineId === id && isExam(u.assessment))?.daysLeft ??
    Number.POSITIVE_INFINITY;

  const browse = disciplines
    .map((d) => ({
      id: d.id,
      shortName: d.shortName,
      name: d.name,
      motif: d.motif,
      tracks: getModuleTracks(d.id),
    }))
    .filter((d) => d.tracks.length > 0)
    // Estável: sem prova marcada, fica a ordem do catálogo.
    .sort((a, b) => soon(a.id) - soon(b.id));

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Tópicos"
        description="Cada matéria em módulos, na ordem de aprender: resumo, cartões, questões e revisões numa trilha."
      />
      <ModuleBrowser disciplines={browse} {...(materia ? { initialDiscipline: materia } : {})} />
      <ModuleCredits credits={moduleCredits()} />
    </div>
  );
}
