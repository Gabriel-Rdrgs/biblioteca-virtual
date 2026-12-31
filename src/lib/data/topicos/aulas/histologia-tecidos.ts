import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aulas: os epitélios (esôfago, pele, bexiga) e os conjuntivos e órgãos do
 * acervo (aorta, adiposo, pulmão). Uma por lâmina. Escritas a partir do
 * Gartner, com palavras próprias e a página de cada trecho; figuras
 * recortadas das lâminas (GTEx, CC BY 4.0).
 */

const GTEX: FigureCredit = {
  author: "GTEx Consortium · NCI Imaging Data Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

const TRATADO: FigureCredit = {
  author: "Atlas da Turma XVI (ilustração didática baseada em Gartner)",
  license: "Própria",
};

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });
const fig = (slug: string, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/${slug}-1.webp`,
  width,
  height,
  caption,
  credit: GTEX,
});
const q = (question: string, answer: string, ...src: Provenance[]) => ({
  q: question,
  a: answer,
  sources: toSourceRefs(src),
});
const lamina = (ref: string): SummaryBlock => ({ type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref } });

/** Os estratificados lado a lado: o que muda é a superfície. */
const ESTRATIFICADOS: SummaryBlock[] = [
  { type: "secao", title: "Os estratificados lado a lado" },
  {
    type: "tabela",
    head: ["Epitélio", "A superfície", "Onde"],
    rows: [
      ["Pavimentoso **não queratinizado**", "Células achatadas **com núcleo**", "Boca, esôfago, vagina"],
      ["Pavimentoso **queratinizado**", "Células **mortas, sem núcleo**, cheias de queratina", "Epiderme"],
      ["**De transição**", "Células **grandes, em abóbada**, às vezes binucleadas", "Só no trato urinário (cálices à uretra)"],
    ],
  },
  fontes(G.epitelioNaoQueratinizado, G.epitelioQueratinizadoTransicao),
];

export const histologiaEsofago: Lesson = {
  areaId: "histologia",
  axisId: "esofago",
  lead: "Muitas camadas de células, achatadas e ainda com núcleo na superfície: o epitélio que aguenta o atrito sem a camada córnea.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-pele", why: "O mesmo epitélio, agora queratinizado" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Estratificado, pavimentoso e não queratinizado" },
    {
      type: "texto",
      text: "São várias camadas, e só a mais profunda toca a lâmina basal. As células **basais** são cúbicas; as do **meio**, de formas variadas; as da **superfície**, achatadas — daí *pavimentoso*. Como as superficiais **ainda têm núcleo**, o epitélio é **não queratinizado**.",
    },
    {
      type: "texto",
      text: "No esôfago ele tem cerca de **0,5 mm** de espessura e reveste uma luz que fica colabada, abrindo-se só na deglutição; entre as células há **células de Langerhans**, que apresentam antígenos.",
    },
    fig("esofago", 560, 440, "A ~10×: o **epitélio** estratificado (roxo, em cima), as **papilas** de conjuntivo entrando nele e a **lâmina própria** por baixo."),
    fontes(G.epitelioNaoQueratinizado, G.esofago),
    ...ESTRATIFICADOS,
    lamina("esofago"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Por que se diz não queratinizado?", "Porque as células da **superfície ainda têm núcleo**.", G.epitelioNaoQueratinizado),
        q("Qual camada toca a lâmina basal?", "Só a **mais profunda** (a basal), de células cúbicas.", G.epitelioNaoQueratinizado),
        q("Onde há esse epitélio?", "**Boca**, faringe oral, **esôfago**, cordas vocais verdadeiras e **vagina**.", G.epitelioQueratinizadoTransicao),
        q("Que espessura tem o epitélio do esôfago?", "Cerca de **0,5 mm**.", G.esofago),
        q("Que células apresentadoras de antígeno ficam no epitélio do esôfago?", "As **células de Langerhans**.", G.esofago),
      ],
    },
  ],
};

export const histologiaPele: Lesson = {
  areaId: "histologia",
  axisId: "pele",
  lead: "Epiderme de epitélio estratificado queratinizado sobre a derme de conjuntivo denso, com folículos e glândulas.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-bexiga", why: "O estratificado que se estica: o de transição" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Epiderme e derme" },
    {
      type: "texto",
      text: "A pele tem duas camadas: a **epiderme**, de epitélio estratificado pavimentoso **queratinizado** (vem do ectoderma), e a **derme**, de conjuntivo **denso não modelado** (vem do mesoderma). As duas se encaixam por cristas: as **papilas dérmicas** entram na epiderme. Abaixo da pele fica a **hipoderme**, conjuntivo frouxo com gordura, que não faz parte da pele.",
    },
    fontes(G.pele),
    {
      type: "tabela",
      head: ["Camada", "O que se vê"],
      rows: [
        ["**Córnea**", "Muitas camadas de células mortas, **sem núcleo**, que descamam"],
        ["**Granulosa**", "Células ainda com núcleo, com grânulos grosseiros"],
        ["**Espinhosa**", "A mais espessa: células **espinhosas**, unidas por muitos **desmossomos**; ainda se dividem"],
        ["**Basal**", "Uma camada de células cúbicas a colunares baixas, que se dividem, sobre a **membrana basal**"],
        ["**Derme papilar**", "Conjuntivo das papilas, logo abaixo da epiderme"],
        ["**Derme reticular**", "Conjuntivo **denso não modelado**, com feixes grossos de colágeno"],
      ],
    },
    fontes(G.peleQuadro),
    fig("pele", 560, 440, "A ~10×: a **epiderme** com a **camada córnea** por cima, as **papilas** e a **derme**."),
    ...ESTRATIFICADOS,
    lamina("pele"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("De que é feita a epiderme? E a derme?", "Epiderme: epitélio estratificado pavimentoso **queratinizado**. Derme: conjuntivo **denso não modelado**.", G.pele),
        q("O que caracteriza a camada córnea?", "Células **mortas, sem núcleo** e sem organelas, que descamam.", G.peleQuadro),
        q("Que camadas da epiderme se dividem?", "A **basal** (germinativa) e a **espinhosa**: as duas são mitoticamente ativas.", G.peleQuadro),
        q("A hipoderme faz parte da pele?", "**Não**: é o conjuntivo frouxo com gordura logo abaixo dela.", G.pele),
        q("O que diferencia a pele do esôfago na lâmina?", "Na pele, a superfície é **córnea, sem núcleos**; no esôfago, as células superficiais **têm núcleo**.", G.epitelioQueratinizadoTransicao),
      ],
    },
  ],
};

export const histologiaBexiga: Lesson = {
  areaId: "histologia",
  axisId: "bexiga",
  lead: "Um epitélio estratificado que se estica: as células da superfície são grandes, em abóbada — e ele só existe no trato urinário.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-esofago", why: "Compare com o estratificado pavimentoso" }],
  sources: G,
  blocks: [
    { type: "secao", title: "O epitélio de transição" },
    {
      type: "texto",
      text: "São muitas camadas: as **basais**, colunares baixas ou cúbicas; acima, várias camadas de células **poliédricas**; e, na superfície da bexiga vazia, células **grandes, em abóbada**, às vezes **binucleadas**. O nome vem de uma ideia antiga e errada — a de uma transição entre outros epitélios; hoje se sabe que é um tipo próprio, **exclusivo do sistema urinário**, dos cálices renais à uretra.",
    },
    fig("bexiga", 561, 441, "A ~4×: o **urotélio** na superfície, a **lâmina própria** e os feixes do **detrusor**."),
    fontes(G.epitelioQueratinizadoTransicao),
    ...ESTRATIFICADOS,
    lamina("bexiga"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Como são as células superficiais do epitélio de transição?", "**Grandes, em abóbada**, às vezes **binucleadas** (na bexiga vazia).", G.epitelioQueratinizadoTransicao),
        q("Onde existe esse epitélio?", "**Só no trato urinário**, dos cálices renais até a uretra.", G.epitelioQueratinizadoTransicao),
        q("Como são as células basais?", "**Colunares baixas ou cúbicas**.", G.epitelioQueratinizadoTransicao),
        q("O nome 'de transição' está certo?", "Não: vem da ideia errada de uma transição entre epitélios; é um **tipo próprio**.", G.epitelioQueratinizadoTransicao),
        q("Como separar o de transição do pavimentoso estratificado?", "No de transição, a superfície é de células **grandes e abauladas**; no pavimentoso, **achatadas**.", G.epitelioQueratinizadoTransicao, G.epitelioNaoQueratinizado),
      ],
    },
  ],
};

export const histologiaAorta: Lesson = {
  areaId: "histologia",
  axisId: "aorta",
  lead: "Uma artéria elástica: a túnica média é feita de dezenas de membranas elásticas fenestradas, concêntricas.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-tecido-adiposo", why: "O conjuntivo da adventícia: a gordura" }],
  sources: G,
  blocks: [
    { type: "secao", title: "As três túnicas da artéria elástica" },
    {
      type: "tabela",
      head: ["Túnica", "O que tem"],
      rows: [
        ["**Íntima**", "Endotélio sobre uma camada estreita de conjuntivo (fibroblastos, algumas células musculares lisas, colágeno) e a **limitante elástica interna**"],
        ["**Média**", "**Membranas elásticas fenestradas**, concêntricas, que ocupam grande parte da parede"],
        ["**Adventícia**", "Fibroblastos, colágeno tipo I e fibras elásticas longitudinais, com os **vasa vasorum** (os vasos que nutrem a própria parede) — nesta lâmina, também gordura"],
      ],
    },
    {
      type: "texto",
      text: "São artérias elásticas (condutoras) a **aorta**, os ramos do arco (carótida comum e subclávia), as **ilíacas comuns** e o **tronco pulmonar**. A fresco, a parede é amarelada pela abundância de elastina.",
    },
    fig("aorta", 560, 441, "A ~4×: a **adventícia** (à esquerda), a **média** larga e lamelar e a **íntima** junto à luz (à direita)."),
    fontes(G.arteriaElastica, G.adventiciaVasa),
    lamina("aorta"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("O que ocupa a maior parte da média da aorta?", "**Membranas elásticas fenestradas**, concêntricas.", G.arteriaElastica),
        q("O que há na íntima da artéria elástica?", "**Endotélio**, uma camada estreita de conjuntivo e a **limitante elástica interna**.", G.arteriaElastica),
        q("Quais artérias são elásticas?", "A **aorta**, carótida comum, subclávia, ilíacas comuns e o **tronco pulmonar**.", G.arteriaElastica),
        q("Por que a aorta a fresco é amarelada?", "Pela abundância de **elastina**.", G.arteriaElastica),
        q("Como reconhecer a artéria elástica na lâmina?", "Uma **média enorme**, com lamelas elásticas paralelas e onduladas.", G.arteriaElastica),
      ],
    },
  ],
};

export const histologiaTecidoAdiposo: Lesson = {
  areaId: "histologia",
  axisId: "tecido-adiposo",
  lead: "Histogênese, adipócito unilocular (anel de sinete, LPL, LHS e leptina) vs. multilocular (termogenina e calor sem tremor) — e como não confundir com o pulmão.",
  reviewStatus: "ok",
  next: [
    { kind: "topico", slug: "histologia-pulmao", why: "Outro tecido de espaços vazios — e como não confundir" },
    { kind: "topico", slug: "histologia-cartilagem", why: "Avançar para os conjuntivos especializados de suporte" },
  ],
  sources: G,
  blocks: [
    {
      type: "panorama",
      items: [
        { eyebrow: "Histogênese", title: "Lipoblastos: formação primária (parda) e secundária (branca); hiperplasia vs. hipertrofia" },
        { eyebrow: "Adiposo Unilocular", title: "Anel de sinete, extração lipídica (H&E vs. Sudan), LPL, LHS e leptina" },
        { eyebrow: "Adiposo Multilocular", title: "Múltiplas gotas, núcleo central, citocromos e termogenina mitocondrial" },
        { eyebrow: "Lâmina & Clínica", title: "Diferenciação com pulmão, lipomas, lipossarcomas e obesidade" },
      ],
    },
    { type: "secao", eyebrow: "Capítulo 6", title: "1. Histogênese e morfologia do adiposo unilocular" },
    {
      type: "texto",
      text: "O **tecido adiposo** é especializado na síntese, armazenamento e liberação de triglicerídios, garantindo reserva energética, isolamento térmico, proteção mecânica e secreção endócrina. Origina-se de células mesenquimais via **lipoblastos**: a **formação primária** origina a gordura parda no início da vida fetal, e a **formação secundária** origina a gordura branca no fim da gestação. Adipócitos maduros **não se dividem**; seus precursores proliferam na lactância (podendo gerar obesidade hipercelular), enquanto o ganho ponderal no adulto decorre de **hipertrofia celular** de até 4×.",
    },
    {
      type: "texto",
      text: "Na gordura **unilocular (branca/amarela)**, uma **única gotícula lipídica** volumosa (até 120 µm, sem membrana envoltória) empurra o citoplasma e o **núcleo achatado para a periferia**, criando o perfil em **anel de sinete**. No preparo rotineiro em parafina (H&E), os solventes orgânicos dissolvem os lipídios neutros, deixando o vacúolo vazio — para preservá-los, usam-se cortes congelados corados com **Sudan**. Cada adipócito é envolvido externamente por uma **lâmina externa**, e **septos** de conjuntivo dividem o tecido em lóbulos.",
    },
    fig("tecido-adiposo", 561, 441, "A ~4×: lóbulos de **adipócitos** uniloculares separados por **septos** de conjuntivo com **vasos**."),
    {
      type: "figura",
      src: "/api/histologia/figuras/tecido-adiposo-comparacao.webp",
      width: 1376,
      height: 768,
      caption:
        "**Comparação histológica — adipócito unilocular (branco) vs. multilocular (pardo):** à esquerda, gotícula lipídica única central com núcleo achatado periférico em anel de sinete; à direita, células menores com núcleo central, múltiplas gotículas, abundantes mitocôndrios e rica rede capilar.",
      credit: TRATADO,
    },
    fontes(G.adiposo, G.adiposoExtraido),
    { type: "secao", eyebrow: "Bioquímica", title: "2. Lipogênese, lipólise e termogênese mitocondrial" },
    {
      type: "fluxo",
      steps: [
        "**Lipogênese (captação):** quilomícrons e VLDL chegam ao capilar → **lipase de lipoproteína (LPL)** na luz capilar hidrolisa triglicerídios → ácidos graxos livres (AGL) entram no adipócito e reesterificam com glicerol-P.",
        "**Lipólise (mobilização):** noradrenalina/adrenalina elevam cAMP → ativação da **lipase hormônio-sensível (LHS)** dentro do adipócito → liberação de AGL (transportados pela albumina) e glicerol.",
        "**Eixo endócrino:** **leptina** (secretada pelo adipócito) sinaliza saciedade ao hipotálamo; **grelina** (estômago) estimula a fome.",
        "**Termogênese na gordura parda (frio):** axônios simpáticos diretos liberam noradrenalina → oxidação de ácidos graxos (20× maior) → **termogenina** desvia H⁺ sem passar pela ATP-sintase (**desacoplamento da fosforilação oxidativa**) → energia dissipada diretamente como **calor**.",
      ],
    },
    {
      type: "tabela",
      caption: "Comparativo direto: tecido adiposo unilocular (branco) vs. multilocular (pardo).",
      head: ["Critério", "Unilocular (branco/amarelo)", "Multilocular (pardo/marrom)"],
      rows: [
        ["**Gotículas lipídicas**", "Única gotícula volumosa (até 120 µm; sem membrana)", "Múltiplas pequenas gotículas"],
        ["**Núcleo e citoplasma**", "Núcleo achatado periférico (**anel de sinete**)", "Núcleo **esférico central**; citoplasma abundante"],
        ["**Mitocôndrios e cor**", "Poucos; branco a amarelo", "**Abundantes** (citocromos + **termogenina**); marrom-avermelhado"],
        ["**Vascularização / inervação**", "Moderada; simpático apenas junto aos vasos", "**Extensa** (lobular); simpático direto nos adipócitos"],
        ["**Função e ocorrência**", "Reserva energética, isolamento, leptina; adulto", "**Termogênese** (calor); recém-nascido (nuca/interescapular)"],
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Lipomas, lipossarcomas e obesidade",
      text: "Tumores benignos de adipócitos são os **lipomas**; tumores malignos são os **lipossarcomas** (mais comuns na perna e no retroperitônio, podendo mimetizar células uniloculares ou multiloculares). Mutações na **leptina** impedem o sinal hipotalâmico de saciedade, gerando obesidade grave.",
    },
    fontes(G.adiposoBioquimica, G.adiposoPardo),
    {
      type: "destaque",
      tone: "atencao",
      title: "Não confundir com o pulmão",
      text: "Os dois são feitos de espaços vazios. No adiposo, cada espaço é uma **célula**, com o núcleo em sinete na borda; no [pulmão](topico:histologia-pulmao), os espaços são **ar** (alvéolos), e as paredes são septos com capilares.",
    },
    lamina("tecido-adiposo"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Por que o adipócito unilocular aparece vazio no HE e qual corante preserva os lipídios?", "Os solventes orgânicos da parafina **extraem o lipídio**; para preservá-lo, usam-se cortes congelados corados com **Sudan**.", G.adiposo, G.adiposoExtraido),
        q("Onde age a lipase lipoproteica (LPL) vs. a lipase hormônio-sensível (LHS)?", "A **LPL** age na **luz capilar** (para armazenar triglicerídios); a **LHS** age **dentro do adipócito** (para mobilizar ácidos graxos na lipólise).", G.adiposoBioquimica),
        q("Como a termogenina produz calor na gordura parda?", "Desvia prótons **H⁺** sem passar pela ATP-sintase, **desacoplando a oxidação da fosforilação** e liberando energia diretamente como calor.", G.adiposoPardo),
        q("Por que a gordura parda tem coloração marrom-avermelhada?", "Pela combinação de **extensa vascularização** e **abundantes mitocôndrios ricos em citocromos**.", G.adiposoPardo),
        q("Adiposo × pulmão: como distinguir na lâmina?", "No adiposo, cada espaço é uma célula com **núcleo em sinete**; no pulmão, os espaços são **ar** e as paredes têm capilares.", G.adiposo, G.alveolo),
      ],
    },
  ],
};

export const histologiaPulmao: Lesson = {
  areaId: "histologia",
  axisId: "pulmao",
  lead: "Uma renda de alvéolos: espaços de ar separados por septos finíssimos, cheios de capilares.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-tecido-adiposo", why: "Compare com o outro tecido de espaços" }],
  sources: G,
  blocks: [
    { type: "secao", title: "O alvéolo e as duas células da parede" },
    {
      type: "lista",
      items: [
        "**Pneumócito tipo I**: forma o epitélio **pavimentoso simples** que cobre cerca de **95%** da superfície alveolar; tão fino que o citoplasma pode ter **80 nm**. As células se unem por **junções de oclusão**.",
        "**Pneumócito tipo II**: **cúbico**, mais numeroso, mas ocupa só cerca de **5%** da superfície; tem **corpos lamelares** com o **surfactante**.",
        "**Macrófago alveolar** (célula da poeira): vem do monócito, chega à luz do alvéolo e fagocita poeira e bactérias.",
      ],
    },
    {
      type: "texto",
      text: "Entre dois alvéolos fica o **septo interalveolar**, com um extenso leito de **capilares**: é ali que o ar e o sangue se aproximam.",
    },
    fig("pulmao", 561, 441, "A ~4×: os **alvéolos** (espaços claros), os **septos** finos e um **vaso** maior."),
    fontes(G.septoInteralveolar, G.alveolo, G.pneumocitoII, G.macrofagoAlveolar),
    lamina("pulmao"),
    { type: "secao", title: "O bronquíolo" },
    {
      type: "texto",
      text: "Os brônquios se ramificam até virar **bronquíolos**, que **não têm cartilagem** na parede. O epitélio vai de **colunar simples ciliado** (com caliciformes ocasionais), nos maiores, a **cúbico simples**, com **células de Clara** e sem caliciformes, nos menores. A lâmina própria **não tem glândulas** e é envolvida por camadas em hélice de **músculo liso**; fibras elásticas em volta ajudam a manter a luz aberta na inspiração.",
    },
    fontes(G.bronquiolo, G.bronquioloParede),
    lamina("bronquiolo"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Que célula cobre a maior parte da superfície alveolar?", "O **pneumócito tipo I** (~95%), de epitélio pavimentoso simples.", G.alveolo),
        q("O que faz o pneumócito tipo II?", "Produz o **surfactante**, guardado nos **corpos lamelares**.", G.pneumocitoII),
        q("Tipo II ocupa quanto da superfície?", "Cerca de **5%**, embora seja mais numeroso que o tipo I.", G.pneumocitoII),
        q("O que é a célula da poeira?", "O **macrófago alveolar**, que fagocita poeira e bactérias.", G.macrofagoAlveolar),
        q("O que há no septo interalveolar?", "Um extenso **leito capilar**.", G.septoInteralveolar),
      ],
    },
  ],
};
