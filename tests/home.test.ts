import { afterEach, describe, expect, it } from "vitest";
import { journey } from "@/lib/domain/course";
import { examPlan } from "@/lib/domain/study-plan";
import {
  advance,
  emptyFocus,
  focusSeconds,
  loadFocus,
  remaining,
  resetFocusToday,
  startFocus,
  stopFocus,
  totalsByDiscipline,
  type FocusState,
} from "@/lib/focus";
import {
  addToPlan,
  loadGoals,
  loadPlan,
  loadProfile,
  savePlan,
  spacedReviews,
} from "@/lib/home-storage";

// 29/11/2026, 14h, no fuso de quem roda o teste.
const t0 = new Date(2026, 10, 29, 14, 0, 0).getTime();
const min = 60_000;

afterEach(() => window.localStorage.clear());

describe("modo foco", () => {
  it("conta só o tempo ligado e fecha o bloco no dia e na matéria", () => {
    const on = startFocus({ ...emptyFocus, discipline: "mac-1" }, t0);
    expect(on.sessions["2026-11-29"]).toBe(1);
    expect(focusSeconds(on, t0 + 1.5 * min)).toBe(90);

    const off = stopFocus(on, t0 + 1.5 * min);
    expect(off.run).toBeNull();
    expect(off.days["2026-11-29"]).toBe(90);
    expect(off.byDiscipline["2026-11-29"]).toEqual({ "mac-1": 90 });
    // Parado, o relógio não anda; e 90 s não pedem revisão.
    expect(focusSeconds(off, t0 + 60 * min)).toBe(90);
    expect(off.last).toBeNull();
  });

  it("um bloco de 10 minutos ou mais oferece a revisão", () => {
    const off = stopFocus(startFocus({ ...emptyFocus, subject: "Roteiro P4" }, t0), t0 + 12 * min);
    expect(off.last).toMatchObject({ seconds: 720, subject: "Roteiro P4" });
  });

  it("o pomodoro fecha sozinho em 25 min e abre a pausa de 5", () => {
    const on = startFocus({ ...emptyFocus, mode: "pomodoro" }, t0);
    expect(remaining(on, t0 + 10 * min)).toBe(15 * 60);

    const { state, event } = advance(on, t0 + 25 * min + 3000);
    expect(event).toBe("fim-do-bloco");
    expect(state.run).toBeNull();
    expect(state.days["2026-11-29"]).toBe(25 * 60);
    expect(state.blocks["2026-11-29"]).toBe(1);
    expect(state.pauseUntil).toBe(t0 + 30 * min);
    expect(remaining(state, t0 + 26 * min)).toBe(4 * 60);

    const after = advance(state, t0 + 30 * min);
    expect(after.event).toBe("fim-da-pausa");
    expect(after.state.pauseUntil).toBeNull();
  });

  it("não conta além do bloco quando a aba ficou fechada", () => {
    const on = startFocus({ ...emptyFocus, mode: "bloco" }, t0);
    const { state } = advance(on, t0 + 5 * 60 * min);
    expect(state.days["2026-11-29"]).toBe(50 * 60);
    expect(state.pauseUntil).toBeNull();
  });

  it("o livre para sozinho em 3 horas", () => {
    const { state, event } = advance(startFocus(emptyFocus, t0), t0 + 4 * 60 * min);
    expect(event).toBe("fim-do-bloco");
    expect(state.days["2026-11-29"]).toBe(3 * 3600);
  });

  it("zerar apaga só o dia de hoje", () => {
    const state: FocusState = {
      ...emptyFocus,
      days: { "2026-11-28": 3600, "2026-11-29": 1200 },
      sessions: { "2026-11-29": 3 },
      run: t0,
    };
    const reset = resetFocusToday(state, t0 + 5000);
    expect(reset.run).toBeNull();
    expect(reset.days["2026-11-29"]).toBe(0);
    expect(reset.days["2026-11-28"]).toBe(3600);
  });

  it("soma o tempo por matéria na janela pedida", () => {
    const state: FocusState = {
      ...emptyFocus,
      byDiscipline: {
        "2026-11-29": { "mac-1": 600, "ha-1": 300 },
        "2026-11-20": { "mac-1": 900 },
        "2026-10-01": { "mac-1": 9999 },
      },
    };
    expect(totalsByDiscipline(state, t0, 30)).toEqual({ "mac-1": 1500, "ha-1": 300 });
  });

  it("lê o formato antigo e não quebra com lixo", () => {
    window.localStorage.setItem(
      "atlas:foco:v1",
      JSON.stringify({ days: { "2026-11-29": 60 }, sessions: {}, run: null, subject: "x" }),
    );
    expect(loadFocus()).toMatchObject({ mode: "livre", days: { "2026-11-29": 60 }, last: null });
    window.localStorage.setItem("atlas:foco:v1", "{não é json");
    expect(loadFocus()).toEqual(emptyFocus);
  });
});

