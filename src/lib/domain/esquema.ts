import { z } from "zod";
import {
  SUS_FIGURES,
  SUS_FIGURE_KINDS,
  describeDataFigure,
  describeSusFigure,
  type SusFigureKind,
} from "./esquemas-sus";
import {
  OSSO_FIGURES,
  OSSO_FIGURE_KINDS,
  isOssoFigureKind,
  type OssoFigureKind,
} from "./esquemas-osso";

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
    // Transporte e homeostase (aula própria de AES 1).
    /** A hemácia em meio hipotônico, isotônico e hipertônico. */
    z.object({ kind: z.literal("tonicidade") }).strict(),
    /** A transportadora em três estados (fora, ocluída, dentro) ao lado do canal. */
    z.object({ kind: z.literal("acesso-alternado") }).strict(),
    /** Uniporte, simporte e antiporte. */
    z.object({ kind: z.literal("transporte-acoplado") }).strict(),
    /** A velocidade de transporte: reta da difusão simples e curva que satura. */
    z.object({ kind: z.literal("cinetica-transporte") }).strict(),
    /** A bomba de Na⁺/K⁺: 3 Na⁺ para fora, 2 K⁺ para dentro, 1 ATP. */
    z.object({ kind: z.literal("bomba-na-k") }).strict(),
    /** O enterócito: simporte Na⁺-glicose no ápice, GLUT2 e bomba na base. */
    z.object({ kind: z.literal("enterocito-glicose") }).strict(),
    /** O potencial de repouso: K⁺ saindo pelo canal de escape e o equilíbrio. */
    z.object({ kind: z.literal("potencial-membrana") }).strict(),
    /** O potencial de ação em cinco fases e o estado dos canais. */
    z.object({ kind: z.literal("potencial-acao") }).strict(),
    /** Fagocitose, pinocitose e endocitose mediada por receptor. */
    z.object({ kind: z.literal("endocitose") }).strict(),
    /** A hipótese do sinal: PRS, receptor, translócon e peptidase sinal. */
    z.object({ kind: z.literal("sinal-srp") }).strict(),
    /** Proteína solúvel, de passagem única e de múltipla passagem no RE. */
    z.object({ kind: z.literal("topologia-membrana") }).strict(),
    /** O bloco de 14 açúcares e o ciclo da calnexina. */
    z.object({ kind: z.literal("glicosilacao-calnexina") }).strict(),
    /** Ida por COPII, volta por COPI e o receptor de KDEL. */
    z.object({ kind: z.literal("copii-copi") }).strict(),
    /** As cisternas do Golgi, de cis a trans, e o que cada uma faz. */
    z.object({ kind: z.literal("golgi-compartimentos") }).strict(),
    /** Rab, SNAREs e NSF na fusão de vesículas. */
    z.object({ kind: z.literal("fusao-snare") }).strict(),
    /** Secreção constitutiva e regulada numa célula polarizada. */
    z.object({ kind: z.literal("secrecao-regulada") }).strict(),
    z.object({ kind: z.literal("lisossomo-estrutura") }).strict(),
    z.object({ kind: z.literal("vias-lisossomo") }).strict(),
    z.object({ kind: z.literal("endossomo-maturacao") }).strict(),
    z.object({ kind: z.literal("destinos-receptores") }).strict(),
    z.object({ kind: z.literal("autofagia") }).strict(),
    z.object({ kind: z.literal("proteassomo") }).strict(),
    z.object({ kind: z.literal("peroxissomo") }).strict(),
    z.object({ kind: z.literal("respiracao-etapas") }).strict(),
    z.object({ kind: z.literal("cadeia-respiratoria") }).strict(),
    z.object({ kind: z.literal("atp-sintase") }).strict(),
    z.object({ kind: z.literal("desacopladores") }).strict(),
    z.object({ kind: z.literal("importacao-mitocondrial") }).strict(),
    z.object({ kind: z.literal("dna-mitocondrial") }).strict(),
    z.object({ kind: z.literal("heranca-mitocondrial") }).strict(),
    z.object({ kind: z.literal("endossimbiose") }).strict(),
    z.object({ kind: z.literal("tres-filamentos") }).strict(),
    z.object({ kind: z.literal("microtubulo-estrutura") }).strict(),
    z.object({ kind: z.literal("instabilidade-dinamica") }).strict(),
    z.object({ kind: z.literal("centrossomo") }).strict(),
    z.object({ kind: z.literal("motores-microtubulo") }).strict(),
    z.object({ kind: z.literal("axonema") }).strict(),
    z.object({ kind: z.literal("actina-dinamica") }).strict(),
    z.object({ kind: z.literal("sarcomero") }).strict(),
    z.object({ kind: z.literal("ciclo-miosina") }).strict(),
    z.object({ kind: z.literal("filamento-intermediario") }).strict(),
    z.object({ kind: z.literal("migracao-celular") }).strict(),
    z.object({ kind: z.literal("nucleo-interfasico") }).strict(),
    z.object({ kind: z.literal("complexo-poro") }).strict(),
    z.object({ kind: z.literal("transporte-nuclear") }).strict(),
    z.object({ kind: z.literal("nucleossomo") }).strict(),
    z.object({ kind: z.literal("compactacao-cromatina") }).strict(),
    z.object({ kind: z.literal("eucromatina-heterocromatina") }).strict(),
    z.object({ kind: z.literal("nucleolo-ribossomos") }).strict(),
    z.object({ kind: z.literal("cromossomo-metafasico") }).strict(),
    z.object({ kind: z.literal("envoltorio-mitose") }).strict(),
    // IESCG I (SUS e atenção primária): linhas do tempo e quadros das normas.
    /** Os marcos de 1923 a 1993, da caixa ferroviária ao fim do INAMPS. */
    z.object({ kind: z.literal("sus-linha-tempo") }).strict(),
    /** CAPs → institutos → INPS → INAMPS → Ministério da Saúde → extinção. */
    z.object({ kind: z.literal("sus-caixas-inamps") }).strict(),
    /** Quem era atendido onde antes de 1988 e depois. */
    z.object({ kind: z.literal("sus-acesso-antes-depois") }).strict(),
    /** Saúde × Previdência em 1975 e a direção única por esfera depois de 1990. */
    z.object({ kind: z.literal("sus-dois-ministerios") }).strict(),
    /** Quem pagava em 1923, em 1935 e no SUS. */
    z.object({ kind: z.literal("sus-financiamento-caixas") }).strict(),
    /** Os quadros e linhas do tempo feitos de dados (domain/esquemas-sus). */
    z.object({ kind: z.enum(SUS_FIGURE_KINDS) }).strict(),
    // Osteologia (anatomia, MAC I): dois desenhos de forma e quatro quadros de dados.
    /** O osso longo em crescimento, em corte: partes, membranas e vasos. */
    z.object({ kind: z.literal("osso-longo") }).strict(),
    /** O osso compacto (ósteons) ao lado do esponjoso (trabéculas). */
    z.object({ kind: z.literal("compacto-esponjoso") }).strict(),
    /** Endocondral, remodelação, consolidação e cálcio (domain/esquemas-osso). */
    z.object({ kind: z.enum(OSSO_FIGURE_KINDS) }).strict(),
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
  if (isSusFigureKind(spec.kind)) return describeSusFigure(spec.kind);
  if (isOssoFigureKind(spec.kind)) return describeDataFigure(OSSO_FIGURES[spec.kind]);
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
    case "tonicidade":
      return "Três hemácias. Em meio hipotônico, com menos soluto fora, a água entra, a célula incha e, se passar do limite, se rompe (lise). Em meio isotônico, entra tanta água quanto sai e a forma bicôncava se mantém. Em meio hipertônico, com mais soluto fora, a água sai e a célula murcha, com o contorno crenado. Quem decide o sentido da água é o soluto que não atravessa a membrana.";
    case "acesso-alternado":
      return "Uma bicamada com quatro proteínas. As três primeiras são a mesma proteína transportadora em estados diferentes: aberta para fora, com o soluto entrando no sítio; ocluída, com o soluto preso no meio e fechada dos dois lados; e aberta para dentro, soltando o soluto no citosol. Ela nunca fica aberta dos dois lados ao mesmo tempo. Separado, um canal: um poro contínuo, aberto dos dois lados, com íons passando em fila, muito mais depressa.";
    case "transporte-acoplado":
      return "Três proteínas transportadoras na membrana. O uniporte leva um soluto só. O simporte leva dois juntos no mesmo sentido: a molécula transportada e o íon que fornece a energia, em geral o sódio. O antiporte leva dois em sentidos opostos: o íon entra e a outra molécula sai.";
    case "cinetica-transporte":
      return "Gráfico da velocidade de transporte em função da concentração do soluto. A difusão simples e o transporte por canal crescem em linha reta. A transportadora segue uma curva que sobe e depois se achata num teto, a velocidade máxima (Vmáx), quando todas as proteínas estão ocupadas; a concentração em que a velocidade é metade da máxima é o Km, que mede a afinidade.";
    case "bomba-na-k":
      return "A bomba de sódio e potássio na membrana. Fora, sódio cerca de 145 milimolar e potássio cerca de 5; dentro, sódio 5 a 15 e potássio cerca de 140. A cada ATP gasto, a bomba se fosforila num aspartato (é uma ATPase do tipo P), leva 3 íons sódio para fora e 2 íons potássio para dentro, contra os gradientes. Como sai uma carga positiva a mais por ciclo, ela é eletrogênica: o lado de dentro fica negativo.";
    case "enterocito-glicose":
      return "Uma célula do epitélio intestinal entre duas vizinhas, unidas no alto por junções oclusivas. Na face de cima, coberta de microvilos e voltada para o lúmen, um simporte leva sódio e glicose juntos para dentro, a glicose contra o seu gradiente. Dentro, a glicose fica alta e o sódio baixo. Na face de baixo, voltada para o sangue, a glicose sai a favor do gradiente por um uniporte passivo, o GLUT2, e a bomba de sódio e potássio põe o sódio para fora e mantém o gradiente que move tudo.";
    case "potencial-membrana":
      return "Uma membrana com um canal de escape de potássio. Dentro, potássio cerca de 140 milimolar; fora, cerca de 5. O potássio sai pelo canal a favor da concentração e cada íon que sai deixa um ânion fixo para trás: forma-se uma camada de cargas positivas fora e negativas dentro, rente à membrana. A força elétrica passa a puxar o potássio de volta; quando as duas forças se igualam, não há fluxo líquido: é o potencial de equilíbrio do potássio, cerca de menos 89 milivolts pela equação de Nernst a 37 graus. Basta sair cerca de um cem mil avos do potássio da célula, e a concentração quase não muda. O repouso real fica entre menos 20 e menos 120 milivolts, conforme a célula.";
    case "potencial-acao":
      return "Gráfico do potencial de membrana no tempo, em alguns milissegundos. 1: repouso perto de menos 70 milivolts, canais de sódio fechados. 2: um estímulo leva a membrana ao limiar; os canais de sódio controlados por voltagem abrem, o sódio entra e despolariza mais, abrindo mais canais. 3: o pico chega perto do potencial de equilíbrio do sódio, positivo. 4: os canais de sódio se inativam e os de potássio abrem; o potássio sai e a membrana volta a ficar negativa, passando um pouco do repouso. 5: período refratário, enquanto os canais de sódio inativados ainda não podem reabrir.";
    case "endocitose":
      return "Três formas de a célula englobar material. Na fagocitose, pseudópodos abraçam uma partícula grande, como uma bactéria, e formam um fagossomo. Na pinocitose, a membrana se afunda e forma uma vesícula pequena com líquido e o que estiver dissolvido nele. Na endocitose mediada por receptor, o ligante se prende a receptores reunidos numa depressão revestida de proteína, que se fecha numa vesícula: é seletiva, traz muita molécula com pouca água, como a transferrina que leva ferro.";
    case "sinal-srp":
      return "Quatro momentos sobre a membrana do retículo endoplasmático, com o citosol em cima e o lúmen embaixo. 1: num ribossomo livre, a sequência sinal, um trecho apolar do começo da cadeia, sai do ribossomo. 2: a partícula de reconhecimento de sinal (PRS) prende o sinal e pausa a tradução. 3: a PRS encontra o seu receptor na membrana do RE e entrega o ribossomo ao translócon (Sec61); com a hidrólise de GTP, a PRS se solta e a tradução recomeça. 4: a cadeia entra no lúmen pelo poro enquanto é feita; a peptidase sinal corta o sinal, e no lúmen a chaperona BiP ajuda a dobrar.";
    case "topologia-membrana":
      return "Três proteínas e a membrana do retículo, com o citosol em cima e o lúmen embaixo. A proteína solúvel tem o sinal no começo, que é cortado, e fica inteira no lúmen, a caminho da secreção. A de passagem única tem, depois do sinal, uma sequência de parada da transferência: uma hélice apolar que fica presa na membrana, com a ponta N no lúmen e a ponta C no citosol. A de múltipla passagem alterna sinais de início e de parada e cruza a membrana várias vezes. O lúmen equivale ao lado de fora da célula, e o lado de cada trecho, decidido no RE, não muda depois.";
    case "glicosilacao-calnexina":
      return "A glicosilação ligada ao nitrogênio no retículo. 1: um bloco pronto de 14 açúcares (2 N-acetilglicosaminas, 9 manoses e 3 glicoses) passa de um lipídeo, o dolicol, para uma asparagina da cadeia, pela oligossacaril transferase. 2: duas glicoses são retiradas e sobra uma. 3: a calnexina, uma lectina da membrana do RE, segura a proteína pela glicose que sobrou e a ajuda a dobrar. 4: a última glicose sai e a proteína é solta; se dobrou, segue para o Golgi; se não, uma glicosiltransferase devolve uma glicose e o ciclo recomeça. Se demorar demais, uma manosidase lenta tira manoses, e a cadeia volta ao citosol pelo translócon, recebe ubiquitina e é destruída no proteassomo.";
    case "copii-copi":
      return "O retículo à esquerda, o compartimento intermediário RE-Golgi no meio e a face cis do Golgi à direita. Na ida, vesículas com capa de COPII (montada pela GTPase Sar1) saem dos sítios de saída do RE e se fundem no compartimento intermediário, que segue ao Golgi por microtúbulos. Na volta, vesículas com capa de COPI (montada pela ARF) levam de volta ao RE o que escapou: o receptor de KDEL prende no Golgi, onde o pH é mais ácido, as proteínas solúveis do RE com essa marca, como a BiP, e as solta no RE, de pH neutro. As proteínas de membrana do RE voltam pela marca KKXX.";
    case "golgi-compartimentos":
      return "Uma pilha do Golgi, de baixo para cima. A rede cis, perto do retículo e do núcleo, recebe o que vem do RE, devolve o que escapou por vesículas COPI e marca com manose-6-fosfato as enzimas que vão ao lisossomo. A cisterna cis tira manoses. A cisterna média tira manoses e põe N-acetilglicosamina. A cisterna trans põe galactose e ácido siálico, e é ali e na rede trans que ocorre a sulfatação. A rede trans separa a carga para três destinos: lisossomo, grânulos de secreção e membrana plasmática.";
    case "fusao-snare":
      return "A fusão de uma vesícula com a membrana-alvo em três passos. 1: uma GTPase Rab na vesícula, com suas proteínas de ancoragem, prende a vesícula ao alvo certo. 2: a SNARE da vesícula (v-SNARE) se enrola com as SNAREs do alvo (t-SNAREs) num feixe de quatro hélices, que puxa as duas membranas até se tocarem. 3: as membranas se fundem e o conteúdo sai do outro lado; depois, a ATPase NSF gasta ATP para desenrolar as SNAREs e reaproveitá-las.";
    case "secrecao-regulada":
      return "Uma célula secretora polarizada, com o lúmen da glândula em cima. Na base, o núcleo cercado de retículo rugoso; acima dele, o Golgi. Na via constitutiva, pequenas vesículas saem do Golgi o tempo todo e se fundem com a membrana sem esperar sinal, como o colágeno do fibroblasto e as proteínas do soro do hepatócito. Na via regulada, grânulos imaturos viram grânulos maduros, com o conteúdo cada vez mais concentrado, acumulam no ápice e só se fundem com a membrana quando chega o sinal, em geral a subida do cálcio no citosol: enzimas digestivas, hormônios e neurotransmissores.";
    case "lisossomo-estrutura":
      return "Um lisossomo e o citosol em volta. Dentro, o pH fica entre 4,5 e 5 e há cerca de 40 hidrolases ácidas; fora, o citosol tem pH perto de 7,2. A bomba de prótons, uma ATPase do tipo V, gasta ATP para jogar H⁺ para dentro e manter o lúmen ácido. Transportadoras da membrana devolvem ao citosol os aminoácidos, açúcares e nucleotídeos da digestão, para serem reusados. As proteínas da membrana têm muitos açúcares voltados para o lúmen, que as protegem das próprias enzimas. Se uma enzima escapar, o pH neutro do citosol a deixa quase inativa: é a dupla proteção.";
    case "vias-lisossomo":
      return "As quatro vias que levam material ao lisossomo, no centro. Pela endocitose, vesículas da membrana plasmática chegam ao endossomo precoce, que amadurece em endossomo tardio cheio de vesículas internas e se funde com o lisossomo. Pela macropinocitose, grandes bolsas de líquido seguem o mesmo destino. Pela fagocitose, uma partícula grande, como uma bactéria, fica num fagossomo que se funde com o lisossomo. Pela autofagia, uma membrana dupla envolve parte da própria célula, como uma mitocôndria velha, e forma o autofagossomo. Em todas, as hidrolases vêm da rede trans do Golgi, marcadas com manose-6-fosfato.";
    case "endossomo-maturacao":
      return "O caminho da vesícula endocítica até o lisossomo. A vesícula de clatrina perde a capa e se funde ao endossomo precoce, perto da membrana, com pH perto de 6,5: ali muitos ligantes se soltam dos receptores, e os receptores voltam à superfície por túbulos de reciclagem. O endossomo precoce amadurece em endossomo tardio, mais fundo e mais ácido (pH perto de 6), com vesículas internas: é o corpo multivesicular. Vesículas da rede trans do Golgi trazem hidrolases presas ao receptor de manose-6-fosfato; no meio ácido a enzima se solta e o receptor volta ao Golgi. O endossomo tardio se funde com o lisossomo, de pH perto de 5 e já sem o receptor de manose-6-fosfato.";
    case "destinos-receptores":
      return "Três receptores que entram pela mesma via e têm destinos diferentes. O receptor de LDL solta a partícula no endossomo ácido e volta à membrana, enquanto a LDL segue ao lisossomo e libera colesterol. O receptor de transferrina segura a transferrina, que perde o ferro no meio ácido e volta presa ao receptor, para se soltar só no pH neutro do lado de fora. O receptor de EGF, depois de ativado, recebe ubiquitina, vai para as vesículas internas do endossomo tardio e é destruído no lisossomo junto com o EGF: a célula fica com menos receptor e responde menos, a regulação negativa.";
    case "autofagia":
      return "A autofagia em cinco passos, da esquerda para a direita. 1: na falta de nutrientes, a cinase mTORC1 se desliga e libera o início. 2: uma membrana em crescente, o fagóforo, que cresce com vesículas que trazem a proteína ATG9, envolve a carga, aqui uma mitocôndria. 3: a membrana se fecha e forma o autofagossomo, de membrana dupla. 4: a membrana externa se funde com o lisossomo por SNAREs, e a vesícula interna fica solta dentro do autolisossomo. 5: as hidrolases digerem a membrana interna e a carga, e os produtos voltam ao citosol. Pode ser seletiva, para mitocôndrias danificadas ou micróbios, ou não seletiva, quando a célula passa fome.";
    case "proteassomo":
      return "À esquerda, a marcação: a enzima E1 ativa a ubiquitina gastando ATP, a E2 a recebe, e a E3 reconhece a proteína-alvo e transfere a ubiquitina para ela; repetido, isso forma uma cadeia de ubiquitinas. À direita, o proteassomo 26S: um cilindro central, o 20S, feito de quatro anéis de sete subunidades (dois α nas pontas e dois β no meio, onde ficam os sítios que cortam), com uma tampa 19S em cada ponta. A tampa reconhece a cadeia, tira a ubiquitina para reuso e desdobra a proteína gastando ATP; a cadeia entra no cilindro e sai em peptídeos curtos, que viram aminoácidos no citosol.";
    case "peroxissomo":
      return "Um peroxissomo, de membrana simples, sem DNA nem ribossomos, às vezes com um cristaloide de enzima no centro. As oxidases usam oxigênio para tirar hidrogênio de um substrato e formam peróxido de hidrogênio (RH₂ + O₂ → R + H₂O₂); a catalase decompõe o peróxido (2 H₂O₂ → 2 H₂O + O₂) ou o usa para oxidar outras moléculas, como o etanol. Acima, a entrada de proteínas: a sequência de três aminoácidos na ponta C (SKL) é reconhecida pelo receptor Pex5 no citosol, que leva a proteína já dobrada para dentro e volta. À direita, as funções: β-oxidação dos ácidos graxos de cadeia muito longa, primeiro passo dos plasmalogênios da mielina e destoxificação no fígado e no rim.";
    case "respiracao-etapas":
      return "Da glicose ao ATP em etapas. No citosol, a glicólise quebra a glicose em duas moléculas de piruvato e rende só 2 ATP, sem precisar de oxigênio. O piruvato entra na mitocôndria e vira acetil-CoA, liberando CO₂; os ácidos graxos também viram acetil-CoA pela β-oxidação, na matriz. O acetil-CoA entra no ciclo de Krebs, que solta CO₂ e enche os transportadores de elétrons NADH e FADH₂. Esses elétrons vão para a cadeia respiratória da membrana interna, onde o oxigênio vira água e a ATP-sintase produz a maior parte do ATP.";
    case "cadeia-respiratoria":
      return "A membrana interna da mitocôndria em faixa horizontal, com o espaço intermembranas em cima e a matriz embaixo. Os elétrons do NADH entram pelo complexo I; os do succinato, pelo complexo II. Os dois passam os elétrons à ubiquinona (Q), que os leva ao complexo III; o citocromo c, uma proteína pequena do lado de fora, leva-os ao complexo IV, onde o oxigênio recebe quatro elétrons e quatro prótons e vira duas moléculas de água. Os complexos I, III e IV bombeiam prótons da matriz para o espaço intermembranas; o II não bombeia. À direita, a ATP-sintase deixa os prótons voltarem à matriz e usa esse fluxo para fazer ATP. O cianeto bloqueia o complexo IV.";
    case "atp-sintase":
      return "A ATP-sintase atravessando a membrana interna. Na membrana fica a parte Fo: um anel de subunidades c (oito nos mamíferos) ao lado da subunidade a. Os prótons do espaço da crista entram por um meio-canal da subunidade a, prendem-se ao anel, giram com ele e saem para a matriz por outro meio-canal: o anel gira como uma turbina. A haste central, presa ao anel, gira dentro da cabeça F1, na matriz, formada por três subunidades α e três β alternadas; a haste lateral segura a cabeça para que ela não gire junto. A cada volta, cada β muda de forma e as três juntas produzem três ATP a partir de ADP e fosfato.";
    case "desacopladores":
      return "Três painéis da membrana interna. No primeiro, acoplado, a cadeia bombeia prótons e eles voltam pela ATP-sintase, que faz ATP. No segundo, desacoplado, os prótons voltam por outro caminho, a termogenina (proteína desacopladora) da gordura parda ou o dinitrofenol, e a energia do gradiente sai como calor, com pouco ATP. No terceiro, bloqueado, o cianeto prende o complexo IV: os elétrons param, não há bombeamento, nem gradiente, nem ATP.";
    case "importacao-mitocondrial":
      return "Uma proteína feita no citosol entrando na matriz. No citosol, a chaperona hsp70 a mantém desdobrada, gastando ATP. A ponta inicial tem um sinal em hélice com cargas positivas, reconhecido pelo complexo TOM da membrana externa. A cadeia passa pelo TOM e, num ponto de contato entre as membranas, pelo TIM23 da membrana interna; o potencial elétrico da membrana interna, com a matriz negativa, puxa o sinal positivo. Na matriz, outra hsp70 puxa a cadeia gastando ATP, uma peptidase corta o sinal e a hsp60 ajuda a proteína a se dobrar.";
    case "dna-mitocondrial":
      return "O DNA mitocondrial humano como um anel de cerca de 16.600 pares de bases, presente em várias cópias. Ele codifica 13 proteínas, todas partes da cadeia respiratória ou da ATP-sintase, 2 RNAs ribossômicos e 22 RNAs transportadores; quase não tem trecho não codificador e não tem íntrons. Cerca de mil outras proteínas da mitocôndria vêm do núcleo, como as enzimas do ciclo de Krebs e a DNA-polimerase. O código genético é um pouco diferente (UGA lê triptofano, e não parada) e o ribossomo, de tipo bacteriano, é inibido pelo cloranfenicol.";
    case "heranca-mitocondrial":
      return "À esquerda, um óvulo com muitas mitocôndrias, algumas com DNA mutado: a mistura de DNA normal e mutado na mesma célula é a heteroplasmia. As mitocôndrias do espermatozoide são eliminadas, por isso o DNA mitocondrial vem da mãe. Nas divisões, as mitocôndrias se repartem ao acaso, e as células filhas recebem proporções diferentes: com poucas mutadas não há sintoma; acima de um limiar, a célula falha. A mãe passa a todos os filhos, mas só as filhas passam adiante; músculo e nervo, que gastam muito ATP, são os mais afetados.";
    case "endossimbiose":
      return "Três etapas da origem da mitocôndria. Primeiro, uma célula ancestral engloba uma bactéria aeróbia. Depois, a bactéria passa a viver dentro de uma vesícula, sem ser digerida. Por fim, vira mitocôndria e transfere a maior parte de seus genes para o núcleo. A membrana externa lembra a da célula hospedeira; a interna, com cardiolipina e a cadeia respiratória, lembra a da bactéria. Indícios: DNA circular, ribossomos de tipo bacteriano, divisão por fissão e sensibilidade a antibióticos.";
    case "tres-filamentos":
      return "Os três filamentos do citoesqueleto lado a lado, em corte e de lado. O filamento de actina é o mais fino (cerca de 5 a 8 nanômetros), feito de actina globular, polar, com ATP e motores do tipo miosina; dá forma, sustenta o córtex e move a célula. O microtúbulo é um tubo oco de cerca de 25 nanômetros, feito de tubulina α e β, polar, com GTP e motores cinesina e dineína; faz o transporte, o fuso e os cílios. O filamento intermediário, de cerca de 10 nanômetros, é um cabo de proteínas fibrosas, sem polaridade, sem nucleotídeo e sem motor; dá resistência mecânica.";
    case "microtubulo-estrutura":
      return "Da esquerda para a direita: o dímero de tubulina α e β, com GTP no β; os dímeros empilhados formam um protofilamento, com o α voltado para a extremidade menos e o β para a mais; treze protofilamentos lado a lado fecham um tubo oco. A extremidade menos fica presa ao centrossomo e a mais cresce mais rápido. À direita, o corte mostra os treze protofilamentos em anel, com cerca de 25 nanômetros.";
    case "instabilidade-dinamica":
      return "Três momentos do mesmo microtúbulo. Crescendo, ele tem na ponta uma capa de tubulina com GTP, cujos protofilamentos ficam retos e se ligam bem. Se a capa some, porque o GTP foi hidrolisado antes de chegar tubulina nova, acontece a catástrofe: os protofilamentos com GDP se curvam para fora e se soltam, e o microtúbulo encolhe depressa. Se a ponta recupera a capa, acontece o resgate e ele volta a crescer.";
    case "centrossomo":
      return "À esquerda, o centrossomo junto ao núcleo: dois centríolos em ângulo reto envoltos pelo material pericentriolar, que tem os anéis de γ-tubulina. Dele saem microtúbulos em todas as direções, com a extremidade menos presa no centro e a mais crescendo para a periferia. À direita, o centríolo em corte: nove trincas de microtúbulos em anel, sem par central. O corpúsculo basal, na base dos cílios e flagelos, tem a mesma estrutura.";
    case "motores-microtubulo":
      return "Um axônio entre o corpo celular e o terminal, com um microtúbulo cuja extremidade menos fica no corpo celular e a mais no terminal. A cinesina anda para a extremidade mais levando carga até o terminal, o transporte anterógrado; a dineína anda para a extremidade menos e traz carga de volta ao corpo celular, o transporte retrógrado. As duas gastam ATP; quem anda sobre a actina são as miosinas.";
    case "axonema":
      return "O corte de um cílio. Dentro da membrana, nove pares de microtúbulos fundidos formam um anel em torno de dois microtúbulos centrais separados, o arranjo 9 + 2. De cada par saem dois braços de dineína, que gastam ATP; os raios ligam os pares ao centro e a nexina une cada par ao vizinho. Como os pares não podem deslizar livremente, o puxão da dineína curva o cílio. Sem os braços de dineína, o cílio fica parado, como na síndrome de Kartagener.";
    case "actina-dinamica":
      return "No alto, monômeros de actina com ATP entram na extremidade mais do filamento e saem pela menos: no rolamento, o filamento mantém o tamanho e parece andar. Embaixo, duas formas de começar filamentos novos: o complexo Arp2/3 se prende ao lado de um filamento e abre um ramo a cerca de 70 graus, formando a rede do lamelipódio e do córtex; a formina fica na ponta mais e alonga um filamento reto, formando feixes como os do filopódio, das fibras de estresse e do anel contrátil.";
    case "sarcomero":
      return "Um sarcômero relaxado em cima e contraído embaixo, entre duas linhas Z. Os filamentos finos de actina, com tropomiosina e troponina, saem das linhas Z; os grossos de miosina II ficam no meio, formando a banda A, com as cabeças voltadas para os dois lados. Na contração, as linhas Z se aproximam e a banda I e a zona central encurtam, mas a banda A não muda: os filamentos não encurtam, deslizam uns sobre os outros.";
    case "ciclo-miosina":
      return "Quatro quadros do ciclo da cabeça da miosina sobre a actina. No primeiro, sem ATP, a cabeça está presa à actina (estado de rigor). No segundo, o ATP se liga e a cabeça se solta. No terceiro, a hidrólise do ATP em ADP e fosfato engatilha a cabeça, que se move cerca de 5 nanômetros adiante. No quarto, a cabeça se liga de novo, solta o fosfato e dá o golpe de força, puxando o filamento de actina; depois sai o ADP e o ciclo recomeça. Sem ATP a cabeça não se solta, o que explica o rigor mortis.";
    case "filamento-intermediario":
      return "A montagem do filamento intermediário em quatro linhas. O monômero é um bastão em α-hélice com duas pontas globulares. Dois monômeros se enrolam lado a lado em super-hélice e formam o dímero. Dois dímeros se juntam em sentidos opostos e formam o tetrâmero, que por isso não tem extremidade mais nem menos. Oito tetrâmeros lado a lado formam o filamento, um cabo de cerca de 10 nanômetros, forte e que estica sem romper.";
    case "migracao-celular":
      return "A mesma célula em três etapas sobre o substrato. Na protrusão, a actina polimeriza na frente e empurra a membrana, formando lamelipódio e filopódio. Na adesão, a frente se prende ao substrato. Na tração, a actina e a miosina contraem e puxam a parte de trás. É assim que o neutrófilo persegue uma bactéria.";
    case "nucleo-interfasico":
      return "O núcleo em intérfase. O envoltório tem duas membranas separadas pelo espaço perinuclear; a externa tem ribossomos e continua no retículo endoplasmático rugoso. Junto à membrana interna corre a lâmina nuclear. As duas membranas se fundem nos poros, ocupados pelos complexos de poro. Dentro, a heterocromatina, condensada, fica na periferia, e a eucromatina, frouxa, no interior. O nucléolo, sem membrana, mostra três regiões: o centro fibrilar, o componente fibrilar denso e o granular.";
    case "complexo-poro":
      return "O complexo de poro em corte, entre o citoplasma em cima e o núcleo embaixo. Nas bordas do poro, as membranas externa e interna se fundem. Dois anéis de proteína, um citoplasmático e um nuclear, delimitam o canal central, preenchido por nucleoporinas com repetições de fenilalanina e glicina (FG). Do anel citoplasmático saem filamentos para o citosol; do nuclear sai uma estrutura em cesta. Moléculas pequenas passam livres; as grandes precisam de receptores.";
    case "transporte-nuclear":
      return "À esquerda, a importação: no citoplasma a importina reconhece o sinal de localização nuclear, rico em lisina e arginina, e atravessa o poro com a carga; no núcleo a RanGTP se liga à importina e faz a carga se soltar, e a importina volta ao citoplasma junto com a Ran. À direita, a exportação: no núcleo a exportina se liga à carga e à RanGTP, atravessa o poro e, no citoplasma, o GTP é hidrolisado com a ajuda da GAP, e tudo se separa. A Ran fica com GTP no núcleo e com GDP no citoplasma, e isso dá o sentido do transporte.";
    case "nucleossomo":
      return "À esquerda, o octâmero de histonas: um tetrâmero de H3 e H4 no centro e um dímero de H2A e H2B de cada lado. No meio, a partícula do nucleossomo: cerca de 147 pares de bases de DNA dão 1,7 volta em torno do octâmero; as caudas das histonas saem para fora e recebem acetilação, metilação e fosforilação; a histona H1 se liga onde o DNA entra e sai. Embaixo, o colar de contas, com um nucleossomo a cada cerca de 200 pares de bases, ligados pelo DNA de ligação.";
    case "compactacao-cromatina":
      return "Seis níveis da esquerda para a direita: a dupla-hélice de DNA, com 2 nanômetros; o colar de contas de nucleossomos, com 10; a fibra de 30 nanômetros, formada com a histona H1; as alças presas a um eixo de proteínas, de cerca de 300 nanômetros; as alças enoveladas, de cerca de 700; e o cromossomo metafásico, o grau máximo. No cromossomo mitótico, o DNA fica cerca de 7 mil vezes mais curto.";
    case "eucromatina-heterocromatina":
      return "Em cima, à esquerda, a eucromatina ativa, com nucleossomos espaçados e histonas acetiladas: a fibra se abre e deixa a RNA-polimerase chegar; à direita, a heterocromatina, com nucleossomos compactados e genes desligados. A acetilação abre a cromatina e a retirada do acetil a fecha. Embaixo, os dois tipos de heterocromatina: a constitutiva, sempre condensada, de DNA repetitivo dos centrômeros, telômeros e constrições secundárias; e a facultativa, como um dos cromossomos X da mulher, inativado ao acaso no embrião, que no neutrófilo aparece como um apêndice em forma de raquete.";
    case "nucleolo-ribossomos":
      return "O nucléolo em três camadas concêntricas. No centro fibrilar estão o DNA ribossômico, em muitas cópias, e a RNA-polimerase I. No componente fibrilar denso, o pré-rRNA 45S recém-transcrito é cortado pelas snoRNP em rRNA 18S, 5,8S e 28S. No componente granular, esses RNAs se juntam a proteínas importadas do citoplasma e ao rRNA 5S, feito fora do nucléolo, e formam as subunidades 40S (com o 18S) e 60S (com o 28S, o 5,8S e o 5S), que saem separadas pelos poros.";
    case "cromossomo-metafasico":
      return "À esquerda, um cromossomo metafásico com duas cromátides-irmãs, cada uma com uma molécula de DNA. No centrômero, a constrição primária, de DNA satélite, a coesina mantém as cromátides unidas, e de cada lado fica um cinetócoro, onde se prendem os microtúbulos do fuso. Nas pontas, os telômeros, com a sequência TTAGGG repetida. Mais abaixo, uma constrição secundária, que em alguns cromossomos contém a região organizadora do nucléolo. À direita, a classificação pela posição do centrômero: metacêntrico, submetacêntrico, acrocêntrico e telocêntrico.";
    case "sus-linha-tempo":
      return "Linha do tempo de 1923 a 1993. 1923: caixas de aposentadoria e pensões dos ferroviários. 1935: institutos e caixas com contribuição igual de empregados, empregadores e União. 1953: criado o Ministério da Saúde. 1966: o INPS unifica os institutos. 1975: Sistema Nacional de Saúde. 1977: o SINPAS cria o INAMPS. 1987: SUDS nos estados. 1988: a Constituição faz da saúde um direito de todos. 1990: Leis 8.080 e 8.142. 1993: o INAMPS é extinto. As cores separam previdência, saúde pública, transição e SUS.";
    case "sus-caixas-inamps":
      return "Seis caixas em sequência: as caixas de aposentadoria e pensões, uma por empresa ferroviária, em 1923; os institutos e caixas custeados por empregado, empregador e União, em 1935; o INPS, que unifica os institutos, em 1966; o INAMPS, encarregado da assistência médica no SINPAS, em 1977; o INAMPS passado da Previdência para o Ministério da Saúde, em 1990; e o INAMPS extinto, com as funções passadas às três esferas do SUS, em 1993. Até 1990, o direito era do contribuinte e da família.";
    case "sus-acesso-antes-depois":
      return "À esquerda, antes de 1988: o trabalhador com registro contribuía e era atendido pelo INAMPS, em serviços próprios e contratados, com a família; empresas grandes e quem podia pagar usavam planos e serviço particular; quem não tinha registro nem renda dependia da filantropia, e o Estado agia em campanhas, epidemias e algumas doenças. À direita, depois de 1988: todos têm o SUS, direito de todos e dever do Estado, com acesso universal e igualitário (art. 196); o privado é livre e pode entrar no SUS de forma complementar, por contrato ou convênio, com preferência às filantrópicas (art. 199, § 1º).";
    case "sus-dois-ministerios":
      return "Em cima, a divisão da Lei 6.229 de 1975: o Ministério da Saúde com a política nacional e as ações de interesse coletivo; o da Previdência e Assistência Social com o atendimento médico-assistencial individualizado. As duas setas convergem no Sistema Único de Saúde, com direção única em cada esfera de governo (Lei 8.080, art. 9º): na União, o Ministério da Saúde; nos estados e no DF, a secretaria de saúde; nos municípios, a secretaria municipal.";
    case "sus-financiamento-caixas":
      return "Três colunas. Em 1923, a caixa ferroviária: o empregado pagava 3% do salário, a empresa 1% da renda bruta, e somava-se um acréscimo de 1,5% nas tarifas (Decreto 4.682, art. 3º). Em 1935, institutos e caixas: o empregado pagava de 3% a 8%, o empregador o mesmo valor e a União uma parte igual (Lei 159, arts. 1º a 3º). Em 1988, o SUS: financiado pelo orçamento da seguridade social, da União, dos estados, do DF e dos municípios, além de outras fontes (CF, art. 198, § 1º). Antes, o direito acompanhava a contribuição; depois, vem da cidadania.";
    case "envoltorio-mitose":
      return "Três momentos. Na intérfase, o núcleo tem o envoltório e a lâmina inteiros. No início da mitose, a cinase dependente de ciclina fosforila as laminas e as proteínas do poro: a lâmina se desfaz e o envoltório se fragmenta, deixando os cromossomos livres no citoplasma. Na telófase, as laminas são desfosforiladas e o envoltório e a lâmina se refazem em volta de cada conjunto de cromossomos, nas duas células-filhas.";
    case "osso-longo":
      return "Um osso longo em crescimento, em corte longitudinal, de pé. Nas duas pontas, as epífises de osso esponjoso, cobertas pela cartilagem articular, onde não há periósteo. Entre cada epífise e a diáfise, a lâmina epifisial, de cartilagem, onde o osso cresce em comprimento; logo abaixo, a metáfise, a parte alargada da diáfise. A diáfise tem parede grossa de osso compacto em volta da cavidade medular, que é forrada pelo endósteo; o periósteo envolve o osso por fora. À esquerda, os vasos: a artéria nutrícia entra obliquamente pelo forame nutrício e se divide na cavidade medular em ramos para as duas pontas; as artérias metafisárias e epifisárias irrigam as extremidades; ramos periosteais nutrem a maior parte do osso compacto.";
    case "compacto-esponjoso":
      return "À esquerda, um pedaço da parede de osso compacto: por fora o periósteo, preso pelas fibras de Sharpey, e as lamelas circunferenciais externas; no meio, os ósteons, cilindros de lamelas concêntricas em volta do canal de Havers, que leva vasos e nervo; canais de Volkmann, oblíquos, ligam um canal de Havers a outro; entre os ósteons, as lamelas intersticiais; por dentro, as lamelas circunferenciais internas e o endósteo. Os osteócitos ficam em lacunas entre as lamelas, ligados por canalículos. À direita, o osso esponjoso: trabéculas ramificadas, de lamelas irregulares e sem ósteons, com osteócitos em lacunas, e entre elas os espaços com medula óssea, de onde vem a nutrição por difusão.";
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
  tonicidade: "Esquema da hemácia em meios de tonicidades diferentes",
  "acesso-alternado": "Esquema da proteína transportadora e do canal",
  "transporte-acoplado": "Esquema de uniporte, simporte e antiporte",
  "cinetica-transporte": "Esquema da cinética da difusão e do transporte mediado",
  "bomba-na-k": "Esquema da bomba de sódio e potássio",
  "enterocito-glicose": "Esquema do transporte de glicose pelo enterócito",
  "potencial-membrana": "Esquema da origem do potencial de repouso",
  "potencial-acao": "Esquema do potencial de ação",
  endocitose: "Esquema da fagocitose, pinocitose e endocitose mediada por receptor",
  "sinal-srp": "Esquema da hipótese do sinal: PRS e translócon",
  "topologia-membrana": "Esquema da topologia das proteínas feitas no retículo",
  "glicosilacao-calnexina": "Esquema da glicosilação N-ligada e do ciclo da calnexina",
  "copii-copi": "Esquema do transporte entre retículo e Golgi por COPII e COPI",
  "golgi-compartimentos": "Esquema dos compartimentos do Golgi",
  "fusao-snare": "Esquema da fusão de vesículas por Rab e SNAREs",
  "secrecao-regulada": "Esquema da secreção constitutiva e da regulada",
  "lisossomo-estrutura": "Esquema do lisossomo e da dupla proteção",
  "vias-lisossomo": "Esquema das vias que levam material ao lisossomo",
  "endossomo-maturacao": "Esquema da maturação dos endossomos",
  "destinos-receptores": "Esquema dos destinos dos receptores endocitados",
  autofagia: "Esquema das etapas da autofagia",
  proteassomo: "Esquema da ubiquitina e do proteassomo",
  peroxissomo: "Esquema do peroxissomo: reações e importação",
  "respiracao-etapas": "Esquema das etapas da respiração celular",
  "cadeia-respiratoria": "Esquema da cadeia respiratória",
  "atp-sintase": "Esquema da ATP-sintase",
  desacopladores: "Esquema dos desacopladores e do bloqueio da cadeia",
  "importacao-mitocondrial": "Esquema da importação de proteínas pela mitocôndria",
  "dna-mitocondrial": "Esquema do DNA mitocondrial",
  "heranca-mitocondrial": "Esquema da herança materna e da heteroplasmia",
  endossimbiose: "Esquema da origem endossimbiótica da mitocôndria",
  "tres-filamentos": "Esquema dos três filamentos do citoesqueleto",
  "microtubulo-estrutura": "Esquema da estrutura do microtúbulo",
  "instabilidade-dinamica": "Esquema da instabilidade dinâmica do microtúbulo",
  centrossomo: "Esquema do centrossomo e do centríolo",
  "motores-microtubulo": "Esquema das proteínas motoras no microtúbulo",
  axonema: "Esquema do axonema 9 + 2 do cílio",
  "actina-dinamica": "Esquema da polimerização da actina",
  sarcomero: "Esquema do sarcômero relaxado e contraído",
  "ciclo-miosina": "Esquema do ciclo da miosina",
  "filamento-intermediario": "Esquema da montagem do filamento intermediário",
  "migracao-celular": "Esquema da migração celular",
  "nucleo-interfasico": "Esquema do núcleo interfásico",
  "complexo-poro": "Esquema do complexo de poro nuclear",
  "transporte-nuclear": "Esquema do transporte entre núcleo e citoplasma",
  nucleossomo: "Esquema do nucleossomo",
  "compactacao-cromatina": "Esquema dos níveis de compactação da cromatina",
  "eucromatina-heterocromatina": "Esquema da eucromatina e da heterocromatina",
  "nucleolo-ribossomos": "Esquema do nucléolo e da produção de ribossomos",
  "cromossomo-metafasico": "Esquema do cromossomo metafásico",
  "envoltorio-mitose": "Esquema do envoltório nuclear na mitose",
  "sus-linha-tempo": "Esquema da linha do tempo das políticas de saúde, de 1923 a 1993",
  "sus-caixas-inamps": "Esquema da assistência previdenciária, das caixas ao INAMPS",
  "sus-acesso-antes-depois": "Esquema do acesso à assistência antes e depois de 1988",
  "sus-dois-ministerios": "Esquema da divisão entre Saúde e Previdência e da direção única do SUS",
  ...(Object.fromEntries(SUS_FIGURE_KINDS.map((k) => [k, SUS_FIGURES[k].title])) as Record<
    SusFigureKind,
    string
  >),
  "sus-financiamento-caixas": "Esquema de quem financiava a assistência em 1923, 1935 e 1988",
  "osso-longo": "Esquema de um osso longo em crescimento, em corte",
  "compacto-esponjoso": "Esquema do osso compacto e do osso esponjoso",
  ...(Object.fromEntries(OSSO_FIGURE_KINDS.map((k) => [k, OSSO_FIGURES[k].title])) as Record<
    OssoFigureKind,
    string
  >),
};

/** O esquema é um dos quadros de dados de IESCG I (domain/esquemas-sus)? */
export function isSusFigureKind(kind: string): kind is SusFigureKind {
  return (SUS_FIGURE_KINDS as readonly string[]).includes(kind);
}
