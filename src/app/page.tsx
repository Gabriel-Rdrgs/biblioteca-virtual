import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Images,
  LineChart,
  PersonStanding,
  Stethoscope,
  WalletCards,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BookGrid } from "@/components/book/book-grid";
import { DisciplineCard } from "@/components/discipline/discipline-card";
import {
  HomeDashboard,
  type DeckRef,
  type HomeEvent,
  type HomeJourney,
} from "@/components/home/home-dashboard";
import { Badge, SectionHeading } from "@/components/ui/primitives";
import { bankQuestions } from "@/lib/data/questions";
import { isAdminRequest } from "@/lib/audience";
import { assessmentLabel, isExam } from "@/lib/domain/assessment-types";
import { formatCount, journey } from "@/lib/domain/course";
import type { AssessmentKind } from "@/lib/domain/exam-types";
import { periodLabel } from "@/lib/domain/types";
import {
  getCurrentPeriod,
  getDisciplineBookCounts,
  getDisciplines,
  getMostAccessed,
  getRecentlyAdded,
  toCatalogEntries,
} from "@/lib/repository";
import { getAssessments } from "@/lib/repository/assessments";
import { getExams } from "@/lib/repository/exams";
import { isImageExamCard } from "@/lib/domain/flashcard-types";
import { getDeckSummaries, getImageDecks } from "@/lib/repository/flashcards";
import { getSummaries } from "@/lib/repository/summaries";

// O catálogo e as datas mudam pelo painel do admin; renderiza a cada pedido.
export const dynamic = "force-dynamic";

/**
 * A home: o painel do dia, no mosaico do Córtex.
 *
 * Em cima, o painel (banner com a sua meta e os dias seguidos, o brasão,
 * o modo foco, os números de hoje, a semana e o mês com as provas). Depois,
 * tudo o que dá para fazer aqui, as matérias e os livros.
 *
 * O que é do aparelho (cronômetro, cartões vencidos, fila de erros) fica no
 * painel, que é de cliente; as datas e os baralhos vêm prontos do servidor.
 */

const KIND_LABELS: Record<AssessmentKind, string> = {
  N1: "Prova",
  N2: "Prova",
  N3: "Prova",
  ARA: "ARA",
  final: "Prova final",
  substitutiva: "Substitutiva",
  devolutiva: "Devolutiva",
  entrega: "Entrega",
  treino: "Treino",
};

interface Tool {
  readonly href: string;
  readonly icon: LucideIcon;
  readonly title: string;
  readonly text: string;
  readonly stat?: string;
  readonly soon?: boolean;
}

