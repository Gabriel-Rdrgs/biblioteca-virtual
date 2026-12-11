import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia I): a membrana plasmática, do zero ao nível de
 * quem lê artigo. Escrita com palavras próprias a partir de três livros do
 * acervo, com a página do PDF da biblioteca em cada trecho:
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 10, Estrutura da
 *   membrana): a profundidade — lipídeos um a um, fluidez, assimetria e
 *   sinalização, proteínas, domínios e o citoesqueleto da hemácia;
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 5): o nível do
 *   curso, os experimentos clássicos, glicocálice e reconhecimento;
 * - Lehninger, 6ª ed. (cap. 11): a físico-química (efeito hidrofóbico,
 *   estados da bicamada), as enzimas do flip-flop, balsas, fusão e adesão.
 *
 * Transporte (difusão facilitada, bombas, canais) é a aula seguinte; aqui
 * fica só por que a bicamada barra o que é polar. As páginas são as dos
 * arquivos enviados pelo Gabriel em 11/12/2026.
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-molecular-da-celula",
  chapter: "10",
  section,
  page,
  printedPage: String(page - 36),
  ...(locator ? { locator } : {}),
});

const jc = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter: "5",
  section,
  page,
  ...(locator ? { locator } : {}),
});

/** Lehninger 6ª ed.: a página impressa é a do PDF menos 30. */
const leh = (section: string, page: number, locator?: string): Provenance => ({
  book: "lehninger-principios-de-bioquimica",
  chapter: "11",
  section,
  page,
  printedPage: String(page - 30),
  ...(locator ? { locator } : {}),
});

export const MEMBRANA_SRC = {
  // Alberts, cap. 10
  albAbertura: alb("Estrutura da membrana (abertura do capítulo)", 601, "Figura 10-1"),
  albBicamada: alb("Bicamada lipídica", 602),
  albFosfolipideos: alb(
    "Fosfoglicerídeos, esfingolipídeos e esterois são os principais lipídeos",
    603,
    "Figuras 10-2 e 10-3",
  ),
  albColesterol: alb(
    "Os fosfolipídeos formam bicamadas espontaneamente",
    604,
    "Figuras 10-4 a 10-8",
  ),
  albLipossomos: alb("A bicamada lipídica é um fluido bidimensional", 605, "Figura 10-9"),
  albMobilidade: alb("A bicamada lipídica é um fluido bidimensional", 606, "Figura 10-10"),
  albFluidez: alb(
    "A fluidez de uma bicamada lipídica depende de sua composição",
    607,
    "Figura 10-11 e Tabela 10-1",
  ),
  albDominios: alb(
    "Apesar de sua fluidez, as bicamadas lipídicas podem formar domínios",
    608,
    "Figura 10-12",
  ),
  albGotas: alb(
    "As gotas lipídicas são circundadas por uma monocamada",
    609,
    "Figuras 10-13 e 10-14",
  ),
  albAssimetria: alb(
    "A assimetria da bicamada lipídica é funcionalmente importante",
    610,
    "Figura 10-15",
  ),
  albGlicolipideos: alb(
    "Os glicolipídeos são encontrados na superfície de todas as membranas plasmáticas",
    611,
    "Figura 10-16",
  ),
  albColera: alb("Os glicolipídeos… (continuação) e Proteínas de membrana", 612),
  albModos: alb(
    "As proteínas de membrana podem se associar à bicamada de várias maneiras",
    613,
    "Figura 10-17",
  ),
  albAncoras: alb("As âncoras lipídicas controlam a localização de proteínas", 614, "Figura 10-18"),
  albHelice: alb(
    "A cadeia polipeptídica cruza a bicamada em conformação de α-hélice",
    615,
    "Figuras 10-19 e 10-20",
  ),
  albHelices: alb("As α-hélices transmembrana frequentemente interagem", 616, "Figura 10-21"),
  albBarril: alb("Alguns barris β formam grandes canais", 617, "Figura 10-23"),
  albGlicosiladas: alb("Muitas proteínas de membrana são glicosiladas", 618, "Figura 10-24"),
  albLectinas: alb(
    "Muitas proteínas de membrana são glicosiladas (continuação)",
    619,
    "Figura 10-25",
  ),
  albDifusaoProteinas: alb(
    "Muitas proteínas de membrana difundem-se no plano da membrana",
    624,
    "Figura 10-32",
  ),
  albFrap: alb("Muitas proteínas de membrana difundem-se (FRAP)", 625, "Figura 10-33"),
  albDominiosCelula: alb(
    "As células podem confinar proteínas e lipídeos em domínios",
    626,
    "Figuras 10-34 e 10-35",
  ),
  albEspectrina: alb(
    "O citoesqueleto cortical proporciona força mecânica",
    627,
    "Figuras 10-37 e 10-38",
  ),
  albCurrais: alb("O citoesqueleto cortical… restringe a difusão", 628, "Figura 10-39"),
  albCurvatura: alb(
    "As proteínas de curvatura da membrana deformam as bicamadas",
    629,
    "Figura 10-40",
  ),
  // Junqueira & Carneiro, cap. 5
  jcFuncoes: jc("Membrana plasmática — funções e composição", 81, "Figura 5.1"),
  jcMosaico: jc("A membrana é uma estrutura lipoproteica fluida", 84, "Figuras 5.2 e 5.3"),
  jcFusao: jc("Proteínas da membrana plasmática", 85, "Figuras 5.4 e 5.5"),
  jcHemacia: jc("Proteínas da membrana plasmática; a membrana é assimétrica", 86),
  jcUnidade: jc("As unidades de membrana têm diferentes funções", 87, "Figuras 5.6 e 5.7"),
  jcGlicocalice: jc("Glicocálice", 88, "Figuras 5.8 e 5.9"),
  jcReconhecimento: jc("As células se reconhecem", 89),
  jcPermeabilidade: jc("Permeabilidade à água e difusão passiva", 90),
  // Lehninger, cap. 11
  lehFuncoes: leh("Composição e arquitetura das membranas (abertura)", 415, "Figura 11-1"),
  lehComposicao: leh(
    "Cada tipo de membrana tem proteínas e lipídeos característicos",
    416,
    "Figura 11-2",
  ),
  lehMosaico: leh(
    "Todas as membranas biológicas compartilham algumas propriedades",
    417,
    "Figura 11-3",
  ),
  lehBicamada: leh(
    "A bicamada lipídica é o elemento estrutural básico",
    418,
    "Figuras 11-4 a 11-6",
  ),
  lehExtracao: leh("Três tipos de proteínas de membrana", 419, "Figura 11-7"),
  lehEstados: leh("Grupos acil no interior da bicamada estão ordenados", 425),
  lehFlipFlop: leh("O movimento de lipídeos transbicamada requer catálise", 426, "Figura 11-17"),
  lehFlipases: leh("Lipídeos e proteínas difundem-se lateralmente", 427, "Figura 11-18"),
  lehBalsas: leh("Esfingolipídeos e colesterol agrupam-se em balsas", 428, "Figuras 11-19 a 11-21"),
  lehCaveolas: leh("Esfingolipídeos e colesterol agrupam-se em balsas (cavéolas)", 429),
  lehCurvatura: leh(
    "Certas proteínas integrais medeiam a curvatura e a fusão",
    430,
    "Figura 11-24",
  ),
  lehSnare: leh("Certas proteínas integrais medeiam a fusão de membranas", 431, "Figura 11-25"),
  lehAdesao: leh("Proteínas integrais medeiam interações célula-célula e adesão", 432),
  lehDifusao: leh("O transporte passivo é facilitado por proteínas", 433, "Figura 11-26"),
  lehBarreira: leh("Transportadores e canais iônicos", 434, "Figura 11-28"),
} as const;

