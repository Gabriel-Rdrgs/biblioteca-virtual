/**
 * As capas dos módulos de anatomia (lib/data/modulos/mac-1.ts): um render do
 * atlas 3D por módulo, que remete ao assunto. Saem em storage/resumos como
 * modulo-<id do módulo>.webp e são servidas por /api/resumos, atrás da senha.
 *
 * Tamanho de exibição: o card tem ~360 × 170 px no celular; 800 × 400 cobre
 * o dobro de pixels. Teto de 80 KB por capa.
 */
export default {
  folder: "resumos",
  width: 800,
  height: 400,
  maxKB: 80,
  shots: [
    {
      name: "modulo-anatomia-linguagem",
      mode: "planos",
      query: "plano=frontal&vista=perspective",
      focusY: 0.42,
    },
    { name: "modulo-anatomia-ossos-articulacoes-geral", query: "sistema=ossos", focusY: 0.45 },
    { name: "modulo-anatomia-musculo-geral", query: "estrutura=biceps-braquial", focusY: 0.45 },
    { name: "modulo-anatomia-cranio", query: "regiao=cabeca-pescoco&sistema=ossos", focusY: 0.42 },
    { name: "modulo-anatomia-face-pescoco", query: "regiao=cabeca-pescoco", focusY: 0.4 },
    { name: "modulo-anatomia-coluna-dorso", query: "regiao=dorso&sistema=ossos", focusY: 0.45 },
    { name: "modulo-anatomia-paredes-tronco", query: "estrutura=reto-do-abdome", focusY: 0.5 },
    {
      name: "modulo-anatomia-membro-superior-esqueleto",
      query: "estrutura=umero&sistema=ossos",
      focusY: 0.45,
    },
    { name: "modulo-anatomia-membro-superior-musculos", query: "estrutura=deltoide", focusY: 0.42 },
    { name: "modulo-anatomia-membro-superior-nervos-vasos", query: "nervo=radial", focusY: 0.5 },
    {
      name: "modulo-anatomia-membro-inferior-esqueleto",
      query: "regiao=coxa&sistema=ossos",
      focusY: 0.55,
    },
    {
      name: "modulo-anatomia-membro-inferior-musculos",
      query: "estrutura=reto-femoral",
      focusY: 0.5,
    },
    { name: "modulo-anatomia-membro-inferior-nervos", query: "nervo=isquiatico", focusY: 0.55 },
  ],
};
