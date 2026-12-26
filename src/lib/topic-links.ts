import { seedDecks } from "@/lib/data/flashcards";
import { anatomyLandmarks, getRegion, getStructure } from "@/lib/data/anatomia";
import { getNerve } from "@/lib/data/anatomia/nervos";
import { EMBRYO_STAGES } from "@/lib/data/embriologia";
import { histologyCatalog as histologySlides } from "@/lib/data/histologia/catalog";
import { practiceData } from "@/lib/data/pratica";
import { bankQuestions, questionAreas } from "@/lib/data/questions";
import { JOINT_LABELS, movementById, planeById } from "@/lib/domain/body-frames";
import type { TopicLink } from "@/lib/domain/topic-types";
import { deckHref } from "@/lib/repository/flashcards";
import { getTopic } from "@/lib/repository/topics";

/**
 * De uma ligação de tópico para o que a tela mostra: nome, endereço, uma
 * linha de contexto e o tipo (para o ícone). Fica no servidor: é ele que
 * conhece os baralhos, as regiões do corpo e os temas.
 *
 * As ferramentas que vêm aí entram em TOOLS: quando a de histologia ficar
 * pronta, basta dizer aqui o endereço dela, e todo tópico que já aponta
 * para uma lâmina ganha o atalho.
 */

export type LinkKind =
  | "baralho"
  | "questoes"
  | "corpo3d"
  | "pratica"
  | "nervo"
  | "topico"
  | "ferramenta";

export interface ResolvedLink {
  readonly kind: LinkKind;
  readonly title: string;
  readonly hint: string;
  /** null: a ferramenta ainda está em construção. */
  readonly href: string | null;
}

interface Tool {
  readonly title: string;
  readonly hint: string;
  /** O endereço da peça, quando a ferramenta existir; null enquanto não. */
  readonly href: (ref: string) => string | null;
  /** Uma linha de contexto própria da peça (qual movimento), no lugar de `hint`. */
  readonly refHint?: (ref: string) => string | null;
}

/** Tema da prova prática → lâmina do microscópio (data/histologia). */
const HISTOLOGY_SLIDES: Record<string, string> = {
  nervo: "nervo-periferico",
  compacto: "osso-compacto",
  denso: "tendao",
};

/** A lâmina pelo tema da prova prática ou pelo próprio nome dela. */
function slideFor(ref: string): string | null {
  const slug = HISTOLOGY_SLIDES[ref] ?? ref;
  return histologySlides.some((s) => s.slug === slug) ? slug : null;
}

/** "femur/trocanter-maior" → o osso e o acidente, se os dois existem no atlas. */
function atlasMark(ref: string) {
  const [boneId = "", markId] = ref.split("/");
  const bone = getStructure(boneId);
  if (!bone) return null;
  const mark = markId ? anatomyLandmarks[boneId]?.find((m) => m.id === markId) : undefined;
  if (markId && !mark) return null;
  return { bone, mark };
}

