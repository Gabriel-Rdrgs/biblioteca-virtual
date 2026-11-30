"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { stepProgress } from "@/lib/domain/session-plan";
import { loadStudyLog } from "@/lib/study-log";
import { loadSession } from "@/lib/study-now";

/**
 * Com uma sessão do "Estudar agora" aberta, o cabeçalho mostra em que
 * passo ela está e leva de volta — quem foi aos flashcards por um passo
 * não precisa lembrar o caminho. Relê a cada troca de página.
 */
export function SessionPill() {
  const pathname = usePathname();
  const [status, setStatus] = useState<{ done: number; total: number } | null>(null);

  useEffect(() => {
    const session = loadSession();
    if (!session) {
      setStatus(null);
      return;
    }
    const progress = stepProgress(
      session.steps,
      loadStudyLog().events,
      session.startedAt,
      new Set(session.manualDone),
    );
    const done = session.steps.filter(
      (s) => session.manualDone.includes(s.id) || (progress[s.id] ?? 0) >= s.count,
    ).length;
    setStatus({ done, total: session.steps.length });
  }, [pathname]);

  if (!status || pathname === "/estudar/agora") return null;
  const finished = status.done >= status.total;

  return (
    <Link
      href="/estudar/agora"
      className="bg-primary-soft text-ink border-gold-deep/40 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[0.8125rem] font-medium whitespace-nowrap"
      aria-label={
        finished
          ? "Sessão concluída: voltar ao Estudar agora"
          : `Estudar agora: passo ${status.done + 1} de ${status.total}. Voltar à sessão`
      }
    >
      <Sparkles className="size-3.5" aria-hidden="true" />
      <span className="tabular-nums">
        {finished ? "Sessão feita" : `${status.done + 1}/${status.total}`}
      </span>
      <span className="hidden 2xl:inline">· voltar</span>
    </Link>
  );
}
