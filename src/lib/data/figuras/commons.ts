import { z } from "zod";
import type { SummaryBlock } from "@/lib/domain/topic-types";
import manifesto from "./commons.json";

/**
 * As fotos e micrografias do Wikimedia Commons usadas nos resumos. O JSON é
 * a fonte única: a ferramenta `npm run baixar:commons` lê dele o que baixar
 * (e confere a licença na página do arquivo), e as aulas leem daqui o
 * tamanho e o crédito. Validado na carga, porque é um arquivo editado à mão.
 */

/** Licenças que permitem uso comercial e obra derivada (nada de NC ou ND). */
export const LICENCAS_LIVRES = [
  "Domínio público",
  "CC0",
  "CC BY 2.0",
  "CC BY 2.5",
  "CC BY 3.0",
  "CC BY 4.0",
  "CC BY-SA 2.0",
  "CC BY-SA 2.5",
  "CC BY-SA 3.0",
  "CC BY-SA 4.0",
] as const;

const figuraSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9][a-z0-9-]{2,80}$/),
    commons: z.string().min(5),
    author: z.string().min(2),
    license: z.enum(LICENCAS_LIVRES),
    licenseUrl: z.string().url().optional(),
    template: z.string().min(2),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  })
  .strict()
  .refine((f) => f.license === "Domínio público" || f.license === "CC0" || !!f.licenseUrl, {
    message: "licença CC precisa do endereço da licença",
  });

const manifestoSchema = z.object({ nota: z.string(), figuras: z.array(figuraSchema) }).strict();

export type FiguraCommons = z.infer<typeof figuraSchema>;

export const FIGURAS_COMMONS: readonly FiguraCommons[] = manifestoSchema.parse(manifesto).figuras;

/** A página do arquivo no Commons, que fica no crédito. */
export function commonsUrl(f: FiguraCommons): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.commons.replaceAll(" ", "_"))}`;
}

/** O bloco `figura` de uma foto do Commons, servida atrás da senha. */
export function figuraCommons(id: string, caption: string): SummaryBlock {
  const f = FIGURAS_COMMONS.find((x) => x.id === id);
  if (!f) throw new Error(`figura do Commons não cadastrada: ${id}`);
  return {
    type: "figura",
    src: `/api/resumos/${f.id}.webp`,
    width: f.width,
    height: f.height,
    caption,
    credit: {
      author: f.author,
      license: f.license,
      ...(f.licenseUrl ? { licenseUrl: f.licenseUrl } : {}),
      url: commonsUrl(f),
    },
  };
}
