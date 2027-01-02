"use client";

import Link from "next/link";
import { ArrowUpRight, Flame, Radar } from "lucide-react";
import { SpotlightCard, StaggerGroup, StaggerItem } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export interface CountdownExam {
  readonly id: string;
  readonly title: string;
  readonly dateLabel: string;
  readonly disciplineShort: string;
  readonly color: string;
  readonly daysLeft: number;
  readonly href: string;
}

/**
 * Radar Orbital de Contagem Regressiva para /calendario:
 * destaca as próximas provas em anéis concêntricos SVG iluminados com
 * contagem regressiva em Geist Mono e salto em 1 clique para o plano da prova.
 */
export function ExamCountdownRadar({ exams }: { readonly exams: readonly CountdownExam[] }) {
  if (exams.length === 0) return null;

  const r = 34;
  const circ = 2 * Math.PI * r;

  return (
    <section aria-labelledby="radar-provas-titulo" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Radar className="text-accent size-4" aria-hidden="true" />
          <h2 id="radar-provas-titulo" className="text-ink text-lg font-semibold tracking-tight">
            Radar Orbital de Provas
          </h2>
        </div>
        <span className="text-ink-faint font-mono text-xs">
          Próximas {exams.length} avaliações
        </span>
      </div>

      <StaggerGroup className="grid gap-4 md:grid-cols-3">
        {exams.map((exam) => {
          const urgent = exam.daysLeft <= 7;
          const clamped = Math.max(0, Math.min(45, exam.daysLeft));
          const progress = 1 - clamped / 45;
          const dashOffset = circ * (1 - Math.max(0.08, progress));

          return (
            <StaggerItem key={exam.id}>
              <SpotlightCard
                glow={urgent ? "anatomy" : "gold"}
                className="rounded-hero relative flex items-center gap-4 border border-white/10 bg-[#0a0a0d] p-5 text-white shadow-[var(--shadow-float)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 size-44 rounded-full opacity-25 blur-3xl"
                  style={{ background: exam.color }}
                />

                {/* Anel orbital SVG */}
                <div className="relative flex size-20 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 80 80" className="-rotate-90 size-20" aria-hidden="true">
                    <circle
                      cx="40"
                      cy="40"
                      r={r}
                      fill="none"
                      stroke="rgb(255 255 255 / 0.1)"
                      strokeWidth="5"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r={r}
                      fill="none"
                      stroke={urgent ? "#ff6b62" : "#e2b552"}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={circ}
                      strokeDashoffset={dashOffset}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-xl font-semibold leading-none tabular-nums">
                      {exam.daysLeft === 0 ? "HOJE" : `${exam.daysLeft}d`}
                    </span>
                    <span className="mt-0.5 font-mono text-[0.58rem] text-white/55 uppercase">
                      {exam.daysLeft === 0 ? "prova" : "faltam"}
                    </span>
                  </div>
                </div>

                {/* Detalhes e ação direta */}
                <div className="relative z-10 min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ background: exam.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-[0.7rem] text-white/75 uppercase">
                      {exam.disciplineShort}
                    </span>
                    {urgent ? (
                      <Flame className="text-danger size-3.5 shrink-0" aria-hidden="true" />
                    ) : null}
                  </div>
                  <p className="truncate text-sm font-semibold text-white">{exam.title}</p>
                  <p className="font-mono text-xs text-white/60">{exam.dateLabel}</p>
                  <Link
                    href={exam.href}
                    className={cn(
                      "mt-1 inline-flex items-center gap-1 text-xs font-semibold transition-colors",
                      urgent ? "text-[#ff8b84] hover:text-white" : "text-gold hover:text-white",
                    )}
                  >
                    Plano de ataque
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
