/**
 * Tópicos de estudo: a unidade que amarra o Atlas.
 *
 * Um tópico é um assunto do jeito que a prova o cobra ("Osteologia do
 * crânio", "Gastrulação") e junta tudo o que existe sobre ele: o resumo
 * nativo (blocos, não PDF — dá para ler aqui, buscar, imprimir), os
 * baralhos, as questões do banco, a região no corpo 3D, o tema da prova
 * prática e, no futuro, as ferramentas de histologia, embriologia e HA.
 *
 * A trilha de estudo de um tópico segue sempre a mesma ordem — resumo,
 * cartões, questões no estilo da prova — e termina agendando as revisões.
 */

import type { ContentReview, Provenance, SourceRef } from "./provenance";
import type { EsquemaSpec } from "./esquema";
import type { DisciplineId } from "./types";

/**
 * Texto com **negrito** e, nos resumos, ligações para o resto do atlas:
 * `[nervo axilar](nervo:axilar)`, `[deltoide](musculo:deltoide)`,
 * `[plexo braquial](topico:anatomia-plexo-braquial-nervos-ms)`. Uma ligação
 * que não resolve vira texto comum (e o teste dos resumos acusa).
 */
export type Rich = string;

/**
 * Os blocos de um resumo. Os de conteúdo são texto; os de ligação
 * ("cartoes", "questoes", "corpo3d", "pratica", "ferramenta") apontam para
 * outra parte do Atlas e aparecem como um atalho no meio da leitura.
 */
/** Uma cor de destaque vinda do resumo original (o laranja da parasitologia, o azul da anatomia). */
export type Accent = string | null | undefined;

/** O crédito de uma figura de fora: autor, licença e de onde veio. */
export interface FigureCredit {
  readonly author: string;
  /** "CC BY 4.0", "CC BY-SA 4.0", "Domínio público". */
  readonly license: string;
  readonly licenseUrl?: string;
  /** A página da imagem no acervo de origem. */
  readonly url?: string;
}

export type SummaryBlock =
  | {
      readonly type: "secao";
      readonly title: string;
      /** A matéria da seção, no selo ("Parasitologia"), nos resumos convertidos. */
      readonly eyebrow?: string | null;
      readonly color?: Accent;
      /**
       * A seção fala de posição, direção ou forma no espaço: a regra de
       * cobertura (domain/lesson-coverage) pede ao menos uma imagem nela.
       */
      readonly espacial?: boolean;
    }
  /** Subtítulo dentro de uma seção. */
  | { readonly type: "subsecao"; readonly title: string; readonly color?: Accent }
  | { readonly type: "texto"; readonly text: Rich }
  | { readonly type: "lista"; readonly items: readonly Rich[]; readonly ordered?: boolean }
  | {
      readonly type: "ficha";
      /** Pares rótulo → texto: "Identificação", "Localização"… */
      readonly rows: readonly { readonly label: string; readonly text: Rich }[];
    }
  | {
      readonly type: "destaque";
      readonly tone: "memorize" | "atencao" | "clinica" | "prova" | "conceito" | "aprofundar";
      readonly title: string;
      readonly text: Rich;
      readonly color?: Accent;
    }
  | {
      readonly type: "perguntas";
      readonly items: readonly {
        readonly q: Rich;
        readonly a: Rich;
        /** De onde veio a resposta (livro, capítulo, página), com link para o leitor. */
        readonly sources?: readonly SourceRef[];
      }[];
    }
  | { readonly type: "fluxo"; readonly steps: readonly Rich[] }
  /** Figuras que ilustram o texto (Netter, esquemas e lâminas da prova prática). */
  | { readonly type: "figuras"; readonly items: readonly TopicFigure[] }
  /**
   * O corpo 3D dentro do resumo, com as estruturas do tópico acesas — uma de
   * cada vez, escolhida num chip. `keys` são as peças do modelo.
   */
  | {
      readonly type: "corpo3d";
      readonly structures: readonly {
        readonly id: string;
        readonly label: string;
        readonly keys: readonly string[];
      }[];
    }
  | { readonly type: "ligacao"; readonly link: TopicLink }
  /** Uma tabela: cabeçalho e linhas, cada célula com a mesma marcação do texto. */
  | {
      readonly type: "tabela";
      readonly caption?: string;
      readonly head: readonly string[];
      readonly rows: readonly (readonly Rich[])[];
      readonly color?: Accent;
    }
  /** O que o resumo cobre, por matéria (o topo do resumo da aula). */
  | {
      readonly type: "panorama";
      readonly items: readonly {
        readonly eyebrow: string;
        readonly title: Rich;
        readonly color?: Accent;
      }[];
    }
  /** Cartões lado a lado, cada um com título e o seu conteúdo. */
  | {
      readonly type: "cartoes";
      readonly items: readonly {
        readonly title: Rich;
        readonly color?: Accent;
        readonly blocks: readonly SummaryBlock[];
      }[];
    }
  /** Etapas em sequência, ligadas por seta (vesicular → coloidal → …). */
  | {
      readonly type: "etapas";
      readonly items: readonly { readonly title: Rich; readonly text: Rich }[];
    }
  /** Números grandes com o que contam ("7 · cervicais"). */
  | {
      readonly type: "numeros";
      readonly items: readonly { readonly value: string; readonly label: Rich }[];
    }
  /** Duas (ou mais) colunas lado a lado; no celular, uma embaixo da outra. */
  | { readonly type: "colunas"; readonly columns: readonly (readonly SummaryBlock[])[] }
  /** Uma figura do resumo, servida atrás da senha (/api/resumos/…). */
  | {
      readonly type: "figura";
      readonly src: string;
      readonly width: number;
      readonly height: number;
      readonly caption?: Rich;
      /**
       * Quem fez a imagem e sob que licença: várias licenças (CC BY, CC BY-SA)
       * exigem a atribuição junto da imagem.
       */
      readonly credit?: FigureCredit;
    }
  /**
   * Um esquema próprio, desenhado em SVG a partir do spec (domain/esquema):
   * planos, termos de relação, eixos, cortes, leitura das imagens.
   */
  | { readonly type: "esquema"; readonly spec: EsquemaSpec; readonly caption: Rich }
  /** A nota de rodapé: o crédito das figuras. */
  | { readonly type: "rodape"; readonly text: Rich }
  /** O resumo para copiar no caderno: linhas curtas, em fonte de máquina. */
  | { readonly type: "caderno"; readonly title: string; readonly lines: readonly string[] }
  /** As fontes do trecho que acaba de ser lido, com link para a página do livro. */
  | { readonly type: "fontes"; readonly sources: readonly SourceRef[] };

