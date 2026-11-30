import type { Metadata } from "next";
import Link from "next/link";
import {
  BookX,
  ChevronRight,
  ClipboardCheck,
  Images,
  LineChart,
  Microscope,
  PersonStanding,
  Route,
  Shuffle,
  Sparkles,
  Stethoscope,
  WalletCards,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/ui/primitives";
import { TodayCard } from "@/components/exam/today-card";
import { bankQuestions } from "@/lib/data/questions";
import {
  assessmentLabel,
  countdownLabel,
  formatAssessmentDate,
  isExam,
} from "@/lib/domain/assessment-types";
import { isImageExamCard } from "@/lib/domain/flashcard-types";
import { getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { getExams } from "@/lib/repository/exams";
import { getDeckSummaries, getImageDecks } from "@/lib/repository/flashcards";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Estudar",
  description: "O que fazer hoje, as próximas provas e todos os modos de estudo, organizados.",
};
export const dynamic = "force-dynamic";

/**
 * Estudar — a visão geral.
 *
 * Três perguntas, de cima para baixo: o que faço agora (o botão do
 * "Estudar agora"), o que está esperando (hoje e as próximas provas) e de
 * que jeito estudar (os modos, em três grupos). O detalhe de cada modo mora
 * na aba dele, na barra da seção.
 */

interface Mode {
  readonly href: string;
  readonly icon: LucideIcon;
  readonly title: string;
  readonly stat?: string;
}

function ModeGroup({ title, hint, modes }: { title: string; hint: string; modes: readonly Mode[] }) {
  return (
    <section className="glass rounded-panel p-2" aria-label={title}>
      <div className="px-3 pt-3 pb-1">
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="text-ink-faint text-xs">{hint}</p>
      </div>
      <ul>
        {modes.map((mode) => {
          const Icon = mode.icon;
          return (
            <li key={mode.href}>
              <Link
                href={mode.href}
                className="hover:bg-surface-sunken group flex items-center gap-3 rounded-xl px-3 py-2.5"
              >
                <span
                  aria-hidden="true"
                  className="bg-surface-sunken group-hover:bg-surface-sunken-2 grid size-9 shrink-0 place-items-center rounded-full"
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.95rem] font-medium">{mode.title}</span>
                  {mode.stat ? (
                    <span className="text-ink-faint block truncate text-xs">{mode.stat}</span>
                  ) : null}
                </span>
                <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default async function EstudarPage() {
  const [disciplines, upcoming, decks] = await Promise.all([
    getDisciplines(),
    getUpcomingAssessments(),
    getDeckSummaries(),
  ]);
  const cards = [...decks.oficiais, ...decks.turma].reduce((n, d) => n + d.cardIds.length, 0);
  const objetivas = bankQuestions.filter((q) => q.kind === "objetiva").length;
  const figures = getImageDecks().reduce((n, d) => n + d.cards.filter(isImageExamCard).length, 0);
  const simulados = getExams().length;
  const disciplineById = new Map(disciplines.map((d) => [d.id, d]));
  const nextExams = upcoming.filter((u) => isExam(u.assessment)).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Estudar"
        description="O que está esperando você hoje, as próximas provas e cada modo de estudo, no seu lugar."
        actions={
          <Link
            href="/estudar/agora"
            className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            Estudar agora
          </Link>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <TodayCard />

        <section aria-labelledby="provas" className="glass rounded-panel p-2">
          <div className="flex items-baseline justify-between px-3 pt-3 pb-1">
            <h2 id="provas" className="text-lg font-medium">
              Próximas provas
            </h2>
            <Link href="/calendario" className="text-ink-muted hover:text-ink text-sm">
              Agenda
            </Link>
          </div>
          {nextExams.length === 0 ? (
            <p className="text-ink-muted px-3 py-6 text-sm">Nenhuma prova pela frente.</p>
          ) : (
            <ul>
              {nextExams.map(({ assessment, daysLeft }) => {
                const discipline = disciplineById.get(assessment.disciplineId);
                return (
                  <li key={assessment.id}>
                    <Link
                      href={`/provas/${assessment.id}`}
                      className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-3"
                    >
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ background: discipline?.color ?? "var(--ink-faint)" }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.95rem] font-medium">
                          {discipline ? `${discipline.shortName} · ` : ""}
                          {assessmentLabel(assessment)}
                        </span>
                        <span className="text-ink-faint block text-xs">
                          {formatAssessmentDate(assessment.date)} · prontidão e plano de estudo
                        </span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
                          daysLeft <= 3 ? "bg-danger-soft text-danger" : "bg-surface-sunken-2",
                        )}
                      >
                        {countdownLabel(daysLeft)}
                      </span>
                      <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <h2 className="mt-10 mb-4 text-xl font-medium">Modos de estudo</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <ModeGroup
          title="Revisar"
          hint="Lembrar o que já viu, no dia certo"
          modes={[
            { href: "/topicos", icon: Route, title: "Tópicos de estudo", stat: "Resumo, cartões e questões numa trilha" },
            { href: "/flashcards", icon: WalletCards, title: "Flashcards", stat: `${cards.toLocaleString("pt-BR")} cartões` },
            { href: "/flashcards/erros", icon: BookX, title: "Meus erros", stat: "As questões que você errou, em cartão" },
            { href: "/progresso", icon: LineChart, title: "Desempenho", stat: "Semana, acerto por assunto, foco" },
          ]}
        />
        <ModeGroup
          title="Questões"
          hint="Resolver como na prova"
          modes={[
            { href: "/estudar/rapido", icon: Zap, title: "Modo rápido", stat: `${objetivas} objetivas, corrigidas na hora` },
            { href: "/simulados", icon: ClipboardCheck, title: "Simulados", stat: `${simulados} provas completas` },
            { href: "/simulados#treino", icon: Shuffle, title: "Montar um treino", stat: "Do banco, do tamanho que quiser" },
          ]}
        />
        <ModeGroup
          title="Prática"
          hint="Reconhecer na peça, na lâmina, na figura"
          modes={[
            { href: "/estudar/pratica", icon: Stethoscope, title: "Prova prática", stat: "Estações cronometradas" },
            { href: "/estudar/imagem", icon: Images, title: "Simulado de imagem", stat: `${figures} figuras sem legenda` },
            { href: "/anatomia", icon: PersonStanding, title: "Anatomia 3D", stat: "Músculos, ossos e acidentes" },
            { href: "/histologia", icon: Microscope, title: "Histologia", stat: "Lâminas inteiras com zoom e o treino de reconhecer" },
          ]}
        />
      </div>
    </div>
  );
}
