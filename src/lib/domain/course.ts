/**
 * A jornada da Turma XVI: doze períodos, de 2026.2 a 2032.1.
 *
 * As datas de início e fim de cada semestre são estimativas (fevereiro a
 * julho, agosto a dezembro) até a faculdade publicar o calendário — o fim
 * do semestre atual é empurrado para a última data de prova que o
 * calendário da turma conhece. Puro de propósito: a data entra, os números
 * saem, e o teste não precisa de relógio.
 */

export interface Term {
  /** 1 a 12. */
  readonly period: number;
  /** "2026.2" */
  readonly term: string;
  /** AAAA-MM-DD, estimado. */
  readonly start: string;
  readonly end: string;
}

export const COURSE = {
  firstYear: 2026,
  firstHalf: 2 as 1 | 2,
  periods: 12,
  /** A partir daqui é internato, como manda a diretriz do curso (dois anos). */
  internshipFrom: 9,
} as const;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** Os doze semestres do curso, com as datas estimadas. */
export function courseTerms(): Term[] {
  const terms: Term[] = [];
  let year: number = COURSE.firstYear;
  let half: 1 | 2 = COURSE.firstHalf;
  for (let period = 1; period <= COURSE.periods; period++) {
    terms.push({
      period,
      term: `${year}.${half}`,
      start: half === 1 ? `${year}-02-01` : `${year}-08-01`,
      end: half === 1 ? `${year}-07-10` : `${year}-12-20`,
    });
    if (half === 2) {
      year++;
      half = 1;
    } else half = 2;
  }
  return terms;
}

function toUtc(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

function todayUtc(now: Date): number {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function days(from: number, to: number): number {
  return Math.round((to - from) / 86_400_000);
}

export interface Journey {
  readonly terms: readonly Term[];
  readonly current: Term;
  /** Fim do semestre atual, já empurrado pela última prova conhecida. */
  readonly termEnd: string;
  /** 0 a 1. */
  readonly termProgress: number;
  readonly daysToTermEnd: number;
  /** 0 a 1, contando os semestres inteiros já feitos. */
  readonly courseProgress: number;
  /** O fim do 12º período. */
  readonly graduation: string;
  readonly daysToGraduation: number;
}

/**
 * Onde a turma está. `period` é o período atual como o admin configurou;
 * `lastExamDate` é a última data de prova do semestre no calendário.
 */
export function journey(now: Date, period: number, lastExamDate?: string): Journey {
  const terms = courseTerms();
  const index = Math.min(Math.max(period, 1), terms.length) - 1;
  const current = terms[index] ?? terms[0]!;
  const termEnd =
    lastExamDate && lastExamDate > current.end && lastExamDate.slice(0, 4) === current.end.slice(0, 4)
      ? lastExamDate
      : current.end;
  const today = todayUtc(now);
  const start = toUtc(current.start);
  const end = toUtc(termEnd);
  const termProgress = Math.min(1, Math.max(0, (today - start) / Math.max(1, end - start)));
  const graduation = terms[terms.length - 1]!.end;
  return {
    terms,
    current,
    termEnd,
    termProgress,
    daysToTermEnd: Math.max(0, days(today, end)),
    courseProgress: (index + termProgress) / terms.length,
    graduation,
    daysToGraduation: Math.max(0, days(today, toUtc(graduation))),
  };
}

/** "2.050" — o número como se lê em português. */
export function formatCount(n: number): string {
  return n.toLocaleString("pt-BR");
}
