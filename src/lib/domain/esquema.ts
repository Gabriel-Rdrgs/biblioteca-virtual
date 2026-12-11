import { z } from "zod";

/**
 * Esquemas próprios dos resumos: desenhos em SVG gerados por código (sem
 * figura de livro, sem licença de terceiros). O resumo guarda só o spec — o
 * tipo do esquema e as opções —, e o desenho sai de
 * `components/topics/esquemas.tsx`. Os rótulos são fixos aqui, para o
 * desenho nunca dizer outra coisa que o texto da aula.
 */

export const RELATION_PAIRS = [
  "superior-inferior",
  "medial-lateral",
  "proximal-distal",
  "anterior-posterior",
] as const;
export type RelationPair = (typeof RELATION_PAIRS)[number];

export const esquemaSpecSchema = z
  .discriminatedUnion("kind", [
    /** O corpo na posição anatômica, com o que define cada parte. */
    z.object({ kind: z.literal("posicao") }).strict(),
    /** Os quatro planos sobre o corpo, de frente e de perfil. */
    z.object({ kind: z.literal("planos") }).strict(),
    /** Pares de termos de relação, como setas sobre o corpo. */
    z
      .object({
        kind: z.literal("termos"),
        pares: z.array(z.enum(RELATION_PAIRS)).min(1).max(RELATION_PAIRS.length),
      })
      .strict(),
    /** Plano, eixo perpendicular e o par de movimentos de cada um. */
    z.object({ kind: z.literal("eixos") }).strict(),
    /** Cortes longitudinal, transverso e oblíquo; o corte transverso do pé. */
    z.object({ kind: z.literal("corte") }).strict(),
    /** Como se lê o lado na radiografia e no corte axial. */
    z.object({ kind: z.literal("orientacao") }).strict(),
  ])
  .refine((s) => s.kind !== "termos" || new Set(s.pares).size === s.pares.length, "par repetido");

export type EsquemaSpec = z.infer<typeof esquemaSpecSchema>;
export type EsquemaKind = EsquemaSpec["kind"];

/** O que cada par de termos significa, nas palavras da aula. */
export const RELATION_LABELS: Record<RelationPair, readonly [string, string, string]> = {
  "superior-inferior": ["superior", "inferior", "mais perto do vértice · da planta do pé"],
  "medial-lateral": ["medial", "lateral", "mais perto · mais longe do plano mediano"],
  "proximal-distal": ["proximal", "distal", "mais perto · mais longe da raiz do membro"],
  "anterior-posterior": ["anterior", "posterior", "na frente do corpo · mais perto do dorso"],
};

/** Os planos, cada um com o par que separa (a tabela da seção 3). */
export const PLANE_LEGEND = [
  { id: "mediano", label: "Mediano", splits: "direita × esquerda (metades)" },
  { id: "sagital", label: "Sagital", splits: "direita × esquerda (partes desiguais)" },
  { id: "frontal", label: "Frontal (coronal)", splits: "anterior × posterior" },
  { id: "transverso", label: "Transverso (axial)", splits: "superior × inferior" },
] as const;
export type PlaneId = (typeof PLANE_LEGEND)[number]["id"];

/** Plano → eixo perpendicular → par de movimentos (a tabela da seção 5). */
export const AXIS_PANELS = [
  { plane: "Plano sagital", axis: "eixo laterolateral", moves: "flexão · extensão" },
  { plane: "Plano frontal", axis: "eixo anteroposterior", moves: "abdução · adução" },
  { plane: null, axis: "eixo longitudinal da parte", moves: "rotação medial · lateral" },
] as const;

/**
 * A descrição do esquema para quem não vê a imagem: vai no `<desc>` do SVG e
 * repete, em frase, tudo o que o desenho mostra.
 */
export function describeEsquema(spec: EsquemaSpec): string {
  switch (spec.kind) {
    case "posicao":
      return "Corpo de pé, de frente: cabeça e olhos voltados para a frente, membros superiores ao lado do tronco com as palmas voltadas anteriormente (polegares para fora), membros inferiores próximos, pés paralelos com os dedos para a frente.";
    case "planos":
      return `Corpo de frente e de perfil, cortado pelos planos: ${PLANE_LEGEND.map(
        (p) => `${p.label.toLowerCase()}, que separa ${p.splits}`,
      ).join("; ")}.`;
    case "termos":
      return `Setas sobre o corpo: ${spec.pares
        .map((p) => {
          const [a, b, what] = RELATION_LABELS[p];
          return `${a} e ${b} (${what})`;
        })
        .join("; ")}.`;
    case "eixos":
      return `Três desenhos de plano e eixo: ${AXIS_PANELS.map((p) =>
        p.plane ? `${p.plane.toLowerCase()} com ${p.axis}, ${p.moves}` : `${p.axis}, ${p.moves}`,
      ).join("; ")}. O eixo é sempre perpendicular ao plano do movimento.`;
    case "corte":
      return "Um segmento de membro com três cortes: longitudinal, ao longo do eixo maior da parte; transverso, perpendicular a ele; oblíquo, fora dos planos. Ao lado, o pé de perfil: como o eixo do pé é horizontal, o corte transverso do pé é vertical, no plano frontal.";
    case "orientacao":
      return "À esquerda, a radiografia de frente: o lado direito do paciente aparece à esquerda de quem lê. À direita, o corte axial visto dos pés da maca, com o paciente em decúbito dorsal: de novo, a direita do paciente fica à esquerda da tela, a face anterior para cima e a posterior, junto da maca, para baixo.";
  }
}

/** O nome de cada esquema, para o rótulo acessível. */
export const ESQUEMA_TITLES: Record<EsquemaKind, string> = {
  posicao: "Esquema da posição anatômica",
  planos: "Esquema dos planos anatômicos",
  termos: "Esquema dos termos de relação",
  eixos: "Esquema de planos, eixos e movimentos",
  corte: "Esquema dos tipos de corte",
  orientacao: "Esquema da leitura do lado nas imagens",
};
