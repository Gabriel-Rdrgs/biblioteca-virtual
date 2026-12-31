import { describe, expect, it } from "vitest";
import { seedDecks } from "@/lib/data/flashcards";
import { studyTopics } from "@/lib/data/topicos";
import { practiceData } from "@/lib/data/pratica";
import {
  currentStep,
  trailOrder,
  trailSteps,
  trailTargets,
  type TrailEvent,
  type TrailScope,
} from "@/lib/domain/topic-trail";
import { matchTopics } from "@/lib/domain/topic-match";
import { spacedReviews } from "@/lib/home-storage";
import { resolveLink } from "@/lib/topic-links";

describe("os tópicos de estudo", () => {
  it("têm endereço único e resumo", () => {
    const slugs = studyTopics.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const topic of studyTopics) {
      expect(topic.summary.length, topic.slug).toBeGreaterThan(0);
      expect(topic.title.trim(), topic.slug).not.toBe("");
    }
  });

  it("cada tema da prova prática vira um tópico completo, não rascunho", () => {
    for (const t of practiceData.topics) {
      const topic = studyTopics.find((x) => x.practiceTopic === t.id);
      expect(topic, t.id).toBeDefined();
      expect(topic?.draft).toBeFalsy();
    }
  });

  it("os eixos de anatomia viram tópicos com os pontos-chave da turma", () => {
    const anatomy = studyTopics.filter((t) => t.slug.startsWith("anatomia-") && !t.practiceTopic);
    expect(anatomy.map((t) => t.slug)).toEqual(
      expect.arrayContaining(["anatomia-cranio", "anatomia-coluna", "anatomia-assoalho-pelvico"]),
    );
  });

  it("só apontam para baralhos que existem — e, na anatomia, do Netter ou próprios", () => {
    const ids = new Set(seedDecks.map((d) => d.id));
    for (const topic of studyTopics) {
      for (const id of topic.decks) expect(ids.has(id), `${topic.slug} -> ${id}`).toBe(true);
      if (topic.area === "Anatomia") {
        for (const id of topic.decks) expect(id, topic.slug).toMatch(/^oficial:(netter|anatomia)-/);
      }
    }
    // O baralho próprio vem primeiro: é ele o passo Cartões do tópico.
    expect(studyTopics.find((t) => t.slug === "anatomia-referenciais")?.decks[0]).toBe(
      "oficial:anatomia-referenciais",
    );
  });

  it("toda ligação leva a algum lugar (ou é uma ferramenta anunciada)", () => {
    for (const topic of studyTopics) {
      for (const link of topic.links) {
        expect(resolveLink(link), `${topic.slug} ${JSON.stringify(link)}`).not.toBeNull();
      }
      for (const block of topic.summary) {
        if (block.type === "ligacao") {
          expect(resolveLink(block.link), `${topic.slug} bloco`).not.toBeNull();
        }
      }
    }
  });
});

