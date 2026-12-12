import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia I): lisossomos, endossomos, autofagia, a via
 * ubiquitina-proteassomo e os peroxissomos. Escrita com palavras próprias a
 * partir de dois livros do acervo, com a página do PDF da biblioteca em cada
 * trecho:
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 12, peroxissomos;
 *   cap. 13, lisossomos, endocitose e autofagia);
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 1,
 *   peroxissomos e suas doenças; cap. 10, vias de degradação e
 *   proteassomo): o nível do curso e os números de pH.
 *
 * A via secretora e a marca de manose-6-fosfato ficam na aula de
 * endomembranas; aqui elas aparecem só como a origem das hidrolases. As
 * fotos são do Wikimedia Commons, com licença livre
 * (data/figuras/commons.json).
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (
  chapter: "12" | "13",
  section: string,
  page: number,
  locator?: string,
): Provenance => ({
  book: "biologia-molecular-da-celula",
  chapter,
  section,
  page,
  printedPage: String(page - 36),
  ...(locator ? { locator } : {}),
});

/** Junqueira & Carneiro: só a página do PDF (o livro não traz a impressa no texto extraído). */
const jc = (chapter: "1" | "10", section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter,
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const LISOSSOMOS_SRC = {
  // Alberts, cap. 12: peroxissomos
  albPeroxissomos: alb(
    "12",
    "Os peroxissomos utilizam oxigênio molecular e peróxido de hidrogênio para realizar reações oxidativas",
    702,
  ),
  albPeroxFuncoes: alb(
    "12",
    "Os peroxissomos utilizam oxigênio molecular e peróxido de hidrogênio para realizar reações oxidativas",
    703,
    "Figura 12-28",
  ),
  albSkl: alb(
    "12",
    "Uma sequência-sinal curta direciona a importação de proteínas aos peroxissomos",
    703,
  ),
  albPex5: alb(
    "12",
    "Uma sequência-sinal curta direciona a importação de proteínas aos peroxissomos",
    704,
    "Figura 12-30",
  ),
  // Alberts, cap. 13: lisossomos
  albLisossomos: alb("13", "Os lisossomos são os principais sítios de digestão intracelular", 758),
  albDuplaProtecao: alb(
    "13",
    "Os lisossomos são os principais sítios de digestão intracelular",
    759,
    "Figura 13-37",
  ),
  albHeterogeneos: alb("13", "Os lisossomos são heterogêneos", 759, "Figura 13-38"),
  albVacuolos: alb("13", "Os vacúolos de plantas e fungos são lisossomos versáteis", 760),
  albVias: alb("13", "Múltiplas vias entregam materiais para os lisossomos", 761, "Figura 13-42"),
  albAutofagia: alb("13", "A autofagia degrada proteínas e organelas indesejadas", 762),
  albMitofagia: alb("13", "A autofagia degrada proteínas e organelas indesejadas", 763),
  albExocitoseLis: alb("13", "Alguns lisossomos e corpos multivesiculares sofrem exocitose", 765),
  // Alberts, cap. 13: endocitose
  albEndocitose: alb(
    "13",
    "Transporte da membrana plasmática para dentro da célula: endocitose",
    766,
  ),
  albFossas: alb(
    "13",
    "As vesículas pinocíticas se formam a partir de fossas revestidas na membrana plasmática",
    767,
  ),
  albCaveolas: alb("13", "Nem todas as vesículas pinocíticas são revestidas por clatrina", 768),
  albLdl: alb(
    "13",
    "As células utilizam endocitose mediada por receptores para importar macromoléculas extracelulares selecionadas",
    769,
    "Figura 13-52",
  ),
  albFiltros: alb(
    "13",
    "As células utilizam endocitose mediada por receptores para importar macromoléculas extracelulares selecionadas",
    770,
  ),
  albTransferrina: alb(
    "13",
    "Proteínas específicas são recuperadas dos endossomos primários e devolvidas para a membrana plasmática",
    771,
  ),
  albEgf: alb(
    "13",
    "Receptores de sinalização na membrana plasmática são regulados negativamente pela degradação nos lisossomos",
    771,
  ),
  albMaturacao: alb("13", "Endossomos primários amadurecem até endossomos tardios", 772),
  albEscrt: alb(
    "13",
    "Os complexos proteicos ESCRT são mediadores da formação de vesículas intraluminais nos corpos multivesiculares",
    773,
  ),
  albReciclagem: alb(
    "13",
    "Endossomos de reciclagem regulam a composição da membrana plasmática",
    774,
  ),
  albFagocitos: alb(
    "13",
    "Células fagocíticas especializadas podem ingerir grandes partículas",
    775,
  ),
  albMeComa: alb("13", "Células fagocíticas especializadas podem ingerir grandes partículas", 776),

  // Junqueira, cap. 1: peroxissomos
  jcPeroxissomos: jc("1", "Peroxissomos", 9, "Figura 1.6"),
  jcPeroxDoencas: jc("1", "Doenças humanas por defeitos dos peroxissomos", 10),
  // Junqueira, cap. 10: degradação
  jcDegradacao: jc("10", "Vias intracelulares de degradação", 219),
  jcLisossomos: jc(
    "10",
    "Os lisossomos contêm enzimas hidrolíticas responsáveis pela degradação de biomoléculas",
    220,
    "Figura 10.24",
  ),
  jcProtecao: jc(
    "10",
    "Os lisossomos contêm enzimas hidrolíticas responsáveis pela degradação de biomoléculas",
    221,
  ),
  jcEndocitica: jc("10", "Via endocítica", 221, "Figura 10.25"),
  jcTardio: jc("10", "Via endocítica (endossomo tardio e lisossomo)", 222, "Figura 10.25"),
  jcFagocitica: jc("10", "Via fagocítica e autofágica", 222, "Figura 10.26"),
  jcResiduais: jc("10", "Via fagocítica e autofágica", 223),
  jcSecretores: jc(
    "10",
    "Via fagocítica e autofágica (lisossomos secretores)",
    224,
    "Figura 10.27",
  ),
  jcProteassomo: jc("10", "Via ubiquitina-proteossomos", 224, "Figura 10.28"),
  jcUbiquitina: jc("10", "Via ubiquitina-proteossomos", 225, "Tabela 10.1"),
} as const;

const S = LISOSSOMOS_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "lisossomo-estrutura"
    | "vias-lisossomo"
    | "endossomo-maturacao"
    | "destinos-receptores"
    | "autofagia"
    | "proteassomo"
    | "peroxissomo",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const lisossomosPeroxissomos: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "lisossomos-peroxissomos",
  lead: "A célula também precisa desmontar: o que ela engole, o que ela gastou e o que saiu com defeito. O lisossomo digere em grande escala num saco ácido, o proteassomo destrói uma proteína por vez com etiqueta de ubiquitina, e o peroxissomo queima ácidos graxos e venenos usando oxigênio.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-endomembranas",
      why: "De onde vêm as hidrolases: o RE, o Golgi e a marca de manose-6-fosfato",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-homeostase-transporte",
      why: "A endocitose vista pela membrana: pinocitose, fagocitose e receptores",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-mitocondria",
      why: "A organela que a mitofagia recicla e que também oxida ácidos graxos, agora usando O₂ para fazer ATP",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "Três sistemas de degradação, cada um com seu jeito. O **lisossomo** é um saco de membrana com cerca de **40 hidrolases ácidas** que só trabalham bem em **pH 4,5–5**; recebe material por **quatro vias** (endocitose, macropinocitose, fagocitose e **autofagia**) e devolve ao citosol os monômeros. O **proteassomo** fica no citosol e no núcleo e destrói, **uma a uma**, as proteínas marcadas com uma cadeia de **ubiquitina**. O **peroxissomo** não é do sistema de endomembranas: usa **O₂** para oxidar substratos, gera **H₂O₂** e o desfaz com a **catalase**, e faz a **β-oxidação** dos ácidos graxos de cadeia muito longa.",
    },
    {
      type: "numeros",
      items: [
        { value: "≈ 40", label: "tipos de hidrolase ácida num lisossomo" },
        { value: "pH 4,5–5", label: "no lisossomo, contra cerca de 7,2 no citosol" },
        {
          value: "25% / hora",
          label: "do próprio volume que um macrófago engole em líquido (Alberts)",
        },
        {
          value: "> 10¹¹",
          label: "hemácias velhas fagocitadas por dia pelos macrófagos de uma pessoa",
        },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** A seção 1 abre o lisossomo e a 2 mostra as quatro vias que chegam a ele. Da 3 à 5, a endocitose: como a vesícula se forma, como um receptor escolhe a carga e o que acontece no endossomo, onde cada receptor tem um destino. A 6 é a fagocitose e os restos que ficam (lipofuscina); a 7, a autofagia; a 8, os lisossomos que se abrem para fora. A 9 é o proteassomo e a 10, o peroxissomo. No fim, a clínica, as divergências entre os livros e as armadilhas.",
    },

    // --------------------------------------------- 1. o lisossomo
    {
      type: "secao",
      title: "1. Do zero: o lisossomo, o estômago da célula",
      espacial: true,
    },
    {
      type: "texto",
      text: "Os lisossomos foram descobertos por **fracionamento**: numa fração rica em mitocôndrias apareceu uma atividade de enzimas que trabalhavam em meio ácido. Depois, a coloração da **fosfatase ácida**, uma enzima lisossômica, permitiu vê-los ao microscópio. São organelas de **membrana simples**, de forma e tamanho muito variáveis, que ocupam cerca de **5% do volume** da célula. Pelo Junqueira, existem em todas as células animais, **menos nas hemácias**; nas plantas e nos fungos, o **vacúolo** faz o mesmo papel e pode ocupar de 30% a 90% da célula.",
    },
    esquema(
      "lisossomo-estrutura",
      "O lisossomo por dentro: a bomba de prótons acidifica o lúmen, as hidrolases digerem, as transportadoras devolvem os monômeros e os açúcares da membrana protegem a parede.",
    ),
    {
      type: "lista",
      items: [
        "**As enzimas:** cerca de 40 hidrolases (proteases, nucleases, glicosidases, lipases, fosfolipases, fosfatases e sulfatases), capazes de digerir quase toda macromolécula. Muitas chegam inativas e são ativadas por corte. O conjunto varia com o tipo de célula.",
        "**A bomba de prótons:** uma **ATPase do tipo V**, com cerca de 13 cadeias (8 voltadas para o citosol, que quebram ATP, e 5 que formam o canal). Ela funciona ao contrário da ATP sintase da mitocôndria: gasta ATP para empurrar H⁺. A mesma bomba acidifica endossomos e vesículas.",
        "**A membrana:** proteínas como **LAMP-1**, **LAMP-2** e **LIMP**, tão glicosiladas que os açúcares fazem cerca de 60% da sua massa. Os açúcares ficam voltados para o lúmen e protegem a membrana das proteases.",
        "**As transportadoras:** levam ao citosol aminoácidos, açúcares e nucleotídeos da digestão. A **cistinosina** carrega cistina (a falta causa **cistinose**, que lesa sobretudo o rim) e a **sialina** carrega ácido siálico (a falta causa a **doença de Salla**).",
      ],
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "A dupla proteção",
      text: "Se as hidrolases são tão potentes, por que não digerem a própria célula? Primeiro, a **membrana** as mantém presas, e os açúcares do lado de dentro protegem a parede. Segundo, elas são **ácidas**: se uma escapar para o citosol, de **pH perto de 7,2**, quase não funciona. São duas barreiras independentes.",
    },
    {
      type: "texto",
      text: '**Lisossomos são heterogêneos.** Ao microscópio, eles variam muito de forma e de conteúdo, porque cada um está num ponto diferente da digestão. O Alberts chama de **endolisossomo** o lisossomo logo depois de se fundir com um endossomo tardio; quando a digestão termina, ele volta a ser um lisossomo "clássico", pequeno e denso, pronto para outra fusão. É um **ciclo**, não um ponto final.',
    },
    fontes(
      S.albLisossomos,
      S.albDuplaProtecao,
      S.albHeterogeneos,
      S.albVacuolos,
      S.jcLisossomos,
      S.jcProtecao,
    ),

    // ------------------------------------------ 2. as quatro vias
    {
      type: "secao",
      title: "2. As quatro vias que levam material ao lisossomo",
      espacial: true,
    },
    {
      type: "texto",
      text: "Pelo Alberts, o material a digerir chega ao lisossomo por quatro caminhos. Três trazem coisas **de fora**; o quarto traz a **própria célula**. Em todos, as enzimas vêm do mesmo lugar: a **rede trans do Golgi**, em vesículas com as hidrolases presas ao receptor de manose-6-fosfato (a aula de endomembranas conta como essa marca é posta).",
    },
    esquema(
      "vias-lisossomo",
      "Endocitose, macropinocitose, fagocitose e autofagia convergem no lisossomo; as hidrolases chegam da rede trans do Golgi.",
    ),
    {
      type: "tabela",
      head: ["Via", "O que entra", "Por onde passa", "Quem faz"],
      rows: [
        [
          "Endocitose",
          "líquido e macromoléculas, com ou sem receptor",
          "vesícula pequena → endossomo precoce → tardio",
          "praticamente todas as células",
        ],
        [
          "Macropinocitose",
          "grandes goles de líquido",
          "macropinossomo → via degradativa",
          "células estimuladas por fatores de crescimento",
        ],
        [
          "Fagocitose",
          "partículas grandes: micróbios, células mortas",
          "fagossomo → fagolisossomo",
          "fagócitos profissionais: macrófagos e neutrófilos",
        ],
        [
          "Autofagia",
          "partes da própria célula: organelas, citosol",
          "autofagossomo (membrana dupla) → autolisossomo",
          "todas as células",
        ],
      ],
    },
    fontes(S.albVias, S.albCaveolas, S.jcDegradacao, S.jcFagocitica),

    // -------------------------------------- 3. a endocitose
    {
      type: "secao",
      title: "3. A endocitose: fossas de clatrina, cavéolas e macropinocitose",
      espacial: true,
    },
    {
      type: "texto",
      text: "Na **pinocitose**, a membrana engole um pouco de líquido junto com o que estiver nele, em vesículas pequenas; na **fagocitose**, engole partículas grandes. A pinocitose mais estudada começa nas **fossas revestidas de clatrina**: a proteína adaptadora **AP2** prende a carga e a clatrina por baixo da membrana, a fossa afunda e se fecha numa vesícula de menos de 100 nm, que logo perde a capa e se funde com um endossomo.",
    },
    {
      type: "numeros",
      items: [
        { value: "3% / min", label: "da membrana de um macrófago entra por endocitose" },
        { value: "≈ 30 min", label: "para o macrófago internalizar o equivalente à membrana toda" },
        {
          value: "≈ 2%",
          label: "da superfície de um fibroblasto é ocupada por fossas de clatrina",
        },
        { value: "≈ 2.500", label: "vesículas de clatrina por minuto num fibroblasto" },
      ],
    },
    figuraCommons(
      "citologia-endocitose-hela",
      "A via endocítica de verdade, numa célula HeLa ao microscópio eletrônico, 5 minutos depois da entrada do receptor de EGF (marcado com ouro: os pontinhos pretos nas pontas de seta). O receptor já chegou aos endossomos precoces (E), mas ainda não ao corpo multivesicular (M) nem ao lisossomo (L); o material escuro é transferrina marcada. Barra: 500 nm.",
    ),
    {
      type: "destaque",
      tone: "conceito",
      title: "Se a célula engole tanta membrana, por que não encolhe?",
      text: "Porque a membrana **volta**. A mesma quantidade que entra por endocitose retorna por exocitose, num **ciclo endocítico-exocítico** contínuo. O Junqueira chama isso de fluxo constante de membrana entre a superfície e as vesículas.",
    },
    {
      type: "lista",
      items: [
        "**Cavéolas:** pequenas invaginações sem clatrina, feitas de **caveolinas** em regiões ricas em colesterol e esfingolipídeos (as balsas). Por elas entram o vírus **SV40**, o **papilomavírus** e a **toxina colérica**; também servem à **transcitose** no endotélio.",
        "**Macropinocitose:** ondas de actina levantam dobras da membrana que caem sobre si e fecham um gole grande de líquido. É ligada por fatores de crescimento, aumenta até dez vezes a captação de líquido e leva o conteúdo para a via de degradação.",
      ],
    },
    fontes(S.albEndocitose, S.albFossas, S.albCaveolas, S.jcDegradacao, S.jcEndocitica),

    // ----------------------------- 4. endocitose mediada por receptor
    {
      type: "secao",
      title: "4. Endocitose mediada por receptor: LDL, transferrina e EGF",
      espacial: true,
    },
    {
      type: "texto",
      text: "Quando a carga se prende a um **receptor** que se junta nas fossas de clatrina, a célula captura uma molécula rara sem engolir litros de água: a eficiência sobe **mais de cem vezes**. O exemplo clássico é o **colesterol**. Ele viaja no sangue dentro da **LDL**, uma partícula com cerca de 1.500 moléculas de colesterol esterificado e uma proteína, a **apoB**, que o receptor reconhece. Mais de **25 receptores** diferentes usam as mesmas fossas, que funcionam como filtros.",
    },
    esquema(
      "destinos-receptores",
      "Três receptores, três destinos: o de LDL volta à membrana e a LDL é digerida; o de transferrina volta com a sua carga; o de EGF é destruído junto com o ligante.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "1. A LDL se prende",
          text: "o receptor de LDL se liga à apoB e se junta numa fossa revestida, pela AP2.",
        },
        {
          title: "2. Entra e se separa",
          text: "a vesícula se funde ao endossomo; no pH ácido, a LDL se solta do receptor.",
        },
        {
          title: "3. O receptor volta",
          text: "o receptor vazio é reciclado para a membrana e pode trazer mais LDL.",
        },
        {
          title: "4. A LDL é digerida",
          text: "segue ao lisossomo, que libera colesterol livre para as membranas.",
        },
        {
          title: "5. A célula se regula",
          text: "com colesterol de sobra, a célula para de fazer o seu e de fazer receptores.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Hipercolesterolemia familiar",
      text: "Na **hipercolesterolemia familiar**, o receptor de LDL falta ou é defeituoso. A LDL fica no sangue, se deposita nas artérias e leva à **aterosclerose precoce** e ao infarto em gente jovem. Num dos defeitos, o receptor prende a LDL mas **não vai para as fossas**, e a LDL nunca entra: prova de que a fossa é parte da seleção. Sem tratamento, muitos morrem jovens; fármacos como as **estatinas** baixam o colesterol do sangue.",
    },
    {
      type: "colunas",
      columns: [
        [
          {
            type: "texto",
            text: "**Transferrina: o vaivém.** A transferrina leva ferro no sangue e se prende ao seu receptor. No endossomo ácido, o **ferro se solta**, mas a transferrina sem ferro continua presa ao receptor e **volta com ele** à superfície. No pH neutro de fora, ela se solta e vai buscar mais ferro.",
          },
        ],
        [
          {
            type: "texto",
            text: "**EGF: a regulação negativa.** O receptor de EGF, depois de ativado, recebe **ubiquitina** e é levado às vesículas internas do endossomo tardio, sendo destruído no lisossomo com o EGF. A célula fica com menos receptor e **responde menos**: o Junqueira chama isso de **infrarregulação** e liga a ela alguns casos de tolerância a fármacos.",
          },
        ],
      ],
    },
    fontes(S.albLdl, S.albFiltros, S.albTransferrina, S.albEgf, S.jcEndocitica),

    // ------------------------------------------ 5. os endossomos
    {
      type: "secao",
      title: "5. Os endossomos: o centro de triagem",
      espacial: true,
    },
    {
      type: "texto",
      text: "O **endossomo precoce** fica perto da membrana e é o primeiro destino das vesículas endocíticas. Seu interior é um pouco ácido (**pH perto de 6,5**, pelo Junqueira), o bastante para muitos ligantes se soltarem dos receptores. Dele brotam túbulos, os **endossomos de reciclagem**, que devolvem os receptores à superfície. O que fica amadurece: o compartimento migra por microtúbulos para perto do núcleo, fica mais ácido e vira **endossomo tardio** (**pH perto de 6**).",
    },
    esquema(
      "endossomo-maturacao",
      "Do endossomo precoce ao lisossomo: o pH cai a cada passo, os receptores voltam, as hidrolases chegam do Golgi e o receptor de M6P é devolvido.",
    ),
    {
      type: "lista",
      items: [
        "**Corpo multivesicular:** o endossomo tardio é cheio de **vesículas intraluminais** (50 a 80 nm), que brotam da membrana para dentro. Nelas ficam os receptores marcados para destruição, como o de EGF. Quem faz esse brotamento são os complexos **ESCRT**; as mesmas proteínas atuam na citocinese e na saída de alguns vírus.",
        "**Um lipídeo marcador:** as vesículas internas têm muito **LBPA** (ácido lisobisfosfatídico), que só existe no endossomo tardio e no lisossomo.",
        "**As hidrolases chegam aqui:** vesículas de clatrina e AP1 da rede trans do Golgi trazem as enzimas presas ao **receptor de manose-6-fosfato (MPR)**. No pH ácido, a enzima se solta e o receptor volta ao Golgi.",
        "**O que separa o tardio do lisossomo:** o lisossomo, de **pH perto de 5**, **não tem MPR**. É o critério do Junqueira para distingui-los.",
        "**Maturação, não transporte:** pelo Alberts, o endossomo precoce não manda carga ao tardio em vesículas; ele próprio muda de composição (Rab, lipídeos, bombas de H⁺) e se torna tardio.",
      ],
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Endossomos de reciclagem regulam a superfície",
      text: "Alguns receptores ficam estocados em endossomos de reciclagem até chegar um sinal. O exemplo clássico é o transportador de glicose **GLUT4** no músculo e no tecido adiposo: a **insulina** faz as vesículas se fundirem com a membrana, e a célula passa a captar mais glicose. A **transcitose** usa o mesmo sistema: no intestino do recém-nascido, os anticorpos do leite se prendem ao receptor no pH ácido do lúmen, atravessam a célula e se soltam no pH neutro do outro lado.",
    },
    fontes(S.albMaturacao, S.albEscrt, S.albReciclagem, S.jcEndocitica, S.jcTardio),

    // ------------------------------------------ 6. a fagocitose
    {
      type: "secao",
      title: "6. A fagocitose e os restos que ficam",
      espacial: true,
    },
    {
      type: "texto",
      text: "A fagocitose engole partículas de cerca de 0,5 µm ou mais. Nos protozoários, serve para comer; no corpo humano, é tarefa dos **fagócitos profissionais**, os **macrófagos** e os **neutrófilos**. Ao contrário da pinocitose, ela **precisa de um gatilho**: a partícula ativa receptores, a actina empurra **pseudópodos** em volta dela, e forma-se o **fagossomo**, que se funde com o lisossomo e vira **fagolisossomo** (pH 4,5 a 5).",
    },
    figuraCommons(
      "citologia-neutrofilo-fagocitose-mev",
      "Neutrófilo humano (em amarelo) englobando bacilos do antraz (em laranja), ao microscópio eletrônico de varredura, com cores artificiais: os pseudópodos abraçam as bactérias antes de fechar o fagossomo. Barra: 5 µm.",
    ),
    {
      type: "lista",
      items: [
        '**Os sinais "me coma":** anticorpos que cobrem o micróbio e se ligam aos **receptores Fc** do fagócito; proteínas do complemento; e, nas células em apoptose, a **fosfatidilserina**, que passa para a face externa da membrana. Células sadias exibem sinais de **"não me coma"**.',
        "**A escala:** os macrófagos de uma pessoa fagocitam **mais de 10¹¹ hemácias velhas por dia**.",
        "**Micróbios que escapam:** a *Legionella* altera uma Rab do fagossomo e impede a fusão com o lisossomo, sobrevivendo dentro do macrófago.",
        "**Partículas que não se digerem:** vidro, látex e amianto também são engolidos, mas ficam lá.",
      ],
    },
    {
      type: "texto",
      text: "**Corpos residuais e lipofuscina.** O que resiste à digestão fica no lisossomo como **corpo residual**. Em células que não se dividem e vivem muito, como o **neurônio** e a **fibra muscular cardíaca**, esses restos se juntam em grânulos pardos de lipídeos complexos visíveis ao microscópio de luz: a **lipofuscina**, que aumenta com a idade.",
    },
    figuraCommons(
      "citologia-lipofuscina-hepatocito",
      "Hepatócitos em HE com grânulos de lipofuscina: o pigmento pardo-amarelado no citoplasma é o resto que os lisossomos não conseguiram digerir.",
    ),
    fontes(S.albFagocitos, S.albMeComa, S.jcFagocitica, S.jcResiduais),

    // ------------------------------------------- 7. a autofagia
    {
      type: "secao",
      title: "7. A autofagia: a célula digere a si mesma",
      espacial: true,
    },
    {
      type: "texto",
      text: "Na **autofagia**, uma membrana envolve parte do próprio citoplasma, até organelas inteiras, e a entrega ao lisossomo. Acontece em todos os tipos de célula, o tempo todo, e aumenta no **jejum**, no desenvolvimento e nas infecções. Ela remove o que o proteassomo não dá conta: agregados de proteína, organelas e micróbios. Defeitos na autofagia aparecem em infecções, doenças neurodegenerativas e câncer.",
    },
    esquema(
      "autofagia",
      "As cinco etapas: indução, crescimento do fagóforo em volta da carga, fechamento do autofagossomo de membrana dupla, fusão com o lisossomo e digestão.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "1. Indução",
          text: "uma cascata de cinases liga o processo; com pouco nutriente, a cinase **mTORC1**, que o freia, se desliga.",
        },
        {
          title: "2. Nucleação e expansão",
          text: "uma membrana em crescente, o **fagóforo**, cresce com vesículas que levam a proteína **ATG9**.",
        },
        {
          title: "3. Fechamento",
          text: "a membrana se fecha em volta da carga e forma o **autofagossomo**, com **membrana dupla**.",
        },
        {
          title: "4. Fusão",
          text: "a membrana externa se funde com o lisossomo por **SNAREs**; a vesícula interna fica solta dentro do **autolisossomo**.",
        },
        {
          title: "5. Digestão",
          text: "as hidrolases digerem a membrana interna e a carga, e os produtos voltam ao citosol.",
        },
      ],
    },
    {
      type: "colunas",
      columns: [
        [
          {
            type: "texto",
            text: "**Não seletiva.** Na fome, a célula engole porções do citosol ao acaso e recicla o conteúdo para sobreviver. Fisiologicamente, a autofagia também limpa a **glândula mamária no fim da lactação**, quando as células secretoras e as organelas não são mais necessárias.",
          },
        ],
        [
          {
            type: "texto",
            text: "**Seletiva.** A carga é escolhida: mitocôndrias danificadas (**mitofagia**), peroxissomos, ribossomos, pedaços do RE ou micróbios. Na mitofagia, a mitocôndria que perde o gradiente acumula a cinase **Pink1** na superfície, que chama a ubiquitina ligase **Parkin**. Mutações nas duas causam uma forma de **Parkinson de início precoce**.",
          },
        ],
      ],
    },
    fontes(S.albAutofagia, S.albMitofagia, S.jcFagocitica, S.jcResiduais, S.jcSecretores),

    // ----------------------------------- 8. lisossomos que se abrem
    { type: "secao", title: "8. Lisossomos que se abrem para fora" },
    {
      type: "texto",
      text: "Nem toda digestão é por dentro. Uma subida do **cálcio** no citosol faz lisossomos se fundirem com a membrana plasmática e jogarem as enzimas para fora. Isso ocorre normalmente na **remodelação óssea** durante o crescimento, quando enzimas lisossômicas digerem a matriz.",
    },
    {
      type: "lista",
      items: [
        "**Lisossomos secretores:** basófilos, eosinófilos, mastócitos e linfócitos guardam as enzimas num compartimento lisossômico especial e as soltam só quando estimulados, numa secreção regulada.",
        "**Melanossomos:** são lisossomos especializados dos melanócitos, que guardam pigmento e o soltam por exocitose na epiderme; os queratinócitos o capturam e a pele se pigmenta. Falhas nesse caminho causam **hipopigmentação** (formas de albinismo).",
        "**Exossomos:** corpos multivesiculares também podem se fundir com a membrana e soltar as vesículas internas para fora. Vesículas assim, os **exossomos**, circulam no sangue e talvez levem componentes de uma célula a outra, mas a importância disso ainda não é conhecida.",
      ],
    },
    fontes(S.albExocitoseLis, S.jcResiduais, S.jcSecretores),

    // ------------------------------------------ 9. o proteassomo
    {
      type: "secao",
      title: "9. A via ubiquitina-proteassomo: uma proteína de cada vez",
      espacial: true,
    },
    {
      type: "texto",
      text: "O lisossomo digere em massa, mas **não escolhe** uma proteína individual que já cumpriu a função ou que saiu com defeito. Quem faz a degradação seletiva é a via **ubiquitina-proteassomo**. Ela importa para a regulação: proteínas de vida curta, como fatores de transcrição e as que iniciam a replicação do DNA, precisam sumir rápido para que a célula mude de estado. Os **proteassomos** estão no **citosol e no núcleo** de todas as células eucarióticas e são mais numerosos nas que se dividem muito.",
    },
    esquema(
      "proteassomo",
      "A marca e a máquina: E1, E2 e E3 penduram uma cadeia de ubiquitinas na proteína, e o proteassomo 26S a desdobra e a corta em peptídeos.",
    ),
    {
      type: "lista",
      items: [
        "**A ubiquitina:** um pequeno polipeptídeo de **76 aminoácidos**, quase igual em animais, plantas e fungos. Ela se liga às **lisinas** da proteína-alvo.",
        "**As três enzimas:** a **E1** gasta ATP e ativa a ubiquitina, a **E2** a recebe e a **E3** reconhece o alvo e prende a ubiquitina nele. Repetido, o processo forma uma **cadeia de poliubiquitina**, a marca de destruição.",
        "**O proteassomo 20S:** um cilindro (cerca de 700 kDa) de **quatro anéis de sete subunidades**: dois **α** nas pontas e dois **β** no meio. Os anéis β têm os sítios que cortam, voltados para dentro, longe do citosol.",
        "**O proteassomo 26S:** o 20S com uma **tampa 19S** em cada ponta (cerca de 2 MDa ao todo). A tampa reconhece a cadeia, tira a ubiquitina para **reuso** e, com seis ATPases, **desdobra** a proteína para ela caber no cilindro.",
        "**O produto:** peptídeos curtos, que vão ao citosol e viram aminoácidos.",
      ],
    },
    {
      type: "tabela",
      head: ["", "Lisossomo", "Proteassomo"],
      rows: [
        [
          "Onde",
          "organela de membrana, no citoplasma",
          "complexo sem membrana, no citosol e no núcleo",
        ],
        [
          "O que digere",
          "quase tudo: proteínas, lipídeos, ácidos nucleicos, açúcares, organelas",
          "proteínas, uma por vez",
        ],
        [
          "Como escolhe",
          "pelo caminho de entrada (endocitose, fagocitose, autofagia)",
          "pela cadeia de ubiquitina",
        ],
        ["Ambiente", "lúmen ácido, pH 4,5–5", "câmara interna isolada do citosol"],
        ["Energia", "ATP na bomba de H⁺", "ATP na E1 e na tampa 19S"],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Proteassomo e câncer",
      text: "Células que se dividem muito dependem do proteassomo para trocar as proteínas do ciclo celular. Por isso, **inibidores de proteassomo** são usados no tratamento de alguns cânceres (Junqueira).",
    },
    fontes(S.jcProteassomo, S.jcUbiquitina),

    // ------------------------------------------ 10. o peroxissomo
    {
      type: "secao",
      title: "10. O peroxissomo: oxidar com oxigênio",
      espacial: true,
    },
    {
      type: "texto",
      text: "O **peroxissomo** é uma vesícula de **membrana simples**, sem DNA nem ribossomos, presente em quase todas as células eucarióticas e muito abundante no **fígado** e no **rim**. Ele **não faz parte** do sistema de endomembranas: suas proteínas são feitas em **ribossomos livres** e importadas do citosol já prontas. O nome vem do **peróxido de hidrogênio** (H₂O₂), que ele produz e destrói.",
    },
    esquema(
      "peroxissomo",
      "As duas reações do peroxissomo, a entrada de proteínas pelo sinal SKL com o receptor Pex5 e as suas três funções principais.",
    ),
    figuraCommons(
      "citologia-peroxissomos-fluorescencia",
      "Cardiomiócitos de rato recém-nascido com os peroxissomos marcados por imunofluorescência (anticorpo contra a proteína de membrana PMP70): cada ponto verde é um peroxissomo. São muitos em cada célula, espalhados pelo citoplasma em volta do núcleo escuro.",
    ),
    {
      type: "lista",
      items: [
        "**As oxidases:** tiram hidrogênio de um substrato e o passam ao oxigênio, formando H₂O₂ (RH₂ + O₂ → R + H₂O₂). Exemplos: a **urato oxidase** e a **D-aminoácido oxidase**, que degrada D-aminoácidos, como os da parede de bactérias.",
        "**A catalase:** o peroxissomo guarda a maior parte da catalase da célula. Ela decompõe o excesso de H₂O₂ (2 H₂O₂ → 2 H₂O + O₂) ou o usa para oxidar outras moléculas, como **ácido fórmico, formaldeído e etanol**. É assim que o fígado e o rim destoxificam parte do álcool.",
        "**β-oxidação:** a função principal. Ácidos graxos são encurtados de dois em dois carbonos, e a **acetil-CoA** sai para ser usada em outro lugar. Nos mamíferos, divide essa tarefa com a mitocôndria; os ácidos graxos de **cadeia muito longa** começam no peroxissomo.",
        "**Plasmalogênios:** o peroxissomo faz o primeiro passo desses fosfolipídeos, que são 80% a 90% dos fosfolipídeos da **mielina**. Por isso, falhas do peroxissomo dão doença neurológica.",
        "**Nas plantas:** participam da fotorrespiração e, nas sementes, os **glioxissomos** convertem gordura em açúcar, coisa que os animais **não conseguem** fazer.",
      ],
    },
    {
      type: "texto",
      text: "**Como as proteínas entram.** A maioria tem uma etiqueta de **três aminoácidos na ponta C**, a sequência **Ser-Lys-Leu (SKL)**. O receptor solúvel **Pex5** a reconhece no citosol, acompanha a proteína para dentro por um poro feito de pelo menos seis **peroxinas** e volta ao citosol para buscar outra. Diferente da mitocôndria, o peroxissomo importa proteínas **já dobradas**, até complexos de várias subunidades; a catalase, por exemplo, entra como apocatalase e se monta lá dentro com o heme. A energia vem do ATP.",
    },
    {
      type: "texto",
      text: "**De onde vêm novos peroxissomos.** Eles crescem importando proteínas e se dividem por **fissão**. O Alberts acrescenta uma segunda origem: vesículas precursoras que brotam do **retículo endoplasmático**, com as peroxinas Pex3, Pex15 e Pex19, e se fundem para formar peroxissomos novos.",
    },
    fontes(S.albPeroxissomos, S.albPeroxFuncoes, S.albSkl, S.albPex5, S.jcPeroxissomos),

    // -------------------------------------------- 11. clínica
    { type: "secao", title: "11. Lisossomos e peroxissomos na clínica" },
    {
      type: "tabela",
      head: ["Doença", "O que falha", "O que se vê"],
      rows: [
        [
          "Doença de Pompe",
          "falta a glicosidase lisossômica que digere glicogênio",
          "glicogênio acumulado em todas as células, mais no fígado e no músculo; começa nos primeiros anos",
        ],
        [
          "Cistinose",
          "falta a cistinosina, a transportadora de cistina do lisossomo",
          "lesão principalmente renal",
        ],
        [
          "Doença de Salla",
          "falta a sialina, a transportadora de ácido siálico",
          "doença lisossômica de depósito",
        ],
        [
          "Hipercolesterolemia familiar",
          "receptor de LDL ausente ou defeituoso",
          "LDL alta no sangue, aterosclerose e infarto precoces",
        ],
        [
          "Parkinson de início precoce (formas)",
          "mutações em Pink1 ou Parkin, a mitofagia falha",
          "neurodegeneração",
        ],
        [
          "Síndrome de Zellweger (cérebro-hepatorrenal)",
          "a importação de proteínas para o peroxissomo (Pex5, entre outros genes)",
          "peroxissomos vazios; lesão de cérebro, fígado e rim; morte logo após o nascimento",
        ],
        [
          "Adrenoleucodistrofia",
          "uma única função do peroxissomo, ligada ao X",
          "meninos antes da puberdade; ácidos graxos de cadeia muito longa acumulados; falência adrenal e dano neurológico",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "O padrão das doenças de depósito",
      text: "Quando falta uma hidrolase, o substrato dela **se acumula** dentro dos lisossomos, que incham e prejudicam a célula. O que acumula diz qual enzima falta: **glicogênio** na doença de Pompe; em outras doenças, **glicosaminoglicanos** ou **lipídeos**. Os tecidos que mais sofrem são os que mais lidam com aquele substrato.",
    },
    fontes(S.jcResiduais, S.jcLisossomos, S.albLdl, S.albMitofagia, S.albPex5, S.jcPeroxDoencas),

    // ------------------------------------------ 12. divergências
    { type: "secao", title: "12. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        "**Quanto etanol o peroxissomo oxida.** Junqueira: cerca de **metade** do álcool ingerido. Alberts: cerca de **25%** vira acetaldeído no peroxissomo. Na prova, cite o livro.",
        "**O cristaloide.** O Junqueira diz que o centro cristalino do peroxissomo é de **catalase**; o Alberts mostra inclusões cristalinas de **urato oxidase** no fígado de rato. O cristal varia com a espécie e a célula.",
        "**Origem do peroxissomo.** Junqueira: crescimento e **fissão** de peroxissomos que já existem. Alberts: fissão **e** vesículas precursoras do RE. A visão mais nova é a do Alberts.",
        "**Onde há lisossomos.** Junqueira: em todas as células animais, **exceto as hemácias**. Alberts: em todas as células eucarióticas (nas plantas e fungos, como vacúolos). Não é contradição: a hemácia madura perde as organelas.",
        "**Os números de pH.** Alberts: lisossomo **4,5–5,0**. Junqueira: endossomo precoce **6,5**, tardio **6,0**, lisossomo **cerca de 5** e fagolisossomo **4,5–5**. A ideia é a mesma: o pH cai a cada passo.",
      ],
    },
    fontes(
      S.jcPeroxissomos,
      S.albPeroxFuncoes,
      S.albSkl,
      S.albPex5,
      S.jcLisossomos,
      S.albLisossomos,
      S.jcEndocitica,
      S.jcTardio,
      S.jcFagocitica,
    ),

    // ------------------------------------------- 13. armadilhas
    { type: "secao", title: "13. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"O peroxissomo faz parte do sistema de endomembranas"**: não; suas proteínas vêm de ribossomos livres e entram pelo sinal SKL, sem passar pelo Golgi.',
        '**"O peroxissomo tem DNA, como a mitocôndria"**: não tem DNA nem ribossomos.',
        '**"As enzimas lisossômicas são feitas no lisossomo"**: são feitas no RER, passam pelo Golgi e chegam pela marca de manose-6-fosfato.',
        '**"Se uma hidrolase escapar, a célula é digerida"**: no pH de cerca de 7,2 do citosol, ela quase não funciona.',
        '**"O proteassomo fica dentro do lisossomo"**: é um complexo sem membrana, no citosol e no núcleo.',
        '**"Ubiquitina é uma enzima que corta proteínas"**: é uma etiqueta; quem corta são os anéis β do proteassomo.',
        '**"O autofagossomo tem membrana simples"**: tem membrana dupla.',
        '**"O endossomo tardio e o lisossomo são a mesma coisa"**: o lisossomo é mais ácido e não tem receptor de manose-6-fosfato.',
        '**"Todo receptor endocitado é destruído"**: muitos voltam à membrana (LDL, transferrina); só alguns são destruídos (EGF).',
        '**"A pinocitose e a fagocitose são iguais, só muda o tamanho"**: a fagocitose precisa de gatilho e é feita por fagócitos profissionais; a pinocitose é contínua em quase toda célula.',
      ],
    },
    fontes(
      S.albPeroxissomos,
      S.albSkl,
      S.albDuplaProtecao,
      S.albAutofagia,
      S.albTransferrina,
      S.albEgf,
      S.albFagocitos,
      S.jcTardio,
      S.jcProteassomo,
      S.jcUbiquitina,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Lisossomo: membrana simples, ~40 hidrolases ácidas, pH 4,5–5, ~5% do volume; marcador: fosfatase ácida.",
        "Bomba de H⁺ = ATPase tipo V (gasta ATP). LAMP/LIMP glicosiladas (açúcares no lúmen). Transportadoras devolvem monômeros.",
        "Dupla proteção: membrana + pH neutro do citosol (7,2).",
        "4 vias: endocitose, macropinocitose, fagocitose, autofagia. Hidrolases: rede trans do Golgi com M6P.",
        "Clatrina + AP2; cavéolas (caveolina; SV40, toxina colérica); macropinocitose (actina).",
        "Endocitose mediada por receptor: >100× mais eficiente. LDL (apoB) → solta no endossomo → lisossomo → colesterol; receptor volta.",
        "Hipercolesterolemia familiar: receptor de LDL ausente/defeituoso → aterosclerose precoce.",
        "Transferrina: ferro sai no ácido, apotransferrina volta com o receptor. EGF: ubiquitina → ILV → lisossomo (infrarregulação).",
        "Endossomo precoce pH 6,5 → tardio (multivesicular, ESCRT, LBPA) pH 6 → lisossomo pH 5 sem MPR.",
        "Fagocitose: macrófagos e neutrófilos; gatilho (Fc, complemento, fosfatidilserina); fagolisossomo. Corpo residual → lipofuscina (neurônio, coração).",
        "Autofagia: mTORC1 desliga → fagóforo (ATG9) → autofagossomo de membrana dupla → SNAREs → autolisossomo. Mitofagia: Pink1/Parkin.",
        "Exocitose de lisossomos com Ca²⁺ (osso); lisossomos secretores; melanossomos; exossomos.",
        "Ubiquitina (76 aa) nas lisinas: E1 (ATP) → E2 → E3; poliubiquitina = marca. 20S: α-β-β-α, 7 cada; 26S = 20S + 2 tampas 19S.",
        "Peroxissomo: membrana simples, sem DNA; oxidases (RH₂ + O₂ → R + H₂O₂) + catalase (2 H₂O₂ → 2 H₂O + O₂).",
        "Funções: β-oxidação (cadeia muito longa), plasmalogênios (mielina), destoxificação (etanol), D-aminoácido oxidase.",
        "Entrada: SKL na ponta C → Pex5 → peroxinas; proteína já dobrada. Origem: fissão (+ vesículas do RE, Alberts).",
        "Zellweger: peroxissomos vazios (importação). Adrenoleucodistrofia: ligada ao X, ácidos graxos de cadeia muito longa.",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Quais são as duas barreiras que impedem as hidrolases lisossômicas de digerir a própria célula?",
          a: "A membrana do lisossomo, cujas proteínas têm açúcares voltados para o lúmen que as protegem, e o pH: as hidrolases são ácidas e quase não funcionam no pH perto de 7,2 do citosol.",
          sources: toSourceRefs([S.albDuplaProtecao, S.jcProtecao]),
        },
        {
          q: "**Fixação.** Cite as quatro vias que levam material ao lisossomo e diga qual delas traz componentes da própria célula.",
          a: "Endocitose, macropinocitose, fagocitose e autofagia. A autofagia é a que traz partes da própria célula, como organelas velhas e porções do citosol.",
          sources: toSourceRefs([S.albVias]),
        },
        {
          q: "**Fixação.** Como o lisossomo mantém o pH ácido, e para onde vão os produtos da digestão?",
          a: "Uma bomba de prótons, a ATPase do tipo V, gasta ATP para jogar H⁺ no lúmen. Os aminoácidos, açúcares e nucleotídeos resultantes saem por transportadoras da membrana para o citosol, onde são reusados.",
          sources: toSourceRefs([S.albDuplaProtecao, S.jcLisossomos, S.jcTardio]),
        },
        {
          q: "**Compreensão.** Por que a endocitose mediada por receptor é tão mais eficiente que a pinocitose comum para captar LDL?",
          a: "Porque o receptor concentra a LDL nas fossas revestidas antes da vesícula se fechar: a célula traz muitas partículas com pouco líquido. O Alberts fala em eficiência mais de cem vezes maior.",
          sources: toSourceRefs([S.albLdl]),
        },
        {
          q: "**Compreensão.** O receptor de LDL e o receptor de EGF entram pela mesma via. Por que um volta à membrana e o outro é destruído?",
          a: "No endossomo ácido, a LDL se solta e o receptor vazio é reciclado. O receptor de EGF ativado recebe ubiquitina, vai para as vesículas internas do endossomo tardio e é digerido no lisossomo com o EGF, o que diminui a resposta da célula (regulação negativa).",
          sources: toSourceRefs([S.albTransferrina, S.albEgf, S.jcEndocitica]),
        },
        {
          q: "**Compreensão.** Explique o vaivém da transferrina usando o pH de cada compartimento.",
          a: "No pH neutro do sangue, a transferrina com ferro se liga ao receptor. No endossomo ácido, o ferro se solta, mas a transferrina sem ferro continua presa ao receptor e volta com ele. De novo no pH neutro de fora, ela se solta e pode buscar mais ferro.",
          sources: toSourceRefs([S.albTransferrina]),
        },
        {
          q: "**Compreensão.** Como distinguir um endossomo tardio de um lisossomo?",
          a: "O endossomo tardio tem pH perto de 6, muitas vesículas internas e ainda recebe hidrolases presas ao receptor de manose-6-fosfato. O lisossomo é mais ácido (pH perto de 5) e não tem receptor de manose-6-fosfato, que já voltou ao Golgi.",
          sources: toSourceRefs([S.jcTardio, S.albMaturacao]),
        },
        {
          q: "**Aplicação.** Um paciente de 30 anos tem LDL muito alta e infarto, com um receptor de LDL que se liga à partícula, mas não se junta nas fossas revestidas. O que acontece com a LDL e por quê?",
          a: "A LDL se prende ao receptor mas não entra na célula, porque só o receptor que se junta nas fossas de clatrina é internalizado. A LDL fica no sangue e se deposita nas artérias: é uma forma de hipercolesterolemia familiar.",
          sources: toSourceRefs([S.albLdl, S.albFiltros]),
        },
        {
          q: "**Aplicação.** Por que neurônios e células do músculo cardíaco de idosos acumulam grânulos pardos, e o que são eles?",
          a: "São grânulos de lipofuscina: corpos residuais, restos que os lisossomos não conseguiram digerir. Em células que não se dividem e vivem décadas, eles não são diluídos por divisão e se acumulam com a idade.",
          sources: toSourceRefs([S.jcResiduais]),
        },
        {
          q: "**Aplicação.** Na doença de Pompe, por que o fígado e o músculo são os mais afetados?",
          a: "Falta a glicosidase lisossômica que digere glicogênio, e o glicogênio se acumula nos lisossomos de todas as células. Fígado e músculo são os tecidos que normalmente têm mais glicogênio, por isso acumulam mais.",
          sources: toSourceRefs([S.jcResiduais]),
        },
        {
          q: "**Compreensão.** Compare lisossomo e proteassomo quanto à seletividade, ao local e ao que marca o alvo.",
          a: "O lisossomo é uma organela de membrana que digere em massa o que chega por suas vias, sem distinguir proteínas individuais. O proteassomo é um complexo sem membrana, no citosol e no núcleo, que degrada uma proteína de cada vez, escolhida pela cadeia de poliubiquitina posta pelas enzimas E1, E2 e E3.",
          sources: toSourceRefs([S.jcProteassomo, S.jcUbiquitina]),
        },
        {
          q: "**Fixação.** Descreva a estrutura do proteassomo 26S.",
          a: "Um cilindro central 20S de quatro anéis com sete subunidades cada, dois α nas pontas e dois β no meio, onde ficam os sítios proteolíticos voltados para dentro. Em cada ponta, uma tampa 19S reconhece a ubiquitina, a retira e desdobra a proteína gastando ATP.",
          sources: toSourceRefs([S.jcProteassomo, S.jcUbiquitina]),
        },
        {
          q: "**Compreensão.** Por que o peroxissomo precisa de catalase?",
          a: "Porque as suas oxidases usam O₂ e formam peróxido de hidrogênio, que é tóxico. A catalase decompõe o H₂O₂ em água e oxigênio ou o usa para oxidar outras moléculas, como etanol e formaldeído.",
          sources: toSourceRefs([S.albPeroxissomos, S.albPeroxFuncoes, S.jcPeroxissomos]),
        },
        {
          q: "**Aplicação.** Na síndrome de Zellweger, os peroxissomos existem mas estão vazios. Que tipo de defeito explica isso, e por que o sistema nervoso sofre?",
          a: "Um defeito na importação de proteínas para o peroxissomo, como no receptor Pex5: as enzimas ficam no citosol. Sem peroxissomo funcional, faltam a β-oxidação dos ácidos graxos de cadeia muito longa e a síntese de plasmalogênios, fosfolipídeos de que a mielina depende.",
          sources: toSourceRefs([S.albPex5, S.albPeroxFuncoes, S.jcPeroxDoencas]),
        },
      ],
    },
  ],
};
