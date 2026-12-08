import { describe, expect, it } from "vitest";
import {
  checkAnswer,
  editDistance,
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
