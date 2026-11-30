import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";
import { corpo3d } from "./util";

/**
 * Aula: a irrigação do ombro, da escápula e do braço.
 *
 * Escrita como uma explicação, e não como uma lista de pontos: uma ideia
 * central (uma artéria, três nomes), as regras que organizam o resto
 * (1-2-3 da axilar), o porquê clínico (o anel da escápula) e o padrão que
 * liga a aula aos nervos (cada nervo com a sua artéria). Cada trecho
 * termina com as páginas do Moore de onde saiu; nenhuma afirmação sem
 * fonte. Os nomes de nervos e músculos levam às fichas e ao atlas.
 */

const moore = (chapter: string, section: string, page: number, locator?: string): Provenance => ({
  book: "moore-anatomia-clinica",
  chapter,
  section,
  page,
  ...(locator ? { locator } : {}),
});

const SRC = {
  raizPescoco: moore("9", "Raiz do pescoço — Artérias na raiz do pescoço", 1359),
  axilar: moore("3", "Axila — Artéria axilar", 287, "Figura 3.41"),
  quadro37: moore("3", "Axila — Artéria axilar", 288, "Quadro 3.7"),
  quadro37b: moore("3", "Axila — Artéria axilar", 289, "Quadro 3.7 e texto"),
  veiaAxilar: moore("3", "Axila — Veia axilar", 289),
  quadro38: moore("3", "Axila — Plexo braquial", 294, "Quadro 3.8, N. supraescapular"),
  periescapular: moore("3", "Anatomia clínica: Axila — Anastomoses arteriais periescapulares", 298),
  fraturaUmero: moore("3", "Anatomia clínica: Ossos do membro superior — Fraturas do úmero", 245),
  axilarDeltoide: moore("3", "Anatomia clínica: Regiões peitoral, escapular e deltóidea — Lesão do nervo axilar", 283),
  braquial: moore("3", "Braço — Artéria braquial", 308, "Figura 3.53"),
  ramosBraquial: moore("3", "Braço — Artéria braquial", 309),
  hemostasia: moore("3", "Anatomia clínica: Braço — Interrupção do fluxo sanguíneo na artéria braquial", 315),
  volkmann: moore("3", "Anatomia clínica: Braço — Interrupção do fluxo sanguíneo na artéria braquial", 316),
} as const;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

