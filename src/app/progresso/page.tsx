import type { Metadata } from "next";
import { FocusHistory } from "@/components/exam/focus-history";
import { ProgressView } from "@/components/exam/progress-view";
import { StudyDashboard } from "@/components/exam/study-dashboard";
import { WeeklySummaryCard } from "@/components/exam/weekly-summary";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { Tabs } from "@/components/ui/tabs";
import { getDisciplines } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Desempenho",
  description:
    "Sua semana, o acerto por área e por assunto, o tempo de foco e a evolução nos simulados.",
  robots: { index: false },
};

// As matérias vêm do catálogo, que o admin muda; renderiza a cada pedido.
export const dynamic = "force-dynamic";

export default async function ProgressoPage() {
  const disciplines = Object.fromEntries(
    (await getDisciplines()).map((d) => [d.id, { shortName: d.shortName, color: d.color }]),
  );
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-progresso.jpg"
        eyebrow="Telemetria de Aprendizado"
        title="Desempenho & Evolução"
        description="Acompanhe seu ritmo semanal, o tempo de foco profundo, a taxa de acerto por eixo temático e a curva nos simulados."
        actions={[
          { label: "Revisar meus erros", href: "/estudar/erros", primary: true },
          { label: "Minhas notas", href: "/notas" },
          { label: "Estudar agora", href: "/estudar/agora" },
        ]}
      />
      <Reveal>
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
      </Reveal>
    </div>
  );
}
