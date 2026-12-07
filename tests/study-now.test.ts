import { afterEach, describe, expect, it, vi } from "vitest";
import type { SessionStep } from "@/lib/domain/session-plan";
import { loadSession, saveSession, type StudyNowSession } from "@/lib/study-now";

/**
 * A sessão do "Estudar agora" que fica guardada no aparelho.
 *
 * Ela é montada uma vez, no começo, e o progresso de cada passo não é guardado
 * aqui — vem do diário de estudo. O que estes testes fixam é o que sobra para o
 * `localStorage`: uma sessão esquecida aberta não pode valer para sempre (12
 * horas), o dado tem que sobreviver à releitura, e um aparelho que não guarda
 * nada não pode derrubar a tela.
 */

const t0 = new Date(2026, 11, 6, 8, 0, 0).getTime();
const hora = 3600 * 1000;
const CHAVE = "atlas:agora:v1";

const passo = (over: Partial<SessionStep> = {}): SessionStep => ({
  id: "cartoes-neuro",
  kind: "cartoes",
  title: "Cartões de Neuroanatomia",
  detail: "18 vencidos",
  href: "/flashcards/neuroanatomia",
  count: 18,
  seconds: 270,
  match: { mode: "flashcards", refPrefix: "neuroanatomia:" },
  ...over,
});

const sessao = (over: Partial<StudyNowSession> = {}): StudyNowSession => ({
  startedAt: t0,
  minutes: 20,
  steps: [passo(), passo({ id: "erros-neuro", kind: "erros", title: "Fila de erros" })],
  manualDone: [],
  ...over,
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

describe("sessão guardada", () => {
  it("sem nada guardado, não há sessão em curso", () => {
    expect(loadSession(t0)).toBeNull();
  });

  it("devolve a sessão montada no começo, passo por passo", () => {
    const guardada = sessao({ manualDone: ["erros-neuro"] });
    saveSession(guardada);
    expect(loadSession(t0 + 5 * 60_000)).toEqual(guardada);
  });

  it("completa a lista de feitos à mão quando o dado antigo não tinha o campo", () => {
    window.localStorage.setItem(
      CHAVE,
      JSON.stringify({ startedAt: t0, minutes: 10, steps: [passo()] }),
    );
    expect(loadSession(t0 + 60_000)).toEqual({
      startedAt: t0,
      minutes: 10,
      steps: [passo()],
      manualDone: [],
    });
  });

  it("esquece a sessão com mais de 12 horas de idade", () => {
    saveSession(sessao());
    expect(loadSession(t0 + 12 * hora)).not.toBeNull();
    expect(loadSession(t0 + 12 * hora + 1)).toBeNull();
  });

  it("sem argumento, usa o relógio do aparelho para medir a idade", () => {
    saveSession(sessao({ startedAt: Date.now() - 13 * hora }));
    expect(loadSession()).toBeNull();
    saveSession(sessao({ startedAt: Date.now() - hora }));
    expect(loadSession()).not.toBeNull();
  });

  it("descarta o que não é uma sessão: lixo, lista de passos inválida ou vazia", () => {
    window.localStorage.setItem(CHAVE, "{não é json");
    expect(loadSession(t0)).toBeNull();

    window.localStorage.setItem(CHAVE, "null");
    expect(loadSession(t0)).toBeNull();

    window.localStorage.setItem(CHAVE, JSON.stringify({ startedAt: t0, minutes: 20, steps: 7 }));
    expect(loadSession(t0)).toBeNull();
  });

  it("apagar a sessão limpa o aparelho, não deixa a anterior no lugar", () => {
    saveSession(sessao());
    saveSession(null);
    expect(window.localStorage.getItem(CHAVE)).toBeNull();
    expect(loadSession(t0)).toBeNull();
  });

  it("não derruba a tela quando o aparelho não deixa guardar nem apagar", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });
    expect(() => saveSession(sessao())).not.toThrow();
    expect(() => saveSession(null)).not.toThrow();
    expect(loadSession(t0)).toBeNull();
  });
});
