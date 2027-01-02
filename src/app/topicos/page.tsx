import type { Metadata } from "next";
import { Reveal } from "@/components/motion/primitives";
import { ModuleBrowser } from "@/components/topics/module-browser";
import { ModuleCredits } from "@/components/topics/module-credits";
import { CinematicHero } from "@/components/ui/cinematic-hero";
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
    .sort((a, b) => soon(a.id) - soon(b.id));

  const totalTracks = browse.reduce((n, d) => n + d.tracks.length, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-embriologia.jpg"
        eyebrow="Trilhas Guiadas de Estudo"
        title="Tópicos & Módulos"
        description="Cada matéria dividida em trilhas progressivas: resumo nativo, flashcards, questões comentadas e revisões integradas."
        metrics={[
          { value: String(browse.length), label: "Matérias" },
          { value: String(totalTracks), label: "Trilhas" },
        ]}
        actions={[
          { label: "Estudar Agora", href: "/estudar/agora", primary: true },
          { label: "Simulados", href: "/simulados" },
          { label: "Flashcards", href: "/flashcards" },
        ]}
      />
      <Reveal>
        <ModuleBrowser disciplines={browse} {...(materia ? { initialDiscipline: materia } : {})} />
        <ModuleCredits credits={moduleCredits()} />
      </Reveal>
    </div>
  );
}
