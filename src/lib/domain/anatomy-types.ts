/**
 * Anatomia 3D: o modelo do Atlas.
 *
 * O modelo 3D (Z-Anatomy, sobre a BodyParts3D) é feito de malhas
 * com nome em inglês e lado — "Left pronator teres". Uma **estrutura** é o
 * que a turma estuda ("Pronador redondo"): junta as malhas dos dois lados e,
 * às vezes, várias partes (as três porções do deltoide). A ponte entre as
 * duas é a **chave** da malha: o nome sem o lado, em minúsculas.
 *
 * As fichas vieram do MioLab, o laboratório de anatomia muscular que a turma
 * já usava, e foram trazidas para dentro do Atlas.
 */

export type AnatomyLayer = "skeleton" | "deep muscles" | "superficial muscles";
export type StructureKind = "muscle" | "connective" | "bone" | "nerve" | "ligament";

export interface AnatomyRegion {
  readonly id: string;
  readonly name: string;
  readonly short: string;
}

export interface StructureCard {
  readonly nameEn: string;
  readonly nameLatin: string;
  readonly synonyms: readonly string[];
  readonly location: string;
  readonly origin: string;
  readonly insertion: string;
  readonly action: string;
  readonly innervation: string;
  readonly relations: string;
  readonly explanation: string;
  readonly mnemonic: string;
  readonly association: string;
  readonly examTip: string;
  readonly clue: string;
  readonly difficulty: number;
  readonly refs: readonly string[];
  readonly note?: string;
}

/** A ficha de um osso: o que se pergunta em prova sobre ele. */
export interface BoneCard {
  readonly nameLatin: string;
  readonly nameEn: string;
  readonly synonyms: readonly string[];
  /** "Osso longo, par", "Osso sesamoide"… */
  readonly classification: string;
  readonly location: string;
  readonly articulations: string;
  /** Acidentes ósseos. */
  readonly landmarks: readonly string[];
  /** Músculos que se prendem nele. */
  readonly muscles?: string;
  /** O que passa pelos forames, canais e sulcos. */
  readonly passages?: string;
  readonly explanation: string;
  readonly clue: string;
  readonly examTip: string;
  readonly mnemonic?: string;
  readonly difficulty: number;
  readonly refs: readonly string[];
}

export interface AnatomyStructure {
  /** Slug em português, estável: "pronador-redondo". */
  readonly id: string;
  readonly namePt: string;
  readonly region: string;
  readonly kind: StructureKind;
  /** Músculos: superficial se alguma parte está na camada superficial. Ossos e cartilagens: esqueleto. */
  readonly layer: "superficial" | "deep" | "skeleton";
  /** Chaves das malhas que formam a estrutura (inglês, sem lado). */
  readonly parts: readonly string[];
  /** Para o que não é músculo (linha alba, tendão do calcâneo…). */
  readonly summary?: string;
  readonly ficha?: StructureCard;
  readonly bone?: BoneCard;
}

/**
 * Um acidente ósseo marcado no modelo: o ponto foi calculado sobre a malha
 * do osso (scripts/anatomia/acidentes.py) e conferido em vistas anterior e
 * lateral. A posição é a do lado esquerdo do corpo; `mirror` diz que o osso é
 * par e o ponto vale espelhado para o direito.
 */
export interface Landmark {
  readonly id: string;
  readonly name: string;
  readonly info: string;
  /** A peça do modelo onde o ponto está (chave em inglês, sem lado). */
  readonly part: string;
  readonly pos: readonly number[];
  readonly normal: readonly number[];
  readonly mirror: boolean;
  /** Acidente em linha (crista, margem, linha áspera): os pontos da linha, no lado esquerdo. */
  readonly path?: readonly (readonly number[])[];
}

/** Acidentes por estrutura (id do osso). */
export type LandmarkIndex = Readonly<Record<string, readonly Landmark[]>>;

export interface AnatomyData {
  readonly regions: readonly AnatomyRegion[];
  readonly refs: Readonly<Record<string, string>>;
  readonly structures: readonly AnatomyStructure[];
}

/** "Left Pronator teres" → "pronator teres": a chave que liga malha e estrutura. */
export function meshKey(name: string): string {
  return name
    .replace(/\b(left|right)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Texto comparável: sem acento, minúsculo — para busca e para conferir respostas. */
export function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/** Todos os nomes pelos quais a estrutura pode ser procurada ou respondida. */
export function structureNames(structure: AnatomyStructure): string[] {
  const card = structure.ficha ?? structure.bone;
  return [
    structure.namePt,
    ...(card ? [card.nameEn, card.nameLatin, ...card.synonyms] : []),
  ].filter(Boolean);
}

export const LAYER_LABELS: Record<AnatomyLayer, string> = {
  "superficial muscles": "Músculos superficiais",
  "deep muscles": "Músculos profundos",
  skeleton: "Esqueleto",
};

export const MODEL_CREDIT =
  "Modelo 3D: Z-Anatomy — o atlas 3D livre de anatomia (Gauthier Kervyn e colaboradores, z-anatomy.com), CC BY-SA 4.0, sobre malhas da BodyParts3D (© The Database Center for Life Science, CC BY-SA 2.1 Japão). Simplificado e comprimido para a web; nervos e acidentes ósseos do próprio modelo. Fichas dos músculos do MioLab.";
