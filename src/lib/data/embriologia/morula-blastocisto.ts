/**
 * As 7 etapas embriologicamente corretas da transição Mórula → Blastocisto.
 *
 * Fontes:
 * - Moore, Persaud & Torchia — Embriologia Clínica (10ª/11ª ed.), cap. 2 e 3.
 * - Sadler — Langman Embriologia Médica (13ª/14ª ed.), cap. 3.
 */

export interface MorulaStep {
  readonly index: number;
  readonly id: string;
  readonly shortTitle: string;
  readonly title: string;
  /** Legenda curta exibida sempre abaixo do palco. */
  readonly caption: string;
  /** Explicação completa exibida ao clicar em "O que está acontecendo?". */
  readonly mechanism: string;
  readonly clinicalNote?: string;
  readonly source: string;
}

export const MORULA_BLASTOCYST_STEPS: readonly MorulaStep[] = [
  {
    index: 0,
    id: "morula",
    shortTitle: "1. Mórula",
    title: "1. Mórula (~16 blastômeros)",
    caption: "Massa maciça de ~16 blastômeros envolvidos pela zona pelúcida.",
    mechanism:
      "Por volta do 3º dia pós-fecundação, as clivagens sucessivas formam uma esfera maciça de 12 a 16 blastômeros dentro da zona pelúcida, sem aumento do volume total do concepto.",
    source: "Moore, cap. 2; Langman, cap. 3.",
  },
  {
    index: 1,
    id: "compactacao",
    shortTitle: "2. Compactação",
    title: "2. Compactação e junções celulares",
    caption: "Células se aproximam firmemente formando junções de adesão e oclusão.",
    mechanism:
      "A expressão de E-caderina aumenta o contato entre os blastômeros. As células externas desenvolvem junções oclusivas (selando a superfície) e as internas estabelecem junções comunicantes (gap), iniciando a polarização celular.",
    source: "Moore, cap. 2; Langman, cap. 3.",
  },
  {
    index: 2,
    id: "entrada-fluido",
    shortTitle: "3. Fluido uterino",
    title: "3. Entrada de líquido da cavidade uterina",
    caption: "Bombas de Na⁺/K⁺ puxam líquido uterino através da zona pelúcida para o interior.",
    mechanism:
      "Ao chegar à cavidade uterina (~4º dia), as células externas bombeiam íons sódio (Na⁺) para os espaços intercelulares internos. Por gradiente osmótico, água atravessa a zona pelúcida e penetra entre os blastômeros.",
    source: "Moore, cap. 2; Langman, cap. 3.",
  },
  {
    index: 3,
    id: "blastocele",
    shortTitle: "4. Blastocele",
    title: "4. Surgimento e crescimento da blastocele",
    caption: "Pequenos espaços com fluido coalescem em uma cavidade única: a blastocele.",
    mechanism:
      "O acúmulo contínuo de líquido funde as pequenas lacunas intercelulares em uma cavidade cheia de fluido chamada blastocele (cavidade blastocística), transformando a mórula maciça em uma estrutura oca.",
    source: "Moore, cap. 2; Langman, cap. 3.",
  },
  {
    index: 4,
    id: "trofoblasto",
    shortTitle: "5. Trofoblasto",
    title: "5. Deslocamento do trofoblasto para a periferia",
    caption: "Células externas achatam-se formando a parede epitelial periférica (trofoblasto).",
    mechanism:
      "Empurradas pela expansão da blastocele, as células externas polarizadas formam uma camada epitelial delgada ao redor de toda a cavidade: o trofoblasto, que originará a parte embrionária da placenta (citotrofoblasto e sinciciotrofoblasto).",
    source: "Moore, cap. 2 e 3; Langman, cap. 3.",
  },
  {
    index: 5,
    id: "embrioblasto",
    shortTitle: "6. Embrioblasto",
    title: "6. Agrupamento do embrioblasto em um polo",
    caption: "Células internas agrupam-se no polo embrionário (massa celular interna).",
    mechanism:
      "As células internas apolares permanecem unidas em um único polo da cavidade formando o embrioblasto (massa celular interna), que dará origem ao embrião propriamente dito (epiblasto e hipoblasto na 2ª semana).",
    source: "Moore, cap. 2; Langman, cap. 3.",
  },
  {
    index: 6,
    id: "blastocisto",
    shortTitle: "7. Blastocisto",
    title: "7. Blastocisto formado",
    caption: "Trofoblasto periférico, embrioblasto polar, blastocele ampla e zona pelúcida.",
    mechanism:
      "No 5º dia o blastocisto está completo. Em seguida ocorrerá a eclosão (degeneração da zona pelúcida) para que o trofoblasto possa aderir ao endométrio e iniciar a implantação.",
    clinicalNote:
      "Relevância clínica: a zona pelúcida impede a implantação precoce na tuba uterina. Se o transporte tubário atrasar e o blastocisto eclodir antes de chegar ao útero, ocorre gestação ectópica (mais comum na ampola tubária).",
    source: "Moore, cap. 3 (Implantação e gestação ectópica); Langman, cap. 3.",
  },
];

export function morulaStepAt(progress: number): MorulaStep {
  const idx = Math.max(0, Math.min(MORULA_BLASTOCYST_STEPS.length - 1, Math.floor(progress + 0.001)));
  return MORULA_BLASTOCYST_STEPS[idx]!;
}
