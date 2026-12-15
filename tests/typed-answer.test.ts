import { describe, expect, it } from "vitest";
import { seedDecks } from "@/lib/data/flashcards";
import { histologySlides } from "@/lib/data/histologia";
import { structureAnswer } from "@/lib/domain/histology";
import {
  checkAnswer,
  editDistance,
  FORBIDDEN_NEAR_PAIRS,
  isForbiddenNearPair,
  normalizeAnswer,
  shortAnswerOf,
  suggestedGrade,
} from "@/lib/domain/typed-answer";

describe("Resposta digitada: o que a normalização apaga", () => {
  it("tira o acento e a cedilha, sem trocar a letra", () => {
    expect(normalizeAnswer("Perimísio")).toBe("perimisio");
    expect(normalizeAnswer("Cabeça")).toBe("cabeca");
    expect(normalizeAnswer("Ângulo")).toBe("angulo");
    expect(normalizeAnswer("Não é")).toBe("nao e");
  });

  it("ignora maiúscula e o negrito do gabarito", () => {
    expect(normalizeAnswer("**Forame Oval**")).toBe("forame oval");
    expect(normalizeAnswer("MASSETER")).toBe(normalizeAnswer("masseter"));
  });

  it("descarta o parêntese explicativo — no que o aluno digita e no gabarito", () => {
    expect(normalizeAnswer("Núcleo (em perfil)")).toBe("nucleo");
    expect(checkAnswer("forame oval", "Forame oval (mandibular)")).toBe("certo");
  });

  it("tira o artigo do começo uma vez só, nunca do meio nem de dentro da palavra", () => {
    expect(normalizeAnswer("um musculo")).toBe("musculo");
    expect(normalizeAnswer("O músculo masseter")).toBe("musculo masseter");
    expect(normalizeAnswer("os ossos do carpo")).toBe("ossos do carpo");
    expect(normalizeAnswer("óssea")).toBe("ossea");
  });

  it("troca hífen e barra por espaço, e junta espaço repetido", () => {
    expect(normalizeAnswer("bíceps-femoral")).toBe("biceps femoral");
    expect(normalizeAnswer("ulna/cúbito")).toBe("ulna cubito");
    expect(normalizeAnswer("núcleo    periférico")).toBe("nucleo periferico");
  });

  it("resposta só de espaço, ponto ou asterisco vira vazio", () => {
    expect([
      normalizeAnswer("   "),
      normalizeAnswer("..."),
      normalizeAnswer("**"),
      normalizeAnswer(""),
    ]).toEqual(["", "", "", ""]);
  });

  it("rodar duas vezes dá o mesmo resultado", () => {
    const once = normalizeAnswer("O Músculo  Masseter (direito).");
    expect(normalizeAnswer(once)).toBe(once);
  });
});

describe("Resposta digitada: o veredito", () => {
  it("o texto certo, mesmo escrito de outro jeito, é certo", () => {
    expect(checkAnswer("CABEÇA", "cabeça")).toBe("certo");
    expect(checkAnswer("um musculo masseter", "Músculo masseter")).toBe("certo");
    expect(checkAnswer("nucleo   periferico", "Núcleo periférico")).toBe("certo");
  });

  it("resposta vazia — ou só o artigo — é errado", () => {
    expect(checkAnswer("", "Masseter")).toBe("errado");
    expect(checkAnswer("   ", "Masseter")).toBe("errado");
    expect(checkAnswer("...", "Masseter")).toBe("errado");
    expect(checkAnswer("O", "Osso")).toBe("errado");
  });

  it("gabarito vazio nunca dá certo, para não aprovar tudo", () => {
    expect(checkAnswer("masseter", "")).toBe("errado");
    expect(checkAnswer("", "")).toBe("errado");
  });

  it("uma letra a menos é quase; duas a menos é errado", () => {
    expect(checkAnswer("uln", "Ulna")).toBe("quase");
    expect(checkAnswer("ul", "Ulna")).toBe("errado");
    expect(checkAnswer("massa", "Masseter")).toBe("errado");
  });

  it("um espaço no lugar da letra conta como erro de uma letra", () => {
    expect(checkAnswer("c 1", "C1")).toBe("quase");
  });

  it("quanto mais longa a resposta, mais erro de letra passa", () => {
    // "nucleo periferico" tem 17 letras: perdoa floor(17 / 6) = 2.
    expect(checkAnswer("nukleo periferiko", "Núcleo periférico")).toBe("quase");
    expect(checkAnswer("nukleo periferiku", "Núcleo periférico")).toBe("errado");
  });

  it("aceita sinônimo separado por 'ou' e por ponto e vírgula", () => {
    expect(checkAnswer("peronio", "Fíbula ou perônio")).toBe("certo");
    expect(checkAnswer("vago", "Nervo vago; vago")).toBe("certo");
  });

  it("em 'masseter' uma letra a menos é quase; trocar ss por tt já é errado", () => {
    // 8 letras perdoam floor(8 / 6) = 1 erro; ss → tt custa 2 edições.
    expect(checkAnswer("maseter", "Masseter")).toBe("quase");
    expect(checkAnswer("masetter", "Masseter")).toBe("errado");
  });

  it("nomes de estruturas vizinhas não se aceitam como quase", () => {
    // Por isso a régua não é mais larga: com ceil no lugar de floor, estes pares
    // (medidos nos gabaritos reais em 08/12/2026) passariam a "quase".
    expect(checkAnswer("perineuro", "Epineuro")).toBe("errado");
    expect(checkAnswer("corno anterior", "Corno posterior")).toBe("errado");
    expect(checkAnswer("monocito", "Tenócito")).toBe("errado");
  });
});

