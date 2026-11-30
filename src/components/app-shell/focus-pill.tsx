"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pause, VolumeX } from "lucide-react";
import { AMBIENTS, stopAmbient, useAmbient, useAmbientFollowsFocus } from "@/lib/ambient";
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
 * O modo foco fora da home: enquanto um bloco, uma pausa ou um som corre,
 * o cabeçalho mostra o relógio e os botões de pausar e de calar — para a
 * pessoa estudar no flashcard ou no PDF sem voltar ao início. Na home a
 * pílula some, porque o cronômetro grande já está ali.
 *
 * Fica sempre montada (no cabeçalho), por isso é também quem liga e
 * desliga o som que acompanha o foco.
 */
export function FocusPill() {
  const pathname = usePathname();
  const focus = useFocus();
  const now = useFocusClock(focus);
  const ambient = useAmbient();
  useAmbientFollowsFocus(Boolean(focus?.run), ambient);

  if (!focus || now === null || pathname === "/") return null;
  const timing = Boolean(focus.run || focus.pauseUntil);
  const sound = ambient?.playing ?? null;
  if (!timing && !sound) return null;

  const left = remaining(focus, now);
  const time = formatClock(left ?? focusSeconds(focus, now));
  const pausing = Boolean(focus.pauseUntil);

  return (
    <div className="bg-night inline-flex h-9 shrink-0 items-center gap-1 rounded-full whitespace-nowrap border border-[#2a2a2e] pr-1 pl-3 text-[0.8125rem] text-white">
      {timing ? (
        <Link
          href="/#foco"
          className="inline-flex items-center gap-2 tabular-nums"
          aria-label={`Modo foco: ${pausing ? "pausa" : "estudando"}, ${time}. Abrir o cronômetro`}
        >
          <span
            aria-hidden="true"
            className={
              pausing ? "size-2 rounded-full bg-white/50" : "bg-gold size-2 animate-pulse rounded-full"
            }
          />
          {time}
          <span className="hidden text-white/55 sm:inline md:hidden xl:inline">{pausing ? "pausa" : "foco"}</span>
        </Link>
      ) : (
        <Link href="/#foco" className="text-white/80">
          {sound ? AMBIENTS[sound].label : ""}
        </Link>
      )}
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
      ) : null}
      {sound ? (
        <button
          type="button"
          onClick={stopAmbient}
          aria-label={`Parar o som (${AMBIENTS[sound].label})`}
          title="Parar o som"
          className="grid size-7 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <VolumeX className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
      {!focus.run && !sound ? <span className="w-1.5" /> : null}
    </div>
  );
}
