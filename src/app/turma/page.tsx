import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Layers, ScrollText } from "lucide-react";
import { Brasao } from "@/components/ui/brasao";
import { Breadcrumbs } from "@/components/ui/primitives";
import {
  assessmentLabel,
  countdownLabel,
  daysUntil,
  formatAssessmentDate,
  isExam,
} from "@/lib/domain/assessment-types";
import { COURSE, formatCount, journey } from "@/lib/domain/course";
import { periodLabel } from "@/lib/domain/types";
import { getCurrentPeriod, getDisciplines } from "@/lib/repository";
import { getAssessments } from "@/lib/repository/assessments";
import { getDeckSummaries } from "@/lib/repository/flashcards";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Turma XVI",
  description: "A jornada da Turma XVI de Medicina do UNIEURO, de 2026.2 à formatura em 2032.1.",
};
export const dynamic = "force-dynamic";

/**
 * A página do brasão: onde a turma está no curso. Os doze períodos, o
 * semestre de agora com as matérias e a próxima data de cada uma, e o que
 * a turma fez junta no Atlas.
 */

function Stat({ value, label, hint }: { value: string; label: string; hint?: string }) {
  return (
    <div className="rounded-panel border border-white/10 bg-white/[0.04] p-4">
      <p className="text-[2rem] leading-none font-light tracking-[-0.03em] tabular-nums">{value}</p>
      <p className="mt-1.5 text-sm text-white/85">{label}</p>
      {hint ? <p className="mt-0.5 text-xs text-white/50">{hint}</p> : null}
    </div>
  );
}

