import { describe, expect, it } from "vitest";
import { studyModules } from "@/lib/data/modulos";
import { studyTopics } from "@/lib/data/topicos";
import { studyModuleSchema } from "@/lib/domain/module-schema";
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

describe("os módulos (dados)", () => {
  it("todo tópico pertence a exatamente um módulo", () => {
    const count = new Map<string, number>();
    for (const m of studyModules)
      for (const slug of m.topics) count.set(slug, (count.get(slug) ?? 0) + 1);
    const missing = studyTopics.filter((t) => !count.has(t.slug)).map((t) => t.slug);
    const repeated = [...count].filter(([, n]) => n > 1).map(([slug]) => slug);
    expect(missing, 'tópicos sem módulo (cairiam em "Outros")').toEqual([]);
    expect(repeated, "tópicos em mais de um módulo").toEqual([]);
  });

  it("nenhum módulo lista um slug desconhecido", () => {
    const known = new Set(studyTopics.map((t) => t.slug));
    const unknown = studyModules.flatMap((m) =>
      m.topics.filter((s) => !known.has(s)).map((s) => `${m.id}: ${s}`),
    );
    expect(unknown).toEqual([]);
  });

  it("o tópico é da mesma matéria e área do módulo", () => {
    const bySlug = new Map(studyTopics.map((t) => [t.slug, t]));
    for (const m of studyModules) {
      for (const slug of m.topics) {
        const t = bySlug.get(slug);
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
      const firstPractice = m.topics.findIndex((s) => practice.has(s));
      if (firstPractice < 0) continue;
      const theoryAfter = m.topics.slice(firstPractice).some((s) => !practice.has(s));
      expect(theoryAfter, m.id).toBe(false);
    }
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
