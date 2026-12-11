/**
 * Os campos do conhecimento: a fronteira pela qual o conteúdo pode ser
 * separado mais tarde. Hoje as matérias seguem os planos de ensino (AES 1
 * junta citologia e bioquímica; MAC I junta anatomia, histologia e
 * embriologia), mas o produto deve poder virar "Citologia", "Bioquímica",
 * "Biologia molecular" e "Bioenergética" como trilhas próprias.
 *
 * Por isso cada eixo do banco diz a que campo pertence. O eixo é a unidade
 * que leva junto aula, questões e baralho (o tópico é `${área}-${eixo}`),
 * então separar um campo é filtrar os eixos por `field`, sem reescrever
 * conteúdo. Um eixo pertence a um campo só: quando um assunto cruza dois
 * campos, ele vira dois eixos.
 */
export const KNOWLEDGE_FIELDS = {
  citologia: "Citologia",
  bioquimica: "Bioquímica",
  "biologia-molecular": "Biologia molecular",
  bioenergetica: "Bioenergética",
  genetica: "Genética",
  fisiologia: "Fisiologia",
  histologia: "Histologia",
  embriologia: "Embriologia",
  anatomia: "Anatomia",
} as const;

export type KnowledgeField = keyof typeof KNOWLEDGE_FIELDS;

export function isKnowledgeField(value: string): value is KnowledgeField {
  return Object.hasOwn(KNOWLEDGE_FIELDS, value);
}

/** Os eixos de um campo, na ordem em que aparecem. */
export function axesOfField<T extends { readonly field?: KnowledgeField }>(
  axes: readonly T[],
  field: KnowledgeField,
): T[] {
  return axes.filter((axis) => axis.field === field);
}