describe("revisões e agenda", () => {
  it("agenda D+1, D+7 e D+30 sem repetir", () => {
    const items = spacedReviews("MAC I — Ossos do crânio", "2026-11-29");
    expect(items.map((i) => i.date)).toEqual(["2026-11-30", "2026-12-06", "2026-12-29"]);
    expect(items[0]?.id).toBe("esp-2026-11-29-mac-i-ossos-do-cranio-d1");
    addToPlan(items);
    addToPlan(items);
    expect(loadPlan()).toHaveLength(3);
  });

  it("começa com valores que fazem sentido", () => {
    expect(loadGoals()).toEqual({ hours: 4, questions: 30, cards: 50 });
    expect(loadProfile().name).toBe("Estudante");
    expect(loadPlan()).toEqual([]);
    savePlan([]);
    expect(loadPlan()).toEqual([]);
  });
});

describe("plano até a prova", () => {
  const base = { examId: "p", examLabel: "N2 de MAC I", examDate: "2026-12-09" };

  it("espalha os assuntos, revê cada um e guarda a véspera", () => {
    const days = examPlan({ ...base, topics: ["A", "B", "C"], today: "2026-12-01" });
    expect(days.at(-1)).toMatchObject({ date: "2026-12-08", tasks: [{ kind: "vespera" }] });
    const tasks = days.flatMap((d) => d.tasks);
    expect(tasks.filter((t) => t.kind === "estudo")).toHaveLength(3);
    expect(tasks.filter((t) => t.kind === "revisao")).toHaveLength(3);
    // Nada depois da véspera, nada antes de hoje.
    for (const day of days) {
      expect(day.date >= "2026-12-01" && day.date <= "2026-12-08").toBe(true);
    }
    // Cada revisão vem depois do estudo do mesmo assunto.
    for (const topic of ["A", "B", "C"]) {
      const study = days.findIndex((d) => d.tasks.some((t) => t.title === `Estudar: ${topic}`));
      const review = days.findIndex((d) => d.tasks.some((t) => t.title === `Revisar: ${topic}`));
      expect(review).toBeGreaterThan(study);
    }
  });

  it("na véspera, tudo é revisão; no dia ou depois, nada", () => {
    const eve = examPlan({ ...base, topics: ["A", "B"], today: "2026-12-08" });
    expect(eve).toHaveLength(1);
    expect(eve[0]?.tasks.map((t) => t.kind)).toEqual(["revisao", "revisao", "vespera"]);
    expect(examPlan({ ...base, topics: ["A"], today: "2026-12-09" })).toEqual([]);
  });
});

describe("a jornada da turma", () => {
  it("doze períodos de 2026.2 a 2032.1", () => {
    const path = journey(new Date(2026, 10, 29), 1, "2026-12-14");
    expect(path.terms).toHaveLength(12);
    expect(path.terms[0]?.term).toBe("2026.2");
    expect(path.terms[11]?.term).toBe("2032.1");
    expect(path.termEnd).toBe("2026-12-20");
    expect(path.termProgress).toBeGreaterThan(0.7);
    expect(path.termProgress).toBeLessThan(1);
    expect(path.courseProgress).toBeLessThan(1 / 12);
    expect(path.daysToGraduation).toBeGreaterThan(2000);
  });

  it("a última prova empurra o fim do semestre", () => {
    expect(journey(new Date(2026, 10, 29), 1, "2026-12-23").termEnd).toBe("2026-12-23");
  });
});
