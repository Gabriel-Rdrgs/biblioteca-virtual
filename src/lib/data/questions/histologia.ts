import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { histologiaObjetivas } from "./histologia-objetivas";

/**
 * Histologia: um eixo por tema, e cada tema é uma lâmina do microscópio
 * (data/histologia). O eixo vira tópico com o fluxo completo — a aula
 * (topicos/aulas), os cartões (flashcards/histologia.json), estas questões
 * e a lâmina, nos modos estudo e prova.
 *
 * Os temas não dependem de turma nem de aula: valem para qualquer
 * disciplina que estude o tecido. `disciplineId` só diz onde ele cai na
 * grade de MAC I.
 */
export const histologiaArea: QuestionArea = {
  id: "histologia",
  disciplineId: "mac-1",
  label: "Histologia",
  shortLabel: "Histologia",
  sourceNote:
    "Questões escritas a partir de Gartner, Tratado de Histologia em Cores (GEN Guanabara Koogan), com a página de cada resposta. Imagens: lâminas do GTEx (CC BY 4.0).",
  axes: [
    {
      id: "nervo-periferico",
      label: "Nervo periférico",
      group: "tecido nervoso",
      remedy:
        "Volte à lâmina: do nervo inteiro (epineuro) ao fascículo (perineuro) e à fibra (endoneuro, mielina). Diga em voz alta o que cada bainha envolve.",
    },
  ],
  figures: [],
};

export const histologiaQuestions: readonly BankQuestion[] = histologiaObjetivas;
