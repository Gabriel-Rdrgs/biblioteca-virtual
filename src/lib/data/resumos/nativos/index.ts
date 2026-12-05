import type { SummaryBlock } from "@/lib/domain/topic-types";
import aula10 from "./mac-1-aula-10.json";

/**
 * Os resumos da turma em blocos nativos, convertidos dos PDFs por
 * scripts/resumos/converter.py e conferidos um a um contra o original. Um
 * resumo que está aqui abre como página; o PDF continua a um clique.
 *
 * A chave é o nome do PDF sem a extensão (`pdfPath` "mac-1-aula-10.pdf" →
 * "mac-1-aula-10"), o mesmo das figuras ("mac-1-aula-10-f1.webp").
 */
export interface NativeSummary {
  readonly slug: string;
  readonly pages: number;
  readonly blocks: readonly SummaryBlock[];
}

const NATIVE: Record<string, NativeSummary> = {
  "mac-1-aula-10": aula10 as unknown as NativeSummary,
};

export function getNativeSummary(pdfPath: string): NativeSummary | undefined {
  return NATIVE[pdfPath.replace(/\.pdf$/i, "")];
}

export function nativeSlugs(): readonly string[] {
  return Object.keys(NATIVE);
}
