import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { periodLabel, type Discipline } from "@/lib/domain/types";
import { MotifArtwork, motifPalettes, seedOf } from "@/components/book/cover-motifs";
import { cn } from "@/lib/utils";

/**
 * A discipline tile. The motif artwork and colour come from the discipline
 * itself, so each one is recognisable before the title is read.
 *
 * No celular o cartão deita: a faixa do motivo fica à esquerda e o texto ao
 * lado, para caberem três matérias na primeira tela a 393 px. Do `sm` para
 * cima ele volta a ser o cartão alto, com o banner em cima.
 */
export function DisciplineCard({
  discipline,
  bookCount,
  className,
}: {
  discipline: Discipline;
  bookCount: number;
  className?: string;
}) {
  const palette = motifPalettes[discipline.motif];

  return (
    <article
      className={cn(
        "group glass rounded-hero relative flex overflow-hidden sm:flex-col",
        "transition-shadow hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      <div
        className="relative w-14 shrink-0 self-stretch overflow-hidden sm:h-28 sm:w-full"
        style={{ backgroundColor: discipline.color }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 300 450"
          className="absolute inset-0 h-full w-full opacity-60"
          preserveAspectRatio="xMidYMid slice"
        >
          <g style={{ color: palette.art }}>
            <MotifArtwork motif={discipline.motif} seed={seedOf(discipline.id)} />
          </g>
        </svg>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-3 py-2.5 sm:p-5">
        <div className="text-ink-faint text-micro flex flex-wrap items-center gap-x-2 sm:gap-2 sm:text-xs">
          <span className="font-medium">{discipline.shortName}</span>
          <span>· {periodLabel(discipline.period)}</span>
          <span>· {discipline.semester}</span>
          {discipline.workload ? <span>· {discipline.workload}</span> : null}
        </div>

        <h3 className="mt-0.5 text-base leading-snug font-semibold text-pretty sm:mt-1.5 sm:text-lg">
          <Link
            href={`/disciplinas/${discipline.slug}`}
            className="hover:text-primary after:absolute after:inset-0 after:content-['']"
          >
            {discipline.name}
          </Link>
        </h3>

        <p className="text-ink-muted mt-1 line-clamp-1 text-sm leading-snug sm:mt-2 sm:line-clamp-3 sm:leading-relaxed">
          {discipline.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1 text-xs sm:mt-4 sm:pt-1 sm:text-sm">
          <span className="text-ink-muted">
            {bookCount} {bookCount === 1 ? "título" : "títulos"}
          </span>
          <span className="text-primary inline-flex items-center gap-1 font-medium">
            Ver disciplina
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