export const TOOLS: Record<string, Tool> = {
  // Um osso (e um acidente dele) aceso no atlas 3D: ref = "femur" ou "femur/trocanter-maior".
  atlas: {
    title: "No atlas 3D",
    hint: "O osso aceso no esqueleto",
    href: (ref) => {
      const hit = atlasMark(ref);
      if (!hit) return null;
      const mark = hit.mark ? `&acidente=${hit.mark.id}` : "";
      return `/anatomia/atlas?estrutura=${hit.bone.id}${mark}&sistema=ossos&lado=esquerdo`;
    },
    refHint: (ref) => {
      const hit = atlasMark(ref);
      if (!hit) return null;
      return hit.mark
        ? `${hit.mark.name}: ${hit.bone.namePt.toLowerCase()}, no esqueleto 3D`
        : `${hit.bone.namePt}, no esqueleto 3D`;
    },
  },
  histologia: {
    title: "Microscópio virtual",
    hint: "Lâmina inteira, com zoom e o que procurar",
    // Tema da prova prática → lâmina do microscópio. Os que ainda não têm
    // lâmina (osso esponjoso) ficam como "em construção".
    href: (ref) => {
      const slug = slideFor(ref);
      return slug ? `/histologia/${slug}` : null;
    },
  },
  // Planos, eixos e movimentos no atlas 3D: ref = "planos", um plano ou um movimento.
  "anatomia-3d": {
    title: "Planos e movimentos no 3D",
    hint: "Os planos e eixos acesos sobre o corpo",
    href: (ref) => {
      const base = "/anatomia/atlas?modo=planos";
      if (ref === "planos") return base;
      if (planeById(ref)) return `${base}&plano=${ref}`;
      return movementById(ref) ? `${base}&movimento=${ref}` : null;
    },
    refHint: (ref) => {
      const m = movementById(ref);
      return m ? `${JOINT_LABELS[m.joint]}: ${m.label.toLowerCase()}, no esqueleto 3D` : null;
    },
  },
  embriologia: {
    title: "Linha do tempo do desenvolvimento",
    hint: "Esquemas interativos, folhetos e derivados",
    href: (ref) =>
      EMBRYO_STAGES.some((s) => s.id === ref) ? `/embriologia?etapa=${ref}` : "/embriologia",
  },
  ha: {
    title: "Roteiro de habilidades",
    hint: "Habilidades e atitudes — em construção",
    href: () => null,
  },
};

export function resolveLink(link: TopicLink): ResolvedLink | null {
  switch (link.kind) {
    case "baralho": {
      const deck = seedDecks.find((d) => d.id === link.deckId);
      if (!deck) return null;
      return {
        kind: "baralho",
        title: deck.title,
        hint: `${deck.cards.length} cartões${deck.collection ? ` · ${deck.collection}` : ""}`,
        href: deckHref(deck),
      };
    }
    case "questoes": {
      const area = questionAreas.find((a) => a.id === link.areaId);
      const axis = area?.axes.find((x) => x.id === link.axisId);
      if (!area || !axis) return null;
      const n = bankQuestions.filter(
        (q) => q.areaId === area.id && q.axisId === axis.id && q.kind === "objetiva",
      ).length;
      return {
        kind: "questoes",
        title: `Questões: ${axis.label}`,
        hint: `${n} objetivas no estilo da prova`,
        href: `/estudar/rapido?eixos=${axis.id}&n=${Math.min(n, 10)}`,
      };
    }
    case "corpo3d": {
      const region = getRegion(link.regionId);
      if (!region) return null;
      return {
        kind: "corpo3d",
        title: `Corpo 3D: ${region.name}`,
        hint: "Gire, escreva o nome e treine na peça",
        href: `/anatomia/regiao/${region.id}`,
      };
    }
    case "pratica": {
      const topic = practiceData.topics.find((t) => t.id === link.topicId);
      if (!topic) return null;
      return {
        kind: "pratica",
        title: `Prova prática: ${topic.title}`,
        hint: "Estação, perguntas e pegadinhas do tema",
        href: `/estudar/pratica/tema/${topic.id}`,
      };
    }
    case "nervo": {
      const nerve = getNerve(link.nerveId);
      if (!nerve) return null;
      return {
        kind: "nervo",
        title: nerve.name,
        hint:
          [nerve.roots, nerve.injuries?.find((i) => i.sign)?.sign].filter(Boolean).join(" · ") ||
          "Músculos que inerva",
        href: `/anatomia/nervo/${nerve.id}`,
      };
    }
    case "topico": {
      const topic = getTopic(link.slug);
      if (!topic) return null;
      return {
        kind: "topico",
        title: topic.title,
        hint: link.why ?? topic.area,
        href: `/topicos/${topic.slug}`,
      };
    }
    case "ferramenta": {
      const tool = TOOLS[link.tool];
      if (!tool) return null;
      const href = tool.href(link.ref);
      return {
        kind: "ferramenta",
        title: tool.title,
        hint: href ? (tool.refHint?.(link.ref) ?? tool.hint) : `${tool.title} — em construção`,
        href,
      };
    }
  }
}
