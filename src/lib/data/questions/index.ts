import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { aesArea, aesQuestions } from "./aes-2";
import { anatomiaArea, anatomiaQuestions } from "./anatomia";
import { histologiaArea, histologiaQuestions } from "./histologia";
import { icArea, icQuestions } from "./ic-1";
import { parasitologiaArea, parasitologiaQuestions } from "./parasitologia";

/**
 * O banco de questões da turma, por área.
 *
 * Cada unidade curricular tem uma ou mais áreas (MAC I: anatomia,
 * parasitologia e, quando houver, histologia e embriologia; IC I e AES 2
 * têm uma só). Acrescentar uma área é acrescentar um arquivo aqui — nada
 * mais precisa mudar.
 */

export const questionAreas: readonly QuestionArea[] = [
  anatomiaArea,
  histologiaArea,
  parasitologiaArea,
  icArea,
  aesArea,
];

export const bankQuestions: readonly BankQuestion[] = [
  ...anatomiaQuestions,
  ...histologiaQuestions,
  ...parasitologiaQuestions,
  ...icQuestions,
  ...aesQuestions,
];
