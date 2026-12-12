import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia I): transporte através da membrana e homeostase,
 * do zero ao nível de quem lê artigo. Escrita com palavras próprias a partir
 * de três livros do acervo, com a página do PDF da biblioteca em cada trecho:
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 11, Transporte de
 *   membrana de pequenas moléculas e propriedades elétricas das membranas):
 *   transportadoras, bombas, canais, potencial de membrana e sinapse;
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 5): o nível do
 *   curso, osmose, os tipos de transporte e o transporte em quantidade;
 * - Lehninger, 6ª ed. (cap. 11, seção 11.3): a energética (ΔG do
 *   transporte), a cinética do GLUT1, as famílias de bombas, aquaporinas e
 *   canais, com as doenças.
 *
 * A endocitose aparece aqui como "transporte em quantidade", no nível do
 * Junqueira; o caminho das vesículas dentro da célula é da aula de
 * endomembranas. As fotos são do Wikimedia Commons, com licença livre
 * (data/figuras/commons.json).
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-molecular-da-celula",
  chapter: "11",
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

export const TRANSPORTE_SRC = {
  // Alberts, cap. 11
  albAbertura: alb("Transporte de membrana de pequenas moléculas (abertura)", 633),
  albTabela: alb(
    "As bicamadas lipídicas livres de proteínas são impermeáveis a íons",
    634,
    "Tabela 11-1 e Figura 11-1",
  ),
  albClasses: alb(
    "Existem duas classes principais de proteínas de transporte de membrana",
    635,
    "Figuras 11-2 e 11-3",
  ),
  albPassivoAtivo: alb(
    "O transporte ativo é mediado por transportadoras acopladas a uma fonte de energia",
    636,
    "Figura 11-4",
  ),
  albCinetica: alb("Proteínas transportadoras e o transporte ativo", 637, "Figuras 11-5 a 11-7"),
  albAcoplados: alb(
    "O transporte ativo pode ser dirigido por gradientes de concentração de íons",
    638,
    "Figura 11-8",
  ),
  albSimporte: alb(
    "O transporte ativo dirigido por gradientes de íons (simporte Na⁺-glicose)",
    639,
    "Figura 11-9",
  ),
  albPh: alb(
    "As proteínas transportadoras na membrana plasmática regulam o pH citosólico",
    640,
    "Figura 11-10",
  ),
  albTranscelular: alb(
    "Uma distribuição assimétrica de transportadoras está por trás do transporte transcelular",
    641,
    "Figura 11-11",
  ),
  albBombas: alb("Existem três classes de bombas dirigidas por ATP", 642, "Figura 11-12"),
  albSerca: alb(
    "Uma bomba ATPase tipo P bombeia Ca²⁺ para o interior do retículo sarcoplasmático",
    643,
    "Figura 11-13",
  ),
  albNaK: alb("A bomba de Na⁺-K⁺ estabelece gradientes de Na⁺ e K⁺", 644, "Figuras 11-14 e 11-15"),
  albAbc: alb(
    "Os transportadores ABC constituem a maior família de proteínas de transporte",
    645,
    "Figura 11-16",
  ),
  albMdr: alb("Transportadores ABC: resistência a fármacos", 646, "Figuras 11-17 e 11-18"),
  albCftr: alb("Transportadores ABC: TAP e CFTR", 647),
  albCanais: alb(
    "Proteínas de canal e as propriedades elétricas das membranas",
    648,
    "Figura 11-19",
  ),
  albAquaporina: alb(
    "As aquaporinas são permeáveis à água, mas impermeáveis a íons",
    649,
    "Figuras 11-20 e 11-21",
  ),
  albPortoes: alb(
    "Os canais iônicos são íon-seletivos e alternam entre os estados aberto e fechado",
    650,
    "Figura 11-22",
  ),
  albRepouso: alb("O potencial de membrana depende principalmente dos canais de escape de K⁺", 651),
  albNernst: alb("A derivação da equação de Nernst", 652, "Painel 11-1"),
  albPoucosIons: alb(
    "O potencial de repouso decai lentamente quando a bomba de Na⁺-K⁺ é interrompida",
    653,
    "Figura 11-23",
  ),
  albCanalK: alb(
    "A estrutura tridimensional de um canal de K⁺ bacteriano",
    654,
    "Figuras 11-24 a 11-26",
  ),
  albMecano: alb(
    "Canais mecanossensíveis protegem as células de bactérias contra pressões extremas",
    656,
    "Figura 11-27",
  ),
  albNeuronio: alb("A função de uma célula nervosa depende de sua estrutura", 657, "Figura 11-28"),
  albVoltagem: alb(
    "Os canais de cátion controlados por voltagem geram potenciais de ação",
    658,
    "Figura 11-29",
  ),
  albEstados: alb(
    "Os canais de cátion controlados por voltagem (fechado, aberto, inativado)",
    659,
    "Figura 11-30",
  ),
  albMielina: alb(
    "A mielinização aumenta a velocidade e a eficácia da propagação",
    661,
    "Figura 11-33",
  ),
  albPatch: alb(
    "O registro de patch-clamp indica que os canais abrem de modo tudo ou nada",
    662,
    "Figuras 11-34 e 11-35",
  ),
  albCanalopatias: alb(
    "Os canais de cátion controlados por voltagem são evolutiva e estruturalmente relacionados",
    663,
  ),
  albSinapse: alb(
    "Os canais iônicos controlados por transmissor convertem sinais químicos em elétricos",
    664,
    "Figura 11-36",
  ),
  albExcitatoria: alb("As sinapses químicas podem ser excitatórias ou inibitórias", 665),
  albAch: alb(
    "Os receptores de acetilcolina na junção neuromuscular são canais de cátion",
    666,
    "Figura 11-38",
  ),
  albFarmacos: alb("Muitos fármacos psicoativos atuam nas sinapses", 667),
  albJnm: alb(
    "A transmissão neuromuscular envolve a ativação sequencial de cinco conjuntos de canais",
    669,
    "Figura 11-39",
  ),
  // Junqueira & Carneiro, cap. 5
  jcSolubilidade: jc("Transporte através da membrana", 89),
  jcAgua: jc(
    "Permeabilidade à água; difusão passiva; transporte ativo; difusão facilitada",
    90,
    "Figura 5.1",
  ),
  jcGradiente: jc(
    "Transporte impulsionado por gradientes iônicos; transporte em quantidade",
    91,
    "Figuras 5.10 e 5.11",
  ),
  jcPinocitose: jc("Fagocitose e pinocitose", 92, "Figuras 5.12 e 5.13"),
  jcReciclagem: jc("Reciclagem de membrana plasmática", 93),
  jcEscape: jc("Microrganismos que escapam dos lisossomos; microvilos", 94, "Figura 5.15"),
  jcOclusiva: jc("Zônula oclusiva", 99),
  jcComunicante: jc("Junção comunicante", 101),
  // Lehninger, cap. 11
  lehGradiente: leh("Transporte de solutos através da membrana", 433, "Figuras 11-26 e 11-27"),
  lehBarreira: leh(
    "O transporte passivo é facilitado por proteínas de membrana",
    434,
    "Figuras 11-28 e 11-29",
  ),
  lehGlut1: leh(
    "O transportador de glicose dos eritrócitos medeia o transporte passivo",
    435,
    "Figura 11-30",
  ),
  lehCinetica: leh(
    "O transportador de glicose dos eritrócitos (cinética)",
    436,
    "Figuras 11-31 e 11-32",
  ),
  lehTrocador: leh(
    "O trocador de cloreto-bicarbonato catalisa o cotransporte eletroneutro",
    437,
    "Tabela 11-3 e Figura 11-33",
  ),
  lehQuadroDiabetes: leh(
    "Defeito no transporte de glicose e água em duas formas de diabetes",
    438,
    "Quadro 11-1",
  ),
  lehEnergia: leh(
    "O transporte ativo resulta em movimento de soluto contra um gradiente",
    439,
    "Figuras 11-34 e 11-35",
  ),
  lehTipoP: leh("ATPases do tipo P sofrem fosforilação durante seus ciclos", 440),
  lehSerca: leh("ATPases do tipo P (mecanismo)", 441, "Figuras 11-36 e 11-37"),
  lehTipoVF: leh("ATPases do tipo V e do tipo F", 442, "Figura 11-38"),
  lehAbc: leh("Transportadores ABC usam ATP para impulsionar o transporte", 443, "Figura 11-40"),
  lehAbc2: leh("Transportadores ABC (continuação)", 444),
  lehFc: leh("Um canal iônico defeituoso na fibrose cística", 445, "Quadro 11-2"),
  lehLactose: leh(
    "Gradientes iônicos provêm a energia necessária para o transporte ativo secundário",
    446,
    "Figura 11-41",
  ),
  lehSglt: leh("Transporte ativo secundário (lactose e glicose)", 447, "Figuras 11-42 e 11-43"),
  lehIonoforos: leh("Energética do cotransporte; ionóforos", 448, "Figura 11-44"),
  lehAqp: leh("As aquaporinas formam canais hidrofílicos", 449, "Tabela 11-5"),
  lehAqp2: leh("As aquaporinas (continuação); canais iônicos seletivos", 450, "Figura 11-45"),
  lehCanais: leh("Canais iônicos seletivos", 451, "Figura 11-46"),
  lehCanalK: leh("A estrutura de um canal de K⁺", 452, "Figura 11-47"),
  lehShaker: leh("O canal de K⁺ controlado por voltagem", 453, "Figura 11-48"),
  lehDoencas: leh(
    "Canais iônicos defeituosos podem ter consequências fisiológicas graves",
    454,
    "Tabela 11-7",
  ),
  lehToxinas: leh("Toxinas que atuam em canais iônicos", 455),
  lehOuabaina: leh("Problemas: ação da ouabaína no tecido renal", 460, "problema 9"),
} as const;