describe("a trilha de um tópico", () => {
  const scope: TrailScope = {
    decks: ["oficial:netter-dorso-coluna"],
    cardTarget: 3,
    axes: ["coluna"],
    questionTarget: 2,
  };
  const t0 = 1_000;

  it("anda resumo → cartões → questões → concluir, lendo o diário", () => {
    const run = { startedAt: t0, manual: [] as const };
    expect(currentStep(trailSteps(scope, run, []))).toBe("resumo");

    const read = { ...run, readAt: t0 + 10 };
    const events: TrailEvent[] = [
      { t: t0 - 5, mode: "flashcards", ref: "oficial:netter-dorso-coluna#a" }, // antes da volta
      { t: t0 + 20, mode: "flashcards", ref: "oficial:netter-dorso-coluna#a" },
      { t: t0 + 21, mode: "flashcards", ref: "oficial:netter-dorso-coluna#b" },
      { t: t0 + 22, mode: "flashcards", ref: "oficial:outro#c" },
    ];
    let steps = trailSteps(scope, read, events);
    expect(steps[1]).toMatchObject({ id: "cartoes", done: false, count: 2, target: 3 });
    expect(currentStep(steps)).toBe("cartoes");

    events.push(
      { t: t0 + 23, mode: "flashcards", ref: "oficial:netter-dorso-coluna#c" },
      { t: t0 + 30, mode: "rapido", ref: "q1", axis: "coluna" },
      { t: t0 + 31, mode: "rapido", ref: "q2", axis: "coluna" },
    );
    steps = trailSteps(scope, read, events);
    expect(steps.slice(0, 3).every((s) => s.done)).toBe(true);
    expect(currentStep(steps)).toBe("concluir");
    expect(currentStep(trailSteps(scope, { ...read, manual: ["concluir"] }, events))).toBeNull();
  });

  it("na histologia, a lâmina entra antes de concluir e fecha com as respostas no microscópio", () => {
    const withSlide: TrailScope = { ...scope, slide: { slug: "nervo-periferico", target: 2 } };
    expect(trailOrder(withSlide)).toEqual(["resumo", "cartoes", "questoes", "lamina", "concluir"]);
    expect(trailOrder(scope)).not.toContain("lamina");
    const run = { startedAt: t0, readAt: t0 + 1, manual: ["cartoes", "questoes"] as const };
    const events: TrailEvent[] = [
      { t: t0 + 5, mode: "histologia", ref: "histologia:nervo-periferico:perineuro" },
      { t: t0 + 6, mode: "histologia", ref: "histologia:pele:foliculo" }, // outra lâmina
    ];
    let steps = trailSteps(withSlide, run, events);
    expect(steps.find((s) => s.id === "lamina")).toMatchObject({ done: false, count: 1, target: 2 });
    expect(currentStep(steps)).toBe("lamina");
    events.push({ t: t0 + 7, mode: "histologia", ref: "histologia:nervo-periferico:epineuro" });
    steps = trailSteps(withSlide, run, events);
    expect(currentStep(steps)).toBe("concluir");
  });

  it("o tema de histologia com lâmina absorve o da prova prática, sem tópico duplicado", () => {
    const nerve = studyTopics.filter((t) => t.practiceTopic === "nervo");
    expect(nerve.map((t) => t.slug)).toEqual(["histologia-nervo-periferico"]);
    expect(nerve[0]!.links).toContainEqual({ kind: "ferramenta", tool: "histologia", ref: "nervo-periferico" });
    expect(nerve[0]!.questionAxes).toEqual([{ areaId: "histologia", axisId: "nervo-periferico" }]);
  });

  it("sem baralho ou sem banco, o passo fecha com o “fiz”", () => {
    const practice: TrailScope = { decks: [], cardTarget: 0, axes: [], questionTarget: 0, practiceTopic: "gastr" };
    const steps = trailSteps(practice, { startedAt: t0, readAt: t0, manual: ["cartoes"] }, []);
    expect(steps.map((s) => s.done)).toEqual([true, true, false, false]);
    expect(steps[2]?.target).toBeUndefined();
  });

  it("as metas não passam do que existe", () => {
    expect(trailTargets(200, 40)).toEqual({ cardTarget: 10, questionTarget: 5 });
    expect(trailTargets(4, 0)).toEqual({ cardTarget: 4, questionTarget: 0 });
  });

  it("concluir agenda D+1, D+7 e D+30 apontando para o tópico", () => {
    const items = spacedReviews("Coluna vertebral", "2026-11-29", "19:00", "anatomia-coluna");
    expect(items.map((i) => i.topic)).toEqual(["anatomia-coluna", "anatomia-coluna", "anatomia-coluna"]);
    expect(items[0]?.id).toBe("esp-2026-11-29-anatomia-coluna-d1");
  });
});

describe("do texto da agenda para a trilha", () => {
  const all = studyTopics.map((t) => ({
    slug: t.slug,
    title: t.title,
    area: t.area,
    keywords: t.keywords ?? [],
  }));

  it("uma linha ampla do plano vira a sequência dos tópicos dela", () => {
    expect(
      matchTopics("Estudar: Histologia: epitelial, conjuntivo, ósseo e cartilaginoso, muscular e nervoso.", all),
    ).toEqual([
      "histologia-compacto",
      "histologia-esponjoso",
      "histologia-denso",
      "histologia-nervo-periferico",
      "histologia-conjuntivo-geral",
      "histologia-tcpd",
      "histologia-tecido-osseo",
    ]);
    expect(
      matchTopics("Estudar: Embriologia: gametogênese e as quatro primeiras semanas do desenvolvimento.", all),
    ).toHaveLength(5);
    expect(
      matchTopics("Estudar: Anatomia: artrologia, membro superior e membro inferior.", all),
    ).toEqual([
      // Os temas da prova prática…
      "anatomia-umero",
      "anatomia-radial",
      "anatomia-biceps",
      "anatomia-cotovelo",
      "anatomia-femur",
      "anatomia-joelho",
      // …e os eixos da N2, na ordem do banco.
      "anatomia-artrologia-geral",
      "anatomia-esqueleto-ms",
      "anatomia-articulacoes-ms",
      "anatomia-miologia-ms",
      "anatomia-plexo-braquial-nervos-ms",
      "anatomia-irrigacao-ms",
      "anatomia-esqueleto-mi",
      "anatomia-articulacoes-mi",
      "anatomia-miologia-mi",
      "anatomia-nervos-mi-plexo-lombossacral",
      "anatomia-pratica-articular",
    ]);
  });

  it("um título de tópico também acha o tópico; texto sem assunto não acha nada", () => {
    expect(matchTopics("Revisar: Coluna vertebral (D+7)", all)).toContain("anatomia-coluna");
    expect(matchTopics("Estudar: E também o conteúdo da N1", all)).toEqual([]);
  });
});
