import { z } from "zod";

/**
 * Esquemas próprios dos resumos: desenhos em SVG gerados por código (sem
 * figura de livro, sem licença de terceiros). O resumo guarda só o spec — o
 * tipo do esquema e as opções —, e o desenho sai de
 * `components/topics/esquemas.tsx`. Os rótulos são fixos aqui, para o
 * desenho nunca dizer outra coisa que o texto da aula.
 */

export const RELATION_PAIRS = [
  "superior-inferior",
  "medial-lateral",
  "proximal-distal",
  "anterior-posterior",
] as const;
export type RelationPair = (typeof RELATION_PAIRS)[number];

export const esquemaSpecSchema = z
  .discriminatedUnion("kind", [
    /** O corpo na posição anatômica, com o que define cada parte. */
    z.object({ kind: z.literal("posicao") }).strict(),
    /** Os quatro planos sobre o corpo, de frente e de perfil. */
    z.object({ kind: z.literal("planos") }).strict(),
    /** Pares de termos de relação, como setas sobre o corpo. */
    z
      .object({
        kind: z.literal("termos"),
        pares: z.array(z.enum(RELATION_PAIRS)).min(1).max(RELATION_PAIRS.length),
      })
      .strict(),
    /** Plano, eixo perpendicular e o par de movimentos de cada um. */
    z.object({ kind: z.literal("eixos") }).strict(),
    /** Cortes longitudinal, transverso e oblíquo; o corte transverso do pé. */
    z.object({ kind: z.literal("corte") }).strict(),
    /** Como se lê o lado na radiografia e no corte axial. */
    z.object({ kind: z.literal("orientacao") }).strict(),
    // A célula (AES 1): esquemas didáticos, sem escala, sem figura de livro.
    /** A célula eucariótica animal com as organelas. */
    z.object({ kind: z.literal("celula") }).strict(),
    /** Célula procariótica ao lado da eucariótica. */
    z.object({ kind: z.literal("procarioto-eucarioto") }).strict(),
    /** A membrana plasmática no modelo do mosaico fluido. */
    z.object({ kind: z.literal("membrana") }).strict(),
    /** O caminho da proteína: RER → Golgi → secreção, membrana ou lisossomo. */
    z.object({ kind: z.literal("via-secretora") }).strict(),
    /** A mitocôndria: duas membranas, cristas, DNA circular e ribossomos próprios. */
    z.object({ kind: z.literal("mitocondria") }).strict(),
    /** Quem atravessa a bicamada sozinho e quem precisa de proteína. */
    z.object({ kind: z.literal("difusao") }).strict(),
    // A membrana plasmática (aula própria de AES 1).
    /** Moléculas anfifílicas na água: micela, bicamada aberta e vesícula. */
    z.object({ kind: z.literal("micela-bicamada") }).strict(),
    /** Os movimentos de um lipídeo na bicamada e quem catalisa o flip-flop. */
    z.object({ kind: z.literal("lipidio-movimentos") }).strict(),
    /** Os modos de uma proteína se prender à bicamada. */
    z.object({ kind: z.literal("proteinas-membrana") }).strict(),
    /** O citoesqueleto de espectrina sob a membrana da hemácia. */
    z.object({ kind: z.literal("hemacia-espectrina") }).strict(),
  ])
  .refine((s) => s.kind !== "termos" || new Set(s.pares).size === s.pares.length, "par repetido");

export type EsquemaSpec = z.infer<typeof esquemaSpecSchema>;
export type EsquemaKind = EsquemaSpec["kind"];

/** O que cada par de termos significa, nas palavras da aula. */
export const RELATION_LABELS: Record<RelationPair, readonly [string, string, string]> = {
  "superior-inferior": ["superior", "inferior", "mais perto do vértice · da planta do pé"],
  "medial-lateral": ["medial", "lateral", "mais perto · mais longe do plano mediano"],
  "proximal-distal": ["proximal", "distal", "mais perto · mais longe da raiz do membro"],
  "anterior-posterior": ["anterior", "posterior", "na frente do corpo · mais perto do dorso"],
};

/** Os planos, cada um com o par que separa (a tabela da seção 3). */
export const PLANE_LEGEND = [
  { id: "mediano", label: "Mediano", splits: "direita × esquerda (metades)" },
  { id: "sagital", label: "Sagital", splits: "direita × esquerda (partes desiguais)" },
  { id: "frontal", label: "Frontal (coronal)", splits: "anterior × posterior" },
  { id: "transverso", label: "Transverso (axial)", splits: "superior × inferior" },
] as const;
export type PlaneId = (typeof PLANE_LEGEND)[number]["id"];

