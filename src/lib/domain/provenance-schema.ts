import { z } from "zod";
import type { ContentReview, Provenance } from "./provenance";

/**
 * A validação das fontes e do estado de revisão (tipos em provenance.ts).
 * Fica à parte para o Zod não ir para o navegador junto com as telas.
 */

export const provenanceSchema: z.ZodType<Provenance> = z
  .object({
    book: z.string().min(1),
    chapter: z.string().min(1).optional(),
    section: z.string().min(1),
    locator: z.string().min(1).optional(),
    page: z.number().int().positive().optional(),
    printedPage: z.string().min(1).optional(),
  })
  .strict();

export const contentReviewSchema: z.ZodType<ContentReview> = z.enum([
  "pendente",
  "ok",
  "corrigido",
]);
