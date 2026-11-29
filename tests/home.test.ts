import { afterEach, describe, expect, it } from "vitest";
import {
  focusSeconds,
  loadFocus,
  loadGoals,
  loadPlan,
  loadProfile,
  resetFocusToday,
  saveFocus,
  savePlan,
  toggleFocus,
  type FocusState,
} from "@/lib/home-storage";

const empty: FocusState = { days: {}, sessions: {}, run: null, subject: "" };
// 29/11/2026, 14h, no fuso de quem roda o teste.
const t0 = new Date(2026, 10, 29, 14, 0, 0).getTime();

afterEach(() => window.localStorage.clear());

describe("modo foco", () => {
  it("conta só o tempo ligado, e pausar fecha o trecho no dia", () => {
    const on = toggleFocus(empty, t0);
    expect(on.run).toBe(t0);
    expect(on.sessions["2026-11-29"]).toBe(1);
    expect(focusSeconds(on, t0 + 90_000)).toBe(90);

    const off = toggleFocus(on, t0 + 90_000);
    expect(off.run).toBeNull();
    expect(off.days["2026-11-29"]).toBe(90);
    // Parado, o relógio não anda.
    expect(focusSeconds(off, t0 + 3_600_000)).toBe(90);

    const again = toggleFocus(off, t0 + 100_000);
    expect(again.sessions["2026-11-29"]).toBe(2);
    expect(focusSeconds(again, t0 + 130_000)).toBe(120);
  });

  it("zerar apaga só o dia de hoje", () => {
    const state: FocusState = {
      ...empty,
      days: { "2026-11-28": 3600, "2026-11-29": 1200 },
      sessions: { "2026-11-29": 3 },
      run: t0,
    };
    const reset = resetFocusToday(state, t0 + 5000);
    expect(reset.run).toBeNull();
    expect(reset.days["2026-11-29"]).toBe(0);
    expect(reset.days["2026-11-28"]).toBe(3600);
    expect(reset.sessions["2026-11-29"]).toBe(0);
  });
});

describe("o que a home guarda", () => {
  it("começa com valores que fazem sentido", () => {
    expect(loadFocus()).toEqual(empty);
    expect(loadGoals()).toEqual({ hours: 4, questions: 30, cards: 50 });
    expect(loadProfile().name).toBe("Estudante");
    expect(loadPlan()).toEqual([]);
  });

  it("guarda e devolve o cronômetro e as revisões", () => {
    const state = toggleFocus({ ...empty, subject: "Roteiro P4" }, t0);
    saveFocus(state);
    expect(loadFocus()).toEqual(state);

    const item = {
      id: "r1",
      date: "2026-11-30",
      time: "09:00",
      title: "Roteiro P4 — D+1",
      kind: "roteiro" as const,
      done: false,
    };
    savePlan([item]);
    expect(loadPlan()).toEqual([item]);
  });

  it("não quebra com lixo guardado", () => {
    window.localStorage.setItem("atlas:foco:v1", "{não é json");
    expect(loadFocus()).toEqual(empty);
  });
});