export interface TopicFigure {
  /** Endereço servido atrás da senha (/api/flashcards/figuras/…). */
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly caption: string;
  /** Autor e licença, quando a figura é de fora (CC BY-SA pede a atribuição junto). */
  readonly credit?: FigureCredit;
}

/** Para onde um tópico leva. */
export type TopicLink =
  | { readonly kind: "baralho"; readonly deckId: string }
  | { readonly kind: "questoes"; readonly areaId: string; readonly axisId: string }
  | { readonly kind: "corpo3d"; readonly regionId: string }
  | { readonly kind: "pratica"; readonly topicId: string }
  /** A ficha de um nervo (/anatomia/nervo/<id>). */
  | { readonly kind: "nervo"; readonly nerveId: string }
  /** Outro tópico — o próximo passo de uma aula, o assunto vizinho. */
  | { readonly kind: "topico"; readonly slug: string; readonly why?: string }
  /**
   * Ferramentas que vêm aí (lâminas de histologia, linha do tempo da
   * embriologia, roteiros de HA). O tópico já diz qual peça usa; a tela
   * mostra o atalho quando a ferramenta existir (lib/topic-tools).
   */
  | { readonly kind: "ferramenta"; readonly tool: string; readonly ref: string };

export interface StudyTopic {
  /** "anatomia-cranio", "pratica-gastr" — também é o endereço. */
  readonly slug: string;
  readonly disciplineId: DisciplineId;
  /** "Anatomia", "Embriologia", "Parasitologia"… */
  readonly area: string;
  readonly title: string;
  /** Uma frase: do que trata. */
  readonly lead: string;
  /** Palavras que o identificam num texto livre (domain/topic-match). */
  readonly keywords?: readonly string[];
  readonly summary: readonly SummaryBlock[];
  /** Baralhos para o passo 2 (o primeiro é o principal). */
  readonly decks: readonly string[];
  /** Eixos do banco para o passo 3. */
  readonly questionAxes: readonly { readonly areaId: string; readonly axisId: string }[];
  /** Tema da prova prática, quando o passo 3 é por estação. */
  readonly practiceTopic?: string;
  /** Tudo o que mais se liga ao tópico (3D, ferramentas…), para a lateral. */
  readonly links: readonly TopicLink[];
  /** De onde veio o conteúdo. */
  readonly sources: readonly string[];
  /**
   * O resumo ainda é só o esqueleto (pontos-chave tirados dos cartões):
   * a página avisa e convida a completar.
   */
  readonly draft?: boolean;
  /**
   * Estado de revisão do conteúdo. Nada está "pendente" desde 05/12/2026: o
   * campo fica para o conteúdo novo, e o selo do admin mostra o que falta.
   */
  readonly review?: ContentReview;
}

/**
 * Uma aula: o resumo de um eixo escrito como explicação — a ideia central,
 * as regras que organizam o resto, o porquê clínico e as ligações com os
 * outros assuntos. Substitui os pontos-chave soltos no passo "Resumo" do
 * tópico; as perguntas do fim viram o quiz do passo seguinte.
 */
export interface Lesson {
  readonly areaId: string;
  readonly axisId: string;
  /** A frase do topo do tópico. */
  readonly lead: string;
  readonly reviewStatus: ContentReview;
  readonly blocks: readonly SummaryBlock[];
  /** Para onde seguir depois: os tópicos vizinhos, com o porquê. */
  readonly next: readonly Extract<TopicLink, { kind: "topico" }>[];
  /** Todas as fontes citadas, para os testes conferirem livro e página. */
  readonly sources: Readonly<Record<string, Provenance>>;
}
