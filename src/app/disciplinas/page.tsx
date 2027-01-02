import type { Metadata } from "next";
import {
  CurriculumStudio,
  type StudioPeriodGroup,
} from "@/components/discipline/curriculum-studio";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { periodLabel } from "@/lib/domain/types";
import { getDisciplineBookCounts, getDisciplinesByPeriod } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Matérias",
  description:
    "As matérias do curso, organizadas por período, com ementa, livros e plano de ensino.",
};

// The catalogue is edited at runtime by the admin area; render per request.
export const dynamic = "force-dynamic";

export default async function DisciplinesPage() {
  const [groups, counts] = await Promise.all([getDisciplinesByPeriod(), getDisciplineBookCounts()]);
  const total = groups.reduce((sum, group) => sum + group.disciplines.length, 0);
  const totalBooks = [...counts.values()].reduce((a, b) => a + b, 0);

  const studioGroups: StudioPeriodGroup[] = groups.map((group) => ({
    period: group.period,
    label: periodLabel(group.period),
    current: group.current,
    disciplines: group.disciplines.map((d) => ({
      id: d.id,
      slug: d.slug,
      name: d.name,
      shortName: d.shortName,
      summary: d.description,
      semester: d.semester,
      period: d.period,
      color: d.color,
      bookCount: counts.get(d.id) ?? 0,
      hasSyllabus: Boolean(d.teachingPlanFile),
    })),
  }));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <CinematicHero
        image="/visuals/portal-biblioteca.jpg"
        eyebrow="Mapa Curricular · Medicina"
        title="Matérias da Graduação"
        description="Inspecione cada unidade curricular no console interativo: ementa, bibliografia, trilhas de tópicos, flashcards e plano de ensino oficial."
        metrics={[
          { value: String(total), label: "Matérias" },
          { value: String(groups.length), label: "Períodos" },
          { value: String(totalBooks), label: "Vínculos" },
        ]}
        actions={[
          { label: "Planos de ensino", href: "/planos-de-ensino", primary: true },
          { label: "Trilhas de tópicos", href: "/topicos" },
          { label: "Laboratórios", href: "/ferramentas" },
        ]}
      />

      <CurriculumStudio groups={studioGroups} />
    </div>
  );
}
