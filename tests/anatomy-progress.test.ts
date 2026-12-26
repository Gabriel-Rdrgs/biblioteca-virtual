import { renderHook, act } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Armazenamento local do progresso da anatomia 3D (`atlas:anatomia:v1`).
 *
 * Usa `vi.resetModules()` entre testes por causa do cache em memória do módulo.
 */

const KEY = "atlas:anatomia:v1";

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
  window.localStorage.clear();
});

describe("anatomy-progress", () => {
  it("começa com valores padrão quando não há nada salvo", async () => {
    const mod = await import("@/lib/anatomy-progress");
    expect(mod.getAnatomyProgress()).toEqual({
      cards: {},
      lessons: {},
      sound: true,
      view: "corpo",
    });
  });

  it("salva e recarrega respostas, lições, som e modo de visualização", async () => {
    const t0 = new Date(2026, 11, 20, 10, 0, 0).getTime();
    vi.spyOn(Date, "now").mockReturnValue(t0);

    const mod1 = await import("@/lib/anatomy-progress");
    const { result } = renderHook(() => mod1.useAnatomyProgress());

    act(() => {
      mod1.setAnatomySound(false);
      mod1.setTrainerView("raiox");
      mod1.recordMuscleAnswer(
        { id: "biceps", namePt: "Bíceps braquial", region: "braco", regionName: "Braço" },
        true,
        t0,
      );
      mod1.recordLessonResult({ id: "braco-musculos-1", title: "Braço · Músculos 1" }, 6, 8, 90);
      mod1.recordLessonResult({ id: "braco-musculos-1", title: "Braço · Músculos 1" }, 4, 8, 70);
    });

    expect(result.current.sound).toBe(false);
    expect(result.current.view).toBe("raiox");
    expect(result.current.cards.biceps).toBeDefined();
    expect(result.current.lessons["braco-musculos-1"]).toEqual({
      best: 0.75,
      times: 2,
      at: t0,
    });

    // Simula recarregar a página: lê do localStorage sem cache em memória.
    vi.resetModules();
    const mod2 = await import("@/lib/anatomy-progress");
    expect(mod2.getAnatomyProgress()).toEqual(result.current);
  });

  it("normaliza view inválida no localStorage para 'corpo'", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ view: "desconhecido", sound: false }));
    const mod = await import("@/lib/anatomy-progress");
    expect(mod.getAnatomyProgress()).toEqual({
      cards: {},
      lessons: {},
      sound: false,
      view: "corpo",
    });
  });

  it("não quebra com JSON corrompido no localStorage", async () => {
    window.localStorage.setItem(KEY, "{corrompido");
    const mod = await import("@/lib/anatomy-progress");
    expect(mod.getAnatomyProgress()).toEqual({
      cards: {},
      lessons: {},
      sound: true,
      view: "corpo",
    });
  });

  it("continua funcionando em memória quando o localStorage recusa escrita", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });

    const mod = await import("@/lib/anatomy-progress");
    const { result } = renderHook(() => mod.useAnatomyProgress());

    act(() => {
      mod.setAnatomySound(false);
      mod.setTrainerView("raiox");
    });

    expect(result.current.sound).toBe(false);
    expect(result.current.view).toBe("raiox");
  });
});