describe("Resposta digitada: pares proibidos", () => {
  it("o outro gabarito do mesmo baralho é errado, nos dois sentidos", () => {
    expect(checkAnswer("microcefalia", "Macrocefalia")).toBe("errado");
    expect(checkAnswer("Macrocefalia", "Microcefalia")).toBe("errado");
    expect(checkAnswer("cervicais posteriores", "Cervicais anteriores")).toBe("errado");
    expect(checkAnswer("cervicais anteriores", "**Cervicais posteriores**")).toBe("errado");
    expect(checkAnswer("inversão do pé", "Eversão do pé")).toBe("errado");
    expect(checkAnswer("flexão da cabeça e do pescoço", "Extensão da cabeça e do pescoço")).toBe(
      "errado",
    );
    expect(checkAnswer("trocanter menor", "Trocanter maior")).toBe("errado");
    expect(checkAnswer("Trocânter maior", "Trocanter menor")).toBe("errado");
  });

  it("o erro de letra no próprio gabarito continua quase", () => {
    expect(checkAnswer("macrocefaia", "Macrocefalia")).toBe("quase");
    expect(checkAnswer("cervicais anteriore", "Cervicais anteriores")).toBe("quase");
  });

  it("cada par da lista está normalizado e cairia mesmo na régua", () => {
    // Um par escrito fora da normalização nunca casaria; um par longe demais
    // não precisaria estar na lista.
    for (const [a, b] of FORBIDDEN_NEAR_PAIRS) {
      expect(normalizeAnswer(a)).toBe(a);
      expect(normalizeAnswer(b)).toBe(b);
      expect(editDistance(a, b)).toBeLessThanOrEqual(Math.max(1, Math.floor(b.length / 6)));
      expect(isForbiddenNearPair(b, a)).toBe(true);
    }
  });
});

/**
 * Guarda: todo par de gabaritos reais que se aceita como "quase" tem de ter
 * sido auditado. Os pares abaixo (auditoria de 08/12/2026) são inofensivos:
 * grafias da mesma estrutura ou nomes que nunca aparecem no mesmo baralho nem
 * na mesma lâmina. A chave é o par de nomes normalizados, em ordem alfabética.
 */
const AUDITED_NEAR_PAIRS: readonly string[] = [
  "celula superficial | celulas superficiais", // bexiga × esôfago; só o plural
  "goma | soma", // baralho de pele × gânglio espinal
  "nucleo | nucleos", // músculos cardíaco, esquelético e liso; só o plural
  "papila | papula", // esôfago × baralho de pele
  "septo de conjuntivo | septos de conjuntivo", // a mesma estrutura
];

const HOW_TO_CLASSIFY = `
Par novo de gabaritos que se aceitam como "quase". Classifique e registre:
  (a) inofensivo: grafia ou sinônimo da mesma estrutura → acrescente a chave em
      AUDITED_NEAR_PAIRS (tests/typed-answer.test.ts);
  (b) perigoso: estruturas diferentes, o "quase" ensinaria errado (perineuro ×
      epineuro) → acrescente o par em FORBIDDEN_NEAR_PAIRS
      (src/lib/domain/typed-answer.ts) e um caso em "pares proibidos";
  (c) depende do contexto: os dois nunca aparecem no mesmo baralho nem na mesma
      lâmina → AUDITED_NEAR_PAIRS, com o comentário de onde cada um vem.
Pares sem registro:`;

/** Os gabaritos digitáveis, pela mesma regra das telas de treino. */
function realAnswers(): string[] {
  const answers = new Set<string>();
  for (const deck of seedDecks) {
    for (const card of deck.cards) {
      const expected =
        card.kind === "oclusao" || card.kind === "foto"
          ? card.answer
          : card.kind === "texto"
            ? shortAnswerOf(card.back)
            : null;
      if (expected) answers.add(expected);
    }
  }
  for (const slide of histologySlides) {
    for (const structure of slide.structures) answers.add(structureAnswer(structure));
  }
  return [...answers];
}

