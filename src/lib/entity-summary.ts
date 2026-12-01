import { anatomyData, getStructure, musclesOfNerveId } from "@/lib/data/anatomia";
import { getNerve, nervesOfInnervation } from "@/lib/data/anatomia/nervos";
import { nerveLines } from "@/lib/data/anatomia/nervos-3d";
import type { EntityRef } from "@/lib/domain/entity-text";
import { NERVE_GROUP_LABELS } from "@/lib/domain/nerves";
import { toSourceRefs, type ContentReview, type SourceRef } from "@/lib/domain/provenance";

/**
 * O resumo de uma estrutura para o painel lateral: o que aparece quando se
 * toca num nome dentro de uma aula ou resumo, sem sair da página. Servidor
 * (lê as fichas); o painel pede por /api/anatomia/ficha.
 */
export interface EntitySummary {
  readonly kind: "nervo" | "musculo";
  readonly id: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly subtitle?: string;
  readonly rows: readonly { readonly label: string; readonly text: string }[];
  /** Estruturas ligadas (os músculos do nervo, o nervo do músculo): um toque abre no painel. */
  readonly related: {
    readonly label: string;
    readonly items: readonly { readonly kind: "nervo" | "musculo"; readonly id: string; readonly name: string }[];
  } | null;
  readonly injuries: readonly { readonly cause: string; readonly sign?: string }[];
  readonly atlasHref: string;
  readonly pageHref?: string;
  readonly sources: readonly SourceRef[];
  readonly review?: ContentReview;
}

export function entitySummary(ref: EntityRef): EntitySummary | null {
  if (ref.kind === "nervo") {
    const n = getNerve(ref.id);
    if (!n) return null;
    const muscles = musclesOfNerveId(n.id);
    return {
      kind: "nervo",
      id: n.id,
      title: n.name,
      eyebrow: [NERVE_GROUP_LABELS[n.group], n.roots].filter(Boolean).join(" · "),
      rows: [
        ...(n.course ? [{ label: "Trajeto", text: n.course }] : []),
        ...(n.motor ? [{ label: "Função motora", text: n.motor }] : []),
        ...(n.sensory ? [{ label: "Território sensitivo", text: n.sensory }] : []),
      ],
      related: muscles.length
        ? {
            label: `Músculos que inerva · ${muscles.length}`,
            items: muscles.map((m) => ({ kind: "musculo" as const, id: m.id, name: m.namePt })),
          }
        : null,
      injuries: (n.injuries ?? []).map((i) => ({ cause: i.cause, ...(i.sign ? { sign: i.sign } : {}) })),
      atlasHref: nerveLines(n.id) ? `/anatomia/atlas?nervo=${n.id}` : `/anatomia/atlas?sistema=nervos`,
      pageHref: `/anatomia/nervo/${n.id}`,
      sources: toSourceRefs([...(n.provenance ?? []), ...(n.injuries ?? []).flatMap((i) => i.provenance)]),
      ...(n.reviewStatus ? { review: n.reviewStatus } : {}),
    };
  }
  if (ref.kind === "musculo") {
    const s = getStructure(ref.id);
    if (!s) return null;
    const f = s.ficha;
    const region = anatomyData.regions.find((r) => r.id === s.region)?.name;
    const nerves = f ? nervesOfInnervation(f.innervation) : [];
    return {
      kind: "musculo",
      id: s.id,
      title: s.namePt,
      eyebrow: [region, s.kind === "bone" ? "osso" : "músculo"].filter(Boolean).join(" · "),
      ...(f ? { subtitle: `${f.nameLatin} · ${f.nameEn}` } : {}),
      rows: f
        ? [
            { label: "Origem", text: f.origin },
            { label: "Inserção", text: f.insertion },
            { label: "Ação", text: f.action },
            { label: "Inervação", text: f.innervation },
          ]
        : [],
      related: nerves.length
        ? {
            label: "Nervo",
            items: nerves.map((n) => ({ kind: "nervo" as const, id: n.id, name: n.name })),
          }
        : null,
      injuries: [],
      atlasHref: `/anatomia/atlas?estrutura=${s.id}`,
      sources: [],
    };
  }
  return null;
}
