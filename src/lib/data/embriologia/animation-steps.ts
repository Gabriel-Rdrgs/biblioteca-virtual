import type { EmbryoStageId } from "@/lib/domain/embryology";

/**
 * Capítulos narrados das animações 3D de Embriologia.
 *
 * Cada etapa tem 4 momentos didáticos ao longo do progresso (0 → 1), com
 * explicação clara em português e o id da estrutura protagonista daquele
 * instante. Todo o conteúdo segue Moore (Embriologia Clínica) e os 5 temas
 * oficiais de MAC I.
 */

export interface AnimationChapter {
  readonly index: number;
  readonly title: string;
  readonly description: string;
  /** Intervalo [start, end] dentro de 0..1. */
  readonly start: number;
  readonly end: number;
  /** Estrutura em destaque durante este passo. */
  readonly focusStructureId: string;
}

export const STAGE_CHAPTERS: Record<EmbryoStageId, readonly AnimationChapter[]> = {
  ovario: [
    {
      index: 0,
      title: "1. Folículo primordial",
      description:
        "No córtex ovariano, o ovócito primário repousa envolto por uma única camada de células foliculares achatadas.",
      start: 0,
      end: 0.25,
      focusStructureId: "primordial",
    },
    {
      index: 1,
      title: "2. Folículo primário e zona pelúcida",
      description:
        "As células foliculares tornam-se cúbicas e forma-se a zona pelúcida brilhante ao redor do ovócito.",
      start: 0.25,
      end: 0.5,
      focusStructureId: "primario",
    },
    {
      index: 2,
      title: "3. Granulosa estratificada e antro inicial",
      description:
        "Múltiplas camadas de granulosa e tecas envolvem o ovócito; pequenas bolsas de líquido começam a confluir no antro.",
      start: 0.5,
      end: 0.75,
      focusStructureId: "antral",
    },
    {
      index: 3,
      title: "4. Folículo maduro (de Graaf)",
      description:
        "O antro torna-se volumoso e desloca o ovócito para o cúmulo oóforo com a corona radiata, pronto para a ovulação.",
      start: 0.75,
      end: 1,
      focusStructureId: "graaf",
    },
  ],
  luteo: [
    {
      index: 0,
      title: "1. Chegada do blastocisto",
      description:
        "O blastocisto organiza-se em trofoblasto (externo) e embrioblasto (massa celular interna no polo embrionário).",
      start: 0,
      end: 0.25,
      focusStructureId: "embrioblasto",
    },
    {
      index: 1,
      title: "2. Secreção de β-hCG",
      description:
        "Ao iniciar a implantação, o sinciciotrofoblasto secreta pulsos de hCG na circulação materna.",
      start: 0.25,
      end: 0.52,
      focusStructureId: "trofoblasto",
    },
    {
      index: 2,
      title: "3. Manutenção do corpo lúteo",
      description:
        "O hCG impede a regressão do corpo lúteo gravídico, que permanece ativo produzindo progesterona.",
      start: 0.52,
      end: 0.78,
      focusStructureId: "corpo-luteo",
    },
    {
      index: 3,
      title: "4. Sustentação do endométrio",
      description:
        "A progesterona mantém o endométrio decidualizado e vascularizado, sustentando a gestação inicial.",
      start: 0.78,
      end: 1,
      focusStructureId: "endometrio",
    },
  ],
  extra: [
    {
      index: 0,
      title: "1. Disco bilaminar no centro",
      description:
        "O embrioblasto forma duas lâminas distintas: epiblasto (dorsal, colunar) e hipoblasto (ventral, cúbico).",
      start: 0,
      end: 0.25,
      focusStructureId: "epiblasto",
    },
    {
      index: 1,
      title: "2. Cavidade amniótica acima",
      description:
        "Acima do epiblasto expande-se a cavidade amniótica cheia de líquido para proteger o embrião.",
      start: 0.25,
      end: 0.5,
      focusStructureId: "amnio",
    },
    {
      index: 2,
      title: "3. Saco vitelino abaixo",
      description:
        "Abaixo do hipoblasto organiza-se o saco vitelino, sede da hematopoiese primitiva e das células germinativas.",
      start: 0.5,
      end: 0.75,
      focusStructureId: "saco-vitelino",
    },
    {
      index: 3,
      title: "4. Córion e cavidade coriônica",
      description:
        "O córion (trofoblasto + mesoderma extraembrionário) envolve todo o conjunto — é o saco gestacional visto na ultrassonografia.",
      start: 0.75,
      end: 1,
      focusStructureId: "corion",
    },
  ],
  gastr: [
    {
      index: 0,
      title: "1. Disco bilaminar e surgimento da linha primitiva",
      description:
        "Na região caudal dorsal do epiblasto surge a linha primitiva com o nó primitivo, definindo os eixos do corpo.",
      start: 0,
      end: 0.25,
      focusStructureId: "linha-primitiva",
    },
    {
      index: 1,
      title: "2. 1ª onda de invaginação → Endoderma",
      description:
        "Células do epiblasto migram pela linha primitiva, descem e substituem o hipoblasto, formando o endoderma.",
      start: 0.25,
      end: 0.52,
      focusStructureId: "endoderma",
    },
    {
      index: 2,
      title: "3. 2ª onda de invaginação → Mesoderma",
      description:
        "Novas células do epiblasto invaginam e espalham-se entre as camadas, formando o mesoderma intraembrionário.",
      start: 0.52,
      end: 0.78,
      focusStructureId: "mesoderma",
    },
    {
      index: 3,
      title: "4. Disco trilaminar completo",
      description:
        "O epiblasto remanescente torna-se ectoderma. Todos os três folhetos germinativos vieram do epiblasto.",
      start: 0.78,
      end: 1,
      focusStructureId: "ectoderma",
    },
  ],
  neuro: [
    {
      index: 0,
      title: "1. Indução pela notocorda → Placa neural",
      description:
        "A notocorda (mesoderma axial) envia sinais indutores para o ectoderma logo acima, que se espessa em placa neural.",
      start: 0,
      end: 0.25,
      focusStructureId: "notocorda",
    },
    {
      index: 1,
      title: "2. Sulco neural, pregas e somitos",
      description:
        "A placa dobra-se formando o sulco neural e elevando as pregas neurais; ao lado, o mesoderma paraxial segmenta-se em somitos.",
      start: 0.25,
      end: 0.52,
      focusStructureId: "somitos",
    },
    {
      index: 2,
      title: "3. Fusão das pregas → Tubo neural",
      description:
        "As pregas neurais aproximam-se na linha mediana e fundem-se no tubo neural oco (futuro encéfalo e medula espinal).",
      start: 0.52,
      end: 0.78,
      focusStructureId: "tubo-neural",
    },
    {
      index: 3,
      title: "4. Migração da crista neural e intestino primitivo",
      description:
        "Células da crista neural desprendem-se e migram lateralmente; abaixo, o endoderma encurva-se formando o intestino primitivo.",
      start: 0.78,
      end: 1,
      focusStructureId: "crista-neural",
    },
  ],
};

export function chapterAt(stageId: EmbryoStageId, progress: number): AnimationChapter {
  const list = STAGE_CHAPTERS[stageId];
  const p = Math.max(0, Math.min(1, progress));
  return list.find((c) => p >= c.start && p <= c.end) ?? list[list.length - 1]!;
}