function ToolTile({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  const body = (
    <>
      <span className="flex items-start justify-between gap-3">
        <span className="bg-primary-soft text-ink grid size-10 place-items-center rounded-full">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {tool.soon ? (
          <Badge tom="acento">em breve</Badge>
        ) : tool.stat ? (
          <span className="text-ink-faint text-xs font-medium tabular-nums">{tool.stat}</span>
        ) : null}
      </span>
      <span className="mt-4 block font-semibold">{tool.title}</span>
      <span className="text-ink-muted mt-1 block text-sm leading-relaxed text-pretty">
        {tool.text}
      </span>
    </>
  );

  if (tool.soon) {
    return (
      <li className="rounded-panel border-line-strong flex flex-col border border-dashed p-5 opacity-80">
        {body}
      </li>
    );
  }
  return (
    <li>
      <Link
        href={tool.href}
        className="glass hover:glass-strong rounded-panel flex h-full flex-col p-5 transition-transform hover:-translate-y-0.5"
      >
        {body}
      </Link>
    </li>
  );
}

export default async function HomePage() {
  const admin = await isAdminRequest();
  const [counts, core, recent, currentPeriod, allDisciplines, assessments, summaries, decks] =
    await Promise.all([
      getDisciplineBookCounts(),
      getMostAccessed(8),
      getRecentlyAdded(5),
      getCurrentPeriod(),
      getDisciplines(),
      getAssessments(),
      getSummaries(),
      getDeckSummaries(),
    ]);

  const disciplineById = new Map(allDisciplines.map((d) => [d.id, d]));

  // As datas do calendário, já com o nome da matéria e a cor dela: o painel
  // marca o mês, lista as próximas e põe as do dia na semana.
  const events: HomeEvent[] = assessments.map((a) => {
    const discipline = disciplineById.get(a.disciplineId);
    return {
      id: a.id,
      date: a.date,
      ...(a.time ? { time: a.time } : {}),
      title: `${discipline ? `${discipline.shortName} · ` : ""}${assessmentLabel(a)}`,
      kindLabel: KIND_LABELS[a.kind],
      exam: isExam(a),
      ...(discipline?.color ? { color: discipline.color } : {}),
      href: `/provas/${a.id}`,
    };
  });

  const disciplines = allDisciplines.filter((d) => d.period === currentPeriod);

  // O anel do brasão: o semestre, empurrado até a última prova conhecida.
  const lastExam = assessments.reduce<string | undefined>(
    (max, a) => (!max || a.date > max ? a.date : max),
    undefined,
  );
  const path = journey(new Date(), currentPeriod, lastExam);
  const homeJourney: HomeJourney = {
    periodLabel: periodLabel(path.current.period),
    termPercent: Math.round(path.termProgress * 100),
    daysToGraduation: formatCount(path.daysToGraduation),
    graduationTerm: `formatura em ${path.terms[path.terms.length - 1]?.term ?? "2032.1"}`,
  };
  const otherPeriods = allDisciplines.some((d) => d.period !== currentPeriod);
  const mostUsed = toCatalogEntries(core, { admin });
  const latest = toCatalogEntries(recent, { admin });

  // Os números das ferramentas, contados do que existe de verdade.
  const objetivas = bankQuestions.filter((q) => q.kind === "objetiva").length;
  const allDecks = [...decks.oficiais, ...decks.banco, ...decks.turma];
  const totalCards = allDecks.reduce((n, d) => n + d.cardIds.length, 0);
  // Para a semana dizer de que baralho são os cartões que vencem.
  const deckRefs: Record<string, DeckRef> = Object.fromEntries(
    allDecks.map((d) => [d.id, { title: d.title, href: d.href }]),
  );
  const imageCards = getImageDecks().reduce(
    (n, d) => n + d.cards.filter(isImageExamCard).length,
    0,
  );
  const simulados = getExams().length;

  const tools: Tool[] = [
    {
      href: "/estudar",
      icon: ClipboardCheck,
      title: "Simulados",
      text: "A prova inteira, no formato da avaliação, com a correção por assunto.",
      stat: `${simulados} prontos`,
    },
    {
      href: "/estudar/rapido",
      icon: Zap,
      title: "Modo rápido",
      text: "Uma objetiva por vez, corrigida na hora, com o comentário do gabarito.",
      stat: `${objetivas} questões`,
    },
    {
      href: "/flashcards",
      icon: WalletCards,
      title: "Flashcards",
      text: "Revisão espaçada: o que você erra volta amanhã. Crie e compartilhe os seus.",
      stat: `${totalCards} cartões`,
    },
    {
      href: "/estudar/imagem",
      icon: Images,
      title: "Simulado de imagem",
      text: "Figura sem legenda e relógio correndo, como na TV da prova prática.",
      stat: `${imageCards} figuras`,
    },
    {
      href: "/resumos",
      icon: BookOpen,
      title: "Resumos",
      text: "Um por aula, com o que caiu naquele encontro e o eixo que ele explica.",
      stat: `${summaries.length} publicados`,
    },
    {
      href: "/progresso",
      icon: LineChart,
      title: "Desempenho",
      text: "Acerto por área, os assuntos mais fracos e os dias em que você estudou.",
    },
    {
      href: "/anatomia",
      icon: PersonStanding,
      title: "Anatomia 3D",
      text: "Músculos e ossos acendem no corpo em 3D e você escreve o nome; o app corrige letra por letra e traz de volta na hora certa.",
      stat: "142 músculos · 52 ossos · 120 acidentes",
    },
    {
      href: "/estudar/pratica",
      icon: Stethoscope,
      title: "Prova prática",
      text: "Estações cronometradas de anatomia, embriologia e histologia, com gabarito comentado.",
      stat: "57 estações · 15 temas",
    },
    {
      href: "/notas",
      icon: GraduationCap,
      title: "Minhas notas",
      text: "Anote o que tirou em cada prova e veja a média parcial — e quanto falta na próxima.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 pb-6 sm:px-6 sm:pt-5">
      <HomeDashboard
        events={events}
        decks={deckRefs}
        disciplines={disciplines.map((d) => ({ id: d.id, shortName: d.shortName }))}
        journey={homeJourney}
      />

      {/* ----------------------------------------------------- ferramentas */}
      <section className="pt-12" aria-label="Ferramentas de estudo">
        <SectionHeading
          title="Para estudar"
          description="Tudo o que o Atlas faz, a um toque. Os números são do banco da turma, hoje."
          action={
            <Link
              href="/estudar"
              className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-medium hover:underline"
            >
              Abrir Estudar
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolTile key={tool.title} tool={tool} />
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------- matérias */}
      <section className="pt-12">
        <SectionHeading
          title={`Matérias — ${periodLabel(currentPeriod)}`}
          description="Cada uma com a ementa, as datas, os livros e o plano de ensino."
          action={
            otherPeriods ? (
              <Link
                href="/disciplinas"
                className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-medium hover:underline"
              >
                Outros períodos
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : undefined
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((discipline) => (
            <li key={discipline.id} className="flex">
              <DisciplineCard
                discipline={discipline}
                bookCount={counts.get(discipline.id) ?? 0}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------ biblioteca */}
      <section className="pt-12">
        <SectionHeading
          title="Biblioteca"
          description="Os livros que a turma mais abre."
          action={
            <Link
              href="/livros"
              className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-medium hover:underline"
            >
              Ver todos os livros
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <BookGrid entries={mostUsed} label="Mais acessados" />
        {latest.length > 0 ? (
          <>
            <h3 className="text-ink-faint text-micro mt-10 mb-4 font-semibold tracking-[0.14em] uppercase">
              Chegou agora
            </h3>
            <BookGrid
              entries={latest}
              label="Adicionados recentemente"
              className="grid-cols-3 sm:grid-cols-5 lg:grid-cols-5"
            />
          </>
        ) : null}
      </section>

      <p className="text-ink-muted mx-auto max-w-2xl pt-14 pb-16 text-center text-sm leading-relaxed text-pretty">
        Isto aqui é da turma, para a turma. Os PDFs são de uso interno — não repasse fora do grupo.{" "}
        <Link href="/uso-responsavel" className="text-primary hover:underline">
          Combinados de uso
        </Link>
        .
      </p>
    </div>
  );
}
