/**
 * Fronteira de leitura para o domínio de Histologia (Microscópio Virtual).
 * Páginas e componentes devem importar sempre daqui, nunca de `@/lib/data/histologia`.
 */
export { SLIDES_CREDIT, histologySlides } from "@/lib/data/histologia";
export * from "@/lib/data/histologia/catalog";
export { loadSlide } from "@/lib/data/histologia/contours";