const S = TRANSPORTE_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "difusao"
    | "tonicidade"
    | "acesso-alternado"
    | "transporte-acoplado"
    | "cinetica-transporte"
    | "bomba-na-k"
    | "enterocito-glicose"
    | "potencial-membrana"
    | "potencial-acao"
    | "endocitose",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const transporteHomeostase: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "homeostase-transporte",
  lead: "A bicamada barra quase tudo o que é polar; as proteínas de transporte decidem o que passa, por onde e a que custo. Desse controle saem os gradientes de íons, que a célula usa como bateria: para mover nutrientes, regular volume e pH, gerar sinais elétricos e, na mitocôndria, fabricar ATP.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-membrana-plasmatica",
      why: "A bicamada e as proteínas de membrana, antes do transporte",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-celula-organelas-membrana",
      why: "A visão geral da célula: lisossomos, endossomos e mitocôndria, onde o transporte continua",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-endomembranas",
      why: "Para onde vão as vesículas: retículo, Golgi e via secretora",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "Toda passagem pela membrana responde a três perguntas: **a favor ou contra o gradiente?** (o gradiente de um íon é **eletroquímico**: concentração mais voltagem); **com ou sem proteína?**; **com ou sem energia?**. A favor do gradiente é **passivo** (difusão simples, canal ou transportadora); contra, é **ativo**, e só uma **transportadora acoplada a energia** consegue: hidrólise de ATP (**primário**) ou a descida de outro íon pelo seu gradiente (**secundário**). Canal é **sempre passivo**. A bomba de Na⁺/K⁺ monta os gradientes; quase todo o resto vive de gastá-los.",
    },
    {
      type: "numeros",
      items: [
        { value: "145 × 5–15", label: "mM de Na⁺ fora e dentro da célula (Alberts)" },
        { value: "5 × 140", label: "mM de K⁺ fora e dentro" },
        {
          value: "≈ 1/3",
          label: "da energia de uma célula animal típica vai para a bomba de Na⁺/K⁺",
        },
        {
          value: "10⁸ íons/s",
          label: "por um canal aberto, 10⁵ vezes mais que a transportadora mais rápida",
        },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** A seção 1 lembra por que a bicamada é uma barreira; a 2 dá a física dos gradientes (é ela que decide o sentido de tudo). A 3 trata da água e da osmose. Da 4 à 8 vêm as proteínas: as duas classes, a difusão facilitada, as bombas, o transporte acoplado e os canais. A 9 e a 10 mostram como gradientes viram eletricidade: potencial de repouso, potencial de ação e sinapse. A 11 é o transporte em quantidade (fagocitose e pinocitose) e a 12 junta tudo em homeostase. No fim, as doenças, as divergências entre os livros e as armadilhas.",
    },

    // ------------------------------------------- 1. a barreira
    {
      type: "secao",
      title: "1. Do zero: por que a bicamada é uma barreira",
      espacial: true,
    },
    {
      type: "texto",
      text: "Dê tempo suficiente e quase qualquer molécula atravessa uma bicamada de lipídeo puro a favor do seu gradiente. O que muda, e muito, é a **velocidade**. Ela depende um pouco do tamanho e sobretudo da **hidrofobicidade**: quanto menor e mais apolar, mais depressa. O₂, CO₂, N₂ e os hormônios esteroides se dissolvem no miolo da bicamada e passam rápido. Moléculas polares pequenas e sem carga (água, ureia, glicerol) passam, mas bem mais devagar. Moléculas polares grandes, como a glicose, quase não passam. E os **íons não passam**, de nenhum tamanho: a carga e a camada de água grudada neles os impedem de entrar na fase de hidrocarboneto.",
    },
    esquema(
      "difusao",
      "Quem atravessa sozinho e quem precisa de proteína: a lipossolubilidade decide; íons só passam por proteína.",
    ),
    {
      type: "texto",
      text: 'O Lehninger mostra o porquê em termos de energia. Para atravessar, um soluto polar tem de **largar a água de hidratação** e percorrer cerca de 3 nm de um meio onde é pouco solúvel. Esse meio do caminho é um estado de alta energia, como o **estado de transição** de uma reação: há uma **energia de ativação** (ΔG‡) a vencer, tão alta que, na escala de tempo da vida da célula, a bicamada pura é praticamente impermeável a íons e moléculas polares. A proteína de transporte faz o que uma enzima faz com uma reação: **baixa a barreira**, oferecendo um caminho revestido de grupos polares e interações fracas que "pagam" a desidratação. A diferença é que o soluto sai do outro lado **sem ser modificado**.',
    },
    {
      type: "texto",
      text: "O Junqueira resume a regra prática: há relação direta entre **solubilidade em lipídeos** e facilidade de entrar na célula; ácidos graxos, esteroides e anestésicos atravessam fácil. É por isso que tantos fármacos são desenhados lipossolúveis. O Alberts lembra o tamanho da tarefa: de 15 a 30% das proteínas de membrana de qualquer célula são de transporte, e neurônios e células renais chegam a gastar dois terços da energia nisso.",
    },
    fontes(
      S.albAbertura,
      S.albTabela,
      S.albClasses,
      S.jcSolubilidade,
      S.lehGradiente,
      S.lehBarreira,
    ),

    // ---------------------------------------- 2. gradientes
    { type: "secao", title: "2. Gradientes: o que decide o sentido" },
    {
      type: "texto",
      text: "Um soluto **sem carga** se move por **difusão**, da região mais concentrada para a menos concentrada, até as concentrações se igualarem; a força é só a agitação térmica das moléculas, sem gasto de energia. Um soluto **com carga** sofre duas influências: o **gradiente de concentração** e a **diferença de potencial elétrico** entre os lados da membrana, o **potencial de membrana**. Somadas, dão o **gradiente eletroquímico**, que é o que decide o sentido do movimento de um íon. As duas forças podem somar-se ou opor-se.",
    },
    {
      type: "texto",
      text: "Quase toda membrana plasmática tem o **lado de dentro negativo**. Isso favorece a entrada de cátions e dificulta a entrada de ânions e a saída de cátions. O Na⁺, por exemplo, é empurrado para dentro pelas duas forças ao mesmo tempo: está muito mais concentrado fora **e** é atraído pelo interior negativo. Por isso o gradiente de Na⁺ é uma reserva de energia tão grande.",
    },
    {
      type: "tabela",
      head: ["Íon", "Citosol (mM)", "Fora da célula (mM)", "O que lembrar"],
      rows: [
        ["Na⁺", "5–15", "145", "muito mais fora: a entrada libera energia"],
        ["K⁺", "140", "5", "muito mais dentro: sai pelos canais de escape"],
        ["Ca²⁺ livre", "10⁻⁴", "1–2", "dez mil vezes menos dentro: entrada = sinal"],
        ["Mg²⁺ livre", "0,5", "1–2", "quase todo ligado dentro (≈ 20 mM no total)"],
        ["Cl⁻", "5–15", "110", "mais fora; o potencial negativo segura fora"],
        ["H⁺", "pH 7,2", "pH 7,4", "o citosol é levemente mais ácido"],
      ],
    },
    {
      type: "texto",
      text: "A célula é **eletricamente neutra** no conjunto: o Cl⁻ não basta para equilibrar os cátions de dentro, porque a maior parte das cargas negativas está em moléculas que não saem, os **ânions fixos** (ácidos nucleicos, metabólitos fosfatados, grupos carboxila de proteínas). Guarde esse detalhe: ele volta na osmose e no potencial de repouso.",
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "Quanto custa subir o gradiente",
      text: "O Lehninger calcula o custo pela variação de energia livre. Para um soluto sem carga, **ΔG = RT ln(C₂/C₁)**: mover 1 mol contra uma diferença de 10 vezes, a 25 °C, custa cerca de **5,7 kJ/mol**. Para um íon soma-se o termo elétrico, **ZFΔψ** (Z é a carga, F a constante de Faraday, Δψ o potencial). Com cerca de 0,05 V de potencial e diferenças de concentração de mais de 10 vezes, o termo elétrico pesa, e o transporte ativo vira o principal gasto de energia de muitas células e tecidos. Transporte que separa cargas sem um contraíon é **eletrogênico**.",
    },
    fontes(S.albTabela, S.albPassivoAtivo, S.jcAgua, S.lehGradiente, S.lehEnergia, S.lehTipoP),

    // ---------------------------------------- 3. água e osmose
    { type: "secao", title: "3. A água e a osmose", espacial: true },
    {
      type: "texto",
      text: "A água atravessa a bicamada sozinha, devagar, e muito mais depressa pelas **aquaporinas** (seção 8). Ela segue o **soluto que não atravessa**: vai do lado com menos partículas dissolvidas para o lado com mais. O Junqueira descreve o experimento clássico com hemácias. Em solução **hipotônica** (menos soluto fora), a água entra, a célula incha e, se o aumento for grande, a membrana se rompe e o conteúdo extravasa: é a **lise**. Em solução **hipertônica** (mais soluto fora), a água sai e a célula diminui. Em solução **isotônica**, volume e forma não mudam. A forma muda junto com o volume porque depende, em parte, da hidratação dos coloides da célula.",
    },
    esquema(
      "tonicidade",
      "Hipotônico: a água entra e a hemácia incha até poder lisar. Isotônico: nada muda. Hipertônico: a água sai e a célula murcha, crenada.",
    ),
    figuraCommons(
      "citologia-hemacias-mev",
      "Hemácia (à esquerda), plaqueta e leucócito ao microscópio eletrônico de varredura, em cores artificiais. A forma bicôncava da hemácia em meio isotônico é a que muda quando a água entra ou sai.",
    ),
    {
      type: "texto",
      text: "Na célula vegetal o fenômeno é o mesmo, mas a **parede de celulose** muda o desfecho. Em meio hipertônico, a célula perde água e o citoplasma se descola da parede rígida: é a **plasmólise**. Em meio hipotônico, ela incha, mas a parede limita o volume e a membrana não se rompe; a volta ao volume de antes, ao passar do meio hipertônico para o hipotônico, é a **desplasmólise**.",
    },
    {
      type: "texto",
      text: "Por que a célula animal não explode o tempo todo? O Alberts explica o equilíbrio. Os **ânions fixos** e os cátions que os acompanham criam uma força osmótica que puxaria água para dentro; ela é quase toda compensada pela alta concentração de **Na⁺ e Cl⁻ fora** da célula, que a bomba de Na⁺/K⁺ mantém. A pequena diferença que sobra faz a célula inchar até as forças se igualarem, em poucos minutos. Na maioria das células animais, porém, a osmose tem papel pequeno no controle do volume, porque o citoplasma se comporta como um gel que resiste a grandes mudanças de volume.",
    },
    fontes(S.jcAgua, S.albCanais, S.albTabela),

    // ------------------------------- 4. transportadoras e canais
    { type: "secao", title: "4. Transportadoras e canais: as duas classes", espacial: true },
    {
      type: "texto",
      text: "Todas as proteínas de transporte estudadas em detalhe são **de passagem múltipla**: a cadeia cruza a bicamada várias vezes e forma uma passagem revestida de proteína, de modo que o soluto não toca o miolo apolar. Há duas classes.",
    },
    {
      type: "colunas",
      columns: [
        [
          {
            type: "destaque",
            tone: "conceito",
            title: "Transportadora (carreadora, permease)",
            text: "**Liga** o soluto num sítio específico e muda de forma para soltá-lo do outro lado. O sítio fica exposto **alternadamente** a um lado e ao outro, passando por um estado **ocluído**, fechado dos dois lados: nunca está aberta dos dois lados ao mesmo tempo. Por isso é **mais lenta**, **satura** e pode ser **ativa ou passiva**.",
          },
        ],
        [
          {
            type: "destaque",
            tone: "conceito",
            title: "Canal",
            text: "Forma um **poro** contínuo; interage pouco com o soluto. Quando abre, os íons passam em fila, a uma velocidade perto do limite da difusão (até 10⁸ por segundo). É **sempre passivo**: não pode ser acoplado a energia. O controle é um **portão** que abre e fecha; a seletividade vem de um **filtro** estreito.",
          },
        ],
      ],
    },
    esquema(
      "acesso-alternado",
      "A transportadora passa de aberta para fora a ocluída e a aberta para dentro; o canal é um poro aberto dos dois lados.",
    ),
    {
      type: "texto",
      text: "O Lehninger descreve a diferença pelos **portões**: o canal tem um portão só, e quando ele abre os íons fluem; a transportadora (ou bomba) tem dois, que nunca estão abertos ao mesmo tempo, e o tempo de abrir e fechar cada um limita a velocidade. As transições da transportadora são **aleatórias e reversíveis**, movidas pela agitação térmica; o fluxo líquido sai simplesmente porque, do lado mais concentrado, o sítio é ocupado mais vezes. Cada transportadora é **específica**: a prova veio nos anos 1950, com bactérias que, por mutação num único gene, deixavam de transportar um açúcar. Em pessoas, mutações parecidas causam doenças como a **cistinúria**, em que certos aminoácidos (entre eles a cistina) não são recuperados da urina e do intestino, e a cistina acumulada na urina forma **cálculos renais**.",
    },
    fontes(S.albClasses, S.albCinetica, S.albTabela, S.lehBarreira, S.lehCanais),

    // ------------------------------- 5. difusão facilitada
    { type: "secao", title: "5. Difusão facilitada e a cinética do transporte", espacial: true },
    {
      type: "texto",
      text: "Na **difusão facilitada**, uma transportadora passiva (um **uniporte**) leva o soluto a favor do gradiente, sem gastar energia, muito mais depressa do que a bicamada sozinha deixaria. Glicose e alguns aminoácidos entram assim. O Junqueira aponta três sinais de que há uma proteína no caminho: a passagem é **estereoespecífica** (na hemácia, D-glicose e D-galactose entram, as formas L não), é **mais rápida** que a difusão simples e **satura**: a partir de certa concentração, a velocidade não sobe mais, porque todas as transportadoras estão ocupadas.",
    },
    esquema(
      "cinetica-transporte",
      "A difusão simples e o canal crescem em reta; a transportadora satura em Vmáx. O Km é a concentração que dá metade da Vmáx.",
    ),
    {
      type: "texto",
      text: "A curva é a mesma da cinética enzimática. A transportadora tem uma velocidade máxima (**Vmáx**), que mede o quão rápido ela troca de conformação, e uma constante (**Km**, que o Lehninger chama de **Kt** no transporte), a concentração em que a velocidade é metade da máxima: quanto menor, maior a afinidade. Como as enzimas, sofre **inibição competitiva** (algo que disputa o mesmo sítio) e **não competitiva** (algo que se liga em outro lugar e muda a forma).",
    },
    {
      type: "texto",
      text: "O exemplo clássico é o **GLUT1** da hemácia, com 12 segmentos que atravessam a membrana. O Lehninger dá os números: o Kt para a D-glicose é de cerca de **6 mM**, e a glicose do sangue fica em torno de **4,5 a 5 mM**, perto do Kt, então o transportador trabalha numa faixa sensível. Para a D-manose e a D-galactose o Kt é de 20 e 30 mM: a especificidade em números. O GLUT1 **não acumula** glicose: só a equilibra. Ela continua entrando porque é **metabolizada logo**, e a concentração de dentro fica baixa.",
    },
    {
      type: "tabela",
      head: ["Transportador", "Onde", "O que fazer com ele"],
      rows: [
        ["GLUT1 (Kt ≈ 6 mM)", "hemácia e outros tecidos", "captação constante de glicose"],
        [
          "GLUT2 (Kt ≥ 17 mM)",
          "fígado; base do enterócito",
          "afinidade baixa: deixa a glicose sair do hepatócito quando o glicogênio é quebrado",
        ],
        [
          "GLUT4 (Kt ≈ 5 mM)",
          "músculo esquelético, coração, tecido adiposo",
          "responde à insulina: vai das vesículas para a membrana",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Insulina e GLUT4",
      text: "No músculo e no tecido adiposo, o GLUT4 fica guardado em **vesículas** dentro da célula. A insulina, liberada quando a glicose do sangue sobe, faz essas vesículas se fundirem com a membrana e leva os transportadores para a superfície; quando a glicose normaliza, eles são recolhidos. No **diabetes tipo 1**, sem insulina, a captação pelo músculo e pelo tecido adiposo fica baixa, e a glicose permanece alta por mais tempo depois de uma refeição rica em carboidratos: é a base do **teste de tolerância à glicose**.",
    },
    fontes(
      S.jcAgua,
      S.jcGradiente,
      S.albCinetica,
      S.lehGlut1,
      S.lehCinetica,
      S.lehTrocador,
      S.lehQuadroDiabetes,
    ),

    // ------------------------------- 6. transporte ativo primário
    { type: "secao", title: "6. Transporte ativo primário: as bombas", espacial: true },
    {
      type: "texto",
      text: "As **bombas** usam a energia da hidrólise de ATP diretamente (por isso se chamam também **ATPases transportadoras**). O Alberts as divide em três classes, presentes em procariotos e eucariotos, e o Lehninger acrescenta uma quarta família parente:",
    },
    {
      type: "lista",
      items: [
        "**Tipo P**: se **fosforilam** (P de *phosphorylate*) num **aspartato** durante o ciclo. Bombeiam íons: Na⁺/K⁺, Ca²⁺, H⁺ (e a H⁺/K⁺ da célula parietal do estômago, que acidifica o suco gástrico). O genoma humano tem pelo menos 70; são inibidas pelo **vanadato**, um análogo do fosfato. As flipases de lipídeos são parentes desta família.",
        "**Transportadores ABC**: dois domínios que ligam ATP (os *cassetes*); bombeiam sobretudo moléculas pequenas, de íons a fármacos. É a maior família de transporte.",
        "**Tipo V**: máquinas grandes, parecidas com turbinas, que bombeiam H⁺ para dentro de lisossomos, endossomos, Golgi e vesículas: é o que torna essas organelas **ácidas**.",
        "**Tipo F (ATP-sintase)**: parente da tipo V, mas funciona **ao contrário**: usa a descida de H⁺ pelo gradiente para **fabricar ATP**, na membrana interna da mitocôndria, no cloroplasto e em bactérias. Toda bomba é, em princípio, reversível: depende dos gradientes e da razão ATP/ADP.",
      ],
    },
    {
      type: "texto",
      text: "A **bomba de Na⁺/K⁺** (Na⁺/K⁺-ATPase), descrita por Jens Skou em 1957, existe em quase todas as células animais. É uma tipo P que funciona como **antiporte movido a ATP**: a cada ATP, leva **3 Na⁺ para fora e 2 K⁺ para dentro**, os dois contra o gradiente. Como sai uma carga positiva a mais por ciclo, é **eletrogênica**. Uma célula animal típica gasta cerca de **um terço** da energia nela, e neurônios e células do túbulo renal gastam ainda mais.",
    },
    esquema(
      "bomba-na-k",
      "A cada ATP: o aspartato é fosforilado, 3 Na⁺ saem e 2 K⁺ entram, contra os gradientes. Sai uma carga positiva a mais: a bomba é eletrogênica.",
    ),
    {
      type: "texto",
      text: "O mecanismo é conhecido em detalhe na **bomba de Ca²⁺ do retículo sarcoplasmático** (a SERCA), que responde por cerca de 90% das proteínas de membrana do retículo no músculo e recolhe o cálcio depois da contração. São 10 hélices na membrana e três domínios no citosol: o **N** liga o ATP, o **P** tem o aspartato que é fosforilado e o **A** (atuador) retira o fosfato. O ciclo: dois Ca²⁺ entram pelo lado do citosol (conformação **E1**, de alta afinidade); o ATP fosforila o aspartato; a proteína passa para **E2**, abre para o lúmen e perde a afinidade, e os dois Ca²⁺ saem; dois H⁺ entram no lugar; o fosfato é retirado e a bomba volta a E1. A fosforilação e a desfosforilação **ordenam** as mudanças de forma, e é isso que impede que a bomba funcione para trás.",
    },
    {
      type: "texto",
      text: "O cálcio livre no citosol fica em torno de 10⁻⁷ M, contra cerca de 10⁻³ M fora: mil vezes menos. Por isso, mesmo uma pequena entrada de Ca²⁺ é um **sinal** forte. Mantêm essa diferença a Ca²⁺-ATPase da membrana plasmática, o **antiporte Na⁺/Ca²⁺** (movido pelo gradiente de Na⁺) e as bombas do retículo.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Transportadores ABC na clínica",
      text: "A **glicoproteína P** (proteína de resistência a múltiplas drogas, MDR1) bombeia para fora fármacos hidrofóbicos, entre eles quimioterápicos como a doxorrubicina e a vinblastina; células de câncer que a produzem em excesso ficam resistentes a vários fármacos ao mesmo tempo, e o Alberts estima que até 40% dos cânceres desenvolvam essa resistência. Normalmente, ela protege a placenta e a barreira hematencefálica de compostos tóxicos. No *Plasmodium falciparum*, a amplificação de um gene ABC que expulsa a **cloroquina** dificulta o controle da malária. O **TAP**, no retículo endoplasmático, leva para dentro dele os peptídeos que serão mostrados aos linfócitos T. E o **CFTR**, cujo defeito causa a fibrose cística, é um ABC que virou **canal de Cl⁻**: o ATP abre e fecha o canal em vez de bombear.",
    },
    fontes(
      S.albBombas,
      S.albSerca,
      S.albNaK,
      S.albAbc,
      S.albMdr,
      S.albCftr,
      S.lehTipoP,
      S.lehSerca,
      S.lehTipoVF,
      S.lehAbc,
    ),

    // ------------------------------- 7. transporte ativo secundário
    {
      type: "secao",
      title: "7. Transporte ativo secundário: gastando o gradiente",
      espacial: true,
    },
    {
      type: "texto",
      text: "Uma transportadora **acoplada** move um soluto contra o gradiente aproveitando a descida de outro (em geral Na⁺ nas células animais; H⁺ em bactérias, leveduras, plantas e organelas). Se os dois vão no **mesmo sentido**, é um **simporte** (cotransportador); em **sentidos opostos**, um **antiporte** (permutador ou trocador); a que leva um soluto só é um **uniporte**. Atenção: essa classificação diz **quantos** solutos e **para onde**, não se há gasto de energia.",
    },
    esquema(
      "transporte-acoplado",
      "Uniporte: um soluto. Simporte: dois no mesmo sentido. Antiporte: dois em sentidos opostos. O íon (quadrado) fornece a energia.",
    ),
    {
      type: "texto",
      text: "Chama-se **secundário** porque a energia vem de um gradiente que outra proteína (a bomba, gastando ATP) montou antes. O acoplamento é **obrigatório**: no simporte Na⁺-glicose, a ligação dos dois é cooperativa e a proteína só passa ao estado ocluído quando está **cheia** (os dois ligados) ou **vazia**. Do lado de dentro, onde há pouco Na⁺, o sódio se solta, e com ele a afinidade pela glicose cai e ela também se solta. Assim nenhum dos dois atravessa sozinho e não há desperdício de energia.",
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "O experimento que separou transporte de acoplamento",
      text: "A lactose-permease da *E. coli* traz lactose para dentro junto com H⁺. Dos seus 417 aminoácidos, só 6 são indispensáveis. Mutando dois deles (Glu325 ou Arg302), a proteína continua fazendo **difusão facilitada** da lactose, mas **perde a capacidade de acumulá-la** contra o gradiente. O mesmo acontece quando o gradiente de prótons é desfeito com cianeto. Moral: carregar o soluto e acoplar ao íon são funções distintas da mesma proteína.",
    },
    {
      type: "texto",
      text: "**O enterócito, exemplo completo.** A glicose da refeição tem de passar do lúmen do intestino para o sangue **atravessando** a célula. Na face apical, coberta de **microvilos** (que aumentam a área de absorção em mais de 25 vezes), um **simporte Na⁺-glicose** traz glicose para dentro **contra** o seu gradiente, movido pela entrada do Na⁺. Na face basolateral, a glicose sai a favor do gradiente por um **uniporte passivo** (o **GLUT2**), e a **bomba de Na⁺/K⁺** devolve o sódio, mantendo o gradiente que move tudo. O Lehninger calcula que, com dois Na⁺ por glicose, o cotransportador poderia concentrar a glicose dentro da célula até cerca de **6.000 vezes** acima do lúmen (um teto teórico).",
    },
    esquema(
      "enterocito-glicose",
      "Simporte Na⁺-glicose no ápice, GLUT2 e bomba de Na⁺/K⁺ na base; as junções oclusivas separam os dois domínios e fecham a passagem entre as células.",
    ),
    figuraCommons(
      "citologia-microvilos-met",
      "Microvilos da superfície apical de uma célula absortiva, ao microscópio eletrônico de transmissão: a borda que multiplica a área onde ficam os simportes.",
    ),
    {
      type: "texto",
      text: "Isso só funciona porque a célula é **polarizada**: cada transportadora fica no seu domínio. Quem garante são as **junções oclusivas** (zônula oclusiva), uma faixa contínua no alto das células epiteliais que veda, total ou parcialmente, a passagem **entre** as células. Com isso, o que atravessa o epitélio passa **pelas** células, sob controle; o epitélio pode manter concentrações e potenciais elétricos diferentes nas duas faces; e as junções ainda servem de **cerca** na própria membrana, impedindo que as proteínas apicais se misturem com as basolaterais.",
    },
    {
      type: "texto",
      text: "**O pH do citosol** (perto de 7,2) também é mantido por antiportes movidos a Na⁺. O **trocador Na⁺/H⁺** põe H⁺ para fora quando entra Na⁺. O **trocador Cl⁻/HCO₃⁻ dependente de Na⁺** traz Na⁺ e bicarbonato e leva Cl⁻ e H⁺ para fora; é duas vezes mais eficiente (um H⁺ sai e outro é neutralizado) e, havendo bicarbonato, é o mais importante. Os dois aceleram quando o pH cai. No sentido contrário, um trocador Cl⁻/HCO₃⁻ **independente** de Na⁺ põe bicarbonato para fora quando o citosol fica alcalino. Na hemácia, esse trocador é a **banda 3**: troca um HCO₃⁻ por um Cl⁻, sem mover carga (é **eletroneutro**), e permite que o CO₂ dos tecidos viaje no plasma como bicarbonato, muito mais solúvel, e seja descarregado depressa nos pulmões.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Recaptação de neurotransmissores",
      text: "Depois de liberados na sinapse, muitos neurotransmissores são recolhidos por **simportes de Na⁺**. Inibir essa recaptação prolonga o sinal: é como agem a **cocaína** e muitos **antidepressivos**, como a **fluoxetina**, que inibe a recaptação de serotonina.",
    },
    fontes(
      S.albAcoplados,
      S.albSimporte,
      S.albPh,
      S.albTranscelular,
      S.albFarmacos,
      S.jcGradiente,
      S.jcOclusiva,
      S.lehTrocador,
      S.lehLactose,
      S.lehSglt,
      S.lehIonoforos,
    ),

    // ------------------------------------- 8. canais e aquaporinas
    { type: "secao", title: "8. Canais: aquaporinas e canais iônicos", espacial: true },
    {
      type: "texto",
      text: "**Aquaporinas.** Muitas células precisam mover água depressa: o epitélio renal e as glândulas que secretam suor, saliva e lágrimas. Para isso existem os canais de água, as aquaporinas (11 conhecidas em mamíferos). A hemácia, que incha e murcha ao passar pela medula do rim, tem cerca de 200 mil cópias de AQP1. Cada canal deixa passar por volta de **10⁹ moléculas de água por segundo**. O problema que a aquaporina resolve é o inverso do canal iônico: deixar passar água sem deixar passar **nenhum íon**, nem mesmo o H⁺.",
    },
    figuraCommons(
      "citologia-aquaporina",
      "Estrutura de uma aquaporina vista de lado, no plano da membrana, desenhada a partir de dados de cristalografia: as hélices que atravessam a bicamada formam o poro por onde a água passa em fila.",
    ),
    {
      type: "texto",
      text: "A estrutura explica a seletividade. Cada monômero (a aquaporina é um tetrâmero, com um poro por monômero) tem um poro tão estreito, cerca de **2,8 Å**, que a água passa **em fila única**, guiada por oxigênios de carbonila de um lado da parede; o outro lado é hidrofóbico. Um íon hidratado não cabe, e tirar a água dele custaria energia demais sem nada na parede para compensar. Duas **asparaginas** das sequências **NPA** (Asn-Pro-Ala), que se encontram no meio da membrana, prendem a molécula de água central pelos dois lados e quebram a cadeia de ligações de hidrogênio por onde o H⁺ saltaria de água em água; uma **arginina** positiva no estreitamento repele cátions como o H₃O⁺. Algumas aquaporinas deixam passar também glicerol e ureia (a AQP7 do adipócito leva glicerol).",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "AQP2, vasopressina e diabetes insípido",
      text: "No ducto coletor do rim, a **AQP2** fica guardada em vesículas, como o GLUT4. A **vasopressina** (hormônio antidiurético) leva essas vesículas à membrana apical, a permeabilidade à água sobe e mais água volta ao sangue. Quando a vasopressina cai, a AQP2 é recolhida. No **diabetes insípido** por defeito genético da AQP2, o rim não reabsorve água: a pessoa elimina grandes volumes de urina muito diluída; se não beber água suficiente, desidrata e desequilibra os eletrólitos.",
    },
    {
      type: "texto",
      text: "**Canais iônicos.** Diferem de um simples buraco aquoso em duas coisas. Primeiro, a **seletividade**: num ponto estreito, o **filtro de seletividade**, o íon tem de perder a água e tocar a parede, e só os de tamanho e carga certos passam. Segundo, o **controle por portão**: o canal abre por pouco tempo e fecha, em resposta a uma mudança de **voltagem**, a um **estímulo mecânico** ou à ligação de um **ligante**, de fora (um neurotransmissor) ou de dentro (um íon, um nucleotídeo). Sob estímulo prolongado, muitos canais entram num estado **inativado** ou **dessensibilizado**. Há mais de cem tipos, e um único neurônio tem dez ou mais.",
    },
    {
      type: "texto",
      text: "O canal de K⁺ mostra como se seleciona um íon menor do que outro. O Na⁺ (0,095 nm) é **menor** que o K⁺ (0,133 nm) e, ainda assim, o canal de K⁺ conduz K⁺ cerca de 10 mil vezes mais que Na⁺. A estrutura (resolvida por MacKinnon em 1998, num canal bacteriano) tem quatro subunidades. Na entrada, um **vestíbulo** cheio de água mantém o íon hidratado; adiante, o filtro é revestido de **oxigênios de carbonila** espaçados na medida exata para **substituir** a água de um K⁺ desidratado. O Na⁺, pequeno demais, não alcança todos esses oxigênios, e a perda da água não é compensada: ele não entra. Os íons passam em fila, empurrando-se uns aos outros, por um caminho de energia quase plano, o que explica a alta velocidade. O portão fica na base, do lado do citosol: as hélices internas se inclinam e fecham o poro como um diafragma.",
    },
    {
      type: "texto",
      text: 'Como se sabe que um canal abre em "tudo ou nada"? Pelo **patch-clamp** (fixação de membrana), desenvolvido por Neher e Sakmann a partir de 1976: uma micropipeta sela um pedacinho da membrana com um ou poucos canais e mede correntes de picoampères. O registro mostra que cada canal abre e fecha ao acaso, com condutância constante quando aberto; a corrente total da célula depende de **quantos** canais estão abertos, não de quanto cada um abre. Os canais **mecanossensíveis** também existem: bactérias em água doce abrem canais que deixam sair as moléculas pequenas e salvam a célula de estourar.',
    },
    fontes(
      S.albCanais,
      S.albAquaporina,
      S.albPortoes,
      S.albCanalK,
      S.albMecano,
      S.albPatch,
      S.lehAqp,
      S.lehAqp2,
      S.lehCanais,
      S.lehCanalK,
      S.lehQuadroDiabetes,
    ),

    // ------------------------------- 9. potencial de membrana
    { type: "secao", title: "9. O potencial de repouso", espacial: true },
    {
      type: "texto",
      text: "Comece com uma célula sem voltagem, K⁺ alto dentro e baixo fora, e **canais de escape de K⁺** abertos (existem em quase todas as células, mesmo em repouso). O K⁺ sai a favor da concentração. Cada íon que sai deixa para trás uma carga negativa sem par (os ânions fixos não saem). Forma-se um campo elétrico, com o **lado de dentro negativo**, que passa a puxar o K⁺ de volta. O efluxo líquido para quando a força elétrica iguala a da concentração: o gradiente eletroquímico do K⁺ é zero. Essa voltagem é o **potencial de equilíbrio do K⁺**, e é ela que domina o **potencial de repouso**.",
    },
    esquema(
      "potencial-membrana",
      "O K⁺ sai pelo canal de escape e deixa ânions fixos para trás; quando a força elétrica iguala a da concentração, não há mais fluxo líquido.",
    ),
    {
      type: "destaque",
      tone: "memorize",
      title: "Equação de Nernst",
      text: "**V = (RT/zF) · ln(C fora / C dentro)**. Para um íon monovalente a 37 °C, isso vale **61,5 mV × log₁₀(C fora / C dentro)**. Para o K⁺ com 5 mM fora e 140 mM dentro: 61,5 × log(5/140) ≈ **−89 mV**. Em qualquer potencial de membrana Vm, a força que move um íon é proporcional a **Vm − V(equilíbrio do íon)**.",
    },
    {
      type: "texto",
      text: "Dois fatos surpreendem. Primeiro, **pouquíssimos íons** fazem o potencial: numa célula esférica de 10 µm, basta sair cerca de **1/100.000** do K⁺ para mudar o potencial em 100 mV; as cargas ficam numa camada de menos de 1 nm rente à membrana, e as concentrações praticamente não mudam. Segundo, a bomba de Na⁺/K⁺ contribui **diretamente** com no máximo cerca de 10% do potencial (pelo seu efeito eletrogênico); o resto depende dela só **indiretamente**, porque é ela que mantém os gradientes. Se a bomba parar, o potencial cai um pouco na hora e depois **decai devagar**, em minutos, à medida que o Na⁺ entra e os gradientes se desfazem.",
    },
    {
      type: "texto",
      text: "O potencial de repouso real varia de **−20 a −120 mV**, conforme o organismo e o tipo de célula. Não é exatamente o do K⁺ porque a membrana deixa passar um pouco de outros íons: a regra é que **o potencial é puxado para o equilíbrio do íon ao qual a membrana está mais permeável**. Mudar a permeabilidade muda o potencial, e essa é a chave da excitabilidade.",
    },
    fontes(S.albPortoes, S.albRepouso, S.albNernst, S.albPoucosIons, S.albNaK),

    // ------------------------------- 10. potencial de ação e sinapse
    { type: "secao", title: "10. Potencial de ação e sinapse", espacial: true },
    {
      type: "texto",
      text: "Neurônios, células musculares, células endócrinas e óvulos têm **canais de cátion controlados por voltagem**. Uma **despolarização** (o interior fica menos negativo) que passe do **limiar** abre canais de Na⁺; o Na⁺ entra, despolariza mais e abre mais canais: é uma **retroalimentação positiva**. Em fração de milissegundo, o potencial sai de cerca de −70 mV (no axônio gigante de lula) para perto do **potencial de equilíbrio do Na⁺**, em torno de +50 mV. Duas coisas trazem a membrana de volta: os canais de Na⁺ se **inativam** sozinhos, e canais de **K⁺ controlados por voltagem** abrem, deixando o K⁺ sair.",
    },
    esquema(
      "potencial-acao",
      "Repouso, limiar, subida pelo Na⁺, pico perto do equilíbrio do Na⁺, descida pela inativação do Na⁺ e abertura do K⁺, e o período refratário.",
    ),
    {
      type: "texto",
      text: 'O canal de Na⁺ tem **três estados**: fechado, aberto e **inativado**. Do inativado ele não reabre até o potencial voltar ao valor negativo de repouso; esse tempo é o **período refratário**, que limita quantos potenciais de ação por segundo um neurônio dispara e faz o impulso andar **num sentido só** (a região de trás está refratária). O sensor de voltagem é a hélice **S4**, cheia de aminoácidos positivos: com a membrana negativa por dentro, ela é puxada para o citosol; com a despolarização, desloca-se para fora e abre o canal. Nos axônios **mielinizados** (mielina de células de Schwann no sistema nervoso periférico e de oligodendrócitos no central), os canais de Na⁺ se concentram nos **nós de Ranvier**, e o potencial "salta" de nó em nó: a **condução saltatória** é mais rápida e gasta menos energia. Na **esclerose múltipla**, a destruição da mielina retarda ou bloqueia a condução.',
    },
    {
      type: "texto",
      text: "**A sinapse química** converte sinal elétrico em químico e de volta em elétrico. O potencial de ação abre canais de **Ca²⁺** no terminal; o cálcio dispara a **exocitose** do neurotransmissor; ele atravessa a fenda e abre **canais controlados por transmissor** (receptores **ionotrópicos**) na célula seguinte. Se o canal deixa entrar cátions (Na⁺, às vezes Ca²⁺), a sinapse é **excitatória**: acetilcolina, glutamato e serotonina costumam agir assim. Se abre canais de **Cl⁻ ou K⁺**, é **inibitória**: GABA e glicina. A maioria dos neurotransmissores age também, ou só, por receptores **metabotrópicos** (acoplados à proteína G), mais lentos.",
    },
    {
      type: "etapas",
      items: [
        {
          title: "1. Terminal nervoso",
          text: "o impulso abre canais de Ca²⁺ por voltagem; o Ca²⁺ (mais de mil vezes mais concentrado fora) entra e libera acetilcolina por exocitose",
        },
        {
          title: "2. Placa motora",
          text: "a acetilcolina abre os receptores nicotínicos (canais de cátion); entra Na⁺ e a membrana despolariza no local",
        },
        {
          title: "3. Membrana muscular",
          text: "canais de Na⁺ por voltagem disparam o potencial de ação, que se espalha pela célula",
        },
        {
          title: "4. Túbulo T",
          text: "a despolarização ativa canais de Ca²⁺ por voltagem na membrana dos túbulos transversais",
        },
        {
          title: "5. Retículo sarcoplasmático",
          text: "os canais de liberação de Ca²⁺, ligados mecanicamente aos do túbulo T, abrem: o Ca²⁺ sai do retículo e o músculo contrai",
        },
      ],
    },
    {
      type: "texto",
      text: "O receptor de acetilcolina da placa motora é um **pentâmero** (cinco subunidades, duas iguais com os sítios de ligação); precisa de **duas** moléculas de acetilcolina para abrir; deixa passar cátions com pouca seletividade, mas, no potencial de repouso, o que entra de fato é sobretudo **Na⁺**. A **acetilcolinesterase** destrói o transmissor, e o canal fecha em cerca de 1 ms.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Toxinas e fármacos que agem em canais",
      text: "A **tetrodotoxina** (do baiacu, ingrediente do *fugu*) e a **saxitoxina** (de dinoflagelados das marés vermelhas, concentrada em mariscos) bloqueiam os canais de Na⁺ por voltagem e impedem o potencial de ação. A **dendrotoxina** da mamba-negra atinge canais de K⁺. A **tubocurarina** do curare e as toxinas de serpente **cobrotoxina** e **bungarotoxina** bloqueiam o receptor de acetilcolina e paralisam; o curare já foi usado para relaxar a musculatura em cirurgias. A **estricnina** bloqueia o receptor de glicina, tira o freio inibitório e causa espasmos e convulsões. Barbitúricos, benzodiazepínicos (como o diazepam) e o zolpidem potencializam o receptor de **GABA**, um canal de Cl⁻.",
    },
    fontes(
      S.albNeuronio,
      S.albVoltagem,
      S.albEstados,
      S.albMielina,
      S.albSinapse,
      S.albExcitatoria,
      S.albAch,
      S.albFarmacos,
      S.albJnm,
      S.lehShaker,
      S.lehToxinas,
    ),

    // ------------------------------- 11. transporte em quantidade
    {
      type: "secao",
      title: "11. Transporte em quantidade: endocitose e exocitose",
      espacial: true,
    },
    {
      type: "texto",
      text: "Proteínas, polissacarídeos e até bactérias inteiras não passam por proteína de transporte nenhuma. Entram **em bloco**, por mudanças de forma da superfície que englobam o material numa vesícula de membrana. O Junqueira separa três modos:",
    },
    esquema(
      "endocitose",
      "Fagocitose (partícula grande, pseudópodos), pinocitose (líquido) e endocitose mediada por receptor (seletiva).",
    ),
    {
      type: "lista",
      items: [
        "**Fagocitose**: a célula emite **pseudópodos** e engloba partículas visíveis ao microscópio óptico. Começa quando a partícula se prende a **receptores** específicos (por exemplo, para a porção Fc de anticorpos ou para o complemento), que se fecham em volta dela como um **zíper** e acionam o citoesqueleto de actina. Nos protozoários, é alimentação; nos mamíferos, é defesa, feita sobretudo por **neutrófilos e macrófagos**. A partícula fica num **fagossomo**, que se funde aos lisossomos.",
        "**Pinocitose**: a membrana se afunda e forma vesículas pequenas com líquido e o que estiver dissolvido nele; ocorre em todas as células, em grau variável. Uma forma com vesículas grandes, de até 1 µm, é rara. No **endotélio** dos capilares, vesículas formadas de um lado atravessam a célula e se abrem do outro: transportam material através dela.",
        "**Pinocitose seletiva (mediada por receptor)**: o material se prende primeiro a **receptores** da superfície, e só então a membrana se afunda. O exemplo do Junqueira é a **transferrina**, a proteína do plasma que carrega ferro, captada pelas células precursoras das hemácias para fazer hemoglobina. A vantagem: muita molécula de um tipo, sem trazer muita água junto.",
      ],
    },
    {
      type: "texto",
      text: "A célula retira tanta membrana da superfície por fagocitose e pinocitose que, sem reposição, encolheria. Ela não encolhe porque há **reciclagem**: as vesículas de secreção (exocitose) devolvem membrana, e as de pinocitose voltam à superfície depois de entregar a carga aos endossomos. Há um fluxo constante de membrana entre a superfície e as vesículas.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Micróbios que escapam do fagossomo",
      text: "O Junqueira dá três estratégias. O bacilo da **tuberculose** secreta uma substância que impede a fusão do lisossomo com o fagossomo. O bacilo da **hanseníase** tem uma cápsula resistente às enzimas lisossômicas. O ***Trypanosoma cruzi*** (doença de Chagas) digere a membrana do fagossomo e fica livre no citoplasma.",
    },
    {
      type: "texto",
      text: "Uma última via liga células vizinhas diretamente: a **junção comunicante** (*gap junction*). Nela, as membranas ficam a apenas 2 nm uma da outra, e tubos de proteína, cada um formado por dois **conexons** de seis unidades, criam poros de 1,0 a 1,4 nm que deixam passar de citoplasma a citoplasma íons, nucleotídeos e aminoácidos de até cerca de 1.200 dáltons. É o que faz o músculo cardíaco e o liso funcionarem em conjunto.",
    },
    fontes(S.jcGradiente, S.jcPinocitose, S.jcReciclagem, S.jcEscape, S.jcComunicante, S.albCanais),

    // ------------------------------- 12. homeostase
    { type: "secao", title: "12. Homeostase: o que tudo isso mantém" },
    {
      type: "tabela",
      head: ["O que a célula mantém", "Quem mantém", "Se falhar"],
      rows: [
        [
          "Na⁺ baixo e K⁺ alto dentro",
          "bomba de Na⁺/K⁺ (1/3 da energia)",
          "os gradientes se desfazem, o potencial cai, o transporte acoplado para",
        ],
        [
          "Volume",
          "Na⁺ e Cl⁻ fora compensam os ânions fixos de dentro",
          "a célula incha (pode lisar) ou murcha",
        ],
        [
          "pH do citosol ≈ 7,2",
          "trocadores Na⁺/H⁺ e Cl⁻/HCO₃⁻; bomba de H⁺ tipo V nas organelas",
          "enzimas fora do pH ótimo; lisossomos sem acidez",
        ],
        [
          "Ca²⁺ livre ≈ 10⁻⁷ M",
          "Ca²⁺-ATPases da membrana e do retículo; antiporte Na⁺/Ca²⁺",
          "o cálcio deixa de funcionar como sinal",
        ],
        [
          "Potencial de repouso",
          "canais de escape de K⁺ e os gradientes da bomba",
          "perde-se a excitabilidade",
        ],
        [
          "Nutrientes dentro",
          "uniportes (GLUT) e simportes de Na⁺",
          "glicose e aminoácidos não entram ou não são absorvidos",
        ],
      ],
    },
    {
      type: "texto",
      text: "Repare no desenho geral: **uma única bomba gasta ATP para montar gradientes, e dezenas de transportadoras e canais gastam esses gradientes** para fazer o trabalho útil. Na mitocôndria, a lógica se inverte: a cadeia respiratória monta um gradiente de H⁺, e a ATP-sintase o gasta para **fazer** ATP. Gradiente através de membrana é a moeda de energia da célula ao lado do ATP.",
    },
    fontes(S.albAbertura, S.albPh, S.albNaK, S.albSerca, S.albBombas, S.albCanais, S.lehTipoVF),

    // ------------------------------- 13. correlações clínicas
    { type: "secao", title: "13. O transporte nas outras matérias" },
    {
      type: "lista",
      items: [
        "**Pneumologia e genética (fibrose cística):** o **CFTR** é um canal de Cl⁻ da família ABC, aberto pelo ATP e regulado por fosforilação (proteína-cinase dependente de AMPc). A mutação mais comum (cerca de 70% dos casos) é a deleção da fenilalanina 508 (**ΔF508**): a proteína se dobra mal e não chega à membrana. Cai a secreção de Cl⁻ e de água pelas células epiteliais das vias aéreas, do trato digestório e de glândulas exócrinas (pâncreas, sudoríparas, ductos biliares, canais deferentes); o muco fica espesso, os cílios não conseguem varrê-lo e as infecções (sobretudo por *Staphylococcus aureus* e *Pseudomonas aeruginosa*) se repetem.",
        "**Endocrinologia:** GLUT4 e insulina no diabetes tipo 1; AQP2 e vasopressina no diabetes insípido (seções 5 e 8).",
        "**Nefrologia:** cistinúria e cálculos de cistina (seção 4); sete aquaporinas trabalham no néfron.",
        "**Gastroenterologia:** o enterócito e o simporte Na⁺-glicose (seção 7); a bomba H⁺/K⁺ da célula parietal acidifica o estômago (seção 6).",
        "**Oncologia e infectologia:** glicoproteína P e quimioterapia; transportadores ABC e resistência de *P. falciparum*, *S. aureus*, *P. aeruginosa*, *Candida albicans* e *Neisseria gonorrhoeae*; ionóforos como a valinomicina e a monensina matam micróbios desfazendo seus gradientes.",
        "**Neurologia e músculo:** mutações nos canais de Na⁺ do músculo causam **miotonia** (relaxamento lento, por falha da inativação) e **paralisia periódica**; mutações em canais de Na⁺ ou K⁺ do cérebro causam **epilepsia**; esclerose múltipla e condução saltatória (seção 10).",
        "**Hematologia:** banda 3 e o transporte de CO₂; hemácia em meio hipo e hipertônico (seções 3 e 7).",
        "**Farmacologia e toxicologia:** curare, tetrodotoxina, benzodiazepínicos, inibidores da recaptação de serotonina (seção 10).",
      ],
    },
    fontes(
      S.albAbertura,
      S.albTabela,
      S.albCanalopatias,
      S.albMdr,
      S.albCftr,
      S.lehAbc2,
      S.lehFc,
      S.lehIonoforos,
      S.lehAqp,
      S.lehDoencas,
    ),

    // ---------------------------------------- 14. divergências
    { type: "secao", title: "14. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        '**A água e a bicamada.** O Junqueira diz que a membrana é "muito permeável à água" e atribui a passagem de ureia e glicerol a proteínas ("poros funcionais"). O Alberts mostra que água, ureia e glicerol atravessam a bicamada pura, mas devagar, e que as membranas são "moderadamente" permeáveis à água, com as aquaporinas acelerando muito a passagem. A visão do Alberts é a mais precisa: as duas vias existem.',
        '**"Difusão ativa".** O Junqueira usa, num trecho, "difusão ativa" como sinônimo de transporte ativo. É um termo a evitar: difusão é, por definição, passiva.',
        '**Difusão facilitada "mais rápida".** O Junqueira diz que a difusão facilitada é mais rápida que a passiva; é verdade em concentrações baixas e médias, mas, por saturar, em concentrações muito altas a difusão simples pode passar à frente (veja a curva da seção 5).',
        "**Portadores de fibrose cística.** Alberts: 1 em cada 27 pessoas brancas. Lehninger: cerca de 5% dos americanos brancos. São estimativas de populações e épocas diferentes; a ordem de grandeza (alguns por cento) é a mesma.",
        "**Genes ABC na *E. coli*.** Alberts: 78 genes, 5% do genoma. Lehninger: 80 genes, 2% do genoma. Os números dependem da contagem e da referência; o ponto é que é uma família enorme.",
        "**pH do citosol.** Alberts: cerca de 7,2. Lehninger, ao falar das bombas tipo V: 7,5. Use 7,2, que é o valor da tabela de concentrações do Alberts.",
        '**Deslize de digitação.** O Alberts traduzido chama a bomba de Ca²⁺ do retículo de "ATPase de transporte tipo T" num trecho; é **tipo P**, como o próprio parágrafo e o resto do capítulo dizem.',
      ],
    },
    fontes(
      S.jcAgua,
      S.albTabela,
      S.albClasses,
      S.albAquaporina,
      S.albSerca,
      S.albCftr,
      S.albAbc,
      S.lehFc,
      S.lehAbc2,
      S.lehTipoVF,
    ),

    // ------------------------------------------- 15. armadilhas
    { type: "secao", title: "15. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"Transporte passivo não usa proteína"**: a difusão facilitada e o transporte por canal são passivos **e** usam proteína. Passivo quer dizer a favor do gradiente, sem energia.',
        '**"Canal pode fazer transporte ativo"**: não; canal é sempre a favor do gradiente eletroquímico. O CFTR, mesmo gastando ATP, só abre um caminho para o Cl⁻ descer o gradiente.',
        '**"Transporte ativo secundário não gasta energia"**: gasta, só que a de um gradiente de íon; esse gradiente foi montado com ATP por uma bomba. Pare a bomba e o secundário para.',
        '**"Simporte e antiporte são sempre ativos"**: a classificação diz quantos solutos e em que sentido; o trocador Cl⁻/HCO₃⁻ da hemácia é um antiporte passivo.',
        '**"Para íons, basta olhar a concentração"**: para íons vale o gradiente eletroquímico; o potencial negativo de dentro pode empurrar contra a concentração.',
        '**"O potencial de repouso vem da bomba de Na⁺/K⁺ jogar cargas para fora"**: a contribuição direta da bomba é de no máximo cerca de 10%; o grosso vem do K⁺ saindo pelos canais de escape. A bomba é essencial porque mantém os gradientes.',
        '**"Para fazer o potencial, a concentração de K⁺ dentro da célula cai muito"**: saem pouquíssimos íons (cerca de 1/100.000 do K⁺); as concentrações quase não mudam.',
        '**"O canal de K⁺ deixa passar o Na⁺ porque ele é menor"**: o Na⁺ é menor, mas não passa: o filtro só compensa a perda da água de um íon do tamanho do K⁺.',
        '**"A aquaporina deixa passar H⁺ porque a água passa"**: não deixa; as asparaginas e a arginina do centro do poro quebram o salto de prótons.',
        '**"Em meio hipotônico a célula murcha"**: é o contrário: hipotônico (menos soluto fora) faz a água entrar e a célula inchar.',
      ],
    },
    fontes(
      S.albPassivoAtivo,
      S.albAcoplados,
      S.albCftr,
      S.albNaK,
      S.albPoucosIons,
      S.albCanalK,
      S.albAquaporina,
      S.jcAgua,
      S.lehTrocador,
      S.lehAqp,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Bicamada: apolar pequeno passa; polar pequeno devagar; glicose quase não; íon nunca.",
        "Gradiente eletroquímico = concentração + voltagem (dentro −).",
        "ΔG = RT ln(C2/C1) + ZFΔψ. 10x a 25 °C ≈ 5,7 kJ/mol.",
        "Na⁺ 145 fora / 5–15 dentro; K⁺ 5 fora / 140 dentro; Ca²⁺ livre 10⁻⁴ mM dentro.",
        "Hipo: entra água, incha, lisa. Hiper: sai água, murcha (planta: plasmólise).",
        "Transportadora: liga, acesso alternado, satura (Vmáx, Km), ativa ou passiva. Canal: poro, sempre passivo, 10⁸ íons/s.",
        "GLUT1 Kt ≈ 6 mM (sangue 4,5–5); GLUT2 Kt ≥ 17 (fígado, base do enterócito); GLUT4 + insulina.",
        "Primário = ATP: tipo P (fosforila Asp; Na⁺/K⁺, Ca²⁺, H⁺/K⁺), ABC, tipo V (acidifica organelas); tipo F faz ATP.",
        "Na⁺/K⁺: 3 Na⁺ fora, 2 K⁺ dentro, 1 ATP; eletrogênica; ≈ 1/3 da energia.",
        "Secundário: gradiente de Na⁺ (ou H⁺). Uniporte, simporte, antiporte.",
        "Enterócito: SGLT apical (contra) → GLUT2 basal (a favor) + Na⁺/K⁺ basal; junção oclusiva.",
        "Banda 3: Cl⁻/HCO₃⁻ eletroneutro. pH: Na⁺/H⁺ e Cl⁻/HCO₃⁻ dependente de Na⁺.",
        "Aquaporina: fila única, 2,8 Å, NPA, Arg; sem H⁺. AQP2 + vasopressina; diabetes insípido.",
        "Nernst: 61,5 log(fora/dentro) a 37 °C; V(K⁺) ≈ −89 mV. Repouso −20 a −120 mV.",
        "Potencial de ação: Na⁺ abre (+), Na⁺ inativa e K⁺ abre (−), refratário. Mielina → saltatória.",
        "Placa motora: Ca²⁺ terminal → ACh → nicotínico (Na⁺) → Na⁺ voltagem → túbulo T → RS → contração.",
        "Fagocitose (pseudópodos, neutrófilo, macrófago); pinocitose; mediada por receptor (transferrina).",
        "FC: CFTR (ABC que é canal de Cl⁻), ΔF508 ≈ 70%.",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Ordene, da mais rápida para a mais lenta, a passagem destas moléculas por uma bicamada sem proteínas: glicose, O₂, Na⁺, ureia.",
          a: "O₂ (pequena e apolar), ureia (pequena, polar, sem carga), glicose (polar e maior) e, por último, Na⁺ (íon: na prática não passa). O que mais pesa é a hidrofobicidade; o tamanho vem depois.",
          sources: toSourceRefs([S.albTabela, S.albClasses]),
        },
        {
          q: "**Fixação.** Diga duas diferenças entre uma proteína transportadora e um canal.",
          a: "A transportadora liga o soluto e muda de forma, com acesso alternado (nunca aberta dos dois lados), por isso é mais lenta e satura; pode ser ativa ou passiva. O canal forma um poro contínuo, é muito mais rápido, não satura do mesmo jeito e é sempre passivo.",
          sources: toSourceRefs([S.albClasses, S.albCinetica, S.lehBarreira]),
        },
        {
          q: "**Fixação.** Quantos Na⁺ e K⁺ a bomba de Na⁺/K⁺ move por ATP, em que sentido, e por que ela é eletrogênica?",
          a: "Três Na⁺ para fora e dois K⁺ para dentro por ATP, contra os gradientes. Sai uma carga positiva a mais por ciclo, o que gera corrente e contribui (pouco, até cerca de 10%) para o interior negativo.",
          sources: toSourceRefs([S.albNaK, S.lehTipoVF]),
        },
        {
          q: "**Fixação.** O que diferencia o transporte ativo primário do secundário? Dê um exemplo de cada.",
          a: "No primário, a energia vem direto da hidrólise de ATP (bomba de Na⁺/K⁺, SERCA). No secundário, vem da descida de um íon pelo seu gradiente, montado antes por uma bomba (simporte Na⁺-glicose do enterócito).",
          sources: toSourceRefs([S.albAcoplados, S.lehEnergia]),
        },
        {
          q: "**Fixação.** Por que a aquaporina deixa passar água mas não H⁺?",
          a: "A água passa em fila por um poro estreito; no centro, duas asparaginas das alças NPA prendem a molécula de água central e quebram a cadeia de ligações de hidrogênio pela qual o H⁺ saltaria; uma arginina positiva no estreitamento ainda repele cátions como o H₃O⁺.",
          sources: toSourceRefs([S.albAquaporina, S.lehAqp]),
        },
        {
          q: "**Aplicação.** Hemácias são postas em três tubos: soro fisiológico (isotônico), água destilada e solução salina concentrada. O que acontece em cada um?",
          a: "No isotônico, nada muda. Na água destilada (hipotônica), a água entra, as células incham e lisam. Na solução concentrada (hipertônica), a água sai e as células murcham, com contorno crenado.",
          sources: toSourceRefs([S.jcAgua]),
        },
        {
          q: "**Aplicação.** Um fármaco bloqueia a bomba de Na⁺/K⁺ do enterócito. Por que a absorção de glicose cai, se a bomba nem toca na glicose?",
          a: "Porque o simporte apical depende do gradiente de Na⁺ (Na⁺ baixo dentro), e quem mantém esse gradiente é a bomba. Sem ela, o Na⁺ se acumula dentro, o gradiente se desfaz e o transporte secundário de glicose para.",
          sources: toSourceRefs([S.albTranscelular, S.lehSglt, S.jcGradiente]),
        },
        {
          q: "**Aplicação.** A glicose do sangue fica perto de 5 mM. Por que o GLUT2 do fígado tem Kt alto (17 mM ou mais) e o GLUT1, baixo (cerca de 6 mM)?",
          a: "O GLUT1 trabalha perto da saturação na glicemia normal e garante captação constante. O GLUT2, de baixa afinidade, responde a variações grandes de glicose: quando o fígado quebra glicogênio e a glicose de dentro sobe muito, ele a deixa sair proporcionalmente.",
          sources: toSourceRefs([S.lehCinetica, S.lehTrocador]),
        },
        {
          q: "**Aplicação.** Calcule o potencial de equilíbrio do K⁺ a 37 °C com 5 mM fora e 140 mM dentro, e diga por que o repouso real não é exatamente esse valor.",
          a: "61,5 × log(5/140) ≈ −89 mV. A membrana real deixa passar um pouco de outros íons (Na⁺, Cl⁻), e o potencial é puxado para o equilíbrio de cada íon na proporção da permeabilidade; por isso o repouso fica entre −20 e −120 mV conforme a célula.",
          sources: toSourceRefs([S.albNernst, S.albRepouso, S.albPoucosIons]),
        },
        {
          q: "**Aplicação.** Um pescador come mariscos de uma área de maré vermelha e começa a ter fraqueza e paralisia. Que canal está bloqueado e por que isso paralisa?",
          a: "A saxitoxina, concentrada nos mariscos, bloqueia os canais de Na⁺ controlados por voltagem: sem eles, não há potencial de ação nos nervos, e o sinal não chega aos músculos.",
          sources: toSourceRefs([S.lehDoencas, S.lehToxinas, S.albVoltagem]),
        },
        {
          q: "**Integração.** Explique por que a fibrose cística, um defeito num transportador ABC, acaba causando infecções pulmonares.",
          a: "O CFTR é um canal de Cl⁻ das células epiteliais; na mutação ΔF508 ele se dobra mal e não chega à membrana. Sai menos Cl⁻ e, com ele, menos água; o muco das vias aéreas fica espesso, os cílios não conseguem removê-lo, e bactérias como S. aureus e P. aeruginosa se instalam.",
          sources: toSourceRefs([S.albCftr, S.lehFc]),
        },
        {
          q: "**Integração.** Siga o sinal do nervo motor até a contração, dizendo que canal abre em cada etapa.",
          a: "Canais de Ca²⁺ por voltagem no terminal (liberação de acetilcolina); receptor nicotínico na placa (entra Na⁺); canais de Na⁺ por voltagem (potencial de ação no músculo); canais de Ca²⁺ por voltagem no túbulo T; canais de liberação de Ca²⁺ do retículo sarcoplasmático (contração).",
          sources: toSourceRefs([S.albJnm, S.albAch]),
        },
        {
          q: "**Integração.** Por que se diz que o gradiente através da membrana é uma moeda de energia, ao lado do ATP?",
          a: "Porque a energia guardada num gradiente de íons move outros solutos (transporte secundário), gera sinais elétricos (potencial de repouso e de ação) e, na mitocôndria, é usada pela ATP-sintase para fabricar ATP. A bomba converte ATP em gradiente; a ATP-sintase converte gradiente em ATP.",
          sources: toSourceRefs([S.albAbertura, S.albBombas, S.lehTipoVF]),
        },
      ],
    },
  ],
};