export default async function TurmaPage() {
  const [period, disciplines, assessments, decks] = await Promise.all([
    getCurrentPeriod(),
    getDisciplines(),
    getAssessments(),
    getDeckSummaries(),
  ]);

  const lastExam = assessments.reduce<string | undefined>(
    (max, a) => (!max || a.date > max ? a.date : max),
    undefined,
  );
  const path = journey(new Date(), period, lastExam);
  const current = disciplines.filter((d) => d.period === path.current.period);
  const today = new Date();
  const nextFor = (disciplineId: string) =>
    assessments.find(
      (a) => a.disciplineId === disciplineId && isExam(a) && daysUntil(a.date, today) >= 0,
    );
  const shared = decks.turma.length;
  const sharedCards = decks.turma.reduce((n, d) => n + d.cardIds.length, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <Breadcrumbs trail={[{ label: "Início", href: "/" }, { label: "Turma XVI" }]} />

      {/* ------------------------------------------------------ o brasão */}
      <header
        className="rounded-hero overflow-hidden border border-[#26262a] p-6 text-white sm:p-8"
        style={{
          background:
            "radial-gradient(circle at 18% 30%, rgb(226 181 82 / 0.22), rgb(226 181 82 / 0) 55%), #0b0b0c",
        }}
      >
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <Brasao variant="detalhado" size={168} priority />
          <div className="min-w-0">
            <p className="text-gold text-[0.8125rem] font-medium tracking-[0.28em]">TURMA XVI</p>
            <h1 className="mt-2 text-4xl font-normal tracking-[-0.035em] text-white sm:text-5xl">
              Medicina UNIEURO
            </h1>
            <p className="mt-2 text-white/70">
              {COURSE.periods} períodos, de {path.terms[0]?.term} a{" "}
              {path.terms[path.terms.length - 1]?.term}.{" "}
              <span className="text-white/50 italic">Primum non nocere.</span>
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat
            value={`${path.current.period}º`}
            label={`período de ${COURSE.periods}`}
            hint={path.current.term}
          />
          <Stat
            value={`${Math.round(path.termProgress * 100)}%`}
            label="do semestre"
            hint={`faltam ${formatCount(path.daysToTermEnd)} dias`}
          />
          <Stat
            value={`${Math.round(path.courseProgress * 100)}%`}
            label="do curso"
            hint="contando o semestre de agora"
          />
          <Stat
            value={formatCount(path.daysToGraduation)}
            label="dias até a formatura"
            hint={`fim de ${path.terms[path.terms.length - 1]?.term}`}
          />
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <div className="seg-on h-full rounded-full" style={{ width: `${path.courseProgress * 100}%` }} />
        </div>
        <p className="mt-2 text-xs text-white/45">
          Datas de semestre estimadas (fevereiro a julho, agosto a dezembro) até a faculdade
          publicar o calendário; o fim do semestre atual segue a última prova da agenda.
        </p>
      </header>

      {/* ------------------------------------------------- a linha do tempo */}
      <section aria-labelledby="jornada" className="mt-12">
        <h2 id="jornada" className="text-2xl font-semibold">
          A jornada
        </h2>
        <p className="text-ink-muted mt-1 text-sm">
          Do primeiro período ao internato, que ocupa os dois últimos anos.
        </p>
        <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {path.terms.map((term) => {
            const done = term.period < path.current.period;
            const now = term.period === path.current.period;
            return (
              <li
                key={term.term}
                aria-current={now ? "step" : undefined}
                className={cn(
                  "rounded-panel border p-4",
                  now
                    ? "bg-night border-transparent text-white shadow-[0_0_0_2px_var(--gold)]"
                    : done
                      ? "bg-surface-sunken border-line"
                      : "bg-surface border-line",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-medium">{periodLabel(term.period)}</span>
                  {done ? <Check className="text-sage size-4" aria-label="concluído" /> : null}
                </div>
                <p className={cn("font-mono text-xs", now ? "text-white/60" : "text-ink-faint")}>
                  {term.term}
                </p>
                {term.period >= COURSE.internshipFrom ? (
                  <p className={cn("mt-2 text-xs font-medium", now ? "text-gold" : "text-accent")}>
                    Internato
                  </p>
                ) : null}
                {now ? (
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="seg-on h-full rounded-full"
                      style={{ width: `${path.termProgress * 100}%` }}
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      {/* -------------------------------------------------- este semestre */}
      <section aria-labelledby="semestre" className="mt-12">
        <h2 id="semestre" className="text-2xl font-semibold">
          Este semestre · {periodLabel(path.current.period)}
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {current.map((d) => {
            const next = nextFor(d.id);
            const left = next ? daysUntil(next.date, today) : null;
            return (
              <li key={d.id} className="glass rounded-panel flex items-start gap-3 p-4">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-2.5 shrink-0 rounded-full"
                  style={{ background: d.color }}
                />
                <div className="min-w-0 flex-1">
                  <Link href={`/disciplinas/${d.slug}`} className="font-medium hover:underline">
                    {d.shortName} <span className="text-ink-muted font-normal">· {d.name}</span>
                  </Link>
                  {next ? (
                    <Link
                      href={`/provas/${next.id}`}
                      className="text-ink-muted mt-1 flex items-center gap-1.5 text-sm hover:underline"
                    >
                      <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
                      {assessmentLabel(next)} · {formatAssessmentDate(next.date)}
                      {left !== null ? ` · ${countdownLabel(left)}` : ""}
                    </Link>
                  ) : (
                    <p className="text-ink-faint mt-1 text-sm">Sem prova pela frente na agenda.</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* -------------------------------------------------------- da turma */}
      <section aria-labelledby="juntos" className="mt-12 mb-8">
        <h2 id="juntos" className="text-2xl font-semibold">
          Da turma, para a turma
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link
            href="/flashcards"
            className="glass hover:glass-strong rounded-panel flex items-center gap-4 p-5"
          >
            <span className="bg-primary-soft grid size-11 shrink-0 place-items-center rounded-full">
              <Layers className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">
                {shared ? `${shared} baralhos publicados por colegas` : "Publique o primeiro baralho"}
              </span>
              <span className="text-ink-muted text-sm">
                {shared
                  ? `${formatCount(sharedCards)} cartões escritos pela turma.`
                  : "Escreva seus cartões e compartilhe com a turma."}
              </span>
            </span>
            <ArrowRight className="text-ink-faint size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/uso-responsavel"
            className="glass hover:glass-strong rounded-panel flex items-center gap-4 p-5"
          >
            <span className="bg-primary-soft grid size-11 shrink-0 place-items-center rounded-full">
              <ScrollText className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">Combinados de uso</span>
              <span className="text-ink-muted text-sm">
                O material é da turma: nada sai do grupo.
              </span>
            </span>
            <ArrowRight className="text-ink-faint size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
