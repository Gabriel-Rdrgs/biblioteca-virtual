import type { Metadata } from "next";
import { Breadcrumbs, SectionHeading } from "@/components/ui/primitives";
import { FocusHistory } from "@/components/exam/focus-history";
import { ProgressView } from "@/components/exam/progress-view";
import { StudyDashboard } from "@/components/exam/study-dashboard";
import { WeeklySummaryCard } from "@/components/exam/weekly-summary";
import { getDisciplines } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Desempenho",
  description: "Tudo o que você respondeu, por área e por assunto, e como cada simulado evoluiu.",
  robots: { index: false },
};

// As matérias vêm do catálogo, que o admin muda; renderiza a cada pedido.
export const dynamic = "force-dynamic";

export default async function ProgressoPage() {
  const disciplines = Object.fromEntries(
    (await getDisciplines()).map((d) => [d.id, { shortName: d.shortName, color: d.color }]),
  );
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        trail={[
          { label: "Início", href: "/" },
          { label: "Estudar", href: "/estudar" },
          { label: "Desempenho" },
        ]}
      />
      <SectionHeading
        as="h1"
        title="Desempenho"
        description="Tudo o que você respondeu — modo rápido, simulado de imagem, flashcards e simulados — e, principalmente, onde ainda está errando."
      />
      <div className="mb-10">
        <WeeklySummaryCard />
      </div>
      <StudyDashboard />

      <section className="mt-14">
        <SectionHeading
          title="Modo foco"
          description="Quanto tempo você estudou de verdade, por dia e por matéria."
        />
        <FocusHistory disciplines={disciplines} />
      </section>

      <section className="mt-14">
        <SectionHeading
          title="Simulados completos"
          description="Prova a prova: se o assunto em que você foi mal continua fraco."
        />
        <ProgressView />
      </section>
    </div>
  );
}
