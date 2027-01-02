/**
 * Fronteira de leitura para o domínio de Anatomia 3D e Nervos.
 * Páginas e componentes devem importar sempre daqui, nunca de `@/lib/data/anatomia`.
 */
export {
  allTrainableMuscles,
  anatomyData,
  anatomyLandmarks,
  anatomyLessons,
  getLesson,
  getRegion,
  landmarkCount,
  musclesOfNerveId,
  nerveIndex,
  nextLesson,
  regionIndex,
  regionsOfNerve,
  trainableMuscle,
} from "@/lib/data/anatomia";

export { MODEL_URL } from "@/lib/data/anatomia/model-url";
export { getNerve, nerves, nervesOfInnervation } from "@/lib/data/anatomia/nervos";
export { atlasNerves, nerveLines } from "@/lib/data/anatomia/nervos-atlas";
export { lessonsMentioning } from "@/lib/data/topicos/aulas";
