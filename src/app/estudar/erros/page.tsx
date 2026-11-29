import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ErrorQueueView } from "@/components/exam/error-queue-view";
import { getDisciplines } from "@/lib/repository";
import { getQuestionAreas } from "@/lib/repository/exams";

export const metadata: Metadata = {
  title: "Fila de erros",
  description: "As objetivas que você errou, até acertar duas vezes seguidas.",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default async function ErrosPage() {
  const disciplines = await getDisciplines();
  const name = new Map(disciplines.map((d) => [d.id, d.shortName]));
  const areas = getQuestionAreas().map((area) => ({
    id: area.id,
    label: area.label,
    discipline: name.get(area.disciplineId) ?? area.disciplineId,
  }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <PageHeader title="Fila de erros" description="Toda objetiva que você errou fica aqui até você acertá-la duas vezes seguidas." />
      <ErrorQueueView areas={areas} />
    </div>
  );
}