const S = MEMBRANA_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "micela-bicamada"
    | "lipidio-movimentos"
    | "membrana"
    | "proteinas-membrana"
    | "hemacia-espectrina"
    | "difusao",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const membranaPlasmatica: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "membrana-plasmatica",
  lead: "A membrana plasmática é uma película de cerca de 5 nm que se monta sozinha, flui como um óleo e, ainda assim, é organizada: cada folheto tem seus lipídeos, cada proteína tem um lado, e os açúcares ficam todos para fora. Desse arranjo saem a barreira, o reconhecimento e boa parte da sinalização da célula.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-celula-organelas-membrana",
      why: "A visão geral da célula: as membranas internas são feitas da mesma bicamada",
    },
    {
      kind: "topico",
      slug: "biologia-celular-senescencia-apoptose",
      why: "A fosfatidilserina exposta e o fim da célula (AES 2)",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "A membrana é uma **bicamada de lipídeos anfifílicos** que se forma sozinha na água, com **proteínas** mergulhadas nela. Lipídeos e proteínas se mantêm juntos por forças **não covalentes**, por isso deslizam no plano da membrana (é um **fluido bidimensional**). Mas não é uma mistura ao acaso: os dois folhetos têm **composições diferentes**, cada proteína entra com **uma orientação só** e os açúcares ficam **sempre do lado de fora**. Os lipídeos fazem a barreira; as proteínas fazem quase todo o resto.",
    },
    {
      type: "numeros",
      items: [
        { value: "≈ 5 nm", label: "espessura da bicamada lipídica (Alberts)" },
        { value: "≈ 50%", label: "da massa da maioria das membranas animais é lipídeo" },
        { value: "≈ 30%", label: "das proteínas de uma célula animal são de membrana" },
        { value: "10⁷/s", label: "vezes que um lipídeo troca de lugar com o vizinho" },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** As seções 1 e 2 constroem a membrana do zero: a química que faz os lipídeos se juntarem e os experimentos que provaram como ela é. As seções 3 a 6 tratam dos lipídeos (quem são, como se movem, onde ficam); 7 e 8, das proteínas, com a hemácia como exemplo completo; 9 e 10, da face externa e das membranas que se fundem; 11 fecha com o que atravessa a bicamada. As correlações, as divergências entre os livros e as armadilhas vêm no fim.",
    },

    // ------------------------------------------- 1. do zero
    {
      type: "secao",
      title: "1. Do zero: água, óleo e moléculas anfifílicas",
      espacial: true,
    },
    {
      type: "texto",
      text: 'A água é polar: suas moléculas fazem ligações de hidrogênio entre si e com tudo o que tem carga ou grupo polar. Por isso substâncias **hidrofílicas** se dissolvem nela. Uma molécula **hidrofóbica** (apolar) não oferece nada para a água se ligar; as moléculas de água em volta dela se reorganizam numa espécie de gaiola ordenada, "tipo gelo", o que custa **energia livre**. O jeito de pagar menos é **juntar as partes apolares**, para que menos água fique ordenada: é o **efeito hidrofóbico**, a força que monta a membrana. O Lehninger descreve o mesmo fenômeno pelo lado da entropia: ao agrupar as caudas, a água fica livre e a desordem do sistema aumenta.',
    },
    {
      type: "texto",
      text: "Os lipídeos de membrana são **anfifílicos** (o Junqueira diz *anfipáticos*): têm uma **cabeça polar** e **caudas apolares**. Na água, escondem as caudas e expõem as cabeças, de dois jeitos que dependem da **forma** da molécula. A molécula em **cone** (uma cauda só, como um ácido graxo livre) forma **micelas**, esferas com as caudas no centro. A molécula em **cilindro** (duas caudas, como o fosfolipídeo) forma **bicamadas**.",
    },
    esquema(
      "micela-bicamada",
      "Cone → micela; cilindro → bicamada. A bicamada aberta tem bordas expostas à água e por isso se fecha num compartimento selado.",
    ),
    {
      type: "texto",
      text: "Uma bicamada aberta ainda deixa as caudas da **borda** em contato com a água, o que é desfavorável. A saída é fechar-se sobre si mesma, formando um **compartimento selado**: daí a propriedade de **autosselamento** (um furo pequeno se fecha sozinho; os maiores, na membrana plasmática, são consertados pela fusão de vesículas internas). Vesículas feitas só de lipídeo puro, os **lipossomos**, são o modelo de laboratório da membrana. O miolo da bicamada é tão apolar quanto um hidrocarboneto (o decano), e os lipossomos são praticamente impermeáveis a solutos polares.",
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "Por que isso importa para a vida",
      text: "A célula não precisa gastar energia para manter a bicamada inteira: a física da água faz isso. O Lehninger lembra que a primeira célula provavelmente surgiu quando uma membrana envolveu um pouco de solução aquosa e a separou do resto. Separar um dentro de um fora é a função mais básica da membrana; todas as outras dependem dela.",
    },
    fontes(
      S.albColesterol,
      S.albLipossomos,
      S.albMobilidade,
      S.lehFuncoes,
      S.lehMosaico,
      S.lehBicamada,
      S.jcMosaico,
    ),

    // ------------------------------------- 2. como se descobriu
    { type: "secao", title: "2. Como se descobriu a membrana: os experimentos" },
    {
      type: "texto",
      text: "A membrana é fina demais para o microscópio de luz, e sua existência foi deduzida antes do microscópio eletrônico. A pista: o **volume da célula muda conforme a concentração do meio**. A hemácia mantém a forma em NaCl a 0,9% (meio **isotônico**), murcha em NaCl a 1,5% (**hipertônico**) e incha em 0,6% ou 0,4% (**hipotônico**), até se romper (**hemólise**) se a diferença for grande. Algo na superfície deixava a água passar e segurava os solutos.",
    },
    {
      type: "lista",
      items: [
        "**A hemácia como material.** Sem núcleo nem organelas, sua única membrana é a plasmática. Rompida em meio hipotônico, perde a hemoglobina, e a membrana se separa por centrifugação. Foi assim que se conheceram suas proteínas.",
        "**Microscopia eletrônica.** Toda membrana aparece **trilaminar**: duas linhas escuras (cerca de 2,0 nm cada) e uma clara no meio (cerca de 3,5 nm), 7 a 10 nm no total. O tetróxido de ósmio do fixador se deposita nas cabeças polares; a faixa clara são as caudas. Como esse aspecto se repete em todas as membranas, chamou-se **unidade de membrana**.",
        "**Criofratura.** O tecido congelado se parte justamente entre os dois folhetos, o ponto mais fraco. A face voltada para o citoplasma (**face P**) mostra partículas, que são as proteínas integrais; a outra (**face E**) mostra as cavidades onde elas estavam.",
        "**Células híbridas (1970).** Fundindo uma célula humana com uma de camundongo, com proteínas de superfície marcadas de cores diferentes, as duas metades se misturaram em cerca de meia hora: as proteínas se movem no plano da membrana. O Junqueira acrescenta que a fusão foi feita com o vírus Sendai e que as proteínas do camundongo, maiores, se deslocavam mais devagar.",
        "**Capeamento.** A lectina concanavalina A, adicionada a amebas (*Entamoeba histolytica*), arrasta os receptores a que se liga para um polo da célula: outra prova de que as proteínas não estão fixas.",
        '**FRAP.** Marca-se uma proteína com fluorescência, apaga-se a cor numa pequena área com laser e mede-se quanto tempo a fluorescência leva para voltar. Pelas medidas, a membrana tem viscosidade parecida com a do **azeite de oliva**. O rastreamento de **uma molécula só** mostrou depois que muitas delas correm livres dentro de pequenos "currais" (seção 6).',
        "**Espectrometria de massas.** A membrana é muito mais variada do que se pensava: talvez 500 a 2.000 espécies de lipídeos numa célula eucariótica típica, e mais de 150 até na hemácia.",
      ],
    },
    fontes(
      S.jcFuncoes,
      S.jcMosaico,
      S.jcFusao,
      S.jcUnidade,
      S.albDifusaoProteinas,
      S.albFrap,
      S.albDominios,
    ),

    // ------------------------------------------ 3. os lipídeos
    { type: "secao", title: "3. Os lipídeos da membrana, um a um" },
    {
      type: "texto",
      text: "O lipídeo mais abundante é o **fosfolipídeo**: uma cabeça polar com um grupo **fosfato** e duas caudas de ácido graxo, de 14 a 24 carbonos. Em geral uma cauda é **saturada** e a outra tem uma ou mais **ligações duplas cis**, cada uma fazendo uma dobra. Há duas famílias, pelo esqueleto. Nos **fosfoglicerídeos**, o esqueleto é o **glicerol**: dois carbonos levam os ácidos graxos (por ligação éster) e o terceiro leva o fosfato, ao qual se prende a cabeça (colina, etanolamina, serina, inositol). Nos **esfingolipídeos**, o esqueleto é a **esfingosina**, uma cadeia longa com um grupo amino e duas hidroxilas; o mais comum é a **esfingomielina**.",
    },
    {
      type: "tabela",
      caption: "Os lipídeos da membrana plasmática animal",
      head: ["Lipídeo", "Esqueleto", "Carga em pH fisiológico", "Onde fica"],
      rows: [
        ["Fosfatidilcolina", "glicerol", "neutra (+ e −)", "folheto externo"],
        ["Fosfatidiletanolamina", "glicerol", "neutra (+ e −)", "folheto interno"],
        [
          "**Fosfatidilserina**",
          "glicerol",
          "**negativa** (a única das quatro principais)",
          "folheto interno",
        ],
        [
          "Fosfatidilinositol",
          "glicerol",
          "pouco abundante; fosforilado na sinalização",
          "folheto interno",
        ],
        ["Esfingomielina", "esfingosina", "neutra (+ e −)", "folheto externo"],
        [
          "Glicolipídeos",
          "esfingosina (nos animais)",
          "cerebrosídeo neutro; **gangliosídeo** negativo (ácido siálico)",
          "**só** o folheto externo",
        ],
        ["Colesterol", "anel esteroide", "um único grupo OH polar", "os dois folhetos, por igual"],
      ],
    },
    {
      type: "texto",
      text: "Fosfatidilcolina, fosfatidiletanolamina, fosfatidilserina e esfingomielina somam mais da metade da massa lipídica da maioria das membranas de mamíferos. Os **glicolipídeos** parecem esfingolipídeos com um **açúcar** no lugar do fosfato e são cerca de 5% dos lipídeos do folheto externo; os **gangliosídeos** chegam a 5 a 10% da massa lipídica no neurônio. O **colesterol** pode chegar a uma molécula para cada fosfolipídeo: um anel rígido com uma hidroxila, que fica junto das cabeças polares, e uma cauda curta.",
    },
    {
      type: "texto",
      text: "Cada membrana tem a sua receita. O colesterol é abundante na plasmática e quase ausente nas mitocondriais; a **cardiolipina** é o lipídeo típico da membrana mitocondrial interna. A membrana bacteriana costuma ter um fosfolipídeo principal e nenhum colesterol. A proporção de proteína também muda com a função: menos de 25% da massa na **mielina**, que isola o axônio; cerca de 75% na membrana mitocondrial interna, que produz ATP; cerca de metade numa membrana plasmática típica (o que dá ainda cerca de **50 lipídeos por proteína**, porque o lipídeo é muito menor).",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "A organela de meia membrana: a gota lipídica",
      text: "As células guardam gordura (triacilgliceróis e ésteres de colesterol) em **gotas lipídicas**. Como esses lipídeos não têm cabeça polar, não formam bicamada: agregam-se numa gota envolvida por **uma única camada** de fosfolipídeos, com as caudas para dentro. Acredita-se que nasçam entre os dois folhetos da membrana do RE. No adipócito, uma gota enorme ocupa quase todo o citoplasma.",
    },
    fontes(
      S.albBicamada,
      S.albFosfolipideos,
      S.albColesterol,
      S.albFluidez,
      S.albGotas,
      S.albGlicolipideos,
      S.albColera,
      S.jcMosaico,
      S.lehComposicao,
    ),

    // ---------------------------------------------- 4. fluidez
    { type: "secao", title: "4. Fluidez: como os lipídeos se movem", espacial: true },
    {
      type: "texto",
      text: "Dentro do seu folheto, um lipídeo troca de lugar com o vizinho cerca de **10 milhões de vezes por segundo**: em um segundo, percorre o comprimento de uma bactéria grande (cerca de 2 µm). Também **gira** em torno do próprio eixo e **dobra** as caudas. O que ele quase não faz é o **flip-flop**, a passagem para o outro folheto: sem ajuda, leva horas, porque a cabeça polar teria de atravessar o miolo apolar. A exceção é o colesterol, que muda de folheto depressa.",
    },
    esquema(
      "lipidio-movimentos",
      "Difusão lateral, rotação e flexão são rápidas; o flip-flop é raro sem enzima. Embaixo, as três enzimas que o catalisam.",
    ),
    {
      type: "texto",
      text: "A fluidez depende da **composição** e da **temperatura**. Uma bicamada de um lipídeo só passa de líquida a um gel rígido numa temperatura característica (a **transição de fase**). Caudas **mais curtas** ou com **duplas cis** se encaixam pior umas nas outras e baixam essa temperatura: a membrana continua fluida no frio. Bactérias e leveduras, cuja temperatura acompanha a do ambiente, fabricam ácidos graxos com mais duplas cis quando esfria. A fluidez precisa ser regulada: acima de certa viscosidade, alguns transportes e enzimas da membrana param.",
    },
    {
      type: "cartoes",
      items: [
        {
          title: "Colesterol, segundo o Alberts",
          blocks: [
            {
              type: "texto",
              text: "Com a hidroxila junto às cabeças, o anel rígido **imobiliza o começo das caudas**: a bicamada fica menos deformável ali e **menos permeável** a moléculas pequenas solúveis em água. Mas isso **não** a torna menos fluida; em concentração alta, ele ainda **impede** que as caudas se cristalizem.",
            },
          ],
        },
        {
          title: "Colesterol, segundo o Lehninger",
          blocks: [
            {
              type: "texto",
              text: "Efeito **paradoxal**: compacta as cadeias insaturadas e limita seu movimento, mas fluidifica as regiões de cadeias saturadas longas, que sem ele ficariam no estado **líquido-ordenado**. Em resumo, ele **tampona** a fluidez nos dois sentidos.",
            },
          ],
        },
        {
          title: "Colesterol, segundo o Junqueira",
          blocks: [
            {
              type: "texto",
              text: '"Quanto maior a concentração de esteróis, menos fluida é a membrana." É a versão simplificada, que vale para comparar membranas; os dois livros de aprofundamento mostram que o efeito depende das caudas vizinhas (ver seção 13).',
            },
          ],
        },
      ],
    },
    fontes(S.albMobilidade, S.albFluidez, S.lehEstados, S.lehFlipFlop, S.jcMosaico),

    // -------------------------------------------- 5. assimetria
    { type: "secao", title: "5. Assimetria: cada folheto tem seu trabalho" },
    {
      type: "texto",
      text: "Na hemácia, os lipídeos com **colina** (fosfatidilcolina e esfingomielina) estão quase todos no folheto **externo**; os que têm amino livre (fosfatidiletanolamina e **fosfatidilserina**) e os fosfatidilinositóis, no **interno**. Como a fosfatidilserina é negativa, o lado de dentro fica com mais carga negativa. Para medir isso, trata-se a célula intacta com uma fosfolipase que não atravessa a membrana: ela só corta o que está do lado de fora. A assimetria dos lipídeos é grande, mas **não absoluta**; a das proteínas é.",
    },
    {
      type: "texto",
      text: "**Como a assimetria nasce e se mantém.** Os fosfolipídeos são fabricados no folheto **citosólico** da membrana do RE; sem ajuda, a membrana cresceria só de um lado. Três tipos de proteína movem lipídeos entre os folhetos: a **flipase** leva fosfatidilserina e fosfatidiletanolamina de fora para dentro, gastando cerca de **um ATP por lipídeo**; a **flopase** leva de dentro para fora, também com ATP; a **scramblase** mistura nos dois sentidos, sem ATP, a favor do gradiente, e é ativada quando o **cálcio** do citosol sobe.",
    },
    {
      type: "texto",
      text: "**A assimetria serve para sinalizar.** A **proteína-cinase C** se liga à face interna onde está a fosfatidilserina e precisa dela para funcionar. O **fosfatidilinositol**, concentrado no folheto citosólico, é fosforilado por cinases de lipídeo (como a **PI 3-cinase**) e vira ponto de ancoragem para proteínas do citosol. A **fosfolipase C** corta um fosfoinositídeo em dois pedaços: um fica na membrana e ajuda a ativar a proteína-cinase C; o outro vai para o citosol e faz o RE liberar **Ca²⁺**.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Patologia e hematologia: a fosfatidilserina do lado de fora",
      text: "Na **apoptose**, a fosfatidilserina passa rapidamente para o folheto externo, por dois mecanismos: o translocador que a devolvia para dentro é desligado e a **scramblase** é ativada. Exposta, ela é o sinal para que **macrófagos** engulam a célula. Na **plaqueta**, é só quando a fosfatidilserina chega ao folheto externo que ela pode participar da formação do **coágulo**. Ligação com [senescência e apoptose](topico:biologia-celular-senescencia-apoptose), em AES 2.",
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "Topologia: por que os açúcares estão sempre fora",
      text: "Os açúcares dos glicolipídeos e das glicoproteínas são colocados no **lúmen do RE e do Golgi**. O interior dessas organelas é **topologicamente equivalente ao lado de fora** da célula: quando a vesícula se funde com a membrana plasmática, a face que estava voltada para o lúmen passa a ficar voltada para o meio externo. Por isso os açúcares acabam todos na superfície, e as ligações dissulfeto também só se formam do lado de fora (o citosol é redutor).",
    },
    fontes(
      S.albMobilidade,
      S.albAssimetria,
      S.albGlicolipideos,
      S.albGlicosiladas,
      S.lehBicamada,
      S.lehExtracao,
      S.lehFlipFlop,
      S.lehFlipases,
    ),

    // ---------------------------------------- 6. balsas e domínios
    { type: "secao", title: "6. Balsas, domínios e currais: um fluido organizado" },
    {
      type: "texto",
      text: "Num fluido, seria de esperar que tudo se misturasse ao acaso. Em misturas artificiais de fosfatidilcolina, esfingomielina e colesterol, porém, os lipídeos se separam em duas fases visíveis. Os **esfingolipídeos**, de caudas longas e saturadas, se juntam com o **colesterol** num estado **líquido-ordenado**, um pouco mais espesso, cercado por fosfolipídeos no estado desordenado: são as **balsas lipídicas**. Nelas se concentram proteínas presas por **âncora de GPI** (do lado de fora) e proteínas com caudas de ácido graxo longas (do lado de dentro); as preniladas, como a Ras, não têm preferência por elas.",
    },
    {
      type: "texto",
      text: "As balsas foram muito debatidas. Nas células vivas, separação de fase em grande escala quase não se vê: o que existe são agrupamentos **dinâmicos e passageiros**, mantidos por interações entre proteínas, de poucos nanômetros, e as proteínas entram e saem deles em segundos. Mesmo assim, juntar receptores e proteínas de sinalização num mesmo lugar aumenta a chance de se encontrarem. A fração da membrana que resiste a detergente, atribuída às balsas, chega a 50% em algumas células. As **cavéolas** são balsas curvadas para dentro pela proteína **caveolina** e participam da endocitose.",
    },
    {
      type: "texto",
      text: 'A célula também separa **domínios** maiores. No epitélio do intestino e do túbulo renal, a membrana **apical** tem enzimas e transportadores diferentes da **basolateral**, e até lipídeos diferentes; as **junções compactas** fazem a barreira entre os dois. O espermatozoide tem pelo menos três domínios numa membrana contínua; o neurônio separa corpo e dendritos do axônio. E por baixo de toda membrana, o **córtex** de actina forma cercas: as proteínas correm rápido dentro de "currais" de cerca de 250 nm e só de vez em quando pulam para o vizinho. Um receptor ligado ao seu sinal, carregando um grande complexo do lado de dentro, fica mais preso, o que ajuda a concentrar a sinalização.',
    },
    fontes(
      S.albDominios,
      S.albGotas,
      S.albDominiosCelula,
      S.albCurrais,
      S.lehEstados,
      S.lehBalsas,
      S.lehCaveolas,
    ),

    // ------------------------------------------ 7. as proteínas
    { type: "secao", title: "7. As proteínas de membrana", espacial: true },
    {
      type: "texto",
      text: "As proteínas fazem quase todas as funções específicas da membrana: transporte, receptor, enzima, ligação ao citoesqueleto e à matriz. Também são anfifílicas, e há vários jeitos de uma proteína se prender à bicamada. As **transmembrana** atravessam a membrana uma vez (**passagem única**) ou várias (**passagem múltipla**), e só elas podem agir dos dois lados ou carregar moléculas através da bicamada.",
    },
    esquema(
      "proteinas-membrana",
      "Seis modos de prender uma proteína à bicamada, mais a periférica, presa só a outra proteína.",
    ),
    esquema(
      "membrana",
      "O conjunto no mosaico fluido: bicamada, colesterol, proteína integral e periférica, glicocálice só na face externa e uma balsa lipídica.",
    ),
    {
      type: "lista",
      items: [
        "**α-hélice transmembrana.** Dentro da bicamada não há água, e as ligações peptídicas, que são polares, precisam fazer ligações de hidrogênio entre si; a **α-hélice** resolve isso. Um trecho de **20 a 30 aminoácidos hidrofóbicos** basta para atravessar a membrana e aparece como um pico no **gráfico de hidropatia** (a glicoforina tem um pico; a bacteriorrodopsina, sete). Por esses gráficos, cerca de 30% das proteínas de um organismo seriam transmembrana.",
        "**Barril β.** Várias fitas β (de 8 a 22) enroladas num cilindro rígido, com o lado polar para dentro: um poro cheio de água. São as **porinas**, abundantes na membrana externa de bactérias, **mitocôndrias** e cloroplastos. O gráfico de hidropatia não as detecta.",
        "**Hélice anfifílica** e **lipídeo ligado**, do lado do citosol. As âncoras lipídicas são o **miristoil** (14 carbonos, preso à glicina do início da cadeia ainda no ribossomo), o **palmitoil** (16 carbonos, numa cisteína, e **removível**: a cinase Src volta ao citosol quando ele sai) e o grupo **prenila** (numa cisteína perto do fim da cadeia). A Ras usa prenila e palmitoil juntos.",
        "**Âncora de GPI**, do lado de fora: a proteína nasce no RE com um segmento transmembrana, que é cortado e trocado pela âncora de glicosilfosfatidilinositol.",
        "**Periférica**: presa só a outras proteínas, sem tocar o miolo. Sai com extração **suave** (força iônica alta ou baixa, pH extremo, quelante de cálcio, ureia, carbonato), que deixa a bicamada inteira. As integrais só saem com **detergente**, solvente orgânico ou desnaturante. Pelo Junqueira, cerca de **70%** das proteínas da membrana plasmática são integrais.",
      ],
    },
    {
      type: "texto",
      text: "**Uma orientação só, para sempre.** Cada proteína transmembrana entra na bicamada de um jeito definido quando é fabricada no RE e não vira (proteínas não fazem flip-flop; só giram e deslizam). A maioria das transmembrana animais é **glicosilada**, sempre do lado de fora. Algumas proteínas são de membrana só às vezes (o Lehninger as chama **anfitrópicas**): as GTPases **Rab** ficam soltas no citosol ligadas a GDP e expõem uma âncora lipídica, prendendo-se à membrana, quando ligadas a GTP.",
    },
    fontes(
      S.albAbertura,
      S.albModos,
      S.albAncoras,
      S.albHelice,
      S.albHelices,
      S.albBarril,
      S.albGlicosiladas,
      S.albDifusaoProteinas,
      S.jcFusao,
      S.jcHemacia,
      S.lehMosaico,
      S.lehExtracao,
    ),

    // -------------------------------------------- 8. a hemácia
    { type: "secao", title: "8. A hemácia: a membrana que se conhece melhor", espacial: true },
    {
      type: "texto",
      text: "Sem núcleo e sem organelas, a hemácia tem uma membrana só, e por isso foi o laboratório da biologia de membranas. Separando suas proteínas por eletroforese, apareceram três principais. A **espectrina** é periférica, longa (cerca de 100 nm) e flexível, feita de duas cadeias (cerca de 220 e 240 kDa no Junqueira); forma uma **malha** que forra toda a face interna. A **banda 3** é transmembrana de passagem múltipla: é o caminho dos ânions, trocando **bicarbonato por cloreto** quando a hemácia passa pelos capilares pulmonares e libera CO₂. A **glicoforina** atravessa a membrana uma vez e expõe por fora 16 cadeias de açúcar, com cerca de 100 resíduos.",
    },
    esquema(
      "hemacia-espectrina",
      "A malha de espectrina sob a membrana: nós de actina curta e banda 4.1, presos à banda 3 pela anquirina e à glicoforina pela banda 4.1.",
    ),
    {
      type: "texto",
      text: 'A malha se prende à membrana em dois pontos: a **anquirina** liga a espectrina à banda 3, e a **banda 4.1** liga os nós de actina à glicoforina. É essa rede que dá à hemácia a forma **bicôncava** e a deixa resistir à deformação quando passa por capilares estreitos. As proteínas amarradas à espectrina também formam as cercas dos "currais" da seção 6.',
    },
    figuraCommons(
      "citologia-hemacias-mev",
      "Hemácia (à esquerda), plaqueta e leucócito ao microscópio eletrônico de varredura, em cores artificiais: a forma bicôncava que a malha de espectrina mantém.",
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Hematologia: sem espectrina, a hemácia vira esfera",
      text: "Pessoas (e camundongos) com defeitos genéticos na espectrina têm **anemia**, com hemácias **esféricas** em vez de bicôncavas e **frágeis**; quanto maior a deficiência, mais grave a anemia. É o exemplo mais direto de que a forma da célula depende do citoesqueleto preso à membrana.",
    },
    fontes(S.albEspectrina, S.albCurrais, S.jcFuncoes, S.jcHemacia, S.lehBalsas),

    // ------------------------------- 9. glicocálice e reconhecimento
    { type: "secao", title: "9. Glicocálice e reconhecimento" },
    {
      type: "texto",
      text: "Toda célula eucariótica é revestida de **açúcar**. O **glicocálice** (ou revestimento celular) é, na maior parte, a própria membrana: as cadeias de açúcar dos glicolipídeos e das glicoproteínas, mais proteoglicanos e glicoproteínas secretados e depois **adsorvidos** à superfície, o que torna difusa a fronteira com a matriz extracelular. Vê-se com o corante vermelho de rutênio ou com **lectinas**, proteínas que se ligam a açúcares específicos. Protege contra dano químico e mecânico e mantém outras células a distância. Sua composição muda com o tipo de célula, a região da membrana e o momento.",
    },
    {
      type: "texto",
      text: "As cadeias de açúcar quase sempre têm menos de 15 resíduos, mas são **ramificadas** e unidas por vários tipos de ligação: só três açúcares já formam centenas de trissacarídeos diferentes. Essa variedade faz delas boas **etiquetas de identidade**. Células de fígado e de rim, misturadas em cultura sob agitação leve, se reagrupam por tipo. Lectinas de membrana reconhecem açúcares de outras células na adesão passageira da **inflamação** e na recirculação dos linfócitos; o Lehninger dá o nome dessas lectinas de leucócitos e endotélio: **selectinas**, que dependem de Ca²⁺.",
    },
    {
      type: "colunas",
      columns: [
        [
          {
            type: "destaque",
            tone: "clinica",
            title: "Imuno-hematologia: ABO e MN",
            text: "O grupo **ABO** depende de um açúcar numa posição das cadeias de glicolipídeos e glicoproteínas da hemácia: **N-acetilgalactosamina** no tipo A, **galactose** no B, os dois no AB, posição vazia no O. O grupo **MN** depende da glicoforina, da parte proteica e da açucarada.",
          },
        ],
        [
          {
            type: "destaque",
            tone: "clinica",
            title: "Transplante: o MHC",
            text: "Glicoproteínas do **MHC** separam o que é próprio do que é estranho. O MHC I está em quase todas as células; o MHC II, em certas células do sistema imunitário. A parte variável é diferente em cada pessoa (só gêmeos univitelinos coincidem), por isso se procura o doador mais compatível para reduzir a **rejeição**.",
          },
        ],
      ],
    },
    {
      type: "texto",
      text: "A superfície também liga a célula ao que está em volta. A **fibronectina** do glicocálice se prende a uma proteína integral, que por dentro se liga a vinculina e actina; por fora, a fibronectina se liga ao colágeno da matriz. O Junqueira chama esse conjunto de **fibronexo**. As **integrinas** (heterodímeros α e β) reconhecem a sequência **RGD** do colágeno e da fibronectina e levam sinais nos dois sentidos; as **caderinas** unem células vizinhas iguais. Em cultura, células normais param de se dividir quando encostam umas nas outras (**inibição por contato**); células **cancerosas** perdem essa propriedade e se amontoam.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Microbiologia: a cólera entra por um glicolipídeo",
      text: "O gangliosídeo **GM1** é o receptor da **toxina da cólera**: ela só entra em células que o têm na superfície, como as do epitélio intestinal. Dentro, eleva o AMP cíclico, o que provoca grande saída de **Cl⁻**, seguida de Na⁺, K⁺, bicarbonato e água para a luz do intestino: a diarreia da cólera. O poliomavírus também entra depois de se ligar a gangliosídeos.",
    },
    fontes(
      S.albGlicolipideos,
      S.albColera,
      S.albGlicosiladas,
      S.albLectinas,
      S.jcHemacia,
      S.jcGlicocalice,
      S.jcReconhecimento,
      S.lehAdesao,
    ),

    // ------------------------------------ 10. fusão e curvatura
    { type: "secao", title: "10. Quando membranas se fundem e se dobram" },
    {
      type: "texto",
      text: "Duas bicamadas não se fundem sozinhas: a água presa às cabeças polares precisa ser expulsa antes. Isso protege os compartimentos; toda fusão na célula é feita por **proteínas de fusão** controladas. Na sinapse, a vesícula traz uma **v-SNARE** (a sinaptobrevina) e a membrana-alvo tem uma **t-SNARE** (a sintaxina) e a SNAP25. Quando o Ca²⁺ sobe, elas se enrolam num feixe de quatro hélices, como um zíper, puxam as membranas até a **hemifusão** (só os folhetos externos unidos) e depois a fusão completa, que libera o neurotransmissor.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Neurologia e farmacologia: a toxina botulínica",
      text: "A toxina do *Clostridium botulinum* é uma **protease** que corta pontos específicos das SNAREs e da SNAP25. Sem elas, a vesícula não se funde e o neurotransmissor não sai: a neurotransmissão para, e a intoxicação pode matar. Pela especificidade, a toxina purificada virou ferramenta para estudar a liberação de neurotransmissores.",
    },
    {
      type: "texto",
      text: "A forma das membranas (túbulos do RE, vesículas, cisternas) também é feita por proteínas. Algumas enfiam uma cunha hidrofóbica num só folheto, que fica com mais área e se curva; outras são **arcabouços** curvos que moldam a membrana, como os revestimentos das vesículas e as proteínas com domínio BAR; outras juntam lipídeos de cabeça grande. A **caveolina**, que forma as cavéolas, curva a membrana para dentro.",
    },
    fontes(
      S.albMobilidade,
      S.albFluidez,
      S.albCurvatura,
      S.lehCurvatura,
      S.lehSnare,
      S.lehAdesao,
      S.lehCaveolas,
    ),

    // ----------------------------------------- 11. quem atravessa
    { type: "secao", title: "11. Quem atravessa a bicamada sozinho", espacial: true },
    {
      type: "texto",
      text: "A bicamada é uma barreira **relativamente impermeável** a moléculas solúveis em água. Para atravessar o miolo apolar, um íon ou uma molécula polar teria de largar a camada de água que o envolve e entrar num meio onde quase não se dissolve: a barreira de energia é alta. Já as moléculas **apolares** e lipossolúveis (ácidos graxos, hormônios esteroides, anestésicos) atravessam com facilidade, por **difusão simples**, a favor do gradiente e sem gastar energia: quanto mais solúvel em lipídeo, mais fácil a entrada. A água atravessa a membrana muito bem; a ureia e o glicerol passam por caminhos hidrofílicos formados por proteínas. Íons e moléculas polares maiores dependem de **transportadores** e **canais**, assunto da aula de transporte.",
    },
    esquema(
      "difusao",
      "Quem atravessa sozinho e quem precisa de proteína: a lipossolubilidade decide.",
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Farmacologia: o fármaco lipossolúvel entra; o iônico depende de proteína",
      text: "Um fármaco lipossolúvel e sem carga se dissolve no miolo da bicamada e entra na célula sem transportador. Um fármaco muito polar ou com carga fica barrado, a menos que exista uma proteína que o carregue. É o mesmo raciocínio que faz o fígado tornar as moléculas mais solúveis em água para que saiam do corpo (ver o REL na [visão geral da célula](topico:celula-bioquimica-celula-organelas-membrana)).",
    },
    fontes(
      S.albBicamada,
      S.jcReconhecimento,
      S.jcPermeabilidade,
      S.lehMosaico,
      S.lehDifusao,
      S.lehBarreira,
    ),

    // ----------------------------------------- 12. correlações
    { type: "secao", title: "12. A membrana nas outras matérias" },
    {
      type: "lista",
      items: [
        "**Fisiologia e hematologia:** osmose e hemólise (seção 2); a banda 3 trocando bicarbonato por cloreto no transporte de CO₂ (seção 8).",
        "**Imunologia e transfusão:** ABO e MN são açúcares e proteínas da superfície da hemácia; o MHC decide a compatibilidade de transplante (seção 9).",
        "**Patologia:** fosfatidilserina exposta na apoptose; hemácia esférica e frágil sem espectrina; perda da inibição por contato no câncer.",
        "**Hemostasia:** a plaqueta só participa da coagulação com fosfatidilserina no folheto externo (seção 5).",
        "**Microbiologia:** a toxina da cólera usa o GM1; as porinas de barril β estão na membrana externa das bactérias, das mitocôndrias e dos cloroplastos.",
        "**Neurologia:** a mielina é membrana com pouca proteína, feita para isolar; os gangliosídeos são abundantes no neurônio, e camundongos sem gangliosídeos complexos têm degeneração do axônio e menos mielina; a toxina botulínica impede a fusão das vesículas sinápticas.",
        "**Farmacologia:** lipossolubilidade e passagem pela membrana (seção 11).",
        "**Histologia:** domínios apical e basolateral do epitélio separados pelas junções compactas; a membrana dos microvilos intestinais, com dipeptidases e dissacaridases (as enzimas finais da digestão de proteínas e açúcares) que o resto da membrana não tem.",
      ],
    },
    fontes(
      S.albGlicolipideos,
      S.albColera,
      S.albBarril,
      S.albDominiosCelula,
      S.albEspectrina,
      S.jcUnidade,
      S.jcHemacia,
      S.jcReconhecimento,
      S.lehExtracao,
      S.lehAdesao,
    ),

    // ---------------------------------------- 13. divergências
    { type: "secao", title: "13. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        "**Espessura.** Alberts: bicamada de cerca de 5 nm. Lehninger: 5 a 8 nm contando as proteínas salientes. Junqueira: unidade de membrana de 7 a 10 nm ao microscópio eletrônico (que inclui o ósmio depositado nas cabeças). Medem coisas diferentes; na prova, diga qual medida está usando.",
        "**Colesterol e fluidez.** Junqueira: mais esterol, menos fluidez. Alberts: o colesterol aumenta o empacotamento mas não deixa a membrana menos fluida, e impede a cristalização. Lehninger: efeito paradoxal, que depende das caudas vizinhas. A versão dos dois livros de aprofundamento é a mais completa.",
        '**Lecitina.** O Junqueira escreve "fosfatidiletanolamina (lecitina)"; lecitina é o nome da **fosfatidilcolina**.',
        '**Proteínas com GPI.** O Junqueira diz que as proteínas extrínsecas "frequentemente se fixam" ao fosfatidilinositol glicosilado. Para o Alberts e o Lehninger, a proteína com âncora de GPI está presa por um lipídeo covalente e não sai pela extração suave das periféricas (o Lehninger a solta com fosfolipase C).',
        "**Fosfatidilserina (deslize de tradução).** O Lehninger traduzido diz, num trecho, que é importante manter a fosfatidilserina no folheto **extracelular**; a frase anterior e a figura a põem no **citosólico**, que é o correto.",
      ],
    },
    fontes(
      S.albBicamada,
      S.albFluidez,
      S.albModos,
      S.jcMosaico,
      S.jcHemacia,
      S.jcUnidade,
      S.lehMosaico,
      S.lehExtracao,
      S.lehEstados,
      S.lehFlipases,
    ),

    // ------------------------------------------- 14. armadilhas
    { type: "secao", title: "14. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"Os lipídeos estão presos por ligação covalente"**: a bicamada se mantém por interações não covalentes (efeito hidrofóbico); é por isso que é fluida e se fecha sozinha.',
        '**"Lipídeos passam de um folheto para o outro o tempo todo"**: o deslizamento lateral é muito rápido; o flip-flop é raro sem enzima. O colesterol é a exceção.',
        '**"O glicocálice é uma camada separada, fora da célula"**: é sobretudo a parte açucarada da própria membrana, com algumas moléculas adsorvidas, e fica só na face externa.',
        '**"Todos os fosfolipídeos principais têm carga negativa"**: só a fosfatidilserina tem carga total negativa; fosfatidilcolina, fosfatidiletanolamina e esfingomielina são neutras.',
        '**"Proteína com âncora lipídica é periférica"**: periférica é a que se prende só a outras proteínas e sai com extração suave; a ancorada por lipídeo só sai rompendo a bicamada.',
        '**"As proteínas podem virar e expor o outro lado"**: cada proteína transmembrana tem orientação fixa desde a síntese no RE; giram e deslizam, mas não fazem flip-flop.',
        '**"A balsa é uma ilha fixa na membrana"**: nas células vivas, as balsas são agrupamentos pequenos e passageiros; proteínas entram e saem em segundos.',
        '**"A membrana da hemácia mantém a forma sozinha"**: a forma bicôncava depende da malha de espectrina presa à membrana pela anquirina e pela banda 4.1.',
      ],
    },
    fontes(
      S.albMobilidade,
      S.albFosfolipideos,
      S.albModos,
      S.albHelice,
      S.albDominios,
      S.albEspectrina,
      S.jcGlicocalice,
      S.lehMosaico,
      S.lehExtracao,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Efeito hidrofóbico: caudas juntas = menos água ordenada. Cone → micela; cilindro → bicamada → vesícula.",
        "Bicamada ≈ 5 nm (Alberts); unidade de membrana 7–10 nm ao ME (Junqueira).",
        "Fosfoglicerídeo = glicerol + 2 ácidos graxos + fosfato + cabeça. Esfingolipídeo = esfingosina.",
        "Fora: fosfatidilcolina, esfingomielina, glicolipídeos. Dentro: fosfatidiletanolamina, fosfatidilserina (−), fosfatidilinositol.",
        "Colesterol: OH nas cabeças, anel rígido; ↓ permeabilidade; tampona a fluidez.",
        "Lateral 10⁷ trocas/s; flip-flop raro. Flipase (fora→dentro, ATP), flopase (dentro→fora, ATP), scramblase (Ca²⁺, sem ATP).",
        "Fosfatidilserina fora = apoptose (macrófago) / plaqueta (coágulo).",
        "Integral: detergente. Periférica: sal, pH. GPI fora; miristoil, palmitoil, prenila dentro.",
        "Hélice de 20–30 aa hidrofóbicos atravessa; barril β = porina.",
        "Açúcares e dissulfetos só fora (lúmen RE/Golgi = fora).",
        "Hemácia: espectrina–anquirina–banda 3 (Cl⁻/HCO₃⁻); banda 4.1–glicoforina. Sem espectrina = esférica, frágil, anemia.",
        "ABO: A = N-acetilgalactosamina; B = galactose; O = nada. GM1 = receptor da toxina da cólera.",
        "SNAREs: sinaptobrevina (v) + sintaxina e SNAP25 (t); botulínica corta.",
        "Apolar atravessa sozinho; polar e íon precisam de proteína.",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Por que fosfolipídeos formam bicamada e ácidos graxos livres formam micela?",
          a: "Pela forma: o fosfolipídeo, com duas caudas, é um cilindro, e cilindros se empilham em lâmina; o ácido graxo, com uma cauda, é um cone, e cones se arranjam em esfera com as caudas no centro. Nos dois casos as caudas se escondem da água.",
          sources: toSourceRefs([S.albColesterol, S.lehBicamada]),
        },
        {
          q: "**Fixação.** O que é o efeito hidrofóbico e por que ele explica o autosselamento?",
          a: "A água em volta de uma molécula apolar se ordena, o que custa energia livre; juntar as partes apolares reduz essa água ordenada. Uma borda aberta deixaria caudas expostas, então a bicamada se fecha sozinha e furos pequenos se resselam.",
          sources: toSourceRefs([S.albColesterol, S.lehBicamada]),
        },
        {
          q: "**Fixação.** Que lipídeos ficam em cada folheto da membrana da hemácia?",
          a: "Fora, os que têm colina (fosfatidilcolina e esfingomielina) e os glicolipídeos; dentro, fosfatidiletanolamina, fosfatidilserina e fosfatidilinositóis. O colesterol se distribui pelos dois.",
          sources: toSourceRefs([S.albAssimetria, S.lehBicamada]),
        },
        {
          q: "**Fixação.** Como se distingue, no laboratório, uma proteína integral de uma periférica?",
          a: "A periférica sai com extração suave (força iônica, pH extremo, quelante de cálcio, ureia), sem romper a bicamada; a integral só sai com detergente, solvente orgânico ou desnaturante.",
          sources: toSourceRefs([S.albModos, S.lehExtracao, S.jcFusao]),
        },
        {
          q: "**Fixação.** O que a criofratura mostra e por que a fratura passa no meio da membrana?",
          a: "Os dois folhetos se unem por interações fracas, então o plano de fratura corre entre eles. A face P, voltada para o citoplasma, mostra partículas (proteínas integrais); a face E mostra as cavidades.",
          sources: toSourceRefs([S.jcUnidade]),
        },
        {
          q: "**Aplicação.** Um organismo que vive em água fria precisa manter a membrana fluida. Que mudança na composição dos ácidos graxos ajuda?",
          a: "Mais ligações duplas cis (e caudas mais curtas): as dobras impedem o empacotamento e baixam a temperatura de transição para o gel. Bactérias e leveduras fazem isso quando a temperatura cai.",
          sources: toSourceRefs([S.albFluidez]),
        },
        {
          q: "**Aplicação.** Se os fosfolipídeos são feitos só no folheto citosólico do RE, como a membrana cresce dos dois lados?",
          a: "Flipases do RE levam os fosfolipídeos recém-feitos para o folheto luminal; sem essas enzimas, o flip-flop seria lento demais.",
          sources: toSourceRefs([S.albMobilidade, S.lehFlipases]),
        },
        {
          q: "**Aplicação.** Por que os açúcares das glicoproteínas acabam sempre na face externa da membrana plasmática?",
          a: "São adicionados no lúmen do RE e do Golgi, que é topologicamente equivalente ao exterior; quando a vesícula se funde, a face luminal passa a ser a externa.",
          sources: toSourceRefs([S.albGlicolipideos, S.albGlicosiladas]),
        },
        {
          q: "**Aplicação.** Um paciente tem anemia com hemácias esféricas e frágeis. Que proteína da membrana você investigaria e por quê?",
          a: "A espectrina (e o que a prende à membrana): a malha de espectrina dá a forma bicôncava e a resistência à deformação; defeitos genéticos nela causam hemácias esféricas, frágeis, e anemia proporcional à deficiência.",
          sources: toSourceRefs([S.albEspectrina]),
        },
        {
          q: "**Aplicação.** Por que a toxina da cólera age no intestino e não em qualquer célula?",
          a: "Ela só entra em células que têm o gangliosídeo GM1 na superfície, como as do epitélio intestinal; lá eleva o AMP cíclico e provoca a saída de cloreto, sódio, potássio, bicarbonato e água.",
          sources: toSourceRefs([S.albColera]),
        },
        {
          q: "**Aplicação.** O que a toxina botulínica faz na sinapse?",
          a: "É uma protease que corta as SNAREs e a SNAP25; sem o zíper de hélices, a vesícula não se funde com a membrana e o neurotransmissor não é liberado.",
          sources: toSourceRefs([S.lehSnare, S.lehAdesao]),
        },
        {
          q: "**Integração.** Como a mesma molécula, a fosfatidilserina, participa da sinalização dentro da célula, da apoptose e da coagulação?",
          a: "Dentro, no folheto citosólico, é necessária para a atividade da proteína-cinase C. Na apoptose, a scramblase a expõe por fora e ela sinaliza aos macrófagos. Na plaqueta, sua chegada ao folheto externo permite participar da formação do coágulo.",
          sources: toSourceRefs([S.albAssimetria, S.lehExtracao, S.lehFlipases]),
        },
        {
          q: "**Integração.** Por que uma proteína transmembrana usa α-hélice para atravessar a bicamada, e por que o gráfico de hidropatia não acha as porinas?",
          a: "Sem água no miolo, as ligações peptídicas precisam fazer ligações de hidrogênio entre si, o que a α-hélice garante; 20 a 30 resíduos hidrofóbicos formam um pico no gráfico. A porina atravessa com fitas β de 10 resíduos ou menos, só em parte hidrofóbicos, que não formam pico.",
          sources: toSourceRefs([S.albHelice, S.albHelices, S.albBarril]),
        },
        {
          q: "**Integração.** O colesterol deixa a membrana mais ou menos fluida? Responda como os três livros.",
          a: "Junqueira: mais esterol, menos fluidez. Alberts: aumenta o empacotamento e reduz a permeabilidade, mas não diminui a fluidez e impede a cristalização. Lehninger: efeito paradoxal, compacta caudas insaturadas e fluidifica as saturadas longas; ele tampona a fluidez.",
          sources: toSourceRefs([S.jcMosaico, S.albFluidez, S.lehEstados]),
        },
        {
          q: "**Integração.** Se a membrana é um fluido, como o epitélio intestinal mantém proteínas diferentes no polo apical e no basolateral?",
          a: "As junções compactas fazem uma barreira que impede proteínas e lipídeos de passar de um domínio para o outro; além disso, a ligação ao córtex de actina e a outras proteínas restringe a difusão em currais.",
          sources: toSourceRefs([S.albDominiosCelula, S.albCurrais]),
        },
      ],
    },
  ],
};
