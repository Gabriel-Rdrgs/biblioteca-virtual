/**
 * Conferir a resposta digitada no flashcard.
 *
 * Sem acento, sem maiúscula, sem pontuação e sem artigo no começo: "o
 * músculo Masseter" e "musculo masseter" são a mesma resposta. Um erro de
 * letra a cada seis letras do gabarito (no mínimo um) ainda é "quase":
 * "maseter" passa; "masetter" (ss por tt) são dois erros em oito letras e já é
 * "errado", como "temporal". A régua não é mais larga de propósito: nomes de
 * estruturas diferentes ficam a duas ou três letras um do outro (perineuro ×
 * epineuro, corno anterior × corno posterior).
 *
 * Puro, para o teste não precisar de tela.
 */

import type { Grade } from "./flashcard-review";

export type Verdict = "certo" | "quase" | "errado";

export function normalizeAnswer(text: string): string {
  return text
    .normalize("NFD")
    .split("")
    .filter((c) => c.charCodeAt(0) < 0x300 || c.charCodeAt(0) > 0x36f)
    .join("")
    .toLowerCase()
    .replace(/\*\*/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/^(o|a|os|as|um|uma) /, "")
    .trim();
}

/** Distância de edição (inserir, apagar, trocar uma letra). */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min((prev[j] ?? 0) + 1, (row[j - 1] ?? 0) + 1, (prev[j - 1] ?? 0) + cost);
    }
    prev = row;
  }
  return prev[b.length] ?? Math.max(a.length, b.length);
}

/**
 * Pares que a régua aceitaria como "quase", mas que são coisas diferentes no
 * mesmo baralho: o "quase" ensinaria errado. Saíram da auditoria dos
 * gabaritos reais de 08/12/2026 (os outros pares encontrados são grafias da
 * mesma estrutura ou nunca se cruzam; estão listados em
 * tests/typed-answer.test.ts). Já normalizados, como `normalizeAnswer` devolve.
 */
export const FORBIDDEN_NEAR_PAIRS: readonly (readonly [string, string])[] = [
  ["macrocefalia", "microcefalia"],
  ["cervicais anteriores", "cervicais posteriores"],
  // Movimentos antagônicos do baralho de referenciais: o "quase" trocaria o sentido.
  ["eversao do pe", "inversao do pe"],
  ["flexao da cabeca e do pescoco", "extensao da cabeca e do pescoco"],
  // Acidentes vizinhos do baralho de osteologia: estruturas diferentes do mesmo osso.
  ["trocanter maior", "trocanter menor"],
];

/** Se os dois textos (já normalizados) formam um par proibido, em qualquer ordem. */
export function isForbiddenNearPair(a: string, b: string): boolean {
  return FORBIDDEN_NEAR_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

/**
 * Compara com a resposta esperada. Aceita alternativas separadas por "/" ou
 * " ou " no gabarito ("Ulna / cúbito"). Um par proibido nunca é "quase".
 */
export function checkAnswer(typed: string, expected: string): Verdict {
  const t = normalizeAnswer(typed);
  if (!t) return "errado";
  const options = expected
    .split(/\s*\/\s*|\s+ou\s+|;/)
    .map(normalizeAnswer)
    .filter(Boolean);
  let best: Verdict = "errado";
  for (const option of options) {
    if (t === option) return "certo";
    const allowed = Math.max(1, Math.floor(option.length / 6));
    if (editDistance(t, option) <= allowed && !isForbiddenNearPair(t, option)) best = "quase";
  }
  return best;
}

/** A nota que o veredito sugere: certo = sei; quase com erro de letra = quase. */
export function suggestedGrade(verdict: Verdict): Grade {
  return verdict === "certo" ? "sei" : verdict === "quase" ? "quase" : "errei";
}

/**
 * A resposta curta de um cartão, quando existe — digitar um parágrafo não
 * é treino, é ditado. Até 60 caracteres e uma linha.
 */
export function shortAnswerOf(back: string): string | null {
  const clean = back.replace(/\*\*/g, "").trim();
  if (!clean || clean.length > 60 || clean.includes("\n")) return null;
  return clean;
}
