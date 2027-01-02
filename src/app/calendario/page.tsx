import type { Metadata } from "next";
import { CalendarViews, type DisciplineChip } from "@/components/calendar/calendar-views";
import {
  ExamCountdownRadar,
  type CountdownExam,
} from "@/components/calendar/exam-countdown-radar";
import type { EventLinks } from "@/components/calendar/event-item";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import {
  assessmentLabel,
  formatAssessmentDate,
  isExam,
} from "@/lib/domain/assessment-types";
import { toKey } from "@/lib/domain/calendar-types";
import { isLesson, lessonLabel, summaryLabel } from "@/lib/domain/summary-types";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { getAxesByAssessment, getCalendarEvents } from "@/lib/repository/calendar";
import { getSummaries } from "@/lib/repository/summaries";
import { getDisciplines } from "@/lib/repository";
import { getExams } from "@/lib/repository/exams";

export const metadata: Metadata = {
  title: "Agenda",
  description: "As datas do semestre, o que cai em cada avaliação, as aulas e como treinar.",
};

export const dynamic = "force-dynamic";

export default async function CalendarioPage() {
  const [eventos, disciplines, summaries, eixosPorAvaliacao, upcoming] = await Promise.all([
    getCalendarEvents(),
    getDisciplines(),
    getSummaries(),
    getAxesByAssessment(),
    getUpcomingAssessments(),
  ]);
  const exams = getExams();
  const disciplineById = new Map(disciplines.map((d) => [d.id, d]));

  const radarExams: CountdownExam[] = upcoming
    .filter((u) => isExam(u.assessment))
    .slice(0, 3)
    .map((u) => {
      const d = disciplineById.get(u.assessment.disciplineId);
      return {
        id: u.assessment.id,
        title: assessmentLabel(u.assessment),
        dateLabel: formatAssessmentDate(u.assessment.date),
        disciplineShort: d?.shortName ?? u.assessment.disciplineId,
        color: d?.color ?? "#e2b552",
        daysLeft: u.daysLeft,
        href: `/provas/${u.assessment.id}`,
      };
    });

  const disciplinas: DisciplineChip[] = disciplines
    .filter((d) => eventos.some((evento) => evento.disciplineId === d.id))
    .map((d) => ({
      id: d.id,
      name: d.name,
      shortName: d.shortName,
      color: d.color,
      slug: d.slug,
    }));

  const links: Record<string, EventLinks> = {};
  for (const evento of eventos) {
    if (evento.kind === "avaliacao") {
      const daProva = summaries.filter((summary) => summary.assessmentIds.includes(evento.id));
      const ciclos = daProva.filter((summary) => !isLesson(summary));

      links[evento.id] = {
        exams: exams
          .filter((exam) => evento.assessment.examIds.includes(exam.id))
          .map((exam) => ({ slug: exam.slug, title: exam.title })),
        summaries: (ciclos.length > 0 ? ciclos : daProva).map((summary) => ({
          slug: summary.slug,
          label: isLesson(summary)
            ? `Resumo da ${lessonLabel(summary).toLowerCase()}`
            : `Resumo para a ${summaryLabel(summary)}`,
        })),
      };
    } else {
      links[evento.id] = {
        exams: [],
        summaries: [{ slug: evento.summary.slug, label: "Abrir o resumo" }],
      };
    }
  }

  const totalProvas = eventos.filter((e) => e.kind === "avaliacao").length;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <CinematicHero
        image="/visuals/portal-agenda.jpg"
        eyebrow="Cronograma do Semestre"
        title="Agenda & Avaliações"
        description="Todas as datas de provas, entregas e aulas do semestre — com radar orbital de contagem regressiva e acesso direto ao plano de cada avaliação."
        metrics={[
          { value: String(totalProvas), label: "Avaliações" },
          { value: String(eventos.length), label: "Eventos" },
          { value: String(disciplinas.length), label: "Matérias" },
        ]}
        actions={[
          { label: "Minhas Notas", href: "/notas", primary: true },
          { label: "Estudar Agora", href: "/estudar/agora" },
          { label: "Simulados", href: "/simulados" },
        ]}
      />

      <ExamCountdownRadar exams={radarExams} />

      <Reveal>
        <CalendarViews
          eventos={eventos}
          disciplinas={disciplinas}
          links={links}
          eixosPorAvaliacao={eixosPorAvaliacao}
          hoje={toKey(new Date())}
        />
      </Reveal>

      <p className="text-ink-faint text-xs leading-relaxed">
        Todos os planos avisam que o cronograma pode sofrer ajustes ao longo do semestre. Confirme
        com o docente antes de contar com uma data. E onde o plano não disser o contrário, conte com
        uma N2 que também cobre o conteúdo da N1. As aulas que aparecem aqui são as que já têm
        resumo publicado.
      </p>
    </div>
  );
}
