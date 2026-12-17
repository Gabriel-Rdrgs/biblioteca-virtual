import { describe, expect, it } from "vitest";
import { books } from "@/lib/data/books";
import { seedDecks } from "@/lib/data/flashcards";
import { bankQuestions } from "@/lib/data/questions";
import { iescgArea, iescgQuestions } from "@/lib/data/questions/iescg-1";
import { susApsHistoriaPoliticas } from "@/lib/data/topicos/aulas/sus-aps-historia-politicas-saude";
import { susApsReformaSanitaria } from "@/lib/data/topicos/aulas/sus-aps-reforma-sanitaria";
import { susApsPrincipiosDiretrizes } from "@/lib/data/topicos/aulas/sus-aps-principios-diretrizes-sus";
import { susApsOrganizacaoGestao } from "@/lib/data/topicos/aulas/sus-aps-organizacao-gestao-controle-social";
import { susApsApsHistoriaPnab } from "@/lib/data/topicos/aulas/sus-aps-aps-historia-pnab";
import { susApsEstrategiaSaudeFamilia } from "@/lib/data/topicos/aulas/sus-aps-estrategia-saude-familia";
import { susApsDesigualdadesDeterminantes } from "@/lib/data/topicos/aulas/sus-aps-desigualdades-determinantes";
import { susApsSaudePopulacaoNegra } from "@/lib/data/topicos/aulas/sus-aps-saude-populacao-negra";
import { susApsSaudeIndigena } from "@/lib/data/topicos/aulas/sus-aps-saude-indigena";
import { susApsPopulacoesCampoFlorestaAguas } from "@/lib/data/topicos/aulas/sus-aps-populacoes-campo-floresta-aguas";
import { susApsPessoaComDeficiencia } from "@/lib/data/topicos/aulas/sus-aps-pessoa-com-deficiencia";
import { susApsSaudeTrabalhador } from "@/lib/data/topicos/aulas/sus-aps-saude-trabalhador";
import { susApsPromocaoDaSaude } from "@/lib/data/topicos/aulas/sus-aps-promocao-da-saude";
import { susApsEducacaoEmSaude } from "@/lib/data/topicos/aulas/sus-aps-educacao-em-saude";
import { susApsVisitaDomiciliarAcs } from "@/lib/data/topicos/aulas/sus-aps-visita-domiciliar-acs";
import { susApsAbordagemFamiliarComunitaria } from "@/lib/data/topicos/aulas/sus-aps-abordagem-familiar-comunitaria";
import { susApsSaudePlanetaria } from "@/lib/data/topicos/aulas/sus-aps-saude-planetaria";
import { lessonCoverage } from "@/lib/domain/lesson-coverage";
import { BOOK_SHORT } from "@/lib/domain/provenance";
import { provenanceSchema } from "@/lib/domain/provenance-schema";
import type { Lesson } from "@/lib/domain/topic-types";
import { getTopic } from "@/lib/repository/topics";

/**
 * IESCG I (SUS e atenção primária): cada eixo pronto tem aula com pelo menos
 * quatro esquemas próprios, fontes que são normas abertas citadas pelo
 * dispositivo, 10 objetivas com a dificuldade distribuída, as discursivas combinadas e um
 * baralho de 20 a 30 cartões que o tópico acha pelo eixo.
 */

interface Caso {
  readonly nome: string;
  readonly lesson: Lesson;
  readonly deck: string;
  readonly discursivas: number;
  /**
   * A escala de dificuldade das questões do eixo. "1-3" é a antiga (T1 a T3,
   * 1:3, 2:4, 3:3), que outro trabalho vai reclassificar; "1-5" é a escala
   * de cinco níveis por rubrica, que vale para os eixos novos.
   */
  readonly escala?: "1-3" | "1-5";
  /** Eixo central (SUS, PNAB, ESF, ACS): exige ao menos uma Muito difícil. */
  readonly central?: boolean;
}

