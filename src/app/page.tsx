import {
  HomeDashboard,
  type DeckRef,
  type HomeEvent,
  type HomeJourney,
} from "@/components/home/home-dashboard";
import { assessmentLabel, isExam } from "@/lib/domain/assessment-types";
import { formatCount, journey } from "@/lib/domain/course";
import type { AssessmentKind } from "@/lib/domain/exam-types";
import { periodLabel } from "@/lib/domain/types";
import { getCurrentPeriod, getDisciplines } from "@/lib/repository";
import { getAssessments } from "@/lib/repository/assessments";
import { getDeckSummaries } from "@/lib/repository/flashcards";
import { topicSummaries } from "@/lib/repository/topics";

// As datas mudam pelo painel do admin; renderiza a cada pedido.
export const dynamic = "force-dynamic";

/**
 * A home: o seu dia, e só ele.
 *
 * O mosaico do Córtex — banner com a meta e os dias seguidos, o brasão
 * (que leva à jornada da turma), o modo foco, os números de hoje, a semana
 * e o mês com as provas. Ferramentas, matérias e livros moram nas próprias
 * seções, a um toque no menu; repeti-los aqui só empurrava o dia para
 * baixo.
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

export default async function HomePage() {
  const [currentPeriod, allDisciplines, assessments, decks] = await Promise.all([
    getCurrentPeriod(),
    getDisciplines(),
    getAssessments(),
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

  // Para a semana dizer de que baralho são os cartões que vencem.
  const allDecks = [...decks.oficiais, ...decks.banco, ...decks.turma];
  const deckRefs: Record<string, DeckRef> = Object.fromEntries(
    allDecks.map((d) => [d.id, { title: d.title, href: d.href }]),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 pb-10 sm:px-6 sm:pt-5">
      <HomeDashboard
        events={events}
        decks={deckRefs}
        disciplines={disciplines.map((d) => ({ id: d.id, shortName: d.shortName }))}
        journey={homeJourney}
        topics={topicSummaries().map((t) => ({
          slug: t.slug,
          title: t.title,
          area: t.area,
          keywords: t.keywords,
        }))}
      />
    </div>
  );
}
