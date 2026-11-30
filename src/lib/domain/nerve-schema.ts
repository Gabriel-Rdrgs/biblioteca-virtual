import { z } from "zod";
import { NERVE_GROUPS } from "./nerves";
import { contentReviewSchema, provenanceSchema } from "./provenance-schema";

/**
 * A validação dos nervos (tipos em nerves.ts). Duas regras além da forma:
 * texto clínico só com fonte, e conteúdo com fonte só com estado de revisão.
 */

const injurySchema = z
  .object({
    cause: z.string().min(3),
    deficit: z.string().min(3),
    sign: z.string().min(3).optional(),
    provenance: z.array(provenanceSchema).min(1),
  })
  .strict();

export const nerveSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    name: z.string().min(3),
    group: z.enum(NERVE_GROUPS),
    parent: z.string().optional(),
    roots: z.string().optional(),
    aliases: z.array(z.string().min(3)).min(1),
    aliasTargets: z.record(z.string(), z.array(z.string()).min(1)).optional(),
    origin: z.string().optional(),
    course: z.string().optional(),
    motor: z.string().optional(),
    sensory: z.string().optional(),
    injuries: z.array(injurySchema).optional(),
    provenance: z.array(provenanceSchema).optional(),
    reviewStatus: contentReviewSchema.optional(),
  })
  .strict()
  .refine((n) => !(n.origin || n.course || n.motor || n.sensory) || n.provenance?.length, {
    message: "texto clínico sem fonte",
  })
  .refine((n) => !(n.provenance?.length || n.injuries?.length) || n.reviewStatus, {
    message: "conteúdo com fonte sem estado de revisão",
  })
  .refine((n) => Object.keys(n.aliasTargets ?? {}).every((a) => n.aliases.includes(a)), {
    message: "aliasTargets aponta para um alias que não existe",
  });
