import type { Metadata } from "next";
import { DisciplineCard } from "@/components/discipline/discipline-card";
import {
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";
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

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
      <CinematicHero
        image="/visuals/portal-biblioteca.jpg"
        eyebrow="Mapa Curricular · Medicina"
        title="Matérias da Graduação"
        description="Cada unidade curricular organizada por período com ementa, bibliografia comentada, tópicos e plano de ensino oficial."
        metrics={[
          { value: String(total), label: "Matérias" },
          { value: String(groups.length), label: "Períodos" },
          { value: String(totalBooks), label: "Vínculos de livros" },
        ]}
        actions={[
          { label: "Planos de ensino", href: "/planos-de-ensino", primary: true },
          { label: "Trilhas de tópicos", href: "/topicos" },
          { label: "Laboratórios", href: "/ferramentas" },
        ]}
      />

      <div className="space-y-14">
        {groups.map((group) => (
          <section key={group.period} aria-labelledby={`periodo-${group.period}`}>
            <div className="mb-5 flex flex-wrap items-baseline gap-3">
              <h2 id={`periodo-${group.period}`} className="text-ink text-xl font-semibold">
                {periodLabel(group.period)}
              </h2>
              {group.current ? (
                <span className="bg-night text-gold ring-gold/30 rounded-full px-3 py-0.5 text-xs font-semibold ring-1">
                  período atual
                </span>
              ) : null}
              <span className="text-ink-faint text-sm">
                {[...new Set(group.disciplines.map((d) => d.semester))].join(" · ")}
              </span>
            </div>
            <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
              {group.disciplines.map((discipline) => (
                <StaggerItem key={discipline.id} className="flex">
                  <SpotlightCard glow="gold" className="rounded-panel flex w-full">
                    <DisciplineCard
                      discipline={discipline}
                      bookCount={counts.get(discipline.id) ?? 0}
                      className="w-full"
                    />
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        ))}
      </div>
    </div>
  );
}