export const irrigacaoMs: Lesson = {
  areaId: "anatomia",
  axisId: "irrigacao-ms",
  lead: "Uma artéria que muda de nome três vezes: subclávia, axilar e braquial. Os marcos, a regra do 1-2-3, o anel da escápula e o nervo que anda com cada artéria.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "anatomia-plexo-braquial-nervos-ms",
      why: "Os nervos que andam com essas artérias",
    },
    {
      kind: "topico",
      slug: "anatomia-articulacoes-ms",
      why: "A articulação do ombro que as circunflexas irrigam",
    },
    {
      kind: "topico",
      slug: "anatomia-miologia-ms",
      why: "Os músculos de cada compartimento do braço",
    },
  ],
  sources: SRC,
  blocks: [
    // ------------------------------------------------------------ a ideia
    { type: "secao", title: "1. Uma artéria, três nomes" },
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "A irrigação do ombro e do braço é **uma artéria só**, que muda de nome ao cruzar dois marcos: **subclávia → axilar → braquial**. Guarde os marcos e quantos ramos saem em cada trecho; o resto se encaixa.",
    },
    {
      type: "tabela",
      head: ["Nome", "Começa", "Termina"],
      rows: [
        [
          "Subclávia",
          "À direita, no **tronco braquiocefálico**; à esquerda, no **arco da aorta**",
          "Margem lateral da **costela I**",
        ],
        [
          "Axilar",
          "Margem lateral da costela I",
          "Margem inferior do [redondo maior](musculo:redondo-maior)",
        ],
        [
          "Braquial",
          "Margem inferior do redondo maior",
          "Fossa cubital, diante do colo do rádio, onde se divide em **radial** e **ulnar**",
        ],
      ],
    },
    {
      type: "texto",
      text: "O que muda o nome é um **marco do corpo**, não a artéria. A veia segue a mesma regra no sentido contrário: a veia axilar se forma na margem inferior do redondo maior (da veia braquial com a basílica) e vira veia subclávia na margem lateral da costela I.",
    },
    fontes(SRC.raizPescoco, SRC.axilar, SRC.braquial, SRC.veiaAxilar),

    // ------------------------------------------------------------ a axilar
    { type: "secao", title: "2. A axilar: a regra do 1-2-3" },
    {
      type: "texto",
      text: "O [peitoral menor](musculo:peitoral-menor) passa na frente da axilar e a divide em três partes — e **o número da parte é o número de ramos** que ela dá. Seis ao todo.",
    },
    {
      type: "tabela",
      head: ["Parte", "Onde fica", "Ramos", "O que irrigam"],
      rows: [
        [
          "1ª",
          "Da margem lateral da costela I à margem medial do peitoral menor, dentro da bainha axilar",
          "**1** — torácica superior",
          "[Subclávio](musculo:subclavio), 1º e 2º espaços intercostais, parte superior do [serrátil anterior](musculo:serratil-anterior) e peitorais por cima",
        ],
        [
          "2ª",
          "Posterior ao peitoral menor",
          "**2** — toracoacromial e torácica lateral",
          "Toracoacromial: abre-se em quatro (peitoral, deltóideo, acromial e clavicular). Torácica lateral: peitorais, serrátil anterior, intercostais, linfonodos axilares e **face lateral da mama**",
        ],
        [
          "3ª",
          "Da margem lateral do peitoral menor à margem inferior do redondo maior",
          "**3** — subescapular, circunflexa anterior e circunflexa posterior do úmero",
          "Subescapular: escápula e [latíssimo do dorso](musculo:latissimo-do-dorso). Circunflexas: o ombro, em volta do colo cirúrgico",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "Para lembrar",
      text: "**1 ramo na 1ª parte, 2 na 2ª, 3 na 3ª.** A toracoacromial é um tronco curto que perfura a membrana costocoracoide e logo se abre em quatro: peitoral, deltóideo, acromial e clavicular.",
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Pegadinha",
      text: "A **subescapular** é o ramo de **maior diâmetro** da axilar — e um dos mais curtos: depois de 2 a 3 cm se divide em **circunflexa da escápula** e **toracodorsal**.",
    },
    corpo3d(["peitoral-menor", "peitoral-maior", "serratil-anterior", "subclavio"]),
    fontes(SRC.axilar, SRC.quadro37, SRC.quadro37b),

    // ------------------------------------------------------------ a escápula
    { type: "secao", title: "3. A escápula: o anel de anastomoses" },
    {
      type: "texto",
      text: "A escápula recebe sangue de **duas origens**: da subclávia, por cima, e da axilar, por baixo. As duas se encontram nela — e esse encontro é o que dá ao ombro um caminho alternativo.",
    },
    {
      type: "tabela",
      head: ["Artéria", "De onde vem", "Caminho"],
      rows: [
        [
          "Supraescapular",
          "Tronco tireocervical, da **subclávia** (às vezes direto da subclávia)",
          "Passa **sobre** o ligamento transverso da escápula até a fossa supraespinal; contorna a espinha da escápula, sob o acrômio, até a fossa infraespinal",
        ],
        [
          "Circunflexa da escápula",
          "Subescapular, da **axilar** (3ª parte)",
          "Contorna a margem lateral da escápula e entra na fossa infraespinal, onde **se anastomosa com a supraescapular**",
        ],
        [
          "Toracodorsal",
          "Subescapular, da axilar",
          "Desce com o [nervo toracodorsal](nervo:toracodorsal) até o [latíssimo do dorso](musculo:latissimo-do-dorso) e também entra na rede",
        ],
      ],
    },
    {
      type: "texto",
      text: "A **dorsal da escápula** e as **intercostais** completam a rede, nas faces anterior e posterior da escápula.",
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "Artéria por cima, nervo por baixo",
      text: "A **artéria** supraescapular passa **sobre** o ligamento transverso da escápula; o [nervo supraescapular](nervo:supraescapular) passa **sob** ele, pela incisura da escápula.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Por que importa: o desvio",
      text: "Se for preciso ligar a axilar **entre a costela I e a subescapular**, o fluxo na subescapular se **inverte**: o sangue vem da subclávia, passa pelo anel da escápula e chega à **3ª parte** da axilar. Na oclusão lenta há tempo para a circulação colateral se formar; na súbita, em geral, não.",
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "A ordem importa",
      text: "O desvio só funciona com a obstrução **acima** da subescapular. Uma ligadura **entre a subescapular e a braquial profunda** interrompe a irrigação do braço: ali a circulação colateral é inadequada.",
    },
    fontes(SRC.quadro37, SRC.quadro37b, SRC.quadro38, SRC.periescapular),

    // ------------------------------------------------------------ o ombro
    { type: "secao", title: "4. O ombro: as circunflexas do úmero" },
    {
      type: "tabela",
      head: ["Artéria", "Tamanho", "Caminho", "Irriga"],
      rows: [
        [
          "Circunflexa posterior do úmero",
          "A maior",
          "Atravessa o **espaço quadrangular** com o [nervo axilar](nervo:axilar)",
          "Articulação do ombro, [deltoide](musculo:deltoide), [redondo maior](musculo:redondo-maior), [redondo menor](musculo:redondo-menor) e cabeça longa do [tríceps braquial](musculo:triceps-braquial)",
        ],
        [
          "Circunflexa anterior do úmero",
          "A menor",
          "Segue lateralmente, profunda ao [coracobraquial](musculo:coracobraquial) e ao [bíceps braquial](musculo:biceps-braquial)",
          "Dá um ramo ascendente que supre o ombro",
        ],
      ],
    },
    {
      type: "texto",
      text: "As duas **circundam o colo cirúrgico do úmero** e se anastomosam entre si, lateralmente.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Colo cirúrgico",
      text: "É onde acontece a maioria das fraturas da extremidade proximal do úmero, e é o ponto em que o úmero toca o **nervo axilar**, que corre transversalmente sob o deltoide nesse nível. As circunflexas circundam o mesmo colo, e a posterior acompanha o nervo pelo espaço quadrangular.",
    },
    corpo3d(["deltoide", "redondo-menor", "redondo-maior", "triceps-braquial"]),
    fontes(SRC.quadro37b, SRC.fraturaUmero, SRC.axilarDeltoide),

    // ------------------------------------------------------------ o braço
    { type: "secao", title: "5. O braço: a braquial e seus ramos" },
    {
      type: "texto",
      text: "A braquial é superficial e palpável em todo o trajeto. Começa medial ao úmero — o pulso se sente no sulco bicipital medial — e desce anterior ao [tríceps braquial](musculo:triceps-braquial) e ao [braquial](musculo:braquial). O [nervo mediano](nervo:mediano) a acompanha e cruza anteriormente a ela.",
    },
    {
      type: "tabela",
      head: ["Ramo", "Onde sai", "Para onde vai"],
      rows: [
        [
          "Braquial profunda",
          "Perto da origem: é o **maior** ramo e o **mais alto**",
          "Com o [nervo radial](nervo:radial), no sulco do nervo radial; irriga o compartimento posterior e termina nas colaterais média e radial",
        ],
        [
          "Nutrícia do úmero",
          "Meio do braço",
          "Entra no canal nutrício, na face anteromedial do úmero",
        ],
        [
          "Colateral ulnar superior",
          "Perto do meio do braço",
          "Com o [nervo ulnar](nervo:ulnar), posterior ao epicôndilo medial; anastomosa-se com a recorrente ulnar posterior",
        ],
        [
          "Colateral ulnar inferior",
          "Cerca de 5 cm acima da prega do cotovelo",
          "Anterior ao epicôndilo medial; anastomosa-se com a recorrente ulnar anterior",
        ],
      ],
    },
    {
      type: "texto",
      text: "As colaterais, com os ramos recorrentes da radial, da ulnar e da interóssea, formam as **anastomoses periarticulares do cotovelo** — outro anel, agora embaixo.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Por que importa",
      text: "Para conter uma hemorragia, comprime-se a braquial **medialmente ao úmero, perto do meio do braço**. Ela pode ser clampeada **distalmente à braquial profunda** sem dano, porque as anastomoses do cotovelo mantêm a radial e a ulnar. Já a oclusão súbita completa é emergência: a isquemia paralisa os músculos em horas e pode deixar a **contratura isquêmica de Volkmann**.",
    },
    {
      type: "destaque",
      tone: "prova",
      title: "No dia a dia",
      text: "Medir a pressão arterial é ocluir e soltar a braquial: a braçadeira no braço, sobre a artéria, e o estetoscópio na fossa cubital.",
    },
    fontes(SRC.braquial, SRC.ramosBraquial, SRC.hemostasia, SRC.volkmann),

    // ------------------------------------------------------------ o padrão
    { type: "secao", title: "6. O padrão: cada nervo tem uma artéria companheira" },
    {
      type: "texto",
      text: "Este é o fio que liga a aula aos nervos. Quase todo nervo importante do braço anda com uma artéria — e o lugar onde andam juntos é o lugar onde se lesam juntos.",
    },
    {
      type: "tabela",
      head: ["Nervo", "Artéria companheira", "Onde andam juntos"],
      rows: [
        ["[Axilar](nervo:axilar)", "Circunflexa posterior do úmero", "Espaço quadrangular"],
        ["[Radial](nervo:radial)", "Braquial profunda", "Sulco do nervo radial, na diáfise do úmero"],
        ["[Ulnar](nervo:ulnar)", "Colateral ulnar superior", "Até atrás do epicôndilo medial"],
        ["[Toracodorsal](nervo:toracodorsal)", "Toracodorsal", "Até o latíssimo do dorso"],
        ["[Mediano](nervo:mediano)", "A própria braquial", "No braço, cruzando anteriormente a ela"],
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Como pensar na prova",
      text: "Diante de uma fratura, pergunte: **que nervo toca o osso ali, e que artéria anda com ele?** O Moore lista os pontos de contato: colo cirúrgico → **axilar**; sulco do nervo radial → **radial**; epicôndilo medial → **ulnar**.",
    },
    fontes(SRC.quadro37b, SRC.ramosBraquial, SRC.braquial, SRC.fraturaUmero),

    // ------------------------------------------------------------ o caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "ARTÉRIA ÚNICA: subclávia → axilar → braquial → radial + ulnar",
        "  marcos: costela I (margem lateral) | redondo maior (margem inferior) | fossa cubital",
        "",
        "AXILAR (o peitoral menor divide): 1-2-3",
        "  1ª: torácica superior",
        "  2ª: toracoacromial + torácica lateral",
        "  3ª: subescapular + circunflexas anterior e posterior do úmero",
        "",
        "ESCÁPULA: anel de anastomoses",
        "  supraescapular (subclávia) + circunflexa da escápula (axilar)",
        "  + toracodorsal + dorsal da escápula + intercostais",
        "  artéria SOBRE o lig. transverso; nervo SOB ele",
        "  o desvio só funciona com a obstrução ACIMA da subescapular",
        "",
        "OMBRO: circunflexas do úmero em volta do colo cirúrgico",
        "  posterior (maior) + n. axilar → espaço quadrangular",
        "",
        "BRAÇO: braquial (+ n. mediano, que a cruza)",
        "  braquial profunda + n. radial (sulco radial)",
        "  colateral ulnar superior + n. ulnar",
        "  colateral ulnar inferior → anastomoses do cotovelo",
      ],
    },

    // ------------------------------------------------------------ teste-se
    { type: "secao", title: "Teste-se, sem consultar" },
    {
      type: "perguntas",
      items: [
        {
          q: "O que divide a **artéria axilar** em três partes, e quantos ramos tem cada uma?",
          a: "O **peitoral menor**. A 1ª parte tem **1** ramo (torácica superior); a 2ª, **2** (toracoacromial e torácica lateral); a 3ª, **3** (subescapular e as circunflexas anterior e posterior do úmero).",
          sources: toSourceRefs([SRC.axilar]),
        },
        {
          q: "Quais duas artérias se anastomosam na **fossa infraespinal**, e de que artéria-mãe vem cada uma?",
          a: "A **supraescapular**, do tronco tireocervical (**subclávia**), e a **circunflexa da escápula**, da subescapular (**axilar**).",
          sources: toSourceRefs([SRC.quadro37, SRC.quadro37b]),
        },
        {
          q: "Que artéria acompanha o **nervo radial**, e o que ela irriga?",
          a: "A **braquial profunda**, no sulco do nervo radial. Irriga o **compartimento posterior do braço** e participa das anastomoses do cotovelo.",
          sources: toSourceRefs([SRC.quadro37b, SRC.ramosBraquial]),
        },
        {
          q: "Na fratura do **colo cirúrgico do úmero**, que nervo corre risco — e que artéria passa com ele pelo espaço quadrangular?",
          a: "O **nervo axilar**. A **circunflexa posterior do úmero** atravessa o espaço quadrangular com ele, e as duas circunflexas circundam o colo cirúrgico.",
          sources: toSourceRefs([SRC.fraturaUmero, SRC.quadro37b]),
        },
        {
          q: "A axilar foi ligada **entre a subescapular e a braquial profunda**. O braço continua irrigado?",
          a: "**Não.** O anel da escápula só desvia o sangue quando a obstrução fica entre a costela I e a subescapular; abaixo dela, a circulação colateral é inadequada e a irrigação do braço se interrompe.",
          sources: toSourceRefs([SRC.periescapular]),
        },
        {
          q: "**Artéria e nervo supraescapulares:** quem passa por cima e quem passa por baixo do ligamento transverso da escápula?",
          a: "A **artéria** passa **sobre** o ligamento; o **nervo** passa **sob** ele, pela incisura da escápula.",
          sources: toSourceRefs([SRC.quadro37b, SRC.quadro38]),
        },
        {
          q: "Onde se comprime a **artéria braquial** numa hemorragia, e por que ela pode ser clampeada abaixo da braquial profunda?",
          a: "**Medialmente ao úmero, perto do meio do braço.** Abaixo da braquial profunda, as **anastomoses periarticulares do cotovelo** mantêm o sangue chegando à radial e à ulnar.",
          sources: toSourceRefs([SRC.hemostasia]),
        },
      ],
    },
  ],
};
