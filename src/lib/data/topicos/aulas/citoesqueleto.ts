import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia II): o citoesqueleto. Os três filamentos
 * (microtúbulos, actina e filamentos intermediários), a instabilidade dinâmica
 * e os fármacos que agem nela, o centrossomo, as proteínas motoras, os cílios,
 * a contração muscular, a migração celular e as doenças. Escrita com palavras
 * próprias a partir de dois livros do acervo, com a página do PDF da
 * biblioteca em cada trecho:
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 7): o nível do
 *   curso, o músculo liso e estriado, os cílios e a síndrome de Kartagener;
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 16): a polimerização,
 *   a capa de GTP, a nucleação da actina, o ciclo da miosina e as doenças dos
 *   filamentos intermediários.
 *
 * Onde os livros dão números diferentes (diâmetros, estabilidade dos
 * filamentos intermediários), a aula mostra os dois e diz de onde vem cada um.
 * As fotos são do Wikimedia Commons, com licença livre
 * (data/figuras/commons.json).
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-molecular-da-celula",
  chapter: "16",
  section,
  page,
  printedPage: String(page - 36),
  ...(locator ? { locator } : {}),
});

/** Junqueira & Carneiro: só a página do PDF. */
const jc = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter: "7",
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const CITOESQUELETO_SRC = {
  // Junqueira & Carneiro, cap. 7
  jcIntro: jc("Bases moleculares do citoesqueleto: introdução e microtúbulos", 120),
  jcColchicina: jc("Moléculas que agem nos microtúbulos", 121),
  jcCentriolos: jc("Fármacos, centríolos e filamentos de actina", 124),
  jcFaloidina: jc("Filamentos de actina e filamentos intermediários", 125),
  jcIntermediarios: jc("Filamentos intermediários: tipos e localização", 126, "Tabela 7.1"),
  jcMovimentos: jc("Filamentos intermediários e movimentos celulares", 127),
  jcSarcomero: jc("Músculo estriado: sarcômero e deslizamento dos filamentos", 128),
  jcCalcio: jc("Desencadeamento da contração: cálcio, tropomiosina e troponina", 129),
  jcLiso: jc("Músculo liso", 131),
  jcNaoMuscular: jc("Actina e miosina em células não musculares", 132),
  jcCilios: jc("Cílios e flagelos", 134),
  jcBatimento: jc("Cílios e flagelos: mecanismo do batimento e corpúsculos basais", 135),
  jcCiliosAtp: jc("Cílios e flagelos: fonte de energia", 136),
  jcKartagener: jc("Síndrome dos cílios imóveis", 137),
  jcMotoras: jc("Proteínas motoras", 139),

  // Alberts, cap. 16
  albPainel: alb(
    "Filamentos do citoesqueleto adaptam-se para formar estruturas dinâmicas ou estáveis",
    927,
    "Painel 16-1",
  ),
  albOrganizacao: alb("O citoesqueleto determina a organização e a polaridade celular", 928),
  albSubunidades: alb(
    "Filamentos são polimerizados a partir de subunidades proteicas que lhes conferem propriedades físicas e dinâmicas específicas",
    930,
  ),
  albActina: alb("A actina e as proteínas de ligação à actina", 934),
  albRolamento: alb(
    "A hidrólise de ATP nos filamentos de actina induz o comportamento de rolamento em estado estacionário",
    937,
  ),
  albInibidores: alb(
    "As funções dos filamentos de actina são inibidas por compostos químicos",
    940,
    "Tabela 16-1",
  ),
  albNucleacao: alb(
    "Fatores de nucleação de actina aceleram a polimerização e geram filamentos lineares ou ramificados",
    944,
  ),
  albEspectrina: alb("Proteínas de ligação à actina e o córtex celular", 948),
  albCicloMiosina: alb("Miosina e actina: o ciclo da cabeça de miosina", 953),
  albSarcomero: alb("A contração do músculo esquelético: o sarcômero", 954),
  albTroponina: alb("A contração muscular é ativada pelo aumento do Ca²⁺ citosólico", 957),
  albMiocardiopatia: alb("O músculo cardíaco: miocardiopatia hipertrófica familiar", 959),
  albMicrotubulo: alb("Os microtúbulos são tubos ocos compostos a partir de protofilamentos", 962),
  albInstabilidade: alb("Os microtúbulos sofrem instabilidade dinâmica", 963),
  albFarmacos: alb("As funções dos microtúbulos são inibidas por fármacos", 964),
  albCentrossomo: alb("Os microtúbulos irradiam a partir do centrossomo nas células animais", 966),
  albMaps: alb("Proteínas associadas aos microtúbulos (MAPs)", 968),
  albMotores: alb("Dois tipos de proteínas motoras movem-se sobre os microtúbulos", 973),
  albTransporte: alb("Os microtúbulos e os motores posicionam as organelas", 975),
  albCilios: alb("Cílios e flagelos motrizes são compostos por microtúbulos e dineínas", 977),
  albKartagener: alb("Cílios e flagelos: discinesia ciliar primária", 978),
  albCilioPrimario: alb("Cílios primários e corpos basais", 979),
  albIfEstrutura: alb(
    "A estrutura dos filamentos intermediários depende do empacotamento lateral e do enrolamento da super-hélice",
    981,
  ),
  albQueratinas: alb(
    "Filamentos intermediários conferem estabilidade mecânica às células animais",
    982,
  ),
  albEbs: alb("Filamentos intermediários conferem estabilidade mecânica às células animais", 983),
  albNeurofilamentos: alb(
    "Filamentos intermediários conferem estabilidade mecânica às células animais",
    984,
  ),
  albPlectina: alb(
    "Proteínas de ligação conectam os filamentos do citoesqueleto e o envelope nuclear",
    985,
  ),
  albMigracao: alb("A migração celular: protrusão, ligação e tração", 987),
  albProtrusao: alb("A polimerização da actina promove a protrusão da membrana plasmática", 988),
} as const;

