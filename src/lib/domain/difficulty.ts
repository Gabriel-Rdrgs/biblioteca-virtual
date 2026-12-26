/**
 * A escala de dificuldade das questões, em 5 níveis.
 *
 * É a dificuldade **editorial**: a estimativa de quem escreve ou revisa a
 * questão para um aluno do 1º período que estudou o conteúdo, tirada da
 * rubrica de docs/DIFICULDADE.md (cinco critérios de 0 a 2, soma de 0 a 10).
 * Não é a taxa de acerto real: essa fica no aparelho de cada aluno e, no
 * futuro, pode ser cruzada com este nível para recalibrar a rubrica.
 *
 * O módulo não importa nada de `@/lib/data`, para servir a telas, testes e
 * scripts sem carregar o banco.
 */

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export interface DifficultyInfo {
  readonly id: DifficultyLevel;
  /** O rótulo completo, como aparece no selo ("Muito fácil"). */
  readonly label: string;
  /** O rótulo curto, para o celular ("M. fácil"). */
  readonly short: string;
  /** Uma linha que diz o que o nível significa. */
  readonly description: string;
}

/** Os cinco níveis, do mais fácil ao mais difícil (a ordem importa). */
export const DIFFICULTY_LEVELS: readonly DifficultyInfo[] = [
  {
    id: 1,
    label: "Muito fácil",
    short: "M. fácil",
    description: "Lembrar um fato central, em pergunta direta e com distratores óbvios.",
  },
  {
    id: 2,
    label: "Fácil",
    short: "Fácil",
    description: "Reconhecer ou explicar um conceito do núcleo do eixo, em um ou dois passos.",
  },
  {
    id: 3,
    label: "Média",
    short: "Média",
    description:
      "Compreender e diferenciar, ou aplicar a um caso simples com distratores plausíveis.",
  },
  {
    id: 4,
    label: "Difícil",
    short: "Difícil",
    description:
      "Aplicar a um caso, encadear vários passos ou integrar áreas, com distratores próximos.",
  },
  {
    id: 5,
    label: "Muito difícil",
    short: "M. difícil",
    description:
      "Caso com dados implícitos, cadeia longa de raciocínio e detalhe ou exceção cobrados.",
  },
];

export function isDifficultyLevel(x: unknown): x is DifficultyLevel {
  return x === 1 || x === 2 || x === 3 || x === 4 || x === 5;
}

export function difficultyInfo(level: DifficultyLevel): DifficultyInfo {
  // A lista está na ordem dos ids, então o índice é o nível menos um.
  return DIFFICULTY_LEVELS[level - 1] as DifficultyInfo;
}

export function difficultyLabel(level: DifficultyLevel): string {
  return difficultyInfo(level).label;
}

/** A soma da rubrica (0 a 10) convertida no nível, pelas faixas do documento. */
export function levelFromRubricSum(sum: number): DifficultyLevel {
  if (!Number.isInteger(sum) || sum < 0 || sum > 10) {
    throw new RangeError(`Soma da rubrica fora de 0 a 10: ${sum}`);
  }
  if (sum <= 1) return 1;
  if (sum <= 3) return 2;
  if (sum <= 5) return 3;
  if (sum <= 7) return 4;
  return 5;
}

/**
 * Converte o parâmetro `?dificuldade=2,3,4` da URL em níveis válidos,
 * únicos e ordenados. Ignora entradas inválidas sem lançar erro.
 */
export function parseDifficultyParam(value?: string): DifficultyLevel[] {
  if (!value) return [];
  const levels = new Set<DifficultyLevel>();
  for (const part of value.split(",")) {
    const num = Number(part.trim());
    if (isDifficultyLevel(num)) levels.add(num);
  }
  return [...levels].sort((a, b) => a - b);
}
