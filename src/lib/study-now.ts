"use client";

import type { SessionStep } from "@/lib/domain/session-plan";

/**
 * A sessão do "Estudar agora" em curso, guardada no aparelho: os passos
 * montados no começo, quando começou e o que a pessoa marcou à mão. O
 * progresso de cada passo não é guardado — é lido do diário de estudo a
 * cada volta, então não há como os dois discordarem.
 */

const KEY = "atlas:agora:v1";

export interface StudyNowSession {
  readonly startedAt: number;
  readonly minutes: number;
  readonly steps: readonly SessionStep[];
  /** Passos fechados à mão (revisões agendadas, ou "pular"). */
  readonly manualDone: readonly string[];
}

/** Uma sessão esquecida aberta expira em 12 horas. */
const MAX_AGE = 12 * 3600 * 1000;

export function loadSession(now = Date.now()): StudyNowSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as StudyNowSession;
    if (!data || !Array.isArray(data.steps) || now - data.startedAt > MAX_AGE) return null;
    return { ...data, manualDone: data.manualDone ?? [] };
  } catch {
    return null;
  }
}

export function saveSession(session: StudyNowSession | null): void {
  try {
    if (session) window.localStorage.setItem(KEY, JSON.stringify(session));
    else window.localStorage.removeItem(KEY);
  } catch {
    // Sem armazenamento, a sessão vale enquanto a página estiver aberta.
  }
}
