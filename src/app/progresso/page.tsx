import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/tabs";
import { FocusHistory } from "@/components/exam/focus-history";
import { ProgressView } from "@/components/exam/progress-view";
import { StudyDashboard } from "@/components/exam/study-dashboard";
import { WeeklySummaryCard } from "@/components/exam/weekly-summary";
import { getDisciplines } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Desempenho",
  description: "Sua semana, o acerto por área e por assunto, o tempo de foco e a evolução nos simulados.",
  robots: { index: false },
};

// As matérias vêm do catálogo, que o admin muda; renderiza a cada pedido.
export const dynamic = "force-dynamic";

/**
 * Desempenho, em três abas — a semana (o que mais se olha), as respostas
 * por área e assunto, e os simulados completos — em vez de quatro painéis
 * empilhados numa rolagem só.
 */
export default async function ProgressoPage() {
  const disciplines = Object.fromEntries(
    (await getDisciplines()).map((d) => [d.id, { shortName: d.shortName, color: d.color }]),
  );
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Desempenho"
        description="Tudo vem do que você fez neste aparelho: respostas, cartões e o tempo do modo foco."
      />
      <Tabs
        label="Desempenho"
        items={[
          {
            id: "semana",
            label: "Semana e foco",
            content: (
              <div className="space-y-6">
                <WeeklySummaryCard />
                <FocusHistory disciplines={disciplines} />
              </div>
            ),
          },
          { id: "respostas", label: "Respostas", content: <StudyDashboard /> },
          { id: "simulados", label: "Simulados", content: <ProgressView /> },
        ]}
      />
    </div>
  );
}
