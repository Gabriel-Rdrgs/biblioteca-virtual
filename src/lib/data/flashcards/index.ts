import type { FlashDeck } from "@/lib/domain/flashcard-types";
import curados from "./curados.json";
import anatomia from "./anatomia.json";
import histologia from "./histologia.json";
import netter from "./netter.json";
import pele from "./pele.json";
import pressaoArterial from "./pressao-arterial.json";
import semiologia from "./semiologia.json";
import virus from "./virus.json";

/**
 * Os baralhos oficiais.
 *
 * Vieram dos roteiros interativos que a turma já usava — semiologia de
 * cabeça e pescoço, lesões elementares de pele e vírus (Tortora, cap. 13) —,
 * importados para JSON para continuarem
 * sendo dados e não código. As figuras ficam em storage/flashcards, fora do
 * repositório, como as dos simulados. O de aferição da PA foi escrito a
 * partir das Diretrizes Brasileiras de Hipertensão (2020).
 *
 * Na anatomia, `netter.json` traz as 324 fichas do Netter Flash Cards de
 * Anatomia (Hansen, 3ª ed.), uma por cartão, com a figura numerada na frente
 * e o verso do livro atrás — montadas por scripts/netter. Os baralhos
 * próprios de `anatomia.json` vão substituí-las aos poucos: escritos do
 * Moore, com imagens geradas do atlas 3D (Z-Anatomy, CC BY-SA 4.0) por
 * tools/render-referenciais.mjs e tools/render-osteologia.mjs — nada de
 * figura de livro. Os antigos cartões de anatomia escritos do banco viraram
 * os pontos-chave dos tópicos (data/topicos).
 *
 * Os de `curados.json` substituem os cartões gerados do banco de questões
 * nas outras matérias: um conceito por cartão, por eixo, escritos a partir
 * do gabarito e dos comentários, com figuras do Wikimedia Commons (autor e
 * licença na legenda).
 *
 * A ordem em que aparecem para a turma não é esta: é a de `units.ts`.
 *
 * O JSON não carrega tipos; `tests/flashcards.test.ts` confere a forma de
 * cada cartão, e é por isso que a conversão abaixo pode ser direta.
 */
export const seedDecks: readonly FlashDeck[] = [
  ...(anatomia as unknown as FlashDeck[]),
  ...(netter as unknown as FlashDeck[]),
  ...(semiologia as unknown as FlashDeck[]),
  ...(pressaoArterial as unknown as FlashDeck[]),
  ...(pele as unknown as FlashDeck[]),
  ...(virus as unknown as FlashDeck[]),
  ...(curados as unknown as FlashDeck[]),
  ...(histologia as unknown as FlashDeck[]),
];
