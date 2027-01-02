import type { Metadata } from "next";
import Link from "next/link";
import { GradePanel, type GradeDiscipline } from "@/components/grades/grade-panel";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { getDisciplines } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Minhas notas",
  description: "As notas que você anotou, a média parcial e quanto falta para fechar.",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function NotasPage() {
  const disciplines = await getDisciplines();
  const disciplinas: GradeDiscipline[] = disciplines.map((d) => ({
    id: d.id,
    name: d.name,
    shortName: d.shortName,
    color: d.color,
    slug: d.slug,
  }));

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <CinematicHero
        image="/visuals/portal-progresso.jpg"
        eyebrow="Controle Acadêmico"
        title="Minhas Notas & Metas"
        description="Acompanhe a média parcial de cada disciplina, simule quanto falta para fechar 6,0 e identifique prioridades antes da ARA."
        metrics={[
          { value: String(disciplinas.length), label: "Disciplinas" },
          { value: "6,0", label: "Média alvo" },
        ]}
        actions={[
          { label: "Ver Agenda de Provas", href: "/calendario", primary: true },
          { label: "Desempenho de Estudo", href: "/progresso" },
        ]}
      />

      <Reveal>
        <GradePanel disciplinas={disciplinas} />
      </Reveal>

      <p className="text-ink-faint text-xs leading-relaxed">
        A mesma folha de notas abre da página de cada matéria e do cartão da prova no{" "}
        <Link href="/calendario" className="hover:text-ink underline">
          calendário
        </Link>
        , onde a aba Notas mostra este mesmo painel.
      </p>
    </div>
  );
}
