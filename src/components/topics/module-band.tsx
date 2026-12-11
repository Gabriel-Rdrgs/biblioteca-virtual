"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { moduleProgress } from "@/lib/domain/module-progress";
import { loadAllTopicProgress } from "@/lib/topic-progress";

/**
 * A faixa do módulo na página do tópico: em que módulo o aluno está, quanto
 * do módulo já fez e os botões para o tópico anterior e o próximo — dentro
 * do módulo, na ordem de estudo (os previstos, sem página, ficam de fora).
 */

interface Neighbor {
  readonly slug: string;
  readonly number: string;
  readonly title: string;
}

export function ModuleBand({
  href,
  label,
  title,
  slugs,
  prev,
  next,
}: {
  /** Abre o módulo na lista de tópicos. */
  href: string;
  /** "Anatomia · Módulo 8". */
  label: string;
  title: string;
  /** Os tópicos do módulo com página, para o progresso. */
  slugs: readonly string[];
  prev: Neighbor | null;
  next: Neighbor | null;
}) {
  const [done, setDone] = useState<number | null>(null);
  useEffect(() => setDone(moduleProgress(slugs, loadAllTopicProgress()).done), [slugs]);
  const percent = done === null || !slugs.length ? 0 : Math.round((done / slugs.length) * 100);

  return (
    <nav aria-label="Neste módulo" className="glass rounded-panel mb-6 p-3 print:hidden">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1">
        <Link href={href} className="hover:text-primary min-w-0 flex-1 text-sm">
          <span className="text-ink-faint">{label} · </span>
          <span className="font-medium">{title}</span>
        </Link>
        <span className="flex items-center gap-2 text-xs">
          <span
            className="bg-surface-sunken h-1.5 w-24 overflow-hidden rounded-full"
            role="progressbar"
            aria-label="Progresso do módulo"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span className="bg-gold block h-full rounded-full" style={{ width: `${percent}%` }} />
          </span>
          <span className="text-ink-faint tabular-nums">
            {done === null ? slugs.length : `${done}/${slugs.length}`}{" "}
            {slugs.length === 1 ? "tópico" : "tópicos"}
          </span>
        </span>
      </div>
      {prev || next ? (
        <div className="mt-2 grid grid-cols-2 gap-2">
          {prev ? (
            <Link
              href={`/topicos/${prev.slug}`}
              rel="prev"
              className="hover:bg-surface-sunken flex min-w-0 items-center gap-1.5 rounded-xl px-2 py-2 text-sm"
            >
              <ChevronLeft className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="text-ink-faint block text-xs">Anterior · {prev.number}</span>
                <span className="block">{prev.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/topicos/${next.slug}`}
              rel="next"
              className="hover:bg-surface-sunken flex min-w-0 items-center justify-end gap-1.5 rounded-xl px-2 py-2 text-right text-sm"
            >
              <span className="min-w-0">
                <span className="text-ink-faint block text-xs">Próximo · {next.number}</span>
                <span className="block">{next.title}</span>
              </span>
              <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
}
