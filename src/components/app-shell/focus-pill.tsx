"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pause } from "lucide-react";
import {
  focusSeconds,
  formatClock,
  remaining,
  setFocus,
  stopFocus,
  useFocus,
  useFocusClock,
} from "@/lib/focus";

/**
 * O modo foco fora da home: enquanto um bloco ou uma pausa corre, o
 * cabeçalho mostra o relógio, para a pessoa estudar no flashcard ou no PDF
 * sem perder a conta — e sem precisar voltar ao início para pausar. Na
 * home ele some, porque o cronômetro grande já está ali.
 */
export function FocusPill() {
  const pathname = usePathname();
  const focus = useFocus();
  const now = useFocusClock(focus);

  if (!focus || now === null || pathname === "/") return null;
  if (!focus.run && !focus.pauseUntil) return null;

  const left = remaining(focus, now);
  const time = formatClock(left ?? focusSeconds(focus, now));
  const pausing = Boolean(focus.pauseUntil);

  return (
    <div className="bg-night inline-flex h-9 items-center gap-1 rounded-full border border-[#2a2a2e] pr-1 pl-3 text-[0.8125rem] text-white">
      <Link
        href="/#foco"
        className="inline-flex items-center gap-2 tabular-nums"
        aria-label={`Modo foco: ${pausing ? "pausa" : "estudando"}, ${time}. Abrir o cronômetro`}
      >
        <span
          aria-hidden="true"
          className={pausing ? "size-2 rounded-full bg-white/50" : "bg-gold size-2 animate-pulse rounded-full"}
        />
        {time}
        <span className="hidden text-white/55 sm:inline">{pausing ? "pausa" : "foco"}</span>
      </Link>
      {focus.run ? (
        <button
          type="button"
          onClick={() => setFocus(stopFocus(focus, Date.now()))}
          aria-label="Pausar o modo foco"
          title="Pausar"
          className="grid size-7 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <Pause className="size-3.5" aria-hidden="true" />
        </button>
      ) : (
        <span className="w-1.5" />
      )}
    </div>
  );
}