const CASOS: readonly Caso[] = [
  {
    nome: "História das políticas de saúde",
    lesson: susApsHistoriaPoliticas,
    deck: "iescg-historia-politicas-saude",
    discursivas: 2,
  },
  {
    nome: "Reforma Sanitária",
    lesson: susApsReformaSanitaria,
    deck: "iescg-reforma-sanitaria",
    discursivas: 2,
  },
  {
    nome: "Princípios e diretrizes do SUS",
    lesson: susApsPrincipiosDiretrizes,
    deck: "iescg-principios-diretrizes-sus",
    discursivas: 3,
  },
  {
    nome: "Organização, gestão e controle social",
    lesson: susApsOrganizacaoGestao,
    deck: "iescg-organizacao-gestao-controle-social",
    discursivas: 3,
  },
  {
    nome: "História da APS e PNAB",
    lesson: susApsApsHistoriaPnab,
    deck: "iescg-aps-historia-pnab",
    discursivas: 3,
  },
  {
    nome: "Estratégia Saúde da Família",
    lesson: susApsEstrategiaSaudeFamilia,
    deck: "iescg-estrategia-saude-familia",
    discursivas: 3,
  },
  {
    nome: "Desigualdades e determinantes",
    lesson: susApsDesigualdadesDeterminantes,
    deck: "iescg-desigualdades-determinantes",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Saúde da população negra",
    lesson: susApsSaudePopulacaoNegra,
    deck: "iescg-saude-populacao-negra",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Saúde indígena",
    lesson: susApsSaudeIndigena,
    deck: "iescg-saude-indigena",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Campo, floresta e águas",
    lesson: susApsPopulacoesCampoFlorestaAguas,
    deck: "iescg-populacoes-campo-floresta-aguas",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Pessoa com deficiência",
    lesson: susApsPessoaComDeficiencia,
    deck: "iescg-pessoa-com-deficiencia",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Saúde do trabalhador",
    lesson: susApsSaudeTrabalhador,
    deck: "iescg-saude-trabalhador",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Promoção da saúde",
    lesson: susApsPromocaoDaSaude,
    deck: "iescg-promocao-da-saude",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Educação em saúde",
    lesson: susApsEducacaoEmSaude,
    deck: "iescg-educacao-em-saude",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Visita domiciliar e ACS",
    lesson: susApsVisitaDomiciliarAcs,
    deck: "iescg-visita-domiciliar-acs",
    discursivas: 3,
    escala: "1-5",
    central: true,
  },
  {
    nome: "Abordagem familiar e comunitária",
    lesson: susApsAbordagemFamiliarComunitaria,
    deck: "iescg-abordagem-familiar-comunitaria",
    discursivas: 2,
    escala: "1-5",
  },
  {
    nome: "Saúde planetária",
    lesson: susApsSaudePlanetaria,
    deck: "iescg-saude-planetaria",
    discursivas: 2,
    escala: "1-5",
  },
];

const byId = new Map(books.map((b) => [b.id, b]));

