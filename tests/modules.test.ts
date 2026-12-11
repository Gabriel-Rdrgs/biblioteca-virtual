import { describe, expect, it } from "vitest";
import { disciplines } from "@/lib/data/disciplines";
import { studyModules } from "@/lib/data/modulos";
import { MUSCLE_PLANS, groupMuscles } from "@/lib/data/topicos/musculos";
import { nervesOfInnervation } from "@/lib/data/anatomia/nervos";
import { studyTopics } from "@/lib/data/topicos";
import { studyModuleSchema } from "@/lib/domain/module-schema";
import type { ModuleEntry } from "@/lib/domain/module-types";
import {
  coverCredit,
  getModule,
  getModules,
  getModuleTracks,
  getTopicPlace,
  moduleCredits,
  moduleHref,
} from "@/lib/repository/modules";

/**
 * Os módulos são a ordem de estudo de cada área. Estes testes cobram a
 * forma (todo tópico num só módulo, ordens sem buraco, capa com crédito) e
 * o lado de leitura (numeração, vizinhos, "Outros").
 */

const slugOf = (e: ModuleEntry) => (typeof e === "string" ? e : e.slug);
const existing = (e: ModuleEntry): e is string => typeof e === "string";

describe("os módulos (dados)", () => {
  it("todo tópico pertence a exatamente um módulo", () => {
    const count = new Map<string, number>();
    for (const m of studyModules)
      for (const slug of m.topics.map(slugOf)) count.set(slug, (count.get(slug) ?? 0) + 1);
    const missing = studyTopics.filter((t) => !count.has(t.slug)).map((t) => t.slug);
    const repeated = [...count].filter(([, n]) => n > 1).map(([slug]) => slug);
    expect(missing, 'tópicos sem módulo (cairiam em "Outros")').toEqual([]);
    expect(repeated, "tópicos (existentes ou previstos) em mais de um módulo").toEqual([]);
  });

  it("nenhum módulo lista um slug desconhecido", () => {
    const known = new Set(studyTopics.map((t) => t.slug));
    const unknown = studyModules.flatMap((m) =>
      m.topics
        .filter(existing)
        .filter((s) => !known.has(s))
        .map((s) => `${m.id}: ${s}`),
    );
    expect(unknown).toEqual([]);
  });

  it("o tópico é da mesma matéria e área do módulo", () => {
    const bySlug = new Map(studyTopics.map((t) => [t.slug, t]));
    for (const m of studyModules) {
      for (const slug of m.topics.map(slugOf)) {
        const t = bySlug.get(slug);
        if (!t) continue; // previsto, ainda sem tópico
        expect(t?.disciplineId, `${m.id}: ${slug}`).toBe(m.disciplineId);
        expect(t?.area, `${m.id}: ${slug}`).toBe(m.area);
      }
    }
  });

  it("têm id único e ordens contíguas (1, 2, 3…) dentro de cada área", () => {
    const ids = studyModules.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    const groups = new Map<string, number[]>();
    for (const m of studyModules) {
      const key = `${m.disciplineId}/${m.area}`;
      groups.set(key, [...(groups.get(key) ?? []), m.order]);
    }
    for (const [key, orders] of groups) {
      const sorted = [...orders].sort((a, b) => a - b);
      expect(sorted, key).toEqual(sorted.map((_, i) => i + 1));
    }
  });

  it("nenhum módulo é vazio e todos passam na validação", () => {
    for (const m of studyModules) {
      expect(m.topics.length, m.id).toBeGreaterThan(0);
      expect(studyModuleSchema.safeParse(m).success, m.id).toBe(true);
    }
  });

  it("cada módulo tem capa e crédito, sem licença NC ou ND", () => {
    for (const m of studyModules) {
      const credit = coverCredit(m.cover);
      expect(credit.author.trim(), m.id).not.toBe("");
      expect(credit.license, m.id).not.toMatch(/\bN[CD]\b/);
      if (m.cover.kind === "imagem") {
        expect(m.cover.src, m.id).toMatch(/^\/api\//);
        expect(m.cover.alt.length, m.id).toBeGreaterThan(10);
      }
    }
  });

  it("a validação recusa capa em public/ e licença NC", () => {
    const base = studyModules[0]!;
    const credit = { author: "Alguém", license: "CC BY-NC 4.0" };
    const cover = {
      kind: "imagem",
      src: "/api/resumos/modulo-x.webp",
      width: 10,
      height: 10,
      alt: "Uma imagem qualquer",
    };
    expect(studyModuleSchema.safeParse({ ...base, cover: { ...cover, credit } }).success).toBe(
      false,
    );
    expect(
      studyModuleSchema.safeParse({
        ...base,
        cover: {
          ...cover,
          src: "/anatomia/capa.webp",
          credit: { author: "Alguém", license: "CC BY 4.0" },
        },
      }).success,
    ).toBe(false);
  });

  // Na anatomia, o tema da prática (úmero, fêmur…) integra a teoria do módulo
  // e vem depois dela. Na histologia e na embriologia o tema já é a teoria
  // daquele tecido ou daquela semana: não há o que ordenar.
  it("na anatomia, os temas da prova prática vêm depois da teoria do módulo", () => {
    const practice = new Set(
      studyTopics.filter((t) => t.practiceTopic && !t.questionAxes.length).map((t) => t.slug),
    );
    for (const m of studyModules.filter((x) => x.area === "Anatomia")) {
      const slugs = m.topics.map(slugOf);
      const firstPractice = slugs.findIndex((s) => practice.has(s));
      if (firstPractice < 0) continue;
      const theoryAfter = slugs.slice(firstPractice).some((s) => !practice.has(s));
      expect(theoryAfter, m.id).toBe(false);
    }
  });
});

describe("os módulos e o plano de ensino", () => {
  it("toda matéria com plano de ensino tem módulos", () => {
    const withModules = new Set(studyModules.map((m) => m.disciplineId));
    const missing = disciplines.filter((d) => d.syllabus.length && !withModules.has(d.id));
    expect(missing.map((d) => d.id)).toEqual([]);
  });

  it("o plano de ensino citado por um módulo existe, com o texto exato", () => {
    for (const m of studyModules) {
      const items = new Set(
        disciplines.find((d) => d.id === m.disciplineId)?.syllabus.flatMap((u) => u.items) ?? [],
      );
      for (const item of m.syllabus ?? []) expect(items.has(item), `${m.id}: ${item}`).toBe(true);
    }
  });

  it("todo item do plano de ensino cai em algum módulo", () => {
    const covered = new Set(
      studyModules.flatMap((m) => (m.syllabus ?? []).map((i) => `${m.disciplineId}|${i}`)),
    );
    const missing = disciplines.flatMap((d) =>
      d.syllabus
        .flatMap((u) => u.items)
        .filter((i) => !covered.has(`${d.id}|${i}`))
        .map((i) => `${d.id}: ${i}`),
    );
    expect(missing).toEqual([]);
  });

  it("um módulo só de previstos diz de onde vem (plano de ensino)", () => {
    for (const m of studyModules.filter((x) => x.topics.every((e) => !existing(e)))) {
      expect(m.syllabus?.length ?? 0, m.id).toBeGreaterThan(0);
    }
  });

  it("a embriologia vai da gametogênese à quarta semana", () => {
    const emb = studyModules
      .filter((m) => m.area === "Embriologia")
      .sort((a, b) => a.order - b.order);
    expect(emb[0]?.topics.map(slugOf)).toEqual([
      "embriologia-gametogenese",
      "embriologia-ciclo-ovariano",
      "embriologia-ovario",
    ]);
    expect(emb.at(-1)?.title).toBe("Quarta semana");
  });
});

describe("os músculos dentro dos módulos", () => {
  it("cada tópico de músculos traz ação, inervação, território dos nervos e movimentos", () => {
    for (const axis of Object.keys(MUSCLE_PLANS)) {
      const topic = studyTopics.find((t) => t.slug === `anatomia-${axis}`);
      expect(topic, axis).toBeDefined();
      const titles = topic!.summary.flatMap((b) =>
        b.type === "secao" || b.type === "subsecao" ? [b.title] : [],
      );
      expect(titles, axis).toContain("Ação e inervação de cada músculo");
      expect(titles, axis).toContain("O território de cada nervo");
    }
    for (const axis of ["miologia-ms", "miologia-mi"]) {
      const topic = studyTopics.find((t) => t.slug === `anatomia-${axis}`)!;
      expect(
        topic.summary.some((b) => b.type === "secao" && b.title === "Os movimentos da região"),
        axis,
      ).toBe(true);
    }
  });

  it("todo músculo das tabelas tem ficha e a inervação acha o nervo", () => {
    for (const [axis, plan] of Object.entries(MUSCLE_PLANS)) {
      const muscles = plan.groups.flatMap(groupMuscles);
      expect(muscles.length, axis).toBeGreaterThan(0);
      const orphan = muscles.filter((m) => !nervesOfInnervation(m.ficha!.innervation).length);
      expect(
        orphan.map((m) => m.id),
        axis,
      ).toEqual([]);
    }
  });

  it("o membro superior traz todos os músculos do ombro, do braço, do antebraço e da mão", () => {
    const topic = studyTopics.find((t) => t.slug === "anatomia-miologia-ms")!;
    const rows = topic.summary.flatMap((b) =>
      b.type === "tabela" && b.head[0] === "Músculo" ? b.rows : [],
    );
    expect(rows.length).toBeGreaterThanOrEqual(45);
    expect(rows.some((r) => r[0]?.includes("musculo:deltoide"))).toBe(true);
  });
});

describe("os módulos (repository)", () => {
  it("numeram os tópicos por módulo: 1.1, 1.2…", () => {
    const m = getModule("anatomia-ossos-articulacoes-geral");
    expect(m?.order).toBe(2);
    expect(m?.topics.map((t) => t.number)).toEqual(["2.1", "2.2", "2.3"]);
    expect(m?.leftover).toBe(false);
  });

  it('não há módulo "Outros" hoje', () => {
    expect(
      getModules()
        .filter((m) => m.leftover)
        .map((m) => m.id),
    ).toEqual([]);
  });

  it("agrupam por área na ordem: Anatomia, Histologia, Embriologia, Parasitologia", () => {
    const tracks = getModuleTracks("mac-1");
    expect(tracks.map((t) => t.name)).toEqual([
      "Anatomia",
      "Histologia",
      "Embriologia",
      "Parasitologia",
    ]);
    for (const t of tracks) {
      expect(t.modules.map((m) => m.order)).toEqual(t.modules.map((_, i) => i + 1));
    }
  });

  it("acham o lugar de um tópico, com os vizinhos dentro do módulo", () => {
    const place = getTopicPlace("anatomia-articulacoes-ms");
    expect(place?.module.id).toBe("anatomia-membro-superior-esqueleto");
    expect(place?.number).toBe("8.2");
    expect(place?.prev?.slug).toBe("anatomia-esqueleto-ms");
    expect(place?.next?.slug).toBe("anatomia-umero");
    expect(place?.next?.practice).toBe(true);

    const first = getTopicPlace("anatomia-referenciais");
    expect(first?.prev).toBeNull();
    expect(first?.next).toBeNull();
    expect(getTopicPlace("nao-existe")).toBeNull();
  });

  it("todo tópico tem lugar", () => {
    for (const t of studyTopics) expect(getTopicPlace(t.slug), t.slug).not.toBeNull();
  });

  it("um previsto aparece numerado, sem página, e o anterior/próximo o pula", () => {
    const m = getModule("embriologia-gametogenese");
    expect(m?.topics.map((t) => [t.number, t.planned])).toEqual([
      ["1.1", true],
      ["1.2", true],
      ["1.3", false],
    ]);
    const place = getTopicPlace("embriologia-ovario");
    expect(place?.number).toBe("1.3");
    expect(place?.prev).toBeNull();
    expect(getTopicPlace("embriologia-gametogenese")).toBeNull();
  });

  it("só os módulos de anatomia, histologia e embriologia de MAC I fecham com estação", () => {
    const withStation = getModules().filter((m) => m.station);
    expect(new Set(withStation.map((m) => `${m.disciplineId}/${m.area}`))).toEqual(
      new Set(["mac-1/Anatomia", "mac-1/Histologia", "mac-1/Embriologia"]),
    );
    expect(getModules("ha-1").some((m) => m.station)).toBe(false);
  });

  it("o endereço do módulo abre a matéria e o painel", () => {
    expect(moduleHref({ id: "ic-etica", disciplineId: "ic-1" })).toBe(
      "/topicos?materia=ic-1#m-ic-etica",
    );
  });

  it("os créditos das capas saem sem repetição", () => {
    const credits = moduleCredits("mac-1");
    const keys = credits.map((c) => `${c.author}|${c.license}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(credits.length).toBeGreaterThan(0);
  });
});
