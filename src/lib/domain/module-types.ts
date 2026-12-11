/**
 * Módulos de estudo: a ordem de aprendizado de cada área de uma matéria.
 *
 * Um módulo agrupa e ordena tópicos que já existem (lib/data/topicos) — do
 * básico ao integrado, não na ordem alfabética nem na da prova — para o aluno
 * saber por onde começar e quanto falta de cada bloco. A numeração é por
 * área ("Anatomia · Módulo 3"): em MAC I as quatro áreas correm em paralelo,
 * e uma sequência única misturaria tudo.
 *
 * As matérias ainda sem material também têm módulos, guiados pelo plano de
 * ensino: os tópicos previstos aparecem como "em breve" e recebem o conteúdo
 * quando ele for criado.
 *
 * O módulo não guarda conteúdo: só a ordem, o objetivo e a capa. O progresso
 * sai do que o aparelho já guarda por tópico (lib/topic-progress).
 */

import type { FigureCredit } from "./topic-types";
import type { CoverMotif, DisciplineId } from "./types";

/**
 * A capa do card do módulo. Uma imagem (render do atlas 3D, recorte de
 * lâmina) servida atrás da senha, sempre com autor e licença; ou, enquanto
 * não houver imagem de licença conferida, arte gerada por código.
 */
export type ModuleCover =
  | {
      readonly kind: "imagem";
      /** Endereço atrás da senha (/api/resumos/modulo-….webp). */
      readonly src: string;
      readonly width: number;
      readonly height: number;
      /** O que a imagem mostra, para quem não a vê. */
      readonly alt: string;
      readonly credit: FigureCredit;
    }
  | {
      readonly kind: "arte";
      readonly motif: CoverMotif;
      /** Varia o desenho entre módulos do mesmo motivo. */
      readonly seed: number;
    };

/**
 * Um tópico previsto pelo plano de ensino que ainda não tem material. Quando
 * um tópico com este `slug` passar a existir (aula, cartões, questões), ele
 * ocupa o lugar sozinho: é por isso que o slug já vem escolhido.
 */
export interface PlannedTopic {
  readonly slug: string;
  readonly title: string;
}

/** Uma entrada do módulo: o slug de um tópico que existe, ou um previsto. */
export type ModuleEntry = string | PlannedTopic;

export interface StudyModule {
  /** "anatomia-membro-superior-musculos": estável, mesmo que a ordem mude. */
  readonly id: string;
  readonly disciplineId: DisciplineId;
  /** A área dos tópicos, igual a `StudyTopic.area` ("Anatomia", "Parasito"). */
  readonly area: string;
  /** Posição dentro da área: 1, 2, 3… sem buracos. */
  readonly order: number;
  readonly title: string;
  /** O que cobre, em poucas palavras. */
  readonly subtitle: string;
  /** Uma frase: o que o aluno domina ao fim do módulo. */
  readonly goal: string;
  readonly cover: ModuleCover;
  /** Os tópicos, na ordem de estudo: existentes (slug) e previstos. */
  readonly topics: readonly ModuleEntry[];
  /**
   * Os itens do plano de ensino que o módulo cobre, com o texto exato de
   * `Discipline.syllabus` — a proveniência do módulo. Os testes cobram que
   * todo item do plano caia em algum módulo.
   */
  readonly syllabus?: readonly string[];
  readonly estimatedMinutes?: number;
}
