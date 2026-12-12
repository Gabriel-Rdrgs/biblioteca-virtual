import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { aes1Area, aes1Questions } from "./aes-1";
import { aesArea, aesQuestions } from "./aes-2";
import { anatomiaArea, anatomiaQuestions } from "./anatomia";
import { histologiaArea, histologiaQuestions } from "./histologia";
import { icArea, icQuestions } from "./ic-1";
import { iescgArea, iescgQuestions } from "./iescg-1";
import { parasitologiaArea, parasitologiaQuestions } from "./parasitologia";

/**
 * O banco de questões da turma, por área.
 *
 * Cada unidade curricular tem uma ou mais áreas (MAC I: anatomia,
 * parasitologia e, quando houver, histologia e embriologia; IC I, IESCG I, AES 1
 * e AES 2 têm uma só por enquanto). Acrescentar uma área é acrescentar um arquivo aqui — nada
 * mais precisa mudar.
 */

export const questionAreas: readonly QuestionArea[] = [
  anatomiaArea,
  histologiaArea,
  parasitologiaArea,
  icArea,
  iescgArea,
  aes1Area,
  aesArea,
];

export const bankQuestions: readonly BankQuestion[] = [
  ...anatomiaQuestions,
  ...histologiaQuestions,
  ...parasitologiaQuestions,
  ...icQuestions,
  ...iescgQuestions,
  ...aes1Questions,
  ...aesQuestions,
];
