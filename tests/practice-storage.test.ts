import { renderHook, act } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Armazenamento local da prova prática (`atlas:pratica:v1`).
 *
 * O módulo mantém um cache em memória, então cada teste recarrega o módulo
 * com `vi.resetModules()` para simular uma aba recém-aberta e garantir
 * isolamento entre cenários (estado vazio, ida e volta, JSON corrompido e
 * falha de escrita no `localStorage`).
 */

const KEY = "atlas:pratica:v1";

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
  window.localStorage.clear();
});

describe("practice-storage", () => {
  it("começa vazio quando não há nada salvo no aparelho", async () => {
    const mod = await import("@/lib/practice-storage");
    const { result } = renderHook(() => mod.usePracticeState());
    expect(result.current).toEqual({ fast: false, runs: [], errors: {}, studied: [] });
  });

  it("salva e recarrega fast, temas estudados, histórico e erros por tema", async () => {
    const mod1 = await import("@/lib/practice-storage");
    const { result } = renderHook(() => mod1.usePracticeState());

    act(() => {
      mod1.setPracticeFast(true);
      mod1.toggleStudied("osteologia");
      mod1.toggleStudied("nervo");
      mod1.toggleStudied("osteologia");
      mod1.savePracticeRun({ at: 1000, correct: 8, total: 10, fast: true }, ["nervo", "nervo", "pele"]);
    });

    expect(result.current).toEqual({
      fast: true,
      runs: [{ at: 1000, correct: 8, total: 10, fast: true }],
      errors: { nervo: 2, pele: 1 },
      studied: ["nervo"],
    });

    // Simula recarregar a página: lê do localStorage sem cache em memória.
    vi.resetModules();
    const mod2 = await import("@/lib/practice-storage");
    const { result: reloaded } = renderHook(() => mod2.usePracticeState());
    expect(reloaded.current).toEqual(result.current);
  });

  it("mantém no máximo 50 simulados no histórico, preservando os mais recentes", async () => {
    const mod = await import("@/lib/practice-storage");
    const { result } = renderHook(() => mod.usePracticeState());

    act(() => {
      for (let i = 1; i <= 55; i++) {
        mod.savePracticeRun({ at: i, correct: 5, total: 10, fast: false }, []);
      }
    });

    expect(result.current.runs).toHaveLength(50);
    expect(result.current.runs[0]?.at).toBe(6);
    expect(result.current.runs[49]?.at).toBe(55);
  });

  it("não quebra com JSON corrompido no localStorage", async () => {
    window.localStorage.setItem(KEY, "{json quebrado");
    const mod = await import("@/lib/practice-storage");
    const { result } = renderHook(() => mod.usePracticeState());
    expect(result.current).toEqual({ fast: false, runs: [], errors: {}, studied: [] });
  });

  it("continua funcionando em memória quando o localStorage recusa escrita", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });

    const mod = await import("@/lib/practice-storage");
    const { result } = renderHook(() => mod.usePracticeState());

    act(() => {
      mod.setPracticeFast(true);
      mod.toggleStudied("cartilagem");
    });

    expect(result.current.fast).toBe(true);
    expect(result.current.studied).toEqual(["cartilagem"]);
  });
});
