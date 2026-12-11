import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock, TopicFigure } from "@/lib/domain/topic-types";
import { corpo3d } from "./util";

/**
 * Aula: referenciais anatômicos — a língua da anatomia.
 *
 * Tudo sai do capítulo 1 do Moore (Visão geral e conceitos básicos: a
 * terminologia, as variações e as técnicas de imagem), reescrito com
 * palavras próprias e com a página do PDF da biblioteca em cada trecho. A
 * ideia central é uma só: todo termo é medido a partir de uma posição fixa
 * e de quatro planos; quem desenha os planos deduz o resto. Correlações só
 * entram quando a própria página do Moore as traz; o que liga a outras
 * matérias sem fonte aqui vira apenas ligação para o tópico vizinho.
 *
 * As imagens não acrescentam fato: são os renders do atlas 3D (Z-Anatomy,
 * CC BY-SA 4.0) do baralho de referenciais, os esquemas próprios
 * (components/topics/esquemas) e o corpo 3D. As figuras do Moore ficam só
 * apontadas — número da figura e página, nas fontes de cada seção.
 */

const moore = (section: string, page: number, locator?: string): Provenance => ({
  book: "moore-anatomia-clinica",
  chapter: "1",
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const REFERENCIAIS_SRC = {
  regional: moore("Abordagens para o estudo da anatomia — Anatomia regional", 33),
  clinica: moore("Abordagens para o estudo da anatomia — Anatomia clínica", 36),
  terminologia: moore("Terminologia anatômica — Estrutura dos termos", 36),
  posicao: moore("Terminologia anatômica — Posição anatômica", 37, "Figura 1.2"),
  planos: moore("Terminologia anatômica — Planos anatômicos", 37, "Figuras 1.2 e 1.3"),
  relacaoSupInf: moore("Terminologia anatômica — Termos de relação e comparação", 38, "Figura 1.4"),
  relacaoAntPost: moore(
    "Terminologia anatômica — Termos de relação e comparação",
    39,
    "Figura 1.4",
  ),
  relacaoDorso: moore("Terminologia anatômica — Termos de relação e comparação", 40),
  lateralidade: moore("Terminologia anatômica — Termos de lateralidade", 40),
  movimentos: moore("Terminologia anatômica — Termos de movimento", 40, "Figura 1.5"),
  polegar: moore("Terminologia anatômica — Termos de movimento", 42, "Figura 1.5F"),
  movimentosEspeciais: moore("Terminologia anatômica — Termos de movimento", 43, "Figura 1.5"),
  variacoes: moore("Variações anatômicas", 43),
  radiografia: moore("Técnicas de imagem — Radiografia simples", 116),
  tomografia: moore("Técnicas de imagem — Radiografia simples e Tomografia computadorizada", 119),
  ultrassom: moore("Técnicas de imagem — Ultrassonografia", 120),
  ressonancia: moore("Técnicas de imagem — Ressonância magnética", 121),
} as const;

const S = REFERENCIAIS_SRC;

/** O crédito dos renders do atlas 3D. */
const Z_ANATOMY = {
  author: "Z-Anatomy (Gauthier Kervyn e colaboradores, sobre a BodyParts3D)",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

/** Uma foto do atlas 3D do baralho de referenciais (tools/render-referenciais.mjs). */
const ref = (name: string, caption: string): TopicFigure => ({
  src: `/api/flashcards/figuras/anat3d-ref-${name}.jpg`,
  width: 1000,
  height: 1000,
  caption,
  credit: Z_ANATOMY,
});

const figuras = (...items: TopicFigure[]): SummaryBlock => ({ type: "figuras", items });

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

export const anatomiaReferenciais: Lesson = {
  areaId: "anatomia",
  axisId: "referenciais",
  lead: "Uma posição fixa, quatro planos e pares de termos opostos: a régua com que se descreve qualquer estrutura, lesão, movimento ou imagem — com o paciente de pé, deitado ou dentro do tomógrafo.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "anatomia-osteologia-geral",
      why: "Os ossos, descritos com estes termos",
    },
    {
      kind: "topico",
      slug: "anatomia-artrologia-geral",
      why: "As articulações onde os movimentos acontecem",
    },
    {
      kind: "topico",
      slug: "anatomia-coluna",
      why: "Flexão, extensão, flexão lateral e rotação na coluna",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "A anatomia descreve tudo **em relação a uma posição de referência** e a **quatro planos imaginários**. Quem desenha a posição anatômica e os planos consegue deduzir qualquer termo de relação (medial, distal, profundo…) e de movimento (flexão, abdução, rotação…) — não precisa decorar lista.",
    },
    {
      type: "numeros",
      items: [
        { value: "1", label: "posição de referência, a anatômica" },
        { value: "4", label: "planos: mediano, sagital, frontal e transverso" },
        { value: "3", label: "tipos de corte: longitudinal, transverso e oblíquo" },
        {
          value: "2",
          label: "incidências perpendiculares, no mínimo, para localizar uma lesão no RX",
        },
      ],
    },

    // ------------------------------------------------------------ 1. a língua
    { type: "secao", title: "1. Por que uma terminologia própria" },
    {
      type: "texto",
      text: "Entre profissionais de saúde, a descrição precisa ser **única**: a mesma frase tem de significar a mesma coisa para qualquer leitor, em qualquer país. Por isso existe a **Terminologia Anatômica** internacional, com o termo latino e o equivalente em português (*musculus deltoideus* → músculo deltoide); no Brasil, a tradução é da Sociedade Brasileira de Anatomia. O médico também precisa conhecer os nomes populares que o paciente usa para contar a queixa — e saber traduzir de volta ao explicar o problema.",
    },
    {
      type: "texto",
      text: "**Epônimos** (nomes de pessoas: ângulo de Louis, trompa de Eustáquio) não seguem padrão internacional, nada dizem sobre o tipo ou o lugar da estrutura e muitas vezes homenageiam a pessoa errada. Aparecem entre parênteses porque continuam no dia a dia da clínica: **ângulo do esterno** (de Louis), **tuba auditiva** (de Eustáquio).",
    },
    {
      type: "tabela",
      caption: "O nome já conta algo da estrutura",
      head: ["O nome descreve…", "Exemplo", "Por quê"],
      rows: [
        [
          "a **forma**",
          "[deltoide](musculo:deltoide), [piriforme](musculo:piriforme)",
          "triangular como a letra delta (o sufixo *-oide* = semelhante a); em forma de pera",
        ],
        [
          "o **número de cabeças**",
          "[bíceps braquial](musculo:biceps-braquial), [tríceps braquial](musculo:triceps-braquial)",
          "duas cabeças; três cabeças",
        ],
        ["a **localização**", "[temporal](musculo:temporal)", "fica na região temporal do crânio"],
        [
          "a **ação**",
          "[levantador da escápula](musculo:levantador-da-escapula)",
          "eleva a escápula",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "O raciocínio clínico é invertido",
      text: 'A anatomia descritiva diz "este músculo faz X" e "este nervo inerva aquela pele". A clínica pergunta ao contrário: **o que o paciente perde se o músculo não funciona?** e **dormência nesta área aponta lesão de qual nervo?** Estudar já nessa direção é estudar para a prova e para o plantão.',
    },
    fontes(S.terminologia, S.clinica),

    // ------------------------------------------------------------ 2. a posição
    { type: "secao", title: "2. A posição anatômica", espacial: true },
    {
      type: "ficha",
      rows: [
        { label: "Corpo", text: "de pé, ereto" },
        {
          label: "Cabeça e olhos",
          text: "voltados para a frente; os **dedos dos pés** também apontam para a frente",
        },
        {
          label: "Membros superiores",
          text: "ao lado do tronco, com as **palmas voltadas anteriormente**",
        },
        { label: "Membros inferiores", text: "próximos um do outro, com os **pés paralelos**" },
      ],
    },
    {
      type: "esquema",
      spec: { kind: "posicao" },
      caption:
        "A posição anatômica, ponto de partida de todos os termos (no Moore, Figura 1.2, p. 37).",
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "A regra de ouro",
      text: "Todo termo de relação é usado **como se** o corpo estivesse na posição anatômica — com o paciente em **decúbito dorsal** (de costas), **ventral** (de barriga para baixo) ou **lateral**. O examinador reposiciona o corpo na cabeça, não na maca.",
    },
    {
      type: "texto",
      text: "Uma exceção assumida: de pé, a **gravidade puxa as vísceras para baixo**. Como quase todo exame é feito com o paciente deitado, a posição de um órgão costuma ser descrita em decúbito dorsal — e isso é dito expressamente no laudo ou na descrição.",
    },
    fontes(S.posicao),

    // ------------------------------------------------------------ 3. planos e cortes
    { type: "secao", title: "3. Os quatro planos e os cortes", espacial: true },
    {
      type: "tabela",
      head: ["Plano", "Orientação", "Separa", "Detalhe que cai"],
      rows: [
        [
          "**Mediano** (sagital mediano)",
          "vertical, anteroposterior, pela linha média da cabeça, do pescoço e do tronco",
          "metades **direita e esquerda**",
          '"linha mediana" é onde ele toca a pele — não é sinônimo do plano',
        ],
        [
          "**Sagitais**",
          "verticais, **paralelos** ao mediano",
          "partes direita e esquerda, desiguais",
          '"parassagital" é redundante; perto do mediano, diz-se **paramediano**',
        ],
        [
          "**Frontais** (coronais)",
          "verticais, em ângulo reto com o mediano",
          "partes **anterior e posterior**",
          "na imagem: cortes coronais",
        ],
        [
          "**Transversos**",
          "horizontais, em ângulo reto com o mediano e o frontal",
          "partes **superior e inferior**",
          "na radiologia: **transaxiais**, ou simplesmente **axiais**",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "planos" },
      caption: "Os quatro planos e o par que cada um separa (no Moore, Figuras 1.2 e 1.3, p. 37).",
    },
    figuras(
      ref("plano-mediano", "Plano mediano: separa as metades direita e esquerda"),
      ref("plano-sagital", "Um plano sagital, paralelo ao mediano, pelo membro inferior esquerdo"),
      ref("plano-frontal", "Plano frontal: separa as partes anterior e posterior"),
      ref(
        "plano-transverso",
        "Um plano transverso, perto do umbigo: separa as partes superior e inferior",
      ),
    ),
    {
      type: "texto",
      text: 'Há infinitos planos sagitais, frontais e transversos; para dizer **qual**, usa-se um ponto de referência visível, palpável ou um nível vertebral — "plano transverso que passa pelo umbigo". Cortes frontais e transversos bem alinhados são simétricos e permitem comparar o lado direito com o esquerdo.',
    },
    {
      type: "tabela",
      caption: "Os cortes: o que manda é o eixo da parte, não o do corpo",
      head: ["Corte", "Definição", "Exemplo"],
      rows: [
        [
          "**Longitudinal**",
          "ao longo do eixo maior do corpo ou da parte, qualquer que seja a posição do corpo",
          "mediano, sagitais e frontais são os longitudinais-padrão, mas há 180° de possibilidades",
        ],
        [
          "**Transverso**",
          '"fatia" perpendicular ao eixo maior do corpo ou da parte',
          "como o eixo do **pé** é horizontal, o corte transverso do pé está no **plano frontal**",
        ],
        [
          "**Oblíquo**",
          "fora dos planos anatômicos",
          "muitas imagens e peças são, na prática, levemente oblíquas",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "corte" },
      caption:
        "O corte se mede pelo eixo **da parte**: no pé, o corte transverso fica no plano frontal.",
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Como a prova cobra",
      text: '"Que plano separa…?" se resolve pelo par que ele divide: **mediano/sagital → direita × esquerda**; **frontal → anterior × posterior**; **transverso → superior × inferior**. E "corte transverso" de um membro ou do pé se mede pelo eixo **daquela parte**.',
    },
    { type: "ligacao", link: { kind: "ferramenta", tool: "anatomia-3d", ref: "planos" } },
    fontes(S.planos),

    // ------------------------------------------------------------ 4. relação
    { type: "secao", title: "4. Termos de relação, comparação e lateralidade", espacial: true },
    {
      type: "tabela",
      caption: "Pares opostos que dependem da posição anatômica",
      head: ["Termo", "Significa", "Oposto", "Exemplo"],
      rows: [
        [
          "**Superior**",
          "mais perto do vértice (o alto do crânio)",
          "**inferior**: mais perto da planta do pé",
          "—",
        ],
        [
          "**Cranial**",
          "em direção à cabeça (termo de direção)",
          '**caudal**: em direção aos pés ou à "cauda" (o cóccix)',
          "—",
        ],
        [
          "**Anterior** (ventral)",
          "na frente do corpo",
          "**posterior** (dorsal): mais perto do dorso",
          "o esterno é anterior ao coração",
        ],
        [
          "**Medial**",
          "mais perto do plano mediano",
          "**lateral**: mais longe dele",
          "o dedo mínimo é medial; o polegar é lateral",
        ],
        [
          "**Rostral**",
          "no encéfalo, em direção à parte anterior da cabeça",
          "—",
          "o lobo frontal é rostral ao cerebelo",
        ],
      ],
    },
    {
      type: "esquema",
      spec: {
        kind: "termos",
        pares: ["superior-inferior", "medial-lateral", "proximal-distal", "anterior-posterior"],
      },
      caption:
        "Os pares opostos, sempre lidos na posição anatômica (no Moore, Figura 1.4, pp. 38–39).",
    },
    {
      type: "texto",
      text: '**Dorso** confunde porque pode ser a face **superior** (dorso da língua, do nariz, do pé) ou a **posterior** (dorso da mão). O truque do Moore: imagine um urso, que anda apoiado nas palmas e nas plantas — tudo o que fica "de costas para o chão" é dorso. O oposto do dorso do pé é a **planta**; as faces correspondentes são **dorsal**, **palmar** (mão) e **plantar** (pé). Os termos se combinam: **inferomedial** = mais perto dos pés e do plano mediano (a parte anterior das costelas desce em sentido inferomedial); **superolateral** = mais perto da cabeça e mais longe do plano mediano.',
    },
    {
      type: "tabela",
      caption: "Termos que não dependem da posição anatômica",
      head: ["Par", "Referência", "Uso"],
      rows: [
        [
          "**Superficial · intermédio · profundo**",
          "a superfície do corpo",
          "a profundidade de uma estrutura ou ferida em relação à pele ou a outra estrutura",
        ],
        ["**Externo · interno**", "o centro de um órgão ou cavidade", "vale em qualquer direção"],
        [
          "**Proximal · distal**",
          "a raiz do membro ou o início de uma estrutura linear",
          "o punho é distal ao cotovelo — esteja o braço erguido ou não",
        ],
      ],
    },
    {
      type: "texto",
      text: "No corpo 3D, acenda cada osso e use os pares acima para dizer onde ele está em relação aos vizinhos.",
    },
    corpo3d(["esterno", "clavicula", "umero", "radio", "ulna", "femur", "tibia", "fibula"]),
    {
      type: "ficha",
      rows: [
        { label: "Bilateral", text: "estrutura par, com elemento direito e esquerdo (os rins)" },
        { label: "Unilateral", text: "existe de um lado só (o baço)" },
        {
          label: "Ipsilateral",
          text: "do **mesmo lado** de outra estrutura (polegar direito e hálux direito)",
        },
        { label: "Contralateral", text: "do **lado oposto** (mão direita em relação à esquerda)" },
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Hábito de segurança",
      text: "Nomear **direito ou esquerdo** em toda estrutura bilateral é um hábito que se cria desde o primeiro período: o lado errado no prontuário vira o lado errado no procedimento.",
    },
    fontes(S.relacaoSupInf, S.relacaoAntPost, S.relacaoDorso, S.lateralidade),

    // ------------------------------------------------------------ 5. movimentos
    { type: "secao", title: "5. Os movimentos: plano, eixo e exceções", espacial: true },
    {
      type: "texto",
      text: "Quase todo movimento é definido a partir da posição anatômica e acontece **num plano**, em torno de um **eixo perpendicular a ele**. A maioria ocorre em articulações, mas estruturas sem articulação também se movem: língua, lábios, pálpebras e o osso hioide. Vale estudar os movimentos **em pares antagônicos**.",
    },
    {
      type: "tabela",
      head: ["Par", "Plano", "Eixo", "O que acontece"],
      rows: [
        [
          "**Flexão · extensão**",
          "sagital",
          "transverso (laterolateral)",
          "flexão **diminui** o ângulo entre as partes; extensão **aumenta** (retifica)",
        ],
        [
          "**Abdução · adução**",
          "frontal",
          "anteroposterior",
          "afasta do / aproxima do **plano mediano**",
        ],
        [
          "**Flexão lateral** (D/E)",
          "frontal",
          "anteroposterior",
          "forma especial de abdução, só do pescoço e do tronco",
        ],
        [
          "**Rotação medial · lateral**",
          "—",
          "longitudinal da própria parte",
          "a face anterior do membro gira **em direção ao** (medial, interna) ou **para longe** (lateral, externa) do plano mediano",
        ],
        [
          "**Circundução**",
          "vários",
          "—",
          "flexão → abdução → extensão → adução em sequência: a ponta da parte desenha um círculo (ombro, quadril)",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "eixos" },
      caption:
        "O movimento acontece num plano, em torno de um eixo perpendicular a ele (no Moore, Figura 1.5, p. 40).",
    },
    figuras(
      ref(
        "eixo-laterolateral",
        "Eixo laterolateral (transverso): flexão e extensão giram em torno dele, no plano sagital",
      ),
      ref("ombro-flexao", "Flexão do ombro esquerdo, no plano sagital"),
      ref(
        "eixo-anteroposterior",
        "Eixo anteroposterior: abdução e adução giram em torno dele, no plano frontal",
      ),
      ref("ombro-abducao", "Abdução do ombro esquerdo: afasta do plano mediano"),
      ref(
        "eixo-longitudinal",
        "Eixo longitudinal do corpo; nas rotações de um membro, vale o eixo da própria parte",
      ),
      ref("ombro-rotacao-lateral", "Rotação lateral do ombro esquerdo, com o cotovelo fletido"),
    ),
    {
      type: "cartoes",
      items: [
        {
          title: "Joelho: a flexão vai para trás",
          blocks: [
            {
              type: "texto",
              text: "Acima do joelho, fletir leva a parte para a **frente**. O joelho está girado **180°** em relação às articulações de cima: a flexão leva a perna para **trás**, e a extensão, para a frente.",
            },
          ],
        },
        {
          title: "Tornozelo: dorsiflexão",
          blocks: [
            {
              type: "texto",
              text: "**Flexão dorsal** (dorsiflexão) levanta o dorso do pé, como ao subir uma ladeira; **flexão plantar** aponta o pé para o chão, como na ponta dos pés.",
            },
          ],
        },
        {
          title: "Polegar: girado 90°",
          blocks: [
            {
              type: "texto",
              text: "A unha do polegar olha para o lado, não para trás. Por isso o polegar **flete e estende no plano frontal** e **abduz e aduz no plano sagital**.",
            },
          ],
        },
        {
          title: "Dedos: a referência muda",
          blocks: [
            {
              type: "texto",
              text: "Nos dedos, abduzir é **afastá-los** do **3º dedo da mão** ou do **2º dedo do pé**. Esses dois abduzem para os dois lados (medial e lateral) a partir da posição neutra.",
            },
          ],
        },
      ],
    },
    figuras(
      ref("joelho-flexao", "Flexão do joelho esquerdo: a perna vai para trás"),
      ref("tornozelo-flexao-dorsal", "Flexão dorsal do tornozelo esquerdo: o dorso do pé sobe"),
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Quando o movimento passa do limite",
      text: "**Hiperextensão** é estender além do normal, e pode lesar: o exemplo clássico é a **lesão em chicotada**, a hiperextensão do pescoço numa colisão traseira de automóvel.",
    },
    {
      type: "ligacao",
      link: { kind: "ferramenta", tool: "anatomia-3d", ref: "ombro-abducao-aducao" },
    },
    {
      type: "ligacao",
      link: { kind: "ferramenta", tool: "anatomia-3d", ref: "joelho-flexao-extensao" },
    },
    fontes(S.movimentos, S.polegar),
    { type: "subsecao", title: "Os movimentos especiais" },
    {
      type: "tabela",
      head: ["Movimento", "O que é", "Exemplo ou detalhe"],
      rows: [
        [
          "**Pronação** (antebraço)",
          "o rádio gira medialmente e cruza a ulna pela frente; a extremidade proximal do rádio gira no lugar",
          "a palma olha para trás; com o cotovelo fletido, para **baixo** (apoiar a mão na mesa) — [pronador redondo](musculo:pronador-redondo)",
        ],
        [
          "**Supinação** (antebraço)",
          'o rádio gira lateralmente e "descruza" da ulna',
          "devolve à posição anatômica; com o cotovelo fletido, a palma olha para **cima** — [supinador](musculo:supinador)",
        ],
        [
          "**Eversão** (pé)",
          "a planta gira **para fora**, afastando-se do plano mediano",
          "na eversão completa, o pé também está em flexão dorsal",
        ],
        [
          "**Inversão** (pé)",
          "a planta gira **para dentro**, em direção ao plano mediano",
          "na inversão completa, o pé também está em flexão plantar",
        ],
        [
          "**Pronação do pé**",
          "eversão + abdução",
          "a **margem medial desce** — é o que se vê no pé plano",
        ],
        ["**Supinação do pé**", "inversão + adução", "a margem medial sobe"],
        [
          "**Oposição · reposição**",
          "a polpa do polegar encosta na polpa de outro dedo · volta à posição anatômica",
          "pinçar, abotoar a camisa, segurar a xícara pela alça — [oponente do polegar](musculo:oponente-do-polegar)",
        ],
        ["**Protrusão · retrusão**", "para a frente · para trás", "mandíbula, lábios, língua"],
        [
          "**Protração · retração**",
          "a escápula desliza anterolateral · posteromedialmente na parede do tórax",
          "leva o ombro para a frente · para trás",
        ],
        [
          "**Elevação · depressão**",
          "para cima · para baixo",
          "dar de ombros; abrir a pálpebra superior; língua contra o palato",
        ],
      ],
    },
    figuras(
      ref("antebraco-pronacao", "Pronação do antebraço esquerdo: o rádio cruza a ulna pela frente"),
      ref("pe-inversao", "Inversão do pé esquerdo (esquemática): a planta gira para dentro"),
      ref("pe-eversao", "Eversão do pé esquerdo (esquemática): a planta gira para fora"),
    ),
    {
      type: "destaque",
      tone: "memorize",
      title: "Para memorizar",
      text: 'Com o cotovelo fletido, a mão em **supinação** segura um pouco de **sopa**; em **pronação**, derrama. E "pronação" no pé **não** é a do antebraço: é eversão com abdução.',
    },
    {
      type: "ligacao",
      link: { kind: "ferramenta", tool: "anatomia-3d", ref: "antebraco-pronacao-supinacao" },
    },
    {
      type: "ligacao",
      link: { kind: "ferramenta", tool: "anatomia-3d", ref: "pe-inversao-eversao" },
    },
    fontes(S.movimentosEspeciais),

    // ------------------------------------------------------------ 6. variações
    { type: "secao", title: "6. Variações anatômicas" },
    {
      type: "texto",
      text: "O livro descreve o **padrão mais comum** — e há estruturas em que esse padrão aparece em **menos da metade** das pessoas. A variação vai do normal ao incompatível com a vida, mas em geral não muda a função e só é descoberta numa cirurgia, num exame de imagem, numa necropsia ou na dissecção. A **anomalia congênita** costuma aparecer ao nascimento ou logo depois, pela forma ou função aberrante; cerca de **3% dos recém-nascidos** têm ao menos uma anomalia significativa (polidactilia, dextrocardia), e outras, como a atresia intestinal, só aparecem quando dão sintomas.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Quem varia mais",
      text: "No sistema neurovascular, as **veias** variam mais, e os **nervos**, menos. Ossos variam de tamanho e de detalhe de forma; músculos, de tamanho, forma e inserção. Na cirurgia, conhecer a variação é obrigatório — o Moore cita a **artéria cística**, de origem e trajeto variáveis até a vesícula biliar.",
    },
    fontes(S.variacoes),

    // ------------------------------------------------------------ 7. imagem
    { type: "secao", title: "7. Os planos nas imagens", espacial: true },
    {
      type: "tabela",
      head: ["Exame", "Como se lê", "Detalhe"],
      rows: [
        [
          "**Radiografia simples**",
          "vista como se o paciente estivesse **de frente** para o examinador: o lado **direito** do paciente fica à **esquerda** de quem lê",
          "punho, mão e pé: como se o examinador olhasse os próprios; no perfil, letras D/E marcam o lado junto ao detector",
        ],
        [
          "**TC e RM axiais**",
          "vistas **dos pés da maca**, com o paciente em decúbito dorsal (ponto de vista inferior)",
          "de novo, direita do paciente à esquerda da tela",
        ],
        ["**TC e RM coronais**", "como se o paciente estivesse de frente", "—"],
        [
          "**TC e RM sagitais**",
          "como se o examinador estivesse do lado **esquerdo** do paciente",
          "—",
        ],
      ],
    },
    {
      type: "esquema",
      spec: { kind: "orientacao" },
      caption:
        "De onde se olha: na radiografia e no corte axial, a direita do paciente fica à esquerda de quem lê.",
    },
    {
      type: "texto",
      text: "Na radiografia, o que é denso (osso compacto) absorve mais raios X e aparece **claro**: é **radiopaco**; o pouco denso é **radiotransparente**. A parte examinada fica junto do detector, como uma mão perto da parede projeta sombra nítida e sem aumento. Como a radiografia é uma imagem plana de uma estrutura em 3D, as estruturas se **sobrepõem** — por isso pedem-se ao menos **duas incidências perpendiculares** para localizar uma lesão.",
    },
    {
      type: "texto",
      text: "A **TC** gera imagens que lembram cortes transversais: osso branco, ar preto. A **RM** reconstrói os dados em **qualquer plano** — transverso, sagital, frontal ou oblíquo — e até em 3D, sem radiação ionizante. A **ultrassonografia** mostra a imagem em tempo real e também não usa radiação, mas o osso reflete quase todo o ultrassom e o ar o conduz mal: por isso ela não é usada para o SNC nem para o pulmão aerado do adulto.",
    },
    fontes(S.radiografia, S.tomografia, S.ultrassom, S.ressonancia),

    // ------------------------------------------------------------ 8. correlações
    { type: "secao", title: "8. Correlações" },
    {
      type: "tabela",
      head: ["Área", "A ligação", "Para seguir"],
      rows: [
        [
          "**Semiologia / HA**",
          "o exame físico é a anatomia de superfície aplicada: inspecionar, palpar (os pulsos arteriais, por exemplo) e descrever o achado com estes termos",
          "—",
        ],
        [
          "**Urgência e trauma**",
          "numa ferida perfurocortante, é a anatomia de superfície que diz quais estruturas profundas podem ter sido atingidas",
          "seções 2 a 4",
        ],
        [
          "**Diagnóstico por imagem**",
          "cortes axiais, coronais e sagitais são os planos anatômicos; a orientação da tela segue regra fixa",
          "seção 7",
        ],
        [
          "**Ortopedia**",
          "flexão e extensão no joelho, pronação e supinação no cotovelo, eversão e inversão no pé; a chicotada é hiperextensão do pescoço",
          "[joelho](topico:anatomia-joelho), [cotovelo](topico:anatomia-cotovelo), [coluna](topico:anatomia-coluna)",
        ],
        [
          "**Cirurgia**",
          "o padrão do livro nem sempre é o do paciente: a artéria cística varia",
          "seção 6",
        ],
        [
          "**Embriologia**",
          "as anomalias congênitas (polidactilia, dextrocardia, atresia) começam no desenvolvimento",
          "[gastrulação](topico:embriologia-gastr)",
        ],
      ],
    },
    fontes(S.regional, S.movimentos, S.movimentosEspeciais, S.variacoes, S.tomografia),

    // ------------------------------------------------------------ 9. armadilhas
    { type: "secao", title: "9. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"Linha mediana" ≠ plano mediano**, e "parassagital" é redundante: todo plano paralelo ao mediano já é sagital.',
        '**O corte transverso do pé está no plano frontal**: "transverso" se mede pelo eixo da parte, não do corpo.',
        "**Flexão do joelho leva a perna para trás**; e **dorsiflexão** é levantar o pé — continua sendo flexão.",
        "**Abdução dos dedos** se mede pelo 3º dedo da mão e pelo 2º do pé; o **polegar** flete no plano frontal e abduz no sagital.",
        "**Proximal/distal** não é superior/inferior: depende da raiz do membro e vale em qualquer posição. E **pronação do pé** (eversão + abdução) não é a pronação do antebraço.",
      ],
    },
    fontes(S.planos, S.movimentos, S.polegar, S.relacaoDorso, S.movimentosEspeciais),

    // ------------------------------------------------------------ o caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "POSIÇÃO ANATÔMICA: de pé | olhar e dedos dos pés p/ frente",
        "  MMSS ao lado, PALMAS p/ frente | MMII juntos, pés paralelos",
        "  vale deitado (decúbito dorsal, ventral, lateral)",
        "",
        "PLANOS (separam):",
        "  mediano/sagitais -> D x E   (paramediano = perto do mediano)",
        "  frontal (coronal) -> ANT x POST",
        "  transverso (axial) -> SUP x INF",
        "  corte transverso = perpendicular ao eixo DA PARTE (pé -> plano frontal)",
        "",
        "RELAÇÃO: sup/inf | cranial/caudal | ant(ventral)/post(dorsal)",
        "  medial/lateral (plano mediano) | rostral (encéfalo)",
        "  sem posição: superficial/profundo | externo/interno | proximal/distal",
        "  bilateral, unilateral | ipsilateral, contralateral",
        "",
        "MOVIMENTOS (plano / eixo):",
        "  flexão-extensão: sagital / transverso   (joelho: flexão p/ trás)",
        "  abdução-adução: frontal / anteroposterior (dedos: ref. 3º mão, 2º pé)",
        "  rotação: eixo longitudinal | circundução: F-Abd-E-Ad",
        "  polegar girado 90°: flete no frontal, abduz no sagital",
        "  pronação/supinação: rádio sobre a ulna (sopa!)",
        "  pé: eversão / inversão | pronação do pé = eversão + abdução",
        "",
        "IMAGEM: RX e TC/RM axial -> direita do paciente à ESQUERDA da tela",
        "  TC/RM axial vista dos PÉS | sagital vista pelo lado ESQUERDO",
        "  RX: 2 incidências perpendiculares",
      ],
    },

    // ------------------------------------------------------------ teste-se
    { type: "secao", title: "Teste-se, sem consultar" },
    {
      type: "perguntas",
      items: [
        {
          q: "Por que os termos de relação valem para um paciente deitado de barriga para baixo?",
          a: "Porque toda descrição é feita **como se** o corpo estivesse na **posição anatômica**, qualquer que seja a posição real — é o que torna a descrição única.",
          sources: toSourceRefs([S.posicao]),
        },
        {
          q: "Qual a diferença entre **plano mediano**, **plano sagital** e **plano paramediano**?",
          a: "O **mediano** passa pela linha média e divide o corpo em metades direita e esquerda. **Sagitais** são todos os planos paralelos a ele. **Paramediano** é um sagital próximo do mediano.",
          sources: toSourceRefs([S.planos]),
        },
        {
          q: "Um patologista faz um corte **transverso** do pé. Em que plano anatômico esse corte está?",
          a: "No **plano frontal**: o eixo maior do pé é horizontal, e o corte transverso é perpendicular ao eixo da parte.",
          sources: toSourceRefs([S.planos]),
        },
        {
          q: '"Dorso" do pé e "dorso" da mão: que faces são?',
          a: "No pé, a face **superior** (oposta à planta); na mão, a face **posterior** (oposta à palma). Pense num urso apoiado em palmas e plantas.",
          sources: toSourceRefs([S.relacaoDorso]),
        },
        {
          q: "Em que plano e eixo ocorrem a **flexão** e a **abdução**? E qual a exceção do joelho?",
          a: "Flexão: plano **sagital**, eixo **laterolateral** (transverso). Abdução: plano **frontal**, eixo **anteroposterior**. O joelho é girado 180°: a flexão leva a perna para **trás**.",
          sources: toSourceRefs([S.movimentos]),
        },
        {
          q: "Por que o polegar **flete no plano frontal**?",
          a: "Porque está girado **90°** em relação aos outros dedos (a unha olha para o lado). Por isso flete e estende no plano frontal e abduz e aduz no sagital.",
          sources: toSourceRefs([S.polegar]),
        },
        {
          q: 'O que são **pronação** e **supinação** do antebraço, e o que é a "pronação" de quem tem pé plano?',
          a: "No antebraço: o rádio gira medialmente sobre a ulna (pronação, palma para trás) ou lateralmente (supinação, volta à posição anatômica). No pé: **eversão + abdução**, com a margem medial descendo.",
          sources: toSourceRefs([S.movimentosEspeciais]),
        },
        {
          q: "Numa TC axial, de que ponto de vista se olha o paciente, e de que lado da tela fica o rim esquerdo?",
          a: "Dos **pés da maca**, com o paciente em decúbito dorsal. O lado esquerdo do paciente fica à **direita** da tela.",
          sources: toSourceRefs([S.tomografia]),
        },
        {
          q: "Por que uma radiografia só não basta para localizar uma lesão?",
          a: "Porque é uma imagem plana de uma estrutura tridimensional: as estruturas se **sobrepõem**. Pedem-se ao menos **duas incidências perpendiculares**.",
          sources: toSourceRefs([S.tomografia]),
        },
        {
          q: "Nos vasos e nervos, quem varia mais e quem varia menos?",
          a: "As **veias** variam mais; os **nervos**, menos.",
          sources: toSourceRefs([S.variacoes]),
        },
      ],
    },
  ],
};