function optionsOf(expected: string): string[] {
  return expected
    .split(/\s*\/\s*|\s+ou\s+|;/)
    .map(normalizeAnswer)
    .filter(Boolean);
}

describe("Resposta digitada: guarda dos gabaritos reais", () => {
  it("todo par de gabaritos que se aceita como quase foi auditado", () => {
    const options = realAnswers().map(optionsOf);
    // Comparar todos com todos estourava o tempo do teste na suíte cheia.
    // A distância de edição nunca é menor que a diferença de tamanho, e a
    // régua aceita no máximo max(1, ⌊tamanho/6⌋) erros. Em ordem de tamanho,
    // quando a diferença passa da régua, nenhum texto mais longo serve mais.
    const flat = options
      .flatMap((texts, owner) => texts.map((text) => ({ text, owner })))
      .sort((p, q) => p.text.length - q.text.length);
    const found = new Set<string>();
    for (let i = 0; i < flat.length; i++) {
      const x = flat[i];
      if (!x) continue;
      for (let j = i + 1; j < flat.length; j++) {
        const y = flat[j];
        if (!y) continue;
        const gap = y.text.length - x.text.length;
        if (gap > Math.max(1, Math.floor(y.text.length / 6))) break;
        if (x.owner === y.owner) continue;
        // Um sinônimo em comum: é a mesma estrutura escrita de dois jeitos.
        const a = options[x.owner] ?? [];
        const b = options[y.owner] ?? [];
        if (a.some((t) => b.includes(t))) continue;
        if (checkAnswer(x.text, y.text) === "quase" || checkAnswer(y.text, x.text) === "quase") {
          found.add([x.text, y.text].sort().join(" | "));
        }
      }
    }
    const unaudited = [...found].filter((key) => !AUDITED_NEAR_PAIRS.includes(key));
    expect(unaudited, `${HOW_TO_CLASSIFY}\n  ${unaudited.join("\n  ")}\n`).toEqual([]);
  });

  it("a lista de auditados não guarda par que já não existe", () => {
    // Se um gabarito mudou e o par sumiu, a chave velha sai da lista.
    const all = new Set(realAnswers().flatMap(optionsOf));
    for (const key of AUDITED_NEAR_PAIRS) {
      const [x = "", y = ""] = key.split(" | ");
      expect(all.has(x) && all.has(y), key).toBe(true);
    }
  });
});

describe("Resposta digitada: a distância de edição", () => {
  it("palavra igual não custa nada", () => {
    expect(editDistance("masseter", "masseter")).toBe(0);
    expect(editDistance("", "")).toBe(0);
  });

  it("trocar, inserir ou apagar uma letra custa 1", () => {
    expect(editDistance("masseter", "massiter")).toBe(1);
    expect(editDistance("masseter", "massetter")).toBe(1);
    expect(editDistance("masseter", "massete")).toBe(1);
  });

  it("não depende da ordem dos argumentos", () => {
    expect(editDistance("ulna", "ulmo")).toBe(editDistance("ulmo", "ulna"));
    expect(editDistance("", "abc")).toBe(editDistance("abc", ""));
  });

  it("da palavra vazia até a inteira, a distância é o tamanho", () => {
    expect(editDistance("", "abc")).toBe(3);
    expect(editDistance("abc", "")).toBe(3);
  });
});

describe("Resposta digitada: a nota sugerida", () => {
  it("certo vira sei, quase continua quase e errado vira errei", () => {
    expect([suggestedGrade("certo"), suggestedGrade("quase"), suggestedGrade("errado")]).toEqual([
      "sei",
      "quase",
      "errei",
    ]);
  });
});

describe("Resposta digitada: o cartão que pede para digitar", () => {
  it("sessenta caracteres passam, sessenta e um não", () => {
    expect(shortAnswerOf("x".repeat(60))).toBe("x".repeat(60));
    expect(shortAnswerOf("x".repeat(61))).toBeNull();
  });

  it("o negrito sai antes da conta do limite", () => {
    expect(shortAnswerOf(`**${"x".repeat(60)}**`)).toBe("x".repeat(60));
  });

  it("o espaço das pontas some", () => {
    expect(shortAnswerOf("  Forame oval  ")).toBe("Forame oval");
  });

  it("vazio, só espaço ou só negrito não viram resposta curta", () => {
    expect([shortAnswerOf(""), shortAnswerOf("   "), shortAnswerOf("****")]).toEqual([
      null,
      null,
      null,
    ]);
  });

  it("duas linhas não viram resposta curta", () => {
    expect(shortAnswerOf("Forame oval\nramo mandibular")).toBeNull();
  });
});
