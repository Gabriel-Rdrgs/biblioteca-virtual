import { z } from "zod";

/**
 * A validação dos módulos (tipos em module-types.ts). Os seeds são
 * TypeScript, mas passam por aqui ao carregar: um slug com espaço, uma capa
 * sem crédito ou uma ordem zero param o build em vez de chegar à tela.
 */

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

const creditSchema = z
  .object({
    author: z.string().min(2),
    license: z.string().min(2),
    licenseUrl: z.string().url().optional(),
    url: z.string().url().optional(),
  })
  .strict();

const coverSchema = z.discriminatedUnion("kind", [
  z
    .object({
      kind: z.literal("imagem"),
      // Só figuras atrás da senha; nunca public/ (pode haver Netter um dia).
      src: z.string().regex(/^\/api\/(resumos|flashcards\/figuras)\/[a-z0-9][a-z0-9.-]+$/),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      alt: z.string().min(10),
      credit: creditSchema.refine(
        (c) => !/\bN[CD]\b|NonCommercial|NoDerivs/i.test(c.license),
        "Licença NC ou ND não entra no Atlas.",
      ),
    })
    .strict(),
  z
    .object({
      kind: z.literal("arte"),
      motif: z.enum([
        "anatomia",
        "histologia",
        "bioquimica",
        "semiologia",
        "humanidades",
        "saude-coletiva",
        "metodologia",
      ]),
      seed: z.number().int().nonnegative(),
    })
    .strict(),
]);

export const studyModuleSchema = z
  .object({
    id: slug,
    disciplineId: slug,
    area: z.string().min(2),
    order: z.number().int().positive(),
    title: z.string().min(3),
    subtitle: z.string().min(3),
    goal: z.string().min(10).max(110),
    cover: coverSchema,
    topics: z.array(z.union([slug, z.object({ slug, title: z.string().min(3) }).strict()])).min(1),
    syllabus: z.array(z.string().min(3)).optional(),
    estimatedMinutes: z.number().int().positive().optional(),
  })
  .strict();
