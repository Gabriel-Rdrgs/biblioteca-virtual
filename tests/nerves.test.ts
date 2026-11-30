import { describe, expect, it } from "vitest";
import { books } from "@/lib/data/books";
import { anatomyData, musclesOfNerveId, nerveIndex } from "@/lib/data/anatomia";
import { getNerve, nerves, nervesOfInnervation } from "@/lib/data/anatomia/nervos";
import { getTopic } from "@/lib/repository/topics";
import { resolveLink } from "@/lib/topic-links";
import { nerveSchema } from "@/lib/domain/nerve-schema";
import {
  aliasTable,
  buildNerveIndex,
  foldText,
  hasClinicalCard,
  musclesOfNerve,
  nervesInText,
} from "@/lib/domain/nerves";

/**
 * PR 2 — os nervos como entidade. Os músculos de cada nervo saem das fichas
 * dos músculos; o texto clínico só existe com fonte e estado de revisão.
 */

const muscleIds = (id: string) => musclesOfNerveId(id).map((m) => m.id);

describe("os dados dos nervos", () => {
  it("todo nervo está no formato, com id único", () => {
    for (const n of nerves) {
      const parsed = nerveSchema.safeParse(n);
      expect(
        parsed.success,
        `${n.id}: ${parsed.success ? "" : parsed.error.issues[0]?.message}`,
      ).toBe(true);
    }
    const ids = nerves.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("os pais existem e não há ciclo", () => {
    for (const n of nerves) {
      const seen = new Set<string>([n.id]);
      let parent = n.parent;
      while (parent) {
        expect(getNerve(parent), `${n.id} → ${parent}`).toBeDefined();
        expect(seen.has(parent), `ciclo em ${n.id}`).toBe(false);
        seen.add(parent);
        parent = getNerve(parent)?.parent;
      }
    }
  });

  it("os alvos dos aliases são nervos que existem, e nenhum alias se repete", () => {
    const seen = new Set<string>();
    for (const n of nerves) {
      for (const alias of n.aliases) {
        expect(seen.has(alias), `alias repetido: ${alias}`).toBe(false);
        seen.add(alias);
        expect(alias, `${n.id}: alias com acento ou maiúscula`).toBe(foldText(alias));
      }
      for (const targets of Object.values(n.aliasTargets ?? {})) {
        for (const id of targets) expect(getNerve(id), `${n.id} → ${id}`).toBeDefined();
      }
    }
  });

  it("o texto clínico tem fonte no catálogo e está marcado para revisão", () => {
    const bookIds = new Set(books.map((b) => b.id));
    const clinical = nerves.filter(hasClinicalCard);
    expect(clinical.length).toBeGreaterThanOrEqual(20);
    for (const n of clinical) {
      expect(n.provenance?.length, n.id).toBeGreaterThan(0);
      expect(n.reviewStatus, n.id).toBe("pendente");
      const sources = [...(n.provenance ?? []), ...(n.injuries ?? []).flatMap((i) => i.provenance)];
      for (const p of sources) {
        expect(bookIds.has(p.book), `${n.id}: ${p.book}`).toBe(true);
        expect(p.page, `${n.id}: sem página`).toBeGreaterThan(0);
      }
    }
  });
});

describe("do texto de inervação ao nervo", () => {
  const table = aliasTable(nerves);

  it("o trecho mais longo vence: o ramo não puxa o nervo-pai", () => {
    expect(
      nervesInText(
        "Nervo interósseo posterior, continuação do ramo profundo do nervo radial (C7, C8).",
        table,
      ),
    ).toEqual(["interosseo-posterior"]);
    expect(
      nervesInText("Nervo interósseo anterior, ramo do nervo mediano (C8, T1).", table),
    ).toEqual(["interosseo-anterior"]);
  });

  it("uma frase pode valer por dois nervos, e um músculo pode ter dois nervos", () => {
    expect(
      nervesInText("Nervos peitorais lateral e medial: parte clavicular (C5, C6)", table),
    ).toEqual(["peitoral-lateral", "peitoral-medial"]);
    expect(nerveIndex.byMuscle.get("flexor-profundo-dos-dedos")).toEqual([
      "interosseo-anterior",
      "ulnar",
    ]);
  });

  it("inervação só sensitiva não vira motora", () => {
    // ECM: acessório motor; o plexo cervical leva dor e propriocepção.
    expect(nerveIndex.byMuscle.get("esternocleidomastoideo")).toEqual(["acessorio"]);
    expect(nerveIndex.byMuscle.get("trapezio")).toEqual(["acessorio"]);
  });

  it("acento e maiúscula não importam", () => {
    expect(nervesInText("NERVO MUSCULOCUTANEO (C5, C6)", table)).toEqual(["musculocutaneo"]);
  });
});

describe("o índice nervo ↔ músculo", () => {
  it("todo músculo com ficha tem nervo (a auditoria não deixa passar)", () => {
    const withCard = anatomyData.structures.filter((s) => s.ficha).length;
    expect(nerveIndex.unmapped).toEqual([]);
    expect(nerveIndex.byMuscle.size).toBe(withCard);
  });

  it("todo nervo inerva algum músculo do atlas", () => {
    for (const n of nerves) expect(muscleIds(n.id).length, n.id).toBeGreaterThan(0);
  });

  it("os clássicos batem com o livro", () => {
    expect(muscleIds("musculocutaneo").sort()).toEqual([
      "biceps-braquial",
      "braquial",
      "coracobraquial",
    ]);
    expect(muscleIds("axilar").sort()).toEqual(["deltoide", "redondo-menor"]);
    expect(muscleIds("gluteo-superior").sort()).toEqual([
      "gluteo-medio",
      "gluteo-minimo",
      "tensor-da-fascia-lata",
    ]);
    expect(muscleIds("fibular-superficial").sort()).toEqual(["fibular-curto", "fibular-longo"]);
    expect(muscleIds("toracico-longo")).toEqual(["serratil-anterior"]);
  });

  it("o nervo conta os músculos dos seus ramos", () => {
    // Extensor dos dedos: interósseo posterior, ramo do radial.
    expect(nerveIndex.direct.get("radial")).not.toContain("extensor-dos-dedos");
    expect(muscleIds("radial")).toContain("extensor-dos-dedos");
    // Fibular comum → profundo e superficial; isquiático → tibial e fibular comum.
    expect(muscleIds("fibular-comum")).toEqual(
      expect.arrayContaining(["tibial-anterior", "fibular-longo"]),
    );
    expect(muscleIds("isquiatico")).toEqual(
      expect.arrayContaining(["semitendineo", "gastrocnemio", "tibial-anterior"]),
    );
  });

  it("um músculo novo no atlas entra no seu nervo sozinho", () => {
    const index = buildNerveIndex(
      [{ id: "musculo-novo", ficha: { innervation: "Nervo ulnar (C8, T1)." } }],
      nerves,
    );
    expect(musclesOfNerve(index, "ulnar")).toEqual(["musculo-novo"]);
  });
});

describe("os nervos no resto do atlas", () => {
  it("a ficha do músculo acha o nervo pelo texto de inervação", () => {
    expect(nervesOfInnervation("Nervo axilar (C5, C6).")).toEqual([
      { id: "axilar", name: "Nervo axilar" },
    ]);
  });

  it("os tópicos de nervos dos membros levam às fichas dos nervos", () => {
    for (const [slug, nerve] of [
      ["anatomia-plexo-braquial-nervos-ms", "radial"],
      ["anatomia-nervos-mi-plexo-lombossacral", "fibular-comum"],
      ["anatomia-radial", "radial"],
    ] as const) {
      const topic = getTopic(slug);
      expect(topic, slug).toBeDefined();
      const link = topic!.links.find((l) => l.kind === "nervo" && l.nerveId === nerve);
      expect(link, `${slug} → ${nerve}`).toBeDefined();
      expect(resolveLink(link!)?.href).toBe(`/anatomia/nervo/${nerve}`);
    }
  });

  it("uma ligação para um nervo que não existe não vira link quebrado", () => {
    expect(resolveLink({ kind: "nervo", nerveId: "nervo-que-nao-existe" })).toBeNull();
  });
});
