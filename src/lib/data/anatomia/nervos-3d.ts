import traces from "./z-anatomy/nervos.json";

/**
 * O trajeto de cada nervo no modelo 3D (Z-Anatomy): o tronco e os ramos,
 * cada um uma linha de pontos no lado esquerdo (+X). Módulo à parte, sem o
 * índice de nervos, para o índice da anatomia poder usá-lo sem ciclo.
 * Montado por scripts/anatomia/z-anatomy/montar.py.
 */
const TRACES = (traces as unknown as { nerves: Record<string, { lines: number[][][] }> }).nerves;

export function nerveLines(id: string): readonly (readonly (readonly number[])[])[] | undefined {
  return TRACES[id]?.lines;
}