const S = CITOESQUELETO_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "tres-filamentos"
    | "microtubulo-estrutura"
    | "instabilidade-dinamica"
    | "centrossomo"
    | "motores-microtubulo"
    | "axonema"
    | "actina-dinamica"
    | "sarcomero"
    | "ciclo-miosina"
    | "filamento-intermediario"
    | "migracao-celular",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const citoesqueleto: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "citoesqueleto",
  lead: "O citoesqueleto é a armação de proteínas que dá forma à célula, a move e leva cargas de um lado a outro. Não é um esqueleto parado: seus filamentos crescem e encolhem o tempo todo, e é desse movimento que dependem a divisão celular, o batimento dos cílios e a contração do músculo.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-mitocondria",
      why: "De onde vem o ATP que a miosina, a cinesina e a dineína gastam",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-endomembranas",
      why: "As vesículas que os motores carregam saem do RE e do Golgi",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-membrana-plasmatica",
      why: "O córtex de actina e a espectrina sustentam a membrana por baixo",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-nucleo",
      why: "As laminas do núcleo são filamentos intermediários, e o fuso puxa os cromossomos pelo cinetócoro",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "São **três filamentos**. Os **microtúbulos**, tubos ocos de **tubulina**, saem do **centrossomo** e servem de trilho para as motoras **cinesina** e **dineína**; formam o **fuso** e o eixo dos **cílios**. Os **filamentos de actina**, os mais finos, formam o **córtex** sob a membrana e, com a **miosina**, fazem a **contração** e o **movimento** da célula. Os **filamentos intermediários**, cabos de proteínas fibrosas como a **queratina**, dão **resistência mecânica** e não têm motor. Microtúbulos e actina são **polares** (extremidades **+** e **−**) e **dinâmicos**: crescem e encolhem gastando GTP ou ATP.",
    },
    {
      type: "numeros",
      items: [
        { value: "≈ 25 nm", label: "diâmetro do microtúbulo, um tubo de 13 protofilamentos" },
        { value: "≈ 10 nm", label: "diâmetro do filamento intermediário" },
        { value: "5 a 8 nm", label: "diâmetro do filamento de actina (Junqueira 5–7; Alberts 8)" },
        { value: "48 h", label: "tempo em que um filamento de actina é trocado (Alberts)" },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** A seção 1 compara os três filamentos. As seções 2 a 6 tratam do microtúbulo: estrutura, instabilidade dinâmica e fármacos, centrossomo, proteínas motoras e cílios. As seções 7 a 9 tratam da actina: polimerização, contração muscular e migração celular. A 10 trata dos filamentos intermediários. No fim, a clínica, as divergências entre os livros e as armadilhas.",
    },

    // -------------------------------------- 1. os três filamentos
    { type: "secao", title: "1. Do zero: três filamentos, três trabalhos", espacial: true },
    {
      type: "texto",
      text: "O citoplasma não é uma sopa solta: é atravessado por uma rede de filamentos de proteína. Essa rede dá **forma** à célula, a **prende** às vizinhas e ao substrato, **move** a célula inteira e **leva** organelas e cromossomos de um ponto a outro. Os três filamentos são feitos de subunidades pequenas, que se difundem depressa e se juntam por ligações **não covalentes**: por isso a rede pode ser montada num lugar e desmontada em outro em minutos.",
    },
    esquema(
      "tres-filamentos",
      "Os três filamentos em corte e de lado, com o que os diferencia: subunidade, polaridade, nucleotídeo, motores e função.",
    ),
    figuraCommons(
      "citologia-celulas-fluorescentes",
      "Células endoteliais de artéria pulmonar de boi, em cultura, com três marcações fluorescentes: os filamentos de actina em vermelho, os microtúbulos em verde e o núcleo em azul. Veja que a actina se concentra na borda e em feixes retos, enquanto os microtúbulos se espalham a partir da região do núcleo.",
    ),
    {
      type: "tabela",
      head: ["", "Filamento de actina", "Microtúbulo", "Filamento intermediário"],
      rows: [
        ["Diâmetro", "5–8 nm", "≈ 25 nm", "≈ 10 nm"],
        [
          "Subunidade",
          "actina globular (actina G)",
          "dímero de tubulina α e β",
          "proteínas fibrosas",
        ],
        ["Polaridade", "sim (+ e −)", "sim (+ e −)", "não"],
        ["Nucleotídeo", "ATP", "GTP", "nenhum"],
        ["Motores", "miosinas", "cinesinas e dineínas", "nenhum"],
        [
          "Onde se destaca",
          "córtex, microvilos, músculo, anel contrátil",
          "fuso, cílios, trilhos de transporte",
          "epiderme, axônio, lâmina nuclear",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "Estável ou dinâmico?",
      text: "Pelo Junqueira, só os filamentos intermediários são **estáveis**: quando a célula é rompida, quase todos continuam inteiros. Microtúbulos e actina trocam subunidades o tempo todo com um estoque livre no citosol. Mesmo em estruturas que duram décadas, o Alberts conta que cada filamento de actina é **trocado a cada 48 horas**.",
    },
    fontes(S.jcIntro, S.jcFaloidina, S.albPainel, S.albOrganizacao, S.albSubunidades),

    // ---------------------------------- 2. estrutura do microtúbulo
    { type: "secao", title: "2. O microtúbulo: um tubo oco de tubulina", espacial: true },
    {
      type: "texto",
      text: "A peça básica é o **heterodímero de tubulina**, uma **α** e uma **β** unidas firmemente (cada dímero tem cerca de **110 kDa**, pelo Junqueira). Os dímeros se enfileiram, sempre na mesma orientação, num **protofilamento**. **Treze protofilamentos** lado a lado fecham um **tubo oco**. Como todos os dímeros apontam para o mesmo lado, o tubo tem duas pontas diferentes: na extremidade **menos** ficam as α; na **mais**, as β. A extremidade mais cresce e encolhe mais depressa.",
    },
    esquema(
      "microtubulo-estrutura",
      "Do dímero αβ ao protofilamento e ao tubo de 13 protofilamentos, com as extremidades − (α) e + (β).",
    ),
    figuraCommons(
      "citologia-microtubulos-fibroblasto",
      "Fibroblastos de embrião de camundongo marcados com anticorpo contra a tubulina, ao microscópio confocal. Os microtúbulos aparecem como uma malha de fios que sai da região do núcleo (o círculo escuro no meio) e se espalha até a borda.",
    ),
    {
      type: "lista",
      items: [
        "**Por que oco e de 13 fileiras?** Cada dímero se liga ao de cima e aos dos lados. Para quebrar o tubo no meio é preciso romper muitas ligações; nas pontas, basta soltar poucas. Por isso o microtúbulo é **rígido** no meio e **dinâmico** nas pontas.",
        "**O que regula.** O Junqueira cita o **Ca²⁺**, de efeito rápido, e as **MAPs** (proteínas associadas aos microtúbulos), que estabilizam por mais tempo. Os microtúbulos dos **cílios** são estáveis; os do **fuso** existem só durante a divisão.",
        "**Para que serve.** Batimento de cílios e flagelos, transporte de vesículas e organelas, separação dos cromossomos na mitose e manutenção da forma.",
      ],
    },
    fontes(S.jcIntro, S.albMicrotubulo, S.albMaps, S.albSubunidades),

    // ---------------------- 3. instabilidade dinâmica e fármacos
    { type: "secao", title: "3. Instabilidade dinâmica e os fármacos que a travam" },
    {
      type: "texto",
      text: "A tubulina entra no microtúbulo **com GTP** ligado à β. Pouco depois de entrar, esse GTP é **hidrolisado** a GDP. Enquanto a ponta cresce depressa, sobra uma **capa de GTP**: os protofilamentos com GTP ficam retos e se prendem bem. Se a hidrólise alcança a ponta, a capa some, os protofilamentos com GDP se **curvam para fora** e se soltam: o microtúbulo encolhe de uma vez, a **catástrofe**. Se ele recupera a capa, volta a crescer: é o **resgate**. Essa alternância é a **instabilidade dinâmica**, que deixa a célula sondar o espaço e reorganizar a rede em minutos.",
    },
    esquema(
      "instabilidade-dinamica",
      "O mesmo microtúbulo crescendo com a capa de GTP, encolhendo depois da catástrofe e voltando a crescer depois do resgate.",
    ),
    {
      type: "tabela",
      head: ["Composto", "O que faz", "Uso ou origem"],
      rows: [
        [
          "Colchicina",
          "liga-se aos dímeros livres e impede a adição na ponta +; a ponta − continua soltando e o microtúbulo se desfaz",
          "a mitose para na metáfase, sem fuso; usada na gota",
        ],
        [
          "Vimblastina e vincristina",
          "agem como a colchicina: desmontam os microtúbulos",
          "tratamento de tumores",
        ],
        ["Nocodazol", "despolimeriza os microtúbulos", "uso em laboratório"],
        [
          "Taxol (paclitaxel)",
          "acelera a polimerização e estabiliza os microtúbulos; acaba a tubulina livre e o fuso não se forma",
          "câncer de mama e de pulmão (Alberts)",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Destruir ou congelar dá no mesmo",
      text: "A colchicina desmonta os microtúbulos e o taxol os congela, mas o efeito na mitose é o mesmo: o fuso precisa de microtúbulos que **cresçam e encolham**. Por isso esses fármacos matam sobretudo as células que se dividem muito. O Alberts lembra o preço: também atingem as células normais de divisão rápida, da **medula óssea**, do **intestino** e dos **folículos pilosos**: são esses os tecidos que sofrem na quimioterapia.",
    },
    fontes(S.jcColchicina, S.jcCentriolos, S.albInstabilidade, S.albFarmacos, S.albInibidores),

    // ---------------------------------------- 4. centrossomo
    { type: "secao", title: "4. O centrossomo: de onde os microtúbulos saem", espacial: true },
    {
      type: "texto",
      text: "Começar um microtúbulo do nada é lento. A célula resolve isso com um **centro organizador de microtúbulos** (MTOC). Na célula animal, ele é o **centrossomo**, perto do núcleo e do Golgi. O centrossomo tem um **par de centríolos** em **ângulo reto**, envolto no **material pericentriolar**, que tem dezenas de anéis de **γ-tubulina** (o Alberts fala em mais de 50): cada anel serve de molde para um microtúbulo novo. A extremidade **menos** fica presa no centrossomo e a **mais** cresce para a periferia.",
    },
    esquema(
      "centrossomo",
      "O centrossomo com dois centríolos em L, de onde irradiam microtúbulos com a ponta + para fora, e o centríolo em corte, com nove trincas.",
    ),
    figuraCommons(
      "citologia-centriolo-met",
      "Célula em mitose no cérebro de um embrião de camundongo, ao microscópio eletrônico de transmissão. Embaixo, um centríolo cortado de través: um anel de trincas de microtúbulos, sem par central. Os pequenos círculos à direita são microtúbulos do fuso, também em corte. Barra: 100 nm.",
    ),
    {
      type: "lista",
      items: [
        "**O centríolo.** Um cilindro de cerca de **150 nm** de diâmetro e **300 a 500 nm** de comprimento, com parede de **27 microtúbulos** arranjados em **9 trincas** e **sem par central**.",
        "**O corpúsculo basal.** Tem a mesma estrutura do centríolo e fica na base de cada cílio e flagelo, de onde o eixo do cílio cresce.",
        "**Sem centríolo também dá.** O Junqueira observa que há centros organizadores sem centríolos; o que nucleia é o material pericentriolar com γ-tubulina.",
      ],
    },
    fontes(S.jcCentriolos, S.jcBatimento, S.albCentrossomo, S.albFarmacos),

    // ------------------------------------ 5. proteínas motoras
    { type: "secao", title: "5. Proteínas motoras: cinesina e dineína" },
    {
      type: "texto",
      text: "As **proteínas motoras** prendem uma carga numa ponta e, na outra, têm cabeças que se ligam ao filamento e **andam** sobre ele gastando **ATP**. Sobre o microtúbulo andam duas famílias. A **cinesina** vai para a extremidade **mais**, em passos de cerca de **8 nm**; a **dineína** vai para a **menos**. Sobre a actina andam as **miosinas**. Nenhum motor anda sobre os filamentos intermediários.",
    },
    esquema(
      "motores-microtubulo",
      "Num axônio, todos os microtúbulos têm a ponta − no corpo celular e a + no terminal: a cinesina leva carga ao terminal e a dineína a traz de volta.",
    ),
    {
      type: "tabela",
      head: ["", "Cinesina", "Dineína"],
      rows: [
        [
          "Sentido",
          "para a ponta + (do centro para a periferia)",
          "para a ponta − (para o centro)",
        ],
        [
          "No axônio",
          "transporte anterógrado, rumo ao terminal",
          "transporte retrógrado, rumo ao corpo celular",
        ],
        [
          "Organelas",
          "espalha o retículo endoplasmático pela célula",
          "mantém o Golgi perto do centrossomo",
        ],
        [
          "Variedade",
          "45 cinesinas no genoma humano (Alberts); a cinesina-13 desmonta microtúbulos em vez de andar",
          "citoplasmática (vesículas, Golgi, fuso) e axonemal (batimento dos cílios)",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Tire os trilhos e as organelas se mudam",
      text: "Quando o nocodazol desmonta os microtúbulos, o retículo endoplasmático, que a cinesina mantinha esticado, **se retrai** para perto do núcleo, e o Golgi, que a dineína mantinha junto do centrossomo, **se fragmenta** e se espalha. A posição das organelas é mantida a cada instante pelos motores.",
    },
    fontes(S.jcMotoras, S.albMotores, S.albTransporte, S.albCilios),

    // ------------------------------------------- 6. cílios
    { type: "secao", title: "6. Cílios e flagelos: o axonema 9 + 2", espacial: true },
    {
      type: "texto",
      text: "**Cílios** são curtos e muitos por célula; o **flagelo** é longo e único (no ser humano, só o do espermatozoide). Os dois têm cerca de **0,25 µm** de diâmetro e o mesmo eixo, o **axonema**: **nove pares** de microtúbulos em anel em torno de **dois microtúbulos centrais**, o arranjo **9 + 2**. De cada par saem **braços de dineína**, uma ATPase grande (cerca de 400 kDa, pelo Junqueira); a **nexina** une cada par ao vizinho e os **raios** ligam os pares ao centro.",
    },
    esquema(
      "axonema",
      "O cílio em corte: nove pares periféricos com braços de dineína, o par central, os raios e a nexina.",
    ),
    figuraCommons(
      "citologia-cilios-corte-met",
      "Cílios de bronquíolo de camundongo cortados de través, ao microscópio eletrônico de transmissão. No cílio da direita dá para contar os nove pares periféricos em anel e o par central: o arranjo 9 + 2. Barra: 25 nm.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "A dineína puxa",
          text: "Os braços de dineína de um par andam sobre o par vizinho, gastando ATP.",
        },
        {
          title: "A nexina segura",
          text: "Se os pares estivessem soltos, um deslizaria sobre o outro. Presos pela nexina, eles não podem escorregar livremente.",
        },
        {
          title: "O cílio dobra",
          text: "O deslizamento contido vira curvatura: o cílio se dobra. Na árvore respiratória e no oviduto, milhares de cílios batem em ondas e empurram o muco.",
        },
      ],
    },
    {
      type: "lista",
      items: [
        "**Quantos.** O Alberts estima **10⁹ cílios por cm²** ou mais revestindo o trato respiratório, varrendo o muco com a poeira e as bactérias presas nele.",
        "**Energia.** As células ciliadas concentram mitocôndrias junto ao polo apical, e o espermatozoide as enrola em espiral em volta do começo do flagelo.",
        "**Cílio primário.** Quase toda célula tem um cílio curto, **sem movimento**, que funciona como antena: percebe sinais do ambiente. Os receptores do olfato e o segmento externo dos cones e bastonetes da retina são cílios primários modificados.",
      ],
    },
    fontes(
      S.jcCilios,
      S.jcBatimento,
      S.jcCiliosAtp,
      S.albCilios,
      S.albKartagener,
      S.albCilioPrimario,
    ),

    // ------------------------------------------- 7. actina
    { type: "secao", title: "7. Os filamentos de actina", espacial: true },
    {
      type: "texto",
      text: "A **actina** é uma das proteínas mais abundantes da célula: de **5 a 30%** das proteínas do citoplasma, pelo Junqueira. O monômero, a **actina G**, liga **ATP** e se junta em **actina F**, um filamento de duas fileiras enroladas, como dois colares de pérolas torcidos. É uma proteína muito conservada: tem cerca de 375 aminoácidos, e o Alberts conta três tipos, a **α** do músculo e a **β** e a **γ** das outras células. Logo abaixo da membrana, uma rede densa de actina forma o **córtex celular**, que reforça a membrana e permite a fagocitose e o movimento ameboide.",
    },
    esquema(
      "actina-dinamica",
      "O rolamento da actina (entra pela +, sai pela −) e os dois nucleadores: o Arp2/3, que ramifica em rede, e a formina, que faz filamentos retos.",
    ),
    figuraCommons(
      "citologia-actina-neuroblastoma",
      "Células de neuroblastoma em cultura coradas com faloidina fluorescente, que se liga só aos filamentos de actina. A actina forma feixes retos que cruzam a célula e espinhos finos na borda, como os filopódios.",
    ),
    {
      type: "lista",
      items: [
        "**Rolamento.** Em certa concentração de monômeros, a ponta + ganha subunidades na mesma velocidade em que a − as perde: o filamento mantém o tamanho, mas suas subunidades andam de uma ponta à outra.",
        "**Arp2/3.** Prende-se ao lado de um filamento e abre um ramo a cerca de **70°**: forma a **rede** do lamelipódio e do córtex.",
        "**Forminas.** Ficam na ponta + e alongam um filamento **reto**: formam os **feixes** dos filopódios, das fibras de estresse e do anel contrátil da divisão.",
        "**Quem organiza.** A **profilina** entrega monômeros à ponta +; a **cofilina** corta filamentos velhos; a **fimbrina** junta filamentos em feixes; a **filamina** os cruza em rede; a **espectrina** prende a rede à membrana, como na hemácia.",
      ],
    },
    figuraCommons(
      "citologia-microvilos-met",
      "Microvilos do intestino ao microscópio eletrônico. Cada microvilo tem por dentro um feixe de filamentos de actina, que o sustenta.",
    ),
    {
      type: "tabela",
      head: ["Toxina", "Efeito na actina", "Origem"],
      rows: [
        ["Citocalasinas", "impedem a polimerização (bloqueiam a ponta +)", "fungos"],
        ["Latrunculina", "prende monômeros e desmonta os filamentos", "esponjas"],
        [
          "Faloidina",
          "estabiliza os filamentos; marca a actina em fluorescência",
          "cogumelo Amanita",
        ],
      ],
    },
    fontes(
      S.jcCentriolos,
      S.jcFaloidina,
      S.jcNaoMuscular,
      S.albActina,
      S.albRolamento,
      S.albInibidores,
      S.albNucleacao,
      S.albEspectrina,
    ),

    // ---------------------------------- 8. contração muscular
    { type: "secao", title: "8. Actina e miosina: a contração muscular", espacial: true },
    {
      type: "texto",
      text: "No músculo estriado, a actina e a **miosina II** se arranjam em unidades repetidas, os **sarcômeros**, cada um entre duas **linhas Z** (cerca de **2,2 µm**, pelo Alberts). Os **filamentos finos** de actina, com **tropomiosina** e **troponina**, saem das linhas Z, presos pela **α-actinina**. Os **filamentos grossos**, de centenas de moléculas de miosina, cada uma com um bastão e **duas cabeças**, ficam no meio e formam a **banda A**; a **banda I** só tem filamentos finos. Na contração, as cabeças de miosina puxam os filamentos finos para o centro: as linhas Z se aproximam, **sem que nenhum filamento encurte**.",
    },
    esquema(
      "sarcomero",
      "O sarcômero relaxado e contraído: a banda A não muda, a banda I encurta e as linhas Z se aproximam.",
    ),
    figuraCommons(
      "citologia-musculo-esqueletico-met",
      "Músculo esquelético humano ao microscópio eletrônico de transmissão: miofibrilas em diagonal, cortadas por linhas Z escuras e regulares; cada trecho entre duas linhas Z é um sarcômero. Barra: 1 µm.",
    ),
    esquema(
      "ciclo-miosina",
      "O ciclo da cabeça de miosina: presa sem ATP, solta com ATP, engatilhada pela hidrólise e o golpe de força ao liberar o fosfato.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "Repouso",
          text: "A tropomiosina, presa ao longo de sete monômeros de actina, cobre os sítios onde a miosina se ligaria.",
        },
        {
          title: "Chega o cálcio",
          text: "O estímulo nervoso faz o retículo endoplasmático liso (sarcoplasmático) liberar Ca²⁺ no citosol.",
        },
        {
          title: "A troponina muda de forma",
          text: "A troponina tem três partes: TnC, TnI e TnT. Em repouso, a TnI se prende à actina e, com a TnT, mantém a tropomiosina na posição de bloqueio. A TnC liga o Ca²⁺ e faz a TnI se soltar da actina: a tropomiosina se desloca e libera os sítios.",
        },
        {
          title: "As pontes se formam",
          text: "As cabeças de miosina se ligam à actina, dão o golpe de força e se soltam com ATP novo, repetindo o ciclo enquanto houver Ca²⁺ e ATP.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Músculo liso: o mesmo deslizamento, outro gatilho",
      text: "No músculo liso não há **troponina** nem sarcômeros alinhados. O Ca²⁺ entra pela membrana, liga-se à **calmodulina**, e o complexo ativa a **cinase da cadeia leve da miosina**, que fosforila a miosina e a libera para agir. Os filamentos finos se prendem aos **corpos densos**, com α-actinina, que fazem o papel das linhas Z. A contração e o relaxamento são **lentos**.",
    },
    {
      type: "texto",
      text: "**Fora do músculo.** Actina e miosina também contraem células **mioepiteliais** (que espremem glândulas como a mamária e as salivares), estrangulam a célula na **citocinese** pelo anel contrátil e dobram folhas de células no embrião, quando uma cinta de actina e miosina aperta o polo apical e a folha afunda.",
    },
    fontes(
      S.jcSarcomero,
      S.jcCalcio,
      S.jcLiso,
      S.jcNaoMuscular,
      S.albCicloMiosina,
      S.albSarcomero,
      S.albTroponina,
    ),

    // ------------------------------------- 9. migração
    { type: "secao", title: "9. Como a célula anda" },
    {
      type: "texto",
      text: "Algumas células andam sobre o substrato arrastando o corpo todo, como o neutrófilo que persegue uma bactéria. O Alberts divide o processo em três etapas, todas movidas pela actina: a **protrusão**, em que a polimerização da actina na frente empurra a membrana em **lamelipódios** (lâminas, com rede de Arp2/3) e **filopódios** (dedos, com feixes de formina); a **ligação**, em que a frente se prende ao substrato; e a **tração**, em que a actina e a miosina contraem e puxam a traseira.",
    },
    esquema("migracao-celular", "A mesma célula em protrusão, adesão e tração sobre o substrato."),
    fontes(S.jcNaoMuscular, S.albOrganizacao, S.albMigracao, S.albProtrusao),

    // ----------------------------- 10. filamentos intermediários
    { type: "secao", title: "10. Filamentos intermediários: os cabos de resistência" },
    {
      type: "texto",
      text: "Os filamentos intermediários são feitos de **proteínas fibrosas** e não de proteínas globulares. O monômero é um bastão em **α-hélice**; dois se enrolam num **dímero**; dois dímeros se juntam **em sentidos opostos** num **tetrâmero**, por isso o filamento **não tem polaridade**; e oito tetrâmeros lado a lado formam o cabo de cerca de **10 nm**. A montagem **não gasta nucleotídeo**, e nenhum motor anda sobre eles. São abundantes onde a célula sofre tração: **epiderme**, **axônios** e **músculo**.",
    },
    esquema(
      "filamento-intermediario",
      "Do monômero em bastão ao dímero enrolado, ao tetrâmero sem polaridade e ao filamento de oito tetrâmeros.",
    ),
    {
      type: "tabela",
      head: ["Proteína", "Onde está", "O que lembrar"],
      rows: [
        [
          "Queratinas",
          "células epiteliais (pele, pelos, unhas)",
          "54 genes (Alberts); um tipo I ácido pareia com um tipo II; marcam tumores de origem epitelial",
        ],
        [
          "Vimentina",
          "células de origem mesenquimal (fibroblastos, macrófagos, músculo liso dos vasos)",
          "com colchicina, a rede se recolhe em volta do núcleo",
        ],
        ["Desmina", "músculo liso, esquelético e cardíaco", "fica na linha Z do músculo estriado"],
        [
          "GFAP (proteína ácida fibrilar glial)",
          "astrócitos e células de Schwann",
          "marca células da glia",
        ],
        [
          "Neurofilamentos",
          "corpo celular e axônio dos neurônios",
          "controlam o diâmetro do axônio",
        ],
        [
          "Laminas A, B e C",
          "lâmina nuclear, dentro do núcleo",
          "forram o núcleo por dentro; a fosforilação as desmonta na mitose",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Uma experiência que surpreende",
      text: "Quando se injeta anticorpo antivimentina numa célula em cultura, a rede de filamentos intermediários se desfaz e a célula **segue vivendo** sem mudança aparente. O Junqueira conclui que esses filamentos servem às células **diferenciadas** dentro dos tecidos, onde há tração, e não à vida da célula isolada. Eles faltam, por exemplo, nas células que se dividem muito.",
    },
    {
      type: "texto",
      text: "**Prendendo tudo junto.** A **plectina** liga os filamentos intermediários aos microtúbulos, à actina e às junções; outras proteínas os ligam ao envelope nuclear. As queratinas de uma célula se ancoram nos **desmossomos** e **hemidesmossomos**, e as células da epiderme ficam amarradas umas às outras.",
    },
    fontes(
      S.jcFaloidina,
      S.jcIntermediarios,
      S.jcMovimentos,
      S.albIfEstrutura,
      S.albQueratinas,
      S.albNeurofilamentos,
      S.albPlectina,
    ),

    // ------------------------------------------ 11. clínica
    { type: "secao", title: "11. Na clínica" },
    {
      type: "tabela",
      head: ["Situação", "O que falha", "Consequência"],
      rows: [
        [
          "Síndrome de Kartagener (discinesia ciliar primária)",
          "faltam os braços de dineína do axonema; os cílios ficam imóveis",
          "infecções respiratórias e sinusite crônica; homem estéril (espermatozoide imóvel); inversão dos órgãos (situs inversus) pela falta do fluxo ciliar no embrião",
        ],
        [
          "Epidermólise bolhosa simples",
          "queratina defeituosa nas células da camada basal da epiderme",
          "bolhas ao menor atrito",
        ],
        [
          "Miocardiopatia hipertrófica familiar",
          "mutações na cadeia pesada da miosina β cardíaca, ou em outras proteínas contráteis",
          "coração aumentado e arritmias; herança dominante, cerca de 2 em 1.000 pessoas; causa comum de morte súbita em atletas jovens",
        ],
        [
          "Esclerose lateral amiotrófica (ELA)",
          "neurofilamentos se acumulam e se montam mal nos neurônios motores",
          "fraqueza e atrofia muscular; o Alberts diz que a causa direta ainda não foi provada",
        ],
        [
          "Mutações na plectina",
          "a ligação entre os filamentos falha",
          "bolhas na pele junto com distrofia muscular e neurodegeneração",
        ],
        [
          "Quimioterapia com taxol ou vincristina",
          "o fuso não funciona; a mitose para",
          "mata células tumorais, mas também as da medula, do intestino e do folículo piloso",
        ],
        [
          "Diagnóstico de tumores",
          "cada tecido tem seu filamento intermediário",
          "um tumor com queratina é de origem epitelial (carcinoma)",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Rigidez cadavérica",
      text: "Depois da morte, o ATP acaba. Sem ATP, a cabeça de miosina não se solta da actina: fica no estado de **rigor**. Todos os músculos travam ao mesmo tempo, e o corpo enrijece. É o **rigor mortis**, que o Alberts usa para explicar o primeiro passo do ciclo da miosina.",
    },
    fontes(
      S.jcIntermediarios,
      S.jcMovimentos,
      S.jcKartagener,
      S.albCicloMiosina,
      S.albMiocardiopatia,
      S.albFarmacos,
      S.albKartagener,
      S.albQueratinas,
      S.albEbs,
      S.albNeurofilamentos,
      S.albPlectina,
    ),

    // ------------------------------------ 12. divergências
    { type: "secao", title: "12. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        "**Diâmetros.** Junqueira: microtúbulo de **24 nm**, actina de **5 a 7 nm** e intermediário de **8 a 10 nm**. Alberts: **25 nm**, **8 nm** e cerca de **10 nm**. São medidas arredondadas do mesmo objeto; na prova, cite o livro.",
        "**Do que é feito o tubo.** O Junqueira descreve a parede como um anel de **13 dímeros**, visto em corte. O Alberts fala em **13 protofilamentos**, cada um uma fileira de dímeros. É a mesma estrutura vista de dois jeitos.",
        "**A estabilidade dos intermediários.** Para o Junqueira, eles são estáveis e não têm estoque livre. O Alberts mostra que também se remodelam: a vimentina troca subunidades e a fosforilação desmonta a lâmina nuclear na mitose. São bem mais estáveis que actina e microtúbulos, mas não estão parados.",
        "**O que regula o microtúbulo.** O Junqueira enfatiza o **Ca²⁺** e as **MAPs**. O Alberts explica pelo **GTP** (capa e instabilidade dinâmica) e pela nucleação na **γ-tubulina**. As duas coisas valem; o Alberts é mais recente.",
        "**Conservação da actina.** Junqueira: mais de **80%** da sequência é igual entre espécies. Alberts: cerca de **90%** de semelhança. A ideia é a mesma: a actina mudou pouco na evolução.",
      ],
    },
    fontes(
      S.jcIntro,
      S.jcCentriolos,
      S.jcFaloidina,
      S.albPainel,
      S.albActina,
      S.albMicrotubulo,
      S.albInstabilidade,
      S.albIfEstrutura,
    ),

    // ------------------------------------ 13. armadilhas
    { type: "secao", title: "13. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"Os filamentos intermediários têm polaridade"**: não têm; o tetrâmero junta dímeros em sentidos opostos.',
        '**"A cinesina leva carga para o centro da célula"**: leva para a ponta +, a periferia; quem vai para o centro é a dineína.',
        '**"A dineína anda sobre a actina"**: anda sobre o microtúbulo; sobre a actina andam as miosinas.',
        '**"Na contração, os filamentos de actina e miosina encurtam"**: não encurtam; deslizam, e quem encurta é o sarcômero.',
        '**"A banda A encurta na contração"**: a banda A não muda; encurtam a banda I e a zona central.',
        '**"O taxol desmonta os microtúbulos"**: o taxol os estabiliza; quem desmonta é a colchicina.',
        '**"O centríolo tem arranjo 9 + 2"**: o centríolo e o corpúsculo basal têm 9 trincas, sem par central; 9 + 2 é o axonema.',
        '**"O músculo liso usa troponina"**: usa calmodulina e a cinase da cadeia leve da miosina.',
        '**"O ATP serve para a cabeça de miosina se ligar à actina"**: o ATP solta a cabeça; sem ele, ela fica presa (rigor).',
        '**"A queratina está em todas as células"**: está nas epiteliais; as mesenquimais têm vimentina.',
      ],
    },
    fontes(
      S.jcIntro,
      S.jcCentriolos,
      S.jcIntermediarios,
      S.jcSarcomero,
      S.jcLiso,
      S.jcMotoras,
      S.albMotores,
      S.albCicloMiosina,
      S.albFarmacos,
      S.albIfEstrutura,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Três filamentos: actina 5–8 nm (ATP, miosinas); microtúbulo ≈ 25 nm, oco (GTP, cinesina e dineína); intermediário ≈ 10 nm (sem nucleotídeo, sem motor, sem polaridade).",
        "Microtúbulo: dímero α + β (≈ 110 kDa); 13 protofilamentos; − = α (centrossomo); + = β (cresce rápido).",
        "Instabilidade dinâmica: capa de GTP; perdeu → catástrofe; recuperou → resgate. MAPs estabilizam.",
        "Colchicina, vimblastina, vincristina, nocodazol: desmontam. Taxol (paclitaxel): estabiliza. Todos param a mitose.",
        "Centrossomo (MTOC): 2 centríolos em ângulo reto + material pericentriolar com γ-tubulina. Centríolo: 9 trincas (27 MT), sem par central = corpúsculo basal.",
        "Cinesina → + (anterógrado, espalha o RE). Dineína → − (retrógrado, Golgi no centro). Miosinas → actina.",
        "Axonema 9 + 2; braços de dineína; nexina; raios. Deslizamento contido → curvatura. Cílio 0,25 µm.",
        "Cílio primário: imóvel, antena (olfato, retina).",
        "Actina G (ATP) → actina F; córtex; 5–30% das proteínas. Arp2/3: ramos a 70°, rede. Formina: filamento reto, feixe.",
        "Citocalasina (fungo): impede polimerização. Faloidina (Amanita): estabiliza. Latrunculina: desmonta.",
        "Sarcômero (Z a Z, ≈ 2,2 µm): banda A fixa; I e zona central encurtam. α-actinina e desmina na Z.",
        "Ciclo da miosina: rigor → ATP solta → hidrólise engatilha (≈ 5 nm) → liga, solta Pi, golpe → sai ADP.",
        "Ca²⁺ do retículo → TnC → TnI solta a actina → tropomiosina sai → pontes.",
        "Músculo liso: Ca²⁺-calmodulina → cinase da cadeia leve; sem troponina; corpos densos; lento.",
        "Migração: protrusão (lamelipódio, filopódio) → adesão → tração.",
        "Intermediários: queratina (epitélio), vimentina (mesênquima), desmina (músculo), GFAP (glia), neurofilamentos (neurônio), laminas (núcleo).",
        "Kartagener: sem braços de dineína; infecções, sinusite, homem estéril, situs inversus. EBS: queratina basal → bolhas. MHF: miosina β cardíaca, morte súbita. ELA: neurofilamentos.",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Compare os três filamentos do citoesqueleto quanto ao diâmetro, à subunidade e à presença de motores.",
          a: "Actina: o mais fino (5 a 8 nm), de actina globular, com as miosinas como motoras. Microtúbulo: tubo oco de cerca de 25 nm, de dímeros de tubulina α e β, com cinesinas e dineínas. Filamento intermediário: cerca de 10 nm, de proteínas fibrosas, sem motor.",
          sources: toSourceRefs([S.jcIntro, S.albPainel]),
        },
        {
          q: "**Fixação.** Descreva a estrutura do centríolo e diga onde mais ela aparece.",
          a: "Um cilindro de cerca de 150 nm por 300 a 500 nm, com parede de 27 microtúbulos em 9 trincas e sem par central. A mesma estrutura forma o corpúsculo basal, na base dos cílios e flagelos.",
          sources: toSourceRefs([S.jcCentriolos, S.albCentrossomo]),
        },
        {
          q: "**Fixação.** Para que lado andam a cinesina e a dineína, e como isso aparece no axônio?",
          a: "A cinesina anda para a ponta + e a dineína para a ponta −. No axônio, as pontas + ficam no terminal: a cinesina faz o transporte anterógrado, rumo ao terminal, e a dineína o retrógrado, de volta ao corpo celular.",
          sources: toSourceRefs([S.jcMotoras, S.albMotores, S.albTransporte]),
        },
        {
          q: "**Fixação.** Cite os principais filamentos intermediários e o tipo de célula de cada um.",
          a: "Queratinas nas células epiteliais; vimentina nas de origem mesenquimal, como fibroblastos e macrófagos; desmina no músculo; GFAP nos astrócitos e nas células de Schwann; neurofilamentos nos neurônios; laminas A, B e C na lâmina nuclear.",
          sources: toSourceRefs([S.jcIntermediarios, S.albQueratinas]),
        },
        {
          q: "**Compreensão.** Explique a instabilidade dinâmica dos microtúbulos.",
          a: "A tubulina entra com GTP, que logo é hidrolisado. Enquanto a ponta cresce depressa, há uma capa de tubulina com GTP, que mantém os protofilamentos retos e presos. Se a capa some, os protofilamentos com GDP se curvam e se soltam e o microtúbulo encolhe rápido (catástrofe); se a capa volta, ele torna a crescer (resgate).",
          sources: toSourceRefs([S.albInstabilidade, S.albMicrotubulo]),
        },
        {
          q: "**Compreensão.** Por que o filamento intermediário não tem polaridade, ao contrário da actina e do microtúbulo?",
          a: "Porque, na montagem, dois dímeros se juntam em sentidos opostos para formar o tetrâmero: as duas pontas do tetrâmero ficam iguais, e o filamento de oito tetrâmeros não tem extremidade + nem −. Actina e tubulina se enfileiram sempre na mesma orientação.",
          sources: toSourceRefs([S.albIfEstrutura, S.albSubunidades]),
        },
        {
          q: "**Compreensão.** Como o deslizamento entre os pares de microtúbulos vira a curvatura do cílio?",
          a: "Os braços de dineína de um par andam sobre o par vizinho e tenderiam a fazê-los deslizar. Como a nexina e os raios mantêm os pares presos, eles não escorregam livremente, e o deslizamento contido se transforma em dobra do axonema.",
          sources: toSourceRefs([S.jcBatimento, S.albKartagener]),
        },
        {
          q: "**Compreensão.** Qual é o papel do Ca²⁺, da troponina e da tropomiosina no início da contração do músculo esquelético?",
          a: "Em repouso, a tropomiosina cobre os sítios da actina onde a miosina se liga. O estímulo faz o retículo sarcoplasmático liberar Ca²⁺, que se liga à troponina C; a troponina I se solta da actina, a tropomiosina se desloca, e as cabeças de miosina passam a se ligar à actina.",
          sources: toSourceRefs([S.jcCalcio, S.albTroponina]),
        },
        {
          q: "**Aplicação.** A colchicina desmonta os microtúbulos e o taxol os estabiliza. Por que os dois param a divisão celular?",
          a: "Porque o fuso mitótico depende de microtúbulos que crescem e encolhem para capturar e separar os cromossomos. Sem microtúbulos (colchicina) ou com microtúbulos congelados e sem tubulina livre (taxol), o fuso não funciona e a mitose para na metáfase.",
          sources: toSourceRefs([S.jcColchicina, S.jcCentriolos, S.albFarmacos]),
        },
        {
          q: "**Aplicação.** Uma paciente em quimioterapia com paclitaxel perde cabelo e tem queda de leucócitos. Por quê?",
          a: "O paclitaxel atinge as células que se dividem muito, porque elas dependem do fuso. Além das tumorais, isso inclui as da medula óssea, que fazem os leucócitos, e as do folículo piloso, que fazem o cabelo.",
          sources: toSourceRefs([S.albFarmacos]),
        },
        {
          q: "**Aplicação.** Um homem tem bronquites e sinusites desde a infância, é estéril e tem o coração do lado direito. Qual é a hipótese e o que está alterado?",
          a: "Síndrome de Kartagener (discinesia ciliar primária). Faltam os braços de dineína do axonema: os cílios respiratórios não limpam o muco, o espermatozoide não nada e, no embrião, a falta do fluxo ciliar inverte a posição dos órgãos.",
          sources: toSourceRefs([S.jcKartagener, S.albKartagener]),
        },
        {
          q: "**Aplicação.** Um patologista encontra um tumor pouco diferenciado que se marca com anticorpo antiqueratina. O que isso indica?",
          a: "Que o tumor é de origem epitelial, um carcinoma, porque as queratinas são os filamentos intermediários das células epiteliais e a célula tumoral costuma manter o filamento do tecido de origem.",
          sources: toSourceRefs([S.jcMovimentos, S.albQueratinas]),
        },
        {
          q: "**Integração.** Por que o corpo enrijece depois da morte?",
          a: "Porque o ATP acaba. É o ATP que solta a cabeça da miosina da actina; sem ele, as cabeças ficam presas no estado de rigor, todos os músculos travam e o corpo fica rígido, o rigor mortis.",
          sources: toSourceRefs([S.albCicloMiosina]),
        },
        {
          q: "**Integração.** Compare a regulação da contração no músculo esquelético e no músculo liso.",
          a: "Nos dois, o Ca²⁺ dispara o deslizamento da actina sobre a miosina. No esquelético, o Ca²⁺ vem do retículo sarcoplasmático e age na troponina, que afasta a tropomiosina; a contração é rápida. No liso não há troponina: o Ca²⁺ entra pela membrana, liga-se à calmodulina e ativa a cinase da cadeia leve, que fosforila a miosina; a contração é lenta, e os corpos densos fazem o papel das linhas Z.",
          sources: toSourceRefs([S.jcCalcio, S.jcLiso, S.albTroponina]),
        },
      ],
    },
  ],
};
