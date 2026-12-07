import { afterEach, describe, expect, it, vi } from "vitest";
import {
  completeRun,
  loadAllTopicProgress,
  loadTopicProgress,
  markRead,
  markSequenceDone,
  markStep,
  sequenceDone,
  startRun,
} from "@/lib/topic-progress";

/**
 * A trilha do tópico, guardada no aparelho.
 *
 * Três perguntas guiam estes testes, e todas aparecem no uso real: o que
 * acontece quando a pessoa recomeça a trilha, quando ela fecha a aba no meio e
 * quando o aparelho não deixa guardar nada (modo privado, cota cheia). O dado
 * mora no `localStorage`, então o teste escreve à mão o que uma sessão anterior
 * teria deixado — inclusive lixo. O relógio fica fixo para que os carimbos de
 * tempo não dependam de quando o teste roda.
 */

const t0 = new Date(2026, 11, 6, 21, 0, 0).getTime();
const hora = 3600 * 1000;
const TRILHAS = "atlas:trilhas:v1";
const SEQUENCIAS = "atlas:sequencias:v1";

function relogio(agora: number): void {
  vi.spyOn(Date, "now").mockReturnValue(agora);
}

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

describe("progresso do tópico", () => {
  it("começa vazio: nenhuma volta em curso, nenhuma conclusão", () => {
    relogio(t0);
    expect(loadTopicProgress("osmose")).toEqual({ completions: 0 });
    expect(loadAllTopicProgress()).toEqual({});
  });

  it("abre a volta com o relógio de agora e nada marcado à mão", () => {
    relogio(t0);
    expect(startRun("osmose")).toEqual({
      completions: 0,
      run: { startedAt: t0, manual: [] },
    });
  });

  it("guarda de onde veio a volta, quando é revisão ou tarefa da agenda", () => {
    relogio(t0);
    expect(startRun("osmose", { reviewOf: "osmose-d7" }).run).toEqual({
      startedAt: t0,
      manual: [],
      reviewOf: "osmose-d7",
    });
    expect(startRun("osmose", { taskOf: "prova-mac" }).run).toEqual({
      startedAt: t0,
      manual: [],
      taskOf: "prova-mac",
    });
  });

  it("recomeçar zera o que foi marcado e mantém quantas vezes concluiu", () => {
    relogio(t0);
    startRun("osmose");
    markRead("osmose");
    markStep("osmose", "lamina");
    completeRun("osmose");
    relogio(t0 + hora);
    expect(startRun("osmose")).toEqual({
      completions: 1,
      completedAt: t0,
      run: { startedAt: t0 + hora, manual: [] },
    });
    expect(loadTopicProgress("osmose").run?.readAt).toBeUndefined();
  });

  it("marca o resumo lido uma vez só, sem adiantar o carimbo", () => {
    relogio(t0);
    startRun("osmose");
    expect(markRead("osmose").run?.readAt).toBe(t0);
    relogio(t0 + 2 * hora);
    expect(markRead("osmose").run?.readAt).toBe(t0);
  });

  it("marca passos à mão na ordem feita, sem repetir", () => {
    relogio(t0);
    startRun("osmose");
    markStep("osmose", "resumo");
    markStep("osmose", "resumo");
    markStep("osmose", "questoes");
    expect(markStep("osmose", "lamina").run?.manual).toEqual(["resumo", "questoes", "lamina"]);
  });

  it("sem volta em curso, ler e marcar não inventam uma", () => {
    relogio(t0);
    expect(markRead("osmose")).toEqual({ completions: 0 });
    expect(markStep("osmose", "resumo")).toEqual({ completions: 0 });
    expect(loadAllTopicProgress()).toEqual({});
  });

  it("fechar a volta conta uma conclusão e encerra a volta em curso", () => {
    relogio(t0);
    startRun("osmose");
    const fechada = completeRun("osmose");
    expect(fechada).toEqual({ completions: 1, completedAt: t0 });
    expect(fechada.run).toBeUndefined();

    relogio(t0 + 3 * hora);
    expect(completeRun("osmose")).toEqual({ completions: 2, completedAt: t0 + 3 * hora });
  });

  it("guarda cada tópico no seu lugar, sem apagar os outros", () => {
    relogio(t0);
    startRun("osmose");
    relogio(t0 + hora);
    startRun("nervos");
    expect(Object.keys(loadAllTopicProgress()).sort()).toEqual(["nervos", "osmose"]);

    completeRun("osmose");
    expect(loadTopicProgress("nervos").run?.startedAt).toBe(t0 + hora);
  });

  it("lê o que uma sessão anterior deixou no aparelho", () => {
    window.localStorage.setItem(
      TRILHAS,
      JSON.stringify({
        osmose: {
          completions: 3,
          completedAt: t0 - hora,
          run: { startedAt: t0, readAt: t0 + 60_000, manual: ["resumo"] },
        },
      }),
    );
    expect(loadTopicProgress("osmose")).toEqual({
      completions: 3,
      completedAt: t0 - hora,
      run: { startedAt: t0, readAt: t0 + 60_000, manual: ["resumo"] },
    });
  });

  it("não quebra com dado corrompido", () => {
    window.localStorage.setItem(TRILHAS, "{não é json");
    expect(loadAllTopicProgress()).toEqual({});
    expect(loadTopicProgress("osmose")).toEqual({ completions: 0 });
  });

  it("segue valendo com a página aberta quando o aparelho não guarda nada", () => {
    relogio(t0);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    expect(startRun("osmose").run?.startedAt).toBe(t0);
    expect(loadTopicProgress("osmose")).toEqual({ completions: 0 });
  });
});

describe("sequência de uma tarefa da agenda", () => {
  it("começa vazia", () => {
    expect(sequenceDone("prova-mac")).toEqual([]);
  });

  it("conclui um tópico por vez, na ordem, sem repetir", () => {
    expect(markSequenceDone("prova-mac", "osmose")).toEqual(["osmose"]);
    expect(markSequenceDone("prova-mac", "nervos")).toEqual(["osmose", "nervos"]);
    expect(markSequenceDone("prova-mac", "osmose")).toEqual(["osmose", "nervos"]);
    expect(sequenceDone("prova-mac")).toEqual(["osmose", "nervos"]);
  });

  it("cada tarefa tem a sua lista", () => {
    markSequenceDone("prova-mac", "osmose");
    markSequenceDone("prova-ha", "nervos");
    expect(sequenceDone("prova-mac")).toEqual(["osmose"]);
    expect(sequenceDone("prova-ha")).toEqual(["nervos"]);
  });

  it("fica separada da trilha: uma não conta como a outra", () => {
    relogio(t0);
    startRun("osmose");
    markSequenceDone("prova-mac", "osmose");
    expect(Object.keys(loadAllTopicProgress())).toEqual(["osmose"]);
    expect(loadTopicProgress("osmose").run?.startedAt).toBe(t0);
  });

  it("não quebra com dado corrompido", () => {
    window.localStorage.setItem(SEQUENCIAS, "{não é json");
    expect(sequenceDone("prova-mac")).toEqual([]);
  });
});
