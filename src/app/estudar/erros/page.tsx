import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/tabs";
import { ErrorQueueView } from "@/components/exam/error-queue-view";
import { MyErrorsDeck } from "@/components/flashcards/my-errors-deck";
import { getDisciplines } from "@/lib/repository";
import { getQuestionAreas } from "@/lib/repository/exams";

export const metadata: Metadata = {
  title: "Meus erros",
  description:
    "As objetivas que você errou: refaça as questões até acertar duas vezes seguidas, ou revise em cartões.",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

/**
 * Um lugar só para os erros, de dois jeitos: a fila (refazer a questão até
 * acertar duas vezes seguidas) e o baralho (o caso em cartão, com revisão
 * espaçada). `?modo=cartoes` — ou `?pendentes=1`, que só o baralho entende —
 * abre nos cartões.
 */
export default async function ErrosPage({
  searchParams,
}: {
  searchParams: Promise<{ modo?: string; pendentes?: string }>;
}) {
  const { modo, pendentes } = await searchParams;
  const pendingOnly = pendentes === "1";
  const disciplines = await getDisciplines();
  const name = new Map(disciplines.map((d) => [d.id, d.shortName]));
  const areas = getQuestionAreas().map((area) => ({
    id: area.id,
    label: area.label,
    discipline: name.get(area.disciplineId) ?? area.disciplineId,
  }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Meus erros"
        description="Toda objetiva que você errou, em qualquer modo, fica aqui. Refaça as questões ou revise o caso em cartões."
      />
      <Tabs
        label="Como revisar os erros"
        initial={modo === "cartoes" || pendingOnly ? "cartoes" : "questoes"}
        items={[
          {
            id: "questoes",
            label: "Refazer as questões",
            content: <ErrorQueueView areas={areas} />,
          },
          {
            id: "cartoes",
            label: "Revisar em cartões",
            content: <MyErrorsDeck pendingOnly={pendingOnly} />,
          },
        ]}
      />
    </div>
  );
}
