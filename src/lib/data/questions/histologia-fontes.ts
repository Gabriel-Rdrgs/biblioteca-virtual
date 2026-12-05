import type { Provenance } from "@/lib/domain/provenance";

/**
 * As páginas do Gartner usadas no conteúdo de histologia (resumos, cartões,
 * questões). `page` é a página do PDF da biblioteca, que abre no leitor;
 * `printed`, a impressa (conferida no PDF: no corpo do livro é a do PDF
 * menos 1, mas no começo a diferença é outra).
 */
export const gartner = (
  chapter: string,
  section: string,
  page: number,
  printed: number,
  locator?: string,
): Provenance => ({
  book: "gartner-tratado-de-histologia",
  chapter,
  section,
  page,
  printedPage: String(printed),
  ...(locator ? { locator } : {}),
});

const NERVOSO = "9 — Tecido nervoso";
const MUSCULO = "8 — Músculo";

export const GARTNER = {
  membranaLipidios: gartner("2 — Citoplasma", "Plasmalema", 15, 11),
  adiposoExtraido: gartner("6 — Tecido conjuntivo", "Tecido adiposo", 94, 93, "Fig. 6.6"),
  schwann: gartner(NERVOSO, "Células de Schwann", 159, 158),
  ranvier: gartner(NERVOSO, "Células de Schwann — nódulos de Ranvier e lâmina basal", 160, 159),
  nervosPerifericos: gartner(NERVOSO, "Nervos periféricos — envoltório de tecido conjuntivo", 166, 165),
  endoneuro: gartner(NERVOSO, "Nervos periféricos — endoneuro; classificação funcional", 167, 166, "Fig. 9.22"),
  conducao: gartner(NERVOSO, "Velocidade de condução", 168, 167),
  musculoEnvoltorios: gartner(MUSCULO, "Músculo esquelético — envoltórios; microscopia óptica", 129, 128),
  musculoCorteTransversal: gartner(MUSCULO, "Músculo esquelético — microscopia óptica", 131, 130, "Fig. 8.3"),
  cardiacoDiscos: gartner(MUSCULO, "Músculo cardíaco — discos intercalares", 143, 142, "Figs. 8.17 e 8.18"),
  cardiacoDiagrama: gartner(MUSCULO, "Músculo cardíaco", 144, 143, "Fig. 8.19"),
  liso: gartner(MUSCULO, "Músculo liso", 145, 144),
  lisoCorposDensos: gartner(MUSCULO, "Músculo liso — corpos densos", 146, 145),
  cardiacoRegeneracao: gartner(MUSCULO, "Regeneração do músculo cardíaco", 148, 147),
  quadroMusculos: gartner(MUSCULO, "Comparação entre os três tipos de músculo", 149, 148, "Quadro 8.3"),
} as const;
