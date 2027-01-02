import type { Metadata } from "next";
import { DeckHub, type HubGroup } from "@/components/flashcards/deck-hub";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { orderDecks } from "@/lib/repository/flashcards";
import { assessmentLabel, countdownLabel, isExam } from "@/lib/domain/assessment-types";
import { getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { getDeckSummaries } from "@/lib/repository/flashcards";

export const metadata: Metadata = {
  title: "Flashcards",
  description: "Baralhos por matéria, na ordem do plano de ensino, com revisão espaçada.",
};

export const dynamic = "force-dynamic";

export default async function FlashcardsPage({
  searchParams,
}: {
  searchParams: Promise<{ materia?: string }>;
}) {
  const { materia } = await searchParams;
  const [summaries, disciplines, upcoming] = await Promise.all([
    getDeckSummaries(),
    getDisciplines(),
    getUpcomingAssessments(),
  ]);
  const all = [...summaries.oficiais, ...summaries.banco, ...summaries.turma];

  const groups: HubGroup[] = disciplines
    .map((discipline) => {
      const decks = all.filter((d) => d.disciplineId === discipline.id);
      const next = upcoming.find(
        (u) => u.assessment.disciplineId === discipline.id && isExam(u.assessment),
      );
      return {
        discipline: {
          id: discipline.id,
          name: discipline.name,
          shortName: discipline.shortName,
          color: discipline.color,
        },
        units: orderDecks(discipline.id, decks),
        ...(next
          ? {
              nextExam: {
                id: next.assessment.id,
                label: assessmentLabel(next.assessment).split(" — ")[0] ?? "",
                when: countdownLabel(next.daysLeft),
              },
            }
          : {}),
        soon: next?.daysLeft ?? Number.POSITIVE_INFINITY,
      };
    })
    .filter((g) => g.units.length > 0)
    // A matéria da prova mais próxima primeiro: é a que se estuda agora.
    .sort((a, b) => a.soon - b.soon)
    .map(({ soon: _soon, ...group }) => group);

  const cards = all.reduce((n, d) => n + d.cardIds.length, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-flashcards.jpg"
        eyebrow="Estúdio de Memória Ativa"
        title="Flashcards & Revisão Espaçada"
        description="Vire o cartão, avalie sua lembrança e deixe o algoritmo trazer de volta cada conceito exatamente antes de você esquecer."
        metrics={[
          { value: String(all.length), label: "Baralhos" },
          { value: cards.toLocaleString("pt-BR"), label: "Cartões" },
          { value: String(groups.length), label: "Matérias" },
        ]}
        actions={[
          { label: "Criar ou importar baralho", href: "/flashcards/novo", primary: true },
          { label: "Revisar meus erros", href: "/estudar/erros" },
          { label: "Simulado de imagem", href: "/estudar/imagem" },
        ]}
      />

      <Reveal>
        <DeckHub
          groups={groups}
          shared={summaries.turma}
          {...(materia ? { initialFilter: materia } : {})}
        />
      </Reveal>
    </div>
  );
}