/** Plano → eixo perpendicular → par de movimentos (a tabela da seção 5). */
export const AXIS_PANELS = [
  { plane: "Plano sagital", axis: "eixo laterolateral", moves: "flexão · extensão" },
  { plane: "Plano frontal", axis: "eixo anteroposterior", moves: "abdução · adução" },
  { plane: null, axis: "eixo longitudinal da parte", moves: "rotação medial · lateral" },
] as const;

/**
 * A descrição do esquema para quem não vê a imagem: vai no `<desc>` do SVG e
 * repete, em frase, tudo o que o desenho mostra.
 */
export function describeEsquema(spec: EsquemaSpec): string {
  switch (spec.kind) {
    case "posicao":
      return "Corpo de pé, de frente: cabeça e olhos voltados para a frente, membros superiores ao lado do tronco com as palmas voltadas anteriormente (polegares para fora), membros inferiores próximos, pés paralelos com os dedos para a frente.";
    case "planos":
      return `Corpo de frente e de perfil, cortado pelos planos: ${PLANE_LEGEND.map(
        (p) => `${p.label.toLowerCase()}, que separa ${p.splits}`,
      ).join("; ")}.`;
    case "termos":
      return `Setas sobre o corpo: ${spec.pares
        .map((p) => {
          const [a, b, what] = RELATION_LABELS[p];
          return `${a} e ${b} (${what})`;
        })
        .join("; ")}.`;
    case "eixos":
      return `Três desenhos de plano e eixo: ${AXIS_PANELS.map((p) =>
        p.plane ? `${p.plane.toLowerCase()} com ${p.axis}, ${p.moves}` : `${p.axis}, ${p.moves}`,
      ).join("; ")}. O eixo é sempre perpendicular ao plano do movimento.`;
    case "corte":
      return "Um segmento de membro com três cortes: longitudinal, ao longo do eixo maior da parte; transverso, perpendicular a ele; oblíquo, fora dos planos. Ao lado, o pé de perfil: como o eixo do pé é horizontal, o corte transverso do pé é vertical, no plano frontal.";
    case "celula":
      return "Célula eucariótica animal em corte, sem escala: a membrana plasmática por fora; o núcleo com nucléolo, envoltório de duas membranas e poros, contínuo com o retículo endoplasmático rugoso (com ribossomos); o retículo liso em túbulos; o complexo de Golgi em pilha de cisternas perto do núcleo, com vesículas; mitocôndrias de duas membranas com cristas; lisossomos e peroxissomos de uma membrana; ribossomos livres e os filamentos do citoesqueleto.";
    case "procarioto-eucarioto":
      return "À esquerda, a célula procariótica, pequena: parede, membrana plasmática, nucleoide com DNA circular sem envoltório, ribossomos 70S e nenhuma organela membranosa. À direita, a eucariótica, muito maior: núcleo com envoltório e DNA linear com histonas, ribossomos 80S, organelas de membrana (mitocôndria, retículo, Golgi, lisossomo) e citoesqueleto.";
    case "membrana":
      return "Corte da membrana plasmática no mosaico fluido: duas camadas de fosfolipídios com as cabeças polares voltadas para a água dos dois lados e as caudas apolares no meio; colesterol entre as caudas; uma proteína integral que atravessa a bicamada (transmembrana) e uma periférica presa à face interna; açúcares de glicoproteínas e glicolipídios só na face externa, formando o glicocálice; uma balsa lipídica mais espessa, rica em colesterol e esfingolipídios, na lâmina externa.";
    case "via-secretora":
      return "O caminho de uma proteína com sequência sinal: o ribossomo no retículo endoplasmático rugoso coloca a cadeia dentro da cisterna, onde começa a glicosilação; vesículas a levam à face cis do Golgi; a cadeia atravessa as cisternas até a rede trans, que separa três destinos: vesícula de secreção (exocitose), membrana plasmática e, para as enzimas marcadas com manose-6-fosfato, o lisossomo (via endossomo tardio).";
    case "mitocondria":
      return "Mitocôndria em corte longitudinal: membrana externa lisa, membrana interna dobrada em cristas, espaço entre as membranas e a matriz por dentro, com várias cópias de DNA circular e ribossomos próprios, parecidos com os das bactérias. Ao lado, a herança: as mitocôndrias do zigoto vêm do óvulo.";
    case "difusao":
      return "A bicamada lipídica com quatro moléculas chegando: a apolar e lipossolúvel (um fármaco lipossolúvel, por exemplo) atravessa sozinha, a favor do gradiente; a água e moléculas polares pequenas, como a ureia e o glicerol, passam por caminhos hidrofílicos formados por proteínas; íons e moléculas polares maiores só atravessam por proteína transportadora ou canal.";
    case "micela-bicamada":
      return "Moléculas anfifílicas na água, cabeças polares por fora e caudas apolares escondidas. Molécula em forma de cone, com uma cauda só, forma a micela, uma esfera com as caudas no centro. Molécula em forma de cilindro, com duas caudas, como o fosfolipídeo, forma a bicamada; uma bicamada aberta deixa as caudas da borda expostas à água, o que é desfavorável, e por isso se fecha sobre si mesma num compartimento selado, a vesícula (lipossomo), com água dentro e fora.";
    case "lipidio-movimentos":
      return "Uma bicamada com os movimentos de um fosfolipídeo: difusão lateral, rápida, trocando de lugar com o vizinho no mesmo folheto; rotação em torno do próprio eixo; flexão das caudas; e o flip-flop, a passagem de um folheto para o outro, raro sem catálise. Embaixo, as três enzimas do flip-flop: a flipase leva fosfatidilserina e fosfatidiletanolamina de fora para dentro gastando ATP; a flopase leva de dentro para fora, também com ATP; a scramblase mistura nos dois sentidos, sem ATP, e é ativada pelo cálcio.";
    case "proteinas-membrana":
      return "Uma bicamada com seis modos de prender uma proteína: transmembrana de passagem única, em uma alfa-hélice; transmembrana de passagem múltipla, em várias hélices; barril beta, como as porinas; proteína do lado do citosol presa por uma hélice anfifílica; proteína do lado do citosol presa por um lipídeo ligado a ela (ácido graxo ou grupo prenila); e, do lado de fora, proteína presa por âncora de GPI. Ao lado, uma proteína periférica presa só a outra proteína, que sai com sal ou mudança de pH; as demais só saem com detergente. Os açúcares ficam sempre na face externa.";
    case "hemacia-espectrina":
      return "À esquerda, a hemácia bicôncava. À direita, a face citosólica da sua membrana: uma malha de espectrina (cadeias alfa e beta trançadas) cujos nós são complexos juncionais com actina curta e banda 4.1; a malha se prende à membrana pela anquirina, que liga a espectrina à banda 3, o trocador de cloreto por bicarbonato, e pela banda 4.1, que liga à glicoforina. Sem espectrina suficiente, a hemácia fica esférica e frágil.";
    case "orientacao":
      return "À esquerda, a radiografia de frente: o lado direito do paciente aparece à esquerda de quem lê. À direita, o corte axial visto dos pés da maca, com o paciente em decúbito dorsal: de novo, a direita do paciente fica à esquerda da tela, a face anterior para cima e a posterior, junto da maca, para baixo.";
  }
}

/** O nome de cada esquema, para o rótulo acessível. */
export const ESQUEMA_TITLES: Record<EsquemaKind, string> = {
  posicao: "Esquema da posição anatômica",
  planos: "Esquema dos planos anatômicos",
  termos: "Esquema dos termos de relação",
  eixos: "Esquema de planos, eixos e movimentos",
  corte: "Esquema dos tipos de corte",
  orientacao: "Esquema da leitura do lado nas imagens",
  celula: "Esquema da célula eucariótica e suas organelas",
  "procarioto-eucarioto": "Esquema da célula procariótica e da eucariótica",
  membrana: "Esquema da membrana plasmática (mosaico fluido)",
  "via-secretora": "Esquema da via secretora e do endereçamento ao lisossomo",
  mitocondria: "Esquema da mitocôndria",
  difusao: "Esquema da passagem de moléculas pela bicamada",
  "micela-bicamada": "Esquema da micela, da bicamada e da vesícula",
  "lipidio-movimentos": "Esquema dos movimentos dos lipídeos e do flip-flop",
  "proteinas-membrana": "Esquema dos modos de associação das proteínas à membrana",
  "hemacia-espectrina": "Esquema do citoesqueleto de espectrina da hemácia",
};
