"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export interface HeroAction {
  readonly label: string;
  readonly href: string;
  readonly primary?: boolean;
}

export interface HeroMetric {
  readonly value: string;
  readonly label: string;
}

/**
 * Palco cinematográfico reutilizável Córtex Studio para cabeçalhos de página.
 * Substitui cabeçalhos planos de texto por um banner obsidiana + ouro com
 * arte autoral em movimento Ken Burns, métricas vivas e ações em 1 clique.
 */
export function CinematicHero({
  image,
  imagePosition = "object-center",
  eyebrow,
  title,
  description,
  metrics,
  actions,
  children,
  className,
}: {
  readonly image: string;
  readonly imagePosition?: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly metrics?: readonly HeroMetric[];
  readonly actions?: readonly HeroAction[];
  readonly children?: ReactNode;
  readonly className?: string;
}) {
  return (
    <Reveal y={14}>
      <header
        className={cn(
          "rounded-hero relative overflow-hidden border border-white/10 bg-[#0a0a0c] p-6 text-white shadow-[var(--shadow-float)] sm:p-8 lg:p-10",
          className,
        )}
      >
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className={cn("ken-burns object-cover", imagePosition)}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgb(7 7 9 / 0.94) 0%, rgb(7 7 9 / 0.78) 48%, rgb(7 7 9 / 0.42) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[0.7rem] tracking-[0.08em] text-gold uppercase backdrop-blur-md">
              <span className="cortex-breathe size-1.5 rounded-full bg-gold" aria-hidden="true" />
              {eyebrow}
            </span>
            <h1 className="text-on-photo text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              {title}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              {description}
            </p>

            {actions?.length ? (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {actions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={
                      action.primary
                        ? "btn-gold inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                        : "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/18 bg-black/45 px-4 text-sm font-medium text-white/90 backdrop-blur-md transition-all hover:border-gold/50 hover:bg-white/12"
                    }
                  >
                    {action.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {metrics?.length ? (
            <dl className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-card border border-white/12 bg-black/50 px-4 py-3 backdrop-blur-md"
                >
                  <dt className="font-mono text-[0.68rem] tracking-wider text-white/60 uppercase">
                    {metric.label}
                  </dt>
                  <dd className="mt-0.5 font-mono text-xl font-medium tracking-tight text-white sm:text-2xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {children ? <div className="relative z-10 mt-6">{children}</div> : null}
      </header>
    </Reveal>
  );
}