for (const caso of CASOS) {
  const { lesson } = caso;
  const axis = lesson.axisId;
  const qs = iescgQuestions.filter((q) => q.axisId === axis);

  describe(`IESCG I · ${caso.nome}`, () => {
    it("o eixo existe na área e a aula está pendente de revisão", () => {
      expect(iescgArea.axes.map((a) => a.id)).toContain(axis);
      expect(lesson.reviewStatus).toBe("pendente");
    });

    it("a aula tem ao menos quatro esquemas e oito perguntas", () => {
      expect(lessonCoverage(lesson.blocks).schemas).toBeGreaterThanOrEqual(4);
      const items = lesson.blocks.flatMap((b) => (b.type === "perguntas" ? b.items : []));
      expect(items.length).toBeGreaterThanOrEqual(8);
      expect(lesson.blocks.some((b) => b.type === "caderno")).toBe(true);
    });

    it("toda fonte é um documento aberto do catálogo, citado pelo dispositivo", () => {
      for (const [key, p] of Object.entries(lesson.sources)) {
        expect(provenanceSchema.safeParse(p).success, key).toBe(true);
        const book = byId.get(p.book);
        expect(book?.accessType, key).toBe("public");
        expect(book?.externalUrl, key).toMatch(/^https:\/\//);
        expect(book?.provenance.reviewNote, key).toMatch(/\d{2}\/\d{2}\/20\d{2}|lid[oa]/);
        expect(BOOK_SHORT[p.book], key).toBeTruthy();
        expect(p.locator, key).toBeTruthy();
        expect(p.page, key).toBeUndefined();
      }
    });

    it("10 objetivas, quatro opções distintas, gabarito variado e dificuldade distribuída", () => {
      const objs = qs.filter((q) => q.kind === "objetiva");
      expect(objs).toHaveLength(10);
      if ((caso.escala ?? "1-3") === "1-3") {
        expect([1, 2, 3].map((d) => objs.filter((q) => q.difficulty === d).length)).toEqual([
          3, 4, 3,
        ]);
      } else {
        // Escala de 5 níveis: vale para todas as questões do eixo, objetivas e discursivas.
        const n = (d: number) => qs.filter((q) => q.difficulty === d).length;
        for (const q of qs) expect([1, 2, 3, 4, 5], q.id).toContain(q.difficulty);
        expect(n(1) + n(2), "ao menos 1 Muito fácil ou Fácil").toBeGreaterThanOrEqual(1);
        expect(n(3), "ao menos 3 de nível Média").toBeGreaterThanOrEqual(3);
        expect(n(4), "ao menos 2 Difíceis").toBeGreaterThanOrEqual(2);
        if (caso.central)
          expect(n(5), "eixo central: ao menos 1 Muito difícil").toBeGreaterThanOrEqual(1);
        for (const d of [1, 2, 3, 4, 5])
          expect(n(d) / qs.length, `nível ${d} acima de 60%`).toBeLessThanOrEqual(0.6);
      }
      for (const q of objs) {
        if (q.kind !== "objetiva") continue;
        expect(new Set(Object.values(q.options)).size, q.id).toBe(4);
        expect(q.explanation.length, q.id).toBeGreaterThan(80);
      }
      const letters = new Set(objs.map((q) => (q.kind === "objetiva" ? q.answer : "")));
      expect([...letters].sort()).toEqual(["a", "b", "c", "d"]);
    });

    it("questões pendentes, com fonte válida e no banco", () => {
      for (const q of qs) {
        expect(q.reviewStatus, q.id).toBe("pendente");
        expect(q.provenance?.length, q.id).toBeGreaterThan(0);
        for (const p of q.provenance ?? []) {
          expect(provenanceSchema.safeParse(p).success, q.id).toBe(true);
          expect(byId.has(p.book), q.id).toBe(true);
        }
        expect(bankQuestions, q.id).toContain(q);
      }
    });

    it("discursivas com os pontos somando o valor e o esperado por ideia", () => {
      const disc = qs.filter((q) => q.kind === "discursiva");
      expect(disc).toHaveLength(caso.discursivas);
      for (const q of disc) {
        if (q.kind !== "discursiva") continue;
        expect(q.items.reduce((s, i) => s + i.points, 0)).toBeCloseTo(q.points);
        for (const item of q.items) expect(item.expected.length).toBeGreaterThan(1);
      }
    });

    it("o baralho tem de 20 a 30 cartões do eixo, e o tópico o acha", () => {
      const deck = seedDecks.find((d) => d.slug === caso.deck);
      expect(deck).toBeDefined();
      expect(deck!.cards.length).toBeGreaterThanOrEqual(20);
      expect(deck!.cards.length).toBeLessThanOrEqual(30);
      for (const c of deck!.cards) {
        expect(c.kind).toBe("texto");
        if (c.kind === "texto") expect(c.axisId).toBe(axis);
      }
      const topic = getTopic(`sus-aps-${axis}`);
      expect(topic?.decks[0]).toBe(deck!.id);
      expect(topic?.questionAxes).toEqual([{ areaId: "sus-aps", axisId: axis }]);
      expect(topic?.disciplineId).toBe("iescg-1");
      expect(topic?.area).toBe("IESCG");
    });
  });
}

it("os ids das questões de IESCG I não se repetem", () => {
  const ids = iescgQuestions.map((q) => q.id);
  expect(new Set(ids).size).toBe(ids.length);
});
