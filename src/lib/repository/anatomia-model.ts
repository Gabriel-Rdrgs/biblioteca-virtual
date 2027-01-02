/**
 * URL pública do modelo 3D — mantida em módulo isolado para que componentes
 * cliente (`anatomy-viewer.tsx`) não puxem os JSONs de anatomia para o bundle.
 */
export { MODEL_URL } from "@/lib/data/anatomia/model-url";
