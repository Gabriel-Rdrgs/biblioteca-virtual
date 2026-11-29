/**
 * O plano até a prova: o que cai, distribuído pelos dias que faltam.
 *
 * Três regras, nesta ordem:
 *
 * 1. A véspera é da revisão geral (questões, figuras, cartões vencidos) —
 *    ninguém aprende assunto novo na véspera.
 * 2. Os assuntos se espalham pelos dias de estudo, na ordem em que o plano
 *    de ensino os lista; com mais assunto que dia, um dia leva mais de um.
 * 3. Cada assunto volta uma vez, na metade do caminho entre o dia em que
 *    foi estudado e a véspera: é a revisão espaçada, que é o que fixa.
 *
 * Puro: datas como AAAA-MM-DD, sem relógio.
 */

export type PlanTaskKind = "estudo" | "revisao" | "vespera";

export interface PlanTask {
  readonly id: string;
  readonly kind: PlanTaskKind;
  readonly title: string;
}

export interface PlanDay {
  readonly date: string;
  readonly tasks: readonly PlanTask[];
}

function toUtc(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

function fromUtc(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function addDays(key: string, n: number): string {
  return fromUtc(toUtc(key) + n * 86_400_000);
}

export function examPlan({
  examId,
  examLabel,
  examDate,
  topics,
  today,
}: {
  readonly examId: string;
  readonly examLabel: string;
  readonly examDate: string;
  readonly topics: readonly string[];
  readonly today: string;
}): PlanDay[] {
  const available = Math.round((toUtc(examDate) - toUtc(today)) / 86_400_000);
  if (available <= 0) return [];

  const eve: PlanTask = {
    id: `prova-${examId}-vespera`,
    kind: "vespera",
    title: `Véspera de ${examLabel}: questões, figuras e cartões vencidos`,
  };

  // Só um dia: tudo é revisão.
  if (available === 1) {
    return [
      {
        date: today,
        tasks: [
          ...topics.map((topic, i) => ({
            id: `prova-${examId}-${i}-revisao`,
            kind: "revisao" as const,
            title: `Revisar: ${topic}`,
          })),
          eve,
        ],
      },
    ];
  }

  const studyDays = available - 1;
  const buckets: PlanTask[][] = Array.from({ length: studyDays }, () => []);
  const push = (day: number, task: PlanTask) => buckets[day]?.push(task);

  topics.forEach((topic, i) => {
    const day = Math.floor((i * studyDays) / Math.max(1, topics.length));
    push(day, { id: `prova-${examId}-${i}-estudo`, kind: "estudo", title: `Estudar: ${topic}` });
    const gap = studyDays - 1 - day;
    if (gap >= 1) {
      push(day + Math.max(1, Math.round(gap / 2)), {
        id: `prova-${examId}-${i}-revisao`,
        kind: "revisao",
        title: `Revisar: ${topic}`,
      });
    }
  });

  const days: PlanDay[] = buckets
    .map((tasks, i) => ({ date: addDays(today, i), tasks }))
    .filter((day) => day.tasks.length > 0);
  days.push({ date: addDays(examDate, -1), tasks: [eve] });
  return days;
}
