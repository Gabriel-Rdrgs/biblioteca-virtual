/**
 * O baralho "Meus erros": cada objetiva errada (no modo rápido ou num
 * simulado) vira um cartão — o caso na frente, o gabarito comentado no
 * verso. Diferente da fila de erros, de onde a questão sai com dois
 * acertos, o cartão fica: a revisão espaçada é que o empurra para longe.
 *
 * O id é fixo, para o progresso dos cartões continuar o mesmo enquanto o
 * baralho cresce.
 */

export const MY_ERRORS_DECK_ID = "erros:meus";

/** Até quantas questões o baralho leva (as erradas mais recentes). */
export const MY_ERRORS_LIMIT = 300;

/** As questões erradas no diário, a mais recente primeiro, sem repetir. */
export function missedQuestionIds(
  events: readonly { readonly mode: string; readonly ref: string; readonly ok: boolean }[],
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i];
    if (!e || e.ok || (e.mode !== "rapido" && e.mode !== "simulado")) continue;
    if (seen.has(e.ref)) continue;
    seen.add(e.ref);
    out.push(e.ref);
    if (out.length >= MY_ERRORS_LIMIT) break;
  }
  return out;
}
