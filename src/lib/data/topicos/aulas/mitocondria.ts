import { figuraCommons } from "@/lib/data/figuras/commons";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de AES 1 (Citologia II): a mitocôndria. Estrutura, respiração celular
 * (glicólise, ciclo de Krebs, cadeia respiratória e ATP-sintase), acoplamento
 * quimiosmótico, desacopladores e venenos, importação de proteínas, genoma
 * próprio, herança materna, doenças, outras funções e origem. Escrita com
 * palavras próprias a partir de dois livros do acervo, com a página do PDF da
 * biblioteca em cada trecho:
 * - Junqueira & Carneiro, Biologia Celular e Molecular (cap. 4): o nível do
 *   curso, as contas de 38 ATP e as doenças;
 * - Alberts, Biologia Molecular da Célula, 6ª ed. (cap. 12, importação de
 *   proteínas; cap. 14, conversão de energia e sistemas genéticos): os
 *   complexos, a ATP-sintase e as contas atuais de 30 ATP.
 *
 * Onde os livros dão números diferentes (ATP por glicose, taxa de mutação do
 * DNA mitocondrial, origem), a aula mostra os dois e diz de onde vem cada um.
 * As fotos são do Wikimedia Commons, com licença livre
 * (data/figuras/commons.json).
 */

/** Alberts 6ª ed.: a página impressa é a do PDF menos 36. */
const alb = (
  chapter: "12" | "14",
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

/** Junqueira & Carneiro: só a página do PDF. */
const jc = (section: string, page: number, locator?: string): Provenance => ({
  book: "biologia-celular-e-molecular",
  chapter: "4",
  section,
  page,
  ...(locator ? { locator } : {}),
});

export const MITOCONDRIA_SRC = {
  // Junqueira & Carneiro, cap. 4
  jcResumo: jc("Papel das Mitocôndrias na Transformação e no Armazenamento de Energia", 66),
  jcEnergia: jc("Papel das Mitocôndrias (energia, glicólise anaeróbia)", 67),
  jcOxidativa: jc("Fosforilação oxidativa (acetil-CoA, ciclo do ácido cítrico, cadeia)", 68),
  jcLocalizacao: jc("Mitocôndrias: rendimento, tamanho e localização", 69, "Figura 4.3"),
  jcMembranas: jc("Ultraestrutura e organização", 70),
  jcCristas: jc("Ultraestrutura e organização (cristas, matriz)", 71, "Figura 4.8"),
  jcMatriz: jc("Composição da matriz e da membrana interna; quimiosmose", 74, "Figura 4.10"),
  jcGenoma: jc("O genoma mitocondrial e a importação de proteínas", 75, "Figura 4.13"),
  jcOrigem: jc("Origem das mitocôndrias", 76),
  jcDoencas: jc("Doenças por defeito mitocondrial", 77),

  // Alberts, cap. 12: importação
  albImportGeral: alb("12", "Transporte de proteínas para mitocôndrias e cloroplastos", 694),
  albTranslocadores: alb(
    "12",
    "A translocação para dentro da mitocôndria depende de sequências-sinal e de translocadores de proteína",
    695,
  ),
  albDesenoveladas: alb(
    "12",
    "As proteínas precursoras mitocondriais são importadas como cadeias polipeptídicas desenoveladas",
    696,
  ),
  albPotencialImport: alb(
    "12",
    "A hidrólise de ATP e um potencial de membrana dirigem a importação de proteínas para o espaço da matriz",
    698,
  ),

  // Alberts, cap. 14: conversão de energia
  albAcoplamento: alb(
    "14",
    "Conversão de energia: mitocôndrias e cloroplastos",
    790,
    "Figuras 14-2 e 14-3",
  ),
  albDinamica: alb("14", "A mitocôndria", 791),
  albSemMito: alb("14", "A mitocôndria", 792),
  albMembranas: alb("14", "A mitocôndria tem uma membrana externa e uma membrana interna", 793),
  albCristas: alb(
    "14",
    "As cristas da membrana interna contêm a maquinaria para o transporte de elétrons e a síntese de ATP",
    794,
  ),
  albMatriz: alb("14", "As mitocôndrias têm muitos papéis essenciais no metabolismo celular", 795),
  albPapeis: alb("14", "As mitocôndrias têm muitos papéis essenciais no metabolismo celular", 796),
  albQuimiosmose: alb(
    "14",
    "Um processo quimiosmótico acopla energia de oxidação à produção de ATP",
    797,
  ),
  albGradiente: alb(
    "14",
    "A energia derivada da oxidação é armazenada como um gradiente eletroquímico",
    798,
  ),
  albComplexos: alb("14", "Os complexos de bombeamento de prótons da cadeia respiratória", 803),
  albOxidase: alb("14", "O complexo da citocromo c oxidase bombeia prótons e reduz O2", 807),
  albCaminho: alb("14", "Os complexos de bombeamento de prótons da cadeia respiratória", 809),
  albRendimento: alb(
    "14",
    "O alto valor negativo de ΔG para a hidrólise do ATP torna o ATP útil para a célula",
    810,
  ),
  albSintase: alb(
    "14",
    "A ATP-sintase é uma nanomáquina que produz ATP por catálise rotatória",
    812,
  ),
  albAnelC: alb("14", "A ATP-sintase é uma nanomáquina que produz ATP por catálise rotatória", 813),
  albDimeros: alb("14", "As cristas mitocondriais ajudam a tornar a síntese de ATP eficiente", 814),
  albCarreadores: alb(
    "14",
    "Proteínas transportadoras especiais trocam ATP e ADP através da membrana interna",
    815,
  ),
  albDnp: alb("14", "Problemas (questão 14-8)", 846),
  albOrigem: alb(
    "14",
    "Os sistemas genéticos de mitocôndrias e cloroplastos se assemelham aos das bactérias",
    836,
  ),
  albApoptose: alb("14", "Os sistemas genéticos das mitocôndrias e dos cloroplastos", 837),
  albFissao: alb(
    "14",
    "A fissão e a fusão de mitocôndrias são processos topologicamente complexos",
    839,
  ),
  albGenomaSimples: alb(
    "14",
    "As mitocôndrias animais possuem o mais simples sistema genético conhecido",
    839,
  ),
  albCodigo: alb(
    "14",
    "As mitocôndrias fazem uso flexível dos códons e podem ter um código genético variante",
    840,
  ),
  albUga: alb(
    "14",
    "As mitocôndrias fazem uso flexível dos códons e podem ter um código genético variante",
    841,
  ),
  albMaterna: alb(
    "14",
    "Os genes das organelas são herdados por herança materna em animais e plantas",
    843,
  ),
  albDoencas: alb("14", "Mutações no DNA mitocondrial podem causar doenças", 844),
  albEnvelhecimento: alb(
    "14",
    "O acúmulo de mutações no DNA mitocondrial é um contribuinte para o envelhecimento",
    844,
  ),
} as const;

const S = MITOCONDRIA_SRC;

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const esquema = (
  kind:
    | "mitocondria"
    | "respiracao-etapas"
    | "cadeia-respiratoria"
    | "atp-sintase"
    | "desacopladores"
    | "importacao-mitocondrial"
    | "dna-mitocondrial"
    | "heranca-mitocondrial"
    | "endossimbiose",
  caption: string,
): SummaryBlock => ({ type: "esquema", spec: { kind }, caption });

export const mitocondria: Lesson = {
  areaId: "celula-bioquimica",
  axisId: "mitocondria",
  lead: "A mitocôndria é onde a célula transforma o alimento em ATP usando oxigênio. Ela queima o que vem da glicose e da gordura, junta prótons de um lado da membrana interna e deixa que voltem por uma turbina de proteína. Tem DNA próprio, herdado só da mãe, e um passado de bactéria.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "celula-bioquimica-citoesqueleto",
      why: "Quem gasta o ATP: a miosina do músculo, a cinesina e a dineína dos trilhos e dos cílios",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-lisossomos-peroxissomos",
      why: "O outro forno da célula: o peroxissomo também oxida ácidos graxos, e a mitofagia leva mitocôndrias velhas ao lisossomo",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-endomembranas",
      why: "Por que a mitocôndria não usa o RE e o Golgi: suas proteínas chegam por outra porta",
    },
    {
      kind: "topico",
      slug: "celula-bioquimica-homeostase-transporte",
      why: "Gradientes, bombas e transportadoras: a mesma física que move a ATP-sintase",
    },
  ],
  sources: S,
  blocks: [
    {
      type: "destaque",
      tone: "memorize",
      title: "A ideia central",
      text: "A mitocôndria tem **duas membranas**: a **externa**, permeável a moléculas pequenas por causa das **porinas**, e a **interna**, impermeável e dobrada em **cristas**. Na **matriz**, o **ciclo de Krebs** oxida o acetil-CoA e enche os transportadores **NADH** e **FADH₂**. Na membrana interna, a **cadeia respiratória** passa os elétrons até o **O₂**, que vira água, e usa essa energia para **bombear prótons** para fora da matriz. Os prótons voltam pela **ATP-sintase**, que gira e produz ATP: é o **acoplamento quimiosmótico**. A organela tem **DNA circular** próprio, herdado **da mãe**, e descende de uma **bactéria**.",
    },
    {
      type: "numeros",
      items: [
        { value: "2 ATP", label: "por glicose na glicólise, no citosol, sem oxigênio" },
        { value: "30 a 38 ATP", label: "por glicose no total (Alberts 30; Junqueira 38)" },
        { value: "≈ 50 kg", label: "de ATP produzidos e gastos por uma pessoa num dia (Alberts)" },
        { value: "37 genes", label: "no DNA mitocondrial humano, de 16.569 nucleotídeos" },
      ],
    },
    {
      type: "texto",
      text: "**Como estudar esta aula.** A seção 1 abre a mitocôndria e a 2 mostra onde ela fica na célula. A 3 conta a respiração em etapas, da glicose ao ATP. A 4 é a cadeia respiratória e a 5, a ATP-sintase; a 6 mostra o que acontece quando se desfaz o acoplamento (calor) ou se bloqueia a cadeia (cianeto). A 7 trata da entrada de proteínas; a 8, do DNA próprio; a 9, da herança materna e das doenças. A 10 reúne as outras funções e a 11, a origem. No fim, a clínica, as divergências entre os livros e as armadilhas.",
    },

    // -------------------------------------------- 1. estrutura
    {
      type: "secao",
      title: "1. Do zero: duas membranas, cristas e matriz",
      espacial: true,
    },
    {
      type: "texto",
      text: "O nome vem do grego: *mitos*, filamento, e *condria*, partícula. A mitocôndria mede cerca de **0,5 a 1 µm de diâmetro** e de **0,5 a 10 µm de comprimento**, grande o bastante para aparecer ao microscópio óptico. Pelo Alberts, as mitocôndrias podem ocupar até **20% do volume do citoplasma**. Por dentro, há quatro compartimentos: a **membrana externa**, o **espaço intermembranas**, a **membrana interna** e a **matriz**.",
    },
    esquema(
      "mitocondria",
      "A mitocôndria em corte: membrana externa lisa, membrana interna dobrada em cristas, espaço intermembranas entre as duas e a matriz com DNA circular e ribossomos.",
    ),
    figuraCommons(
      "citologia-mitocondria-met",
      "Duas mitocôndrias de uma célula de pulmão de mamífero ao microscópio eletrônico de transmissão. Veja o contorno de membrana dupla e as cristas, as faixas escuras que atravessam a matriz granulosa. Barra: 50 nm.",
    ),
    {
      type: "tabela",
      head: ["Compartimento", "Como é", "O que tem"],
      rows: [
        [
          "Membrana externa",
          "lisa; deixa passar moléculas de até cerca de 5.000 dáltons pelos canais das porinas (≈ 1 nm)",
          "porinas; colesterol; lembra a membrana plasmática da célula",
        ],
        [
          "Espaço intermembranas",
          "entre as duas membranas, contínuo com o espaço dentro das cristas",
          "pH e íons parecidos com os do citosol; citocromo c",
        ],
        [
          "Membrana interna",
          "impermeável a íons; dobrada em cristas; cerca de 75% proteína e 25% lipídeo",
          "cardiolipina; cadeia respiratória; ATP-sintase; transportadoras",
        ],
        [
          "Matriz",
          "gel muito concentrado de proteínas",
          "enzimas do Krebs e da β-oxidação; DNA circular; ribossomos menores; grânulos com cálcio",
        ],
      ],
    },
    {
      type: "texto",
      text: "**A membrana interna é especial.** É a membrana mais rica em proteínas da célula, e é pobre em colesterol e rica em **cardiolipina**, um fosfolipídeo com quatro ácidos graxos que ajuda a torná-la impermeável a íons. Por isso ela lembra a membrana de uma **bactéria**. Os fosfolipídeos das duas membranas vêm, em grande parte, do **retículo endoplasmático liso**, levados por proteínas transportadoras; a cardiolipina é feita na própria membrana interna.",
    },
    {
      type: "texto",
      text: "**As cristas.** Na maioria das células, as cristas são dobras em forma de prateleira. Nas **células que fazem esteroides**, como as da adrenal, elas são **tubulares**. Quanto mais a célula respira, mais cristas: no músculo cardíaco, a área das cristas chega a cerca de **20 vezes** a da membrana plasmática (Alberts). Ao microscópio eletrônico, a face da membrana interna voltada para a matriz mostra os **corpúsculos elementares**, de cerca de 10 nm, que são a cabeça da **ATP-sintase**.",
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "Externa e interna, lado a lado",
      text: "**Externa:** porinas, permeável a moléculas pequenas, tem colesterol, parecida com a membrana da célula. **Interna:** impermeável, cardiolipina, cheia de proteínas, cristas, parecida com a membrana de bactéria. A cadeia respiratória e a ATP-sintase ficam **só na interna**.",
    },
    fontes(
      S.jcLocalizacao,
      S.jcMembranas,
      S.jcCristas,
      S.jcMatriz,
      S.albMembranas,
      S.albCristas,
      S.albPapeis,
      S.albDinamica,
      S.albSemMito,
      S.albMatriz,
    ),

    // ------------------------------------- 2. onde e quantas
    {
      type: "secao",
      title: "2. Onde estão as mitocôndrias: perto de quem gasta ATP",
      espacial: true,
    },
    {
      type: "texto",
      text: "As mitocôndrias são mais numerosas onde o gasto de energia é alto, e costumam ficar **junto do ponto que consome o ATP**. Elas se movem pela célula presas a proteínas motoras e aos **microtúbulos**. O Junqueira dá os exemplos clássicos:",
    },
    {
      type: "lista",
      items: [
        "**No músculo estriado**, em fileiras entre as **miofibrilas**, que gastam ATP na contração.",
        "**No espermatozoide**, enroladas na **peça intermediária**, no começo do flagelo.",
        "**Nas células com cílios**, logo abaixo da base dos cílios.",
        "**No túbulo contorcido do rim**, entre as dobras da membrana basal, onde bombas gastam ATP para reabsorver íons.",
        "**Na retina**, nas células fotorreceptoras.",
      ],
    },
    figuraCommons(
      "citologia-mitocondrias-musculo-met",
      "Músculo esquelético ao microscópio eletrônico de transmissão: as faixas claras e escuras são os sarcômeros das miofibrilas e, entre elas, aparecem mitocôndrias aos pares, junto de quem gasta ATP na contração.",
    ),
    {
      type: "texto",
      text: "**Elas não são grãos isolados.** O Alberts insiste que as mitocôndrias são **dinâmicas**: mudam de forma, se dividem (**fissão**) e se juntam (**fusão**), e em muitas células formam uma **rede** de tubos ramificados. Também fazem contato com o retículo endoplasmático, que lhes passa lipídeos e marca os pontos de fissão.",
    },
    figuraCommons(
      "citologia-mitocondrias-hela-rede",
      "Células HeLa vivas ao microscópio confocal: as mitocôndrias, marcadas em vermelho, formam uma rede de filamentos em volta do núcleo (azul). É a forma dinâmica que o Alberts descreve, e não grãos soltos.",
    ),
    figuraCommons(
      "citologia-mitocondrias-reticulo-met",
      "Célula exócrina do bronquíolo ao microscópio eletrônico de transmissão: as mitocôndrias são os corpos ovais escuros, embaixo à esquerda, misturadas às cisternas paralelas do retículo endoplasmático rugoso; à direita, o núcleo. Barra: 500 nm.",
    ),
    fontes(S.jcLocalizacao, S.albDinamica, S.albSemMito),

    // ------------------------------------ 3. respiração em etapas
    { type: "secao", title: "3. Da glicose ao ATP, em etapas" },
    {
      type: "texto",
      text: "**Por que não queimar a glicose de uma vez?** Uma molécula de glicose guarda muita energia, mas cada ligação do ATP guarda pouca. A célula libera essa energia aos poucos, em **muitos passos pequenos**, para capturá-la em ATP em vez de perdê-la toda como calor. O Junqueira compara: a gordura e o glicogênio são o **dinheiro no banco**; o ATP é o **dinheiro no bolso**, pronto para gastar.",
    },
    esquema(
      "respiracao-etapas",
      "A respiração em etapas: a glicólise, no citosol, dá só 2 ATP; o piruvato e os ácidos graxos viram acetil-CoA na matriz; o ciclo de Krebs solta CO₂ e enche NADH e FADH₂; a cadeia e a ATP-sintase, na membrana interna, fazem a maior parte do ATP.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "Glicólise (citosol, sem O₂)",
          text: "Cerca de onze enzimas quebram a glicose em **2 piruvatos**, com ganho de apenas **2 ATP**. Sem oxigênio, a célula para aqui e faz **fermentação**, como o levedo, que forma álcool.",
        },
        {
          title: "Piruvato → acetil-CoA (matriz)",
          text: "O piruvato entra na mitocôndria e o **complexo da piruvato-desidrogenase** tira dele um CO₂ e o liga à coenzima A, formando **acetil-CoA**. Os ácidos graxos chegam ao mesmo ponto pela **β-oxidação**, que corta dois carbonos por volta.",
        },
        {
          title: "Ciclo de Krebs (matriz)",
          text: "O acetil-CoA se junta ao **oxalacetato** e forma **citrato**. A cada volta saem **CO₂** e elétrons, guardados no **NADH** e no **FADH₂**. O ciclo em si **não usa O₂** e também fornece esqueletos de carbono para fazer aminoácidos.",
        },
        {
          title: "Cadeia respiratória e ATP-sintase (membrana interna)",
          text: "Os elétrons do NADH e do FADH₂ descem pela cadeia até o **O₂**, que vira água; só esta etapa consome oxigênio. A energia bombeia prótons, e a ATP-sintase usa a volta deles para fazer a **maior parte do ATP**: é a **fosforilação oxidativa**.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "atencao",
      title: "Quanto ATP sai de uma glicose?",
      text: "O **Junqueira** soma **2 ATP** da glicólise com **36** da fosforilação oxidativa e chega a **38 ATP**, contando três pontos de síntese na cadeia; um ácido palmítico daria **126 ATP**. O **Alberts** usa as medidas atuais: cada NADH da matriz rende cerca de **2,5 ATP** e cada FADH₂ cerca de **1,5**, o que dá cerca de **30 ATP** por glicose. Os dois concordam no essencial: sem a mitocôndria, a célula tira **muito menos** energia do mesmo açúcar.",
    },
    {
      type: "texto",
      text: "**Glicose no repouso, gordura no esforço longo.** Pelo Junqueira, o glicogênio guardado dura cerca de **um dia**, e a gordura, cerca de **um mês**. Os ácidos graxos são a maior reserva de energia do corpo e rendem mais ATP por molécula; no exercício prolongado e no jejum, eles são mobilizados e oxidados na mitocôndria.",
    },
    fontes(S.jcEnergia, S.jcOxidativa, S.albCristas, S.albQuimiosmose, S.albRendimento),

    // ----------------------------------- 4. cadeia respiratória
    { type: "secao", title: "4. A cadeia respiratória: elétrons descem, prótons sobem" },
    {
      type: "texto",
      text: "A cadeia respiratória é um conjunto de **complexos de proteína** na membrana interna. Eles carregam grupos que aceitam e passam elétrons: **flavinas**, centros de **ferro-enxofre**, os **citocromos** (proteínas com um grupo heme, cujo ferro recebe o elétron) e **cobre**. Cada passo libera um pouco de energia, e três complexos a usam para **bombear prótons** da matriz para o espaço intermembranas.",
    },
    esquema(
      "cadeia-respiratoria",
      "A cadeia na membrana interna: o NADH entra pelo complexo I e o succinato pelo II; a ubiquinona (Q) leva os elétrons ao III, o citocromo c ao IV, onde o O₂ vira água. I, III e IV bombeiam prótons; o II não bombeia. A ATP-sintase, à direita, deixa os prótons voltarem.",
    ),
    {
      type: "tabela",
      head: ["Peça", "O que faz", "Bombeia H⁺?"],
      rows: [
        [
          "Complexo I (NADH-desidrogenase)",
          "recebe os elétrons do NADH e os passa à ubiquinona; é enorme, com mais de 40 subunidades",
          "sim",
        ],
        [
          "Complexo II (succinato-desidrogenase)",
          "enzima do próprio ciclo de Krebs; passa os elétrons do FADH₂ à ubiquinona",
          "não",
        ],
        ["Ubiquinona (coenzima Q)", "carregador pequeno que se move dentro da bicamada", "—"],
        ["Complexo III (citocromo b-c1)", "recebe da ubiquinona e passa ao citocromo c", "sim"],
        [
          "Citocromo c",
          "proteína pequena e solúvel no espaço das cristas; leva um elétron por vez ao complexo IV",
          "—",
        ],
        [
          "Complexo IV (citocromo c oxidase)",
          "junta 4 elétrons e 4 prótons a uma molécula de O₂ e forma 2 H₂O",
          "sim",
        ],
      ],
    },
    {
      type: "destaque",
      tone: "memorize",
      title: "A ordem que cai na prova",
      text: "**NADH → I → Q → III → citocromo c → IV → O₂.** O FADH₂ entra pelo **II**, pula o complexo I e, por isso, bombeia menos prótons e rende menos ATP. O **oxigênio** é o aceptor final: o complexo IV responde por cerca de **90%** do oxigênio que a célula consome (Alberts).",
    },
    {
      type: "texto",
      text: "**O resultado é um gradiente.** Com os prótons bombeados, a matriz fica com **pH perto de 8** e **negativa** em relação ao espaço intermembranas. O Alberts soma as duas partes, a elétrica (cerca de **150 mV**) e a de pH (meia unidade), e chega a cerca de **180 mV**: é a **força próton-motriz**. Ela move a ATP-sintase, mas também puxa metabólitos e proteínas para dentro da matriz.",
    },
    fontes(
      S.jcOxidativa,
      S.albAcoplamento,
      S.albGradiente,
      S.albComplexos,
      S.albOxidase,
      S.albCaminho,
    ),

    // ------------------------------------------- 5. ATP-sintase
    { type: "secao", title: "5. Quimiosmose e a ATP-sintase, uma turbina de proteína" },
    {
      type: "texto",
      text: "A ideia de que a energia passa por um **gradiente de prótons** é a **teoria quimiosmótica**. Em duas etapas: primeiro, a cadeia transforma a energia dos elétrons em gradiente; depois, os prótons voltam à matriz **a favor do gradiente** pela ATP-sintase, que converte esse fluxo em ATP. O Junqueira chama a ATP-sintase de **ATP-sintetase** e a reconhece nos **corpúsculos elementares** da membrana interna.",
    },
    esquema(
      "atp-sintase",
      "A ATP-sintase: na membrana, o anel de subunidades c gira como uma turbina quando os prótons passam pela subunidade a; a haste central gira junto dentro da cabeça F1, de 3 α e 3 β, que fica presa pela haste lateral. A cada volta saem 3 ATP.",
    ),
    {
      type: "lista",
      items: [
        "**Duas partes.** A **Fo**, na membrana, é o rotor: um **anel de subunidades c** (8 nos mamíferos) ao lado da **subunidade a**, que tem dois meios-canais para os prótons. A **F1**, na matriz, é a cabeça: **3 subunidades α e 3 β** alternadas.",
        "**O giro.** Cada próton entra por um meio-canal, se prende ao anel, dá quase uma volta com ele e sai para a matriz pelo outro. O anel gira e leva junto a **haste central**, a cerca de **8.000 rotações por minuto**.",
        "**A síntese.** A haste, girando dentro da cabeça, muda a forma de cada **β**, que prende ADP e fosfato, forma ATP e o solta. São **3 ATP por volta**; com 8 subunidades c, isso dá cerca de **3 prótons por ATP**.",
        "**O estator.** Uma haste lateral prende a cabeça para que ela não gire junto com o rotor.",
        "**Ela é reversível.** Se o gradiente cai, a ATP-sintase pode gastar ATP para bombear prótons ao contrário.",
      ],
    },
    {
      type: "texto",
      text: "**Dímeros fazem as cristas.** O Alberts mostra que as ATP-sintases se juntam em **pares** e formam fileiras na ponta das cristas, dobrando a membrana. Sem os dímeros, as cristas não se formam. **Troca ADP por ATP:** a membrana interna é impermeável, e o ATP feito na matriz só sai por uma transportadora que troca **um ATP que sai por um ADP que entra**, empurrada pelo próprio gradiente; outra traz o fosfato.",
    },
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Onde vai a outra metade",
      text: "Mesmo com tudo acoplado, a conversão não é perfeita: pelo Junqueira, cerca de **metade** da energia da oxidação fica no ATP e a outra metade vira **calor**, que ajuda a manter a temperatura do corpo. O Alberts dá a mesma ordem de grandeza.",
    },
    fontes(
      S.jcMatriz,
      S.jcCristas,
      S.jcLocalizacao,
      S.albAcoplamento,
      S.albSintase,
      S.albAnelC,
      S.albDimeros,
      S.albCarreadores,
    ),

    // ------------------------------------ 6. desacopladores
    { type: "secao", title: "6. Desacoplar dá calor; bloquear mata" },
    {
      type: "texto",
      text: "O ATP só sai porque os prótons são obrigados a voltar pela ATP-sintase. Se existir **outro caminho** para eles voltarem, a cadeia continua funcionando e consumindo oxigênio, mas a energia vira **calor** em vez de ATP: a respiração fica **desacoplada**. Se, ao contrário, a cadeia for **bloqueada**, os prótons param de ser bombeados e o ATP acaba.",
    },
    esquema(
      "desacopladores",
      "Três situações na membrana interna: acoplada, os prótons voltam pela ATP-sintase e sai ATP; desacoplada, voltam pela termogenina ou pelo dinitrofenol e sai calor; bloqueada, o cianeto prende o complexo IV e nada se move.",
    ),
    {
      type: "lista",
      items: [
        "**Termogenina (proteína desacopladora).** Existe na membrana interna das células do **tecido adiposo multilocular**, a **gordura parda**. Quando é preciso gerar calor, ela abre um caminho de volta para os prótons. Serve ao recém-nascido, aos animais que hibernam e à adaptação ao frio.",
        "**Dinitrofenol (DNP).** É uma molécula anfipática que se dissolve na membrana interna e deixa os prótons atravessarem. A cadeia acelera, o ATP cai e o corpo esquenta. O Alberts lembra que já foi usado para emagrecer.",
        "**Cianeto (e azida).** Prendem-se ao ferro do heme da **citocromo c oxidase** (complexo IV). Os elétrons não chegam ao oxigênio, a cadeia para, o gradiente some e a célula fica sem ATP mesmo com oxigênio disponível.",
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Desacoplar não é o mesmo que bloquear",
      text: "Com um **desacoplador**, o consumo de O₂ **sobe** e o ATP cai: a energia sai como calor. Com o **cianeto**, o consumo de O₂ **para** e o ATP cai: a energia nem é liberada. A doença de Luft, na seção 9, é um caso natural de mitocôndria desacoplada.",
    },
    fontes(S.jcOxidativa, S.jcMatriz, S.albOxidase, S.albCarreadores, S.albDnp),

    // ------------------------------------ 7. importação
    { type: "secao", title: "7. Como as proteínas entram na mitocôndria" },
    {
      type: "texto",
      text: "A mitocôndria tem cerca de **mil** proteínas diferentes, mas o seu DNA codifica só **13**. Quase todas são feitas em **ribossomos livres do citosol** e entram **depois de prontas**, sem passar pelo retículo nem pelo Golgi. Mitocôndrias novas não surgem do nada: crescem importando proteínas e lipídeos e se dividem.",
    },
    esquema(
      "importacao-mitocondrial",
      "A entrada de uma proteína na matriz: a hsp70 do citosol a mantém desdobrada; o sinal positivo da ponta passa pelo TOM e pelo TIM23 num ponto de contato e é puxado pelo potencial da membrana interna; dentro, outra hsp70 puxa, a peptidase corta o sinal e a hsp60 ajuda a dobrar.",
    ),
    {
      type: "etapas",
      items: [
        {
          title: "O sinal",
          text: "As proteínas da matriz têm, na ponta inicial, uma **sequência-sinal** que forma uma hélice com **cargas positivas de um lado** e hidrofóbica do outro. Receptores da membrana externa a reconhecem.",
        },
        {
          title: "Desdobrada",
          text: "A proteína só passa **esticada**. No citosol, a chaperona **hsp70** a mantém desdobrada, gastando ATP; uma proteína já dobrada não entra.",
        },
        {
          title: "Duas portas de uma vez",
          text: "O **TOM**, na membrana externa, recebe todas as proteínas que vêm do núcleo. Para a matriz, a cadeia passa também pelo **TIM23** da membrana interna, nos **pontos de contato** entre as duas membranas.",
        },
        {
          title: "A energia",
          text: "O **potencial elétrico** da membrana interna, com a matriz negativa, puxa o sinal positivo. Dentro, a **hsp70 mitocondrial** puxa o resto da cadeia, gastando ATP.",
        },
        {
          title: "Acabamento",
          text: "Uma **peptidase** da matriz corta o sinal, e a chaperona **hsp60** ajuda a proteína a se dobrar.",
        },
      ],
    },
    {
      type: "texto",
      text: "**Outras portas.** O Alberts descreve mais translocadores: o **SAM** põe na membrana externa as proteínas em barril β, como as porinas; o **TIM22** põe na membrana interna as transportadoras, como a que troca ADP por ATP; e o **OXA** insere na membrana interna as proteínas feitas dentro da própria mitocôndria.",
    },
    fontes(
      S.jcGenoma,
      S.albImportGeral,
      S.albTranslocadores,
      S.albDesenoveladas,
      S.albPotencialImport,
    ),

    // ------------------------------------ 8. DNA mitocondrial
    { type: "secao", title: "8. Um genoma próprio, mas incompleto" },
    {
      type: "texto",
      text: "A matriz tem **DNA circular**, em várias cópias, e as máquinas para usá-lo: RNAs e **ribossomos** próprios, menores que os do citosol. Pelo Junqueira, o genoma mitocondrial humano tem **16.569 nucleotídeos** e **37 genes**: **2** de RNA ribossômico, **22** de RNA transportador e **13** de RNA mensageiro. As 13 proteínas são todas peças da cadeia respiratória e da ATP-sintase.",
    },
    esquema(
      "dna-mitocondrial",
      "O DNA mitocondrial humano: um anel de cerca de 16.600 pares de bases com 13 genes de proteína, 2 de RNA ribossômico e 22 de RNA transportador. O resto das cerca de mil proteínas da organela vem do núcleo.",
    ),
    {
      type: "lista",
      items: [
        "**Compacto.** Quase não tem DNA que não codifica e **não tem íntrons**: o RNA mensageiro tem só éxons.",
        "**Código diferente.** **4 dos 64 códons** têm sentido diferente do código universal; nos mamíferos, por exemplo, **UGA** lê **triptofano**, e não parada.",
        "**Ribossomo de tipo bacteriano.** O **cloranfenicol** inibe a síntese de proteínas da mitocôndria e das bactérias, mas não a do citosol; a **ciclo-heximida** faz o contrário. No Junqueira, células HeLa tratadas com cloranfenicol perdem cristas.",
        "**Dependente do núcleo.** As enzimas do Krebs, a maior parte da cadeia, a polimerase do DNA mitocondrial e as proteínas dos seus ribossomos vêm de genes **nucleares**. A organela não sobrevive sozinha.",
      ],
    },
    {
      type: "texto",
      text: "**Por que guardar esses 13 genes?** O Alberts sugere que as proteínas codificadas na própria mitocôndria são as mais **hidrofóbicas**, difíceis de importar. Manter o genoma custa caro: são necessárias mais de 90 proteínas nucleares só para isso.",
    },
    fontes(
      S.jcGenoma,
      S.jcOrigem,
      S.jcDoencas,
      S.albGenomaSimples,
      S.albCodigo,
      S.albUga,
      S.albEnvelhecimento,
    ),

    // ------------------------------------ 9. herança e doenças
    { type: "secao", title: "9. Herança materna, heteroplasmia e doenças" },
    {
      type: "texto",
      text: "As mitocôndrias do zigoto vêm do **óvulo**. O ovócito humano tem cerca de **100 mil cópias** de DNA mitocondrial; o espermatozoide tem poucas, e as mitocôndrias dele são **eliminadas** no embrião por autofagia. Por isso, homens e mulheres podem ter uma doença mitocondrial, mas **só as mulheres a transmitem**, a todos os filhos.",
    },
    esquema(
      "heranca-mitocondrial",
      "A herança mitocondrial: o óvulo leva uma mistura de DNA normal e mutado (heteroplasmia); as mitocôndrias do espermatozoide são eliminadas; nas divisões, a partilha ao acaso deixa cada tecido com uma proporção, e acima de um limiar a célula falha.",
    ),
    {
      type: "lista",
      items: [
        "**Heteroplasmia.** Numa mesma célula convivem mitocôndrias com DNA normal e com DNA mutado. Nas divisões, elas se repartem **ao acaso**, e cada tecido acaba com uma proporção diferente.",
        "**Limiar.** A célula só falha quando a proporção de DNA mutado passa de um limite. Por isso os sintomas **variam** muito, até entre irmãos.",
        "**Quem sofre primeiro.** Os tecidos que mais dependem de ATP: **músculo** e **sistema nervoso**, e também os túbulos renais.",
        "**Mutação frequente.** O DNA mitocondrial muda mais que o nuclear (veja as divergências, seção 13): fica perto dos radicais de oxigênio da cadeia e tem reparo mais simples. As várias cópias protegem a célula.",
        "**Nem toda doença mitocondrial é materna.** Como a maioria das proteínas da organela vem do núcleo, muitas doenças seguem a herança **mendeliana** comum.",
      ],
    },
    {
      type: "tabela",
      head: ["Doença (Junqueira)", "O que falha", "O que se vê"],
      rows: [
        [
          "Doença de Luft",
          "mitocôndrias desacopladas: respiram sem produzir ATP na mesma proporção",
          "mais mitocôndrias no músculo; metabolismo basal alto, que imita hipertireoidismo",
        ],
        [
          "Miopatia mitocondrial infantil",
          "enzimas da cadeia respiratória",
          "doença fatal da infância, com lesão de músculo e rim",
        ],
      ],
    },
    figuraCommons(
      "citologia-fibras-vermelhas-rasgadas",
      "Biópsia de músculo esquelético numa miopatia mitocondrial, em coloração tricrômica de Gomori (descrição do autor da foto). A maioria das fibras está normal, em verde-azulado; duas destoam, com rede e borda avermelhadas: são as chamadas fibras vermelhas rasgadas. Repare que só algumas fibras estão afetadas.",
    ),
    {
      type: "destaque",
      tone: "aprofundar",
      title: "Mitocôndria e envelhecimento",
      text: "A cadeia respiratória é a principal fonte de **radicais de oxigênio** da célula, como o superóxido. O Alberts apresenta a ideia de que as mutações do DNA mitocondrial se **acumulam com a idade**, cada célula com as suas, até que algumas passem do limiar e falhem. A **fusão** das mitocôndrias ajuda, misturando cópias boas e ruins.",
    },
    fontes(S.jcDoencas, S.jcGenoma, S.albMaterna, S.albDoencas, S.albEnvelhecimento),

    // ------------------------------------ 10. outras funções
    { type: "secao", title: "10. Muito além do ATP" },
    {
      type: "lista",
      items: [
        "**Apoptose.** Na morte celular programada, a membrana externa deixa sair o **citocromo c** e outras proteínas do espaço intermembranas, que ativam as **caspases** no citosol.",
        "**Cálcio.** As mitocôndrias captam cálcio e funcionam como tampão; a matriz tem grânulos densos ricos em cálcio.",
        "**Esteroides.** Etapas da síntese de hormônios esteroides ocorrem na mitocôndria; daí as cristas tubulares das células da adrenal.",
        "**Ciclo da ureia.** No hepatócito, dois passos do ciclo da ureia ficam na matriz.",
        "**Heme e ferro-enxofre.** A mitocôndria faz partes do grupo heme e os centros de ferro-enxofre que muitas proteínas usam.",
        "**Lipídeos.** O citrato exportado ao citosol vira matéria-prima de ácidos graxos; a membrana interna faz a cardiolipina e outros fosfolipídeos.",
      ],
    },
    fontes(S.jcMatriz, S.jcCristas, S.albPapeis, S.albApoptose),

    // ------------------------------------ 11. origem
    { type: "secao", title: "11. Uma bactéria que ficou" },
    {
      type: "texto",
      text: "A **teoria da endossimbiose** explica muito do que vimos. Uma célula ancestral englobou bactérias aeróbias, que não foram digeridas e passaram a viver dentro dela; com o tempo, viraram mitocôndrias e transferiram a maior parte dos genes para o núcleo. A hospedeira ganhou a respiração aeróbia e um jeito de **se livrar do oxigênio**, tóxico para ela.",
    },
    esquema(
      "endossimbiose",
      "A origem endossimbiótica: a célula engloba uma bactéria aeróbia, que fica numa vesícula e vira mitocôndria. A membrana externa lembra a da célula; a interna, a da bactéria.",
    ),
    {
      type: "lista",
      items: [
        "**Duas membranas, duas origens.** Pelo Junqueira, a membrana externa vem da membrana da célula que englobou; a interna, da própria bactéria. Por isso a interna tem cardiolipina e a cadeia respiratória, como a membrana de uma bactéria.",
        "**DNA circular** próprio, como o de bactéria.",
        "**Ribossomos de tipo bacteriano**, sensíveis aos mesmos antibióticos (cloranfenicol).",
        "**Divisão por fissão**: mitocôndria nova vem de mitocôndria que já existe.",
        "**Parente vivo.** Pelo Alberts, o ancestral foi uma **α-proteobactéria**; as riquétsias estão entre os parentes atuais. O SAM, que põe as porinas na membrana externa, tem um equivalente nas bactérias.",
      ],
    },
    fontes(S.jcOrigem, S.jcMembranas, S.albOrigem, S.albPotencialImport, S.albFissao),

    // ------------------------------------ 12. clínica
    { type: "secao", title: "12. A mitocôndria na clínica" },
    {
      type: "tabela",
      head: ["Situação", "O que acontece na mitocôndria", "Consequência"],
      rows: [
        [
          "Intoxicação por cianeto",
          "o cianeto se liga ao ferro do heme do complexo IV",
          "a cadeia para; a célula fica sem ATP mesmo com oxigênio",
        ],
        [
          "Dinitrofenol",
          "abre caminho para os prótons atravessarem a membrana interna",
          "o ATP cai, a respiração acelera e sobra calor",
        ],
        [
          "Gordura parda",
          "a termogenina desacopla a respiração de propósito",
          "calor no recém-nascido, na hibernação e no frio",
        ],
        [
          "Doença de Luft",
          "respiração desacoplada",
          "metabolismo basal alto, parecido com hipertireoidismo",
        ],
        [
          "Mutações do DNA mitocondrial",
          "peças da cadeia ou da ATP-sintase falham",
          "herança materna, heteroplasmia; músculo e nervo mais afetados",
        ],
        [
          "Cloranfenicol",
          "inibe os ribossomos de tipo bacteriano, inclusive os da mitocôndria",
          "menos proteínas da cadeia; em cultura, menos cristas",
        ],
      ],
    },
    fontes(
      S.jcOxidativa,
      S.jcMatriz,
      S.jcOrigem,
      S.jcDoencas,
      S.albOxidase,
      S.albCarreadores,
      S.albDoencas,
    ),

    // ------------------------------------ 13. divergências
    { type: "secao", title: "13. Onde os livros divergem" },
    {
      type: "lista",
      items: [
        "**ATP por glicose.** Junqueira: **38** (2 da glicólise + 36), com três pontos de síntese na cadeia. Alberts: cerca de **30**, porque um NADH rende cerca de 2,5 ATP e um FADH₂ cerca de 1,5. O número do Alberts é o das medidas mais novas; na prova, cite o livro.",
        "**Taxa de mutação do DNA mitocondrial.** Junqueira: **5 a 10 vezes** a do DNA nuclear num trecho e **10 vezes ou mais** em outro. Alberts: cerca de **100 vezes**. A ideia é a mesma: muda bem mais rápido.",
        "**O tamanho do genoma.** Junqueira: **16.569 nucleotídeos**, o número exato do genoma humano. Alberts: cerca de **16.600 pares de bases**, arredondado.",
        "**A origem.** Junqueira: bactérias aeróbias englobadas por uma célula eucarionte anaeróbia. Alberts: o eucarioto nasceu da associação de uma **arqueia** com uma **α-proteobactéria**, há cerca de 1,6 bilhão de anos. O Alberts é mais recente.",
        "**Os nomes.** O que o Junqueira chama de **ATP-sintetase** e de **corpúsculos elementares** é a **ATP-sintase** do Alberts (e a cabeça F1). A **termogenina** do Junqueira é a **proteína desacopladora** do Alberts, e o **tecido adiposo multilocular** é a **gordura marrom** (parda).",
      ],
    },
    fontes(
      S.jcResumo,
      S.jcEnergia,
      S.jcOxidativa,
      S.jcGenoma,
      S.jcOrigem,
      S.jcDoencas,
      S.albRendimento,
      S.albGenomaSimples,
      S.albCodigo,
      S.albOrigem,
      S.albCarreadores,
    ),

    // ------------------------------------ 14. armadilhas
    { type: "secao", title: "14. Armadilhas de prova" },
    {
      type: "lista",
      ordered: true,
      items: [
        '**"A glicólise ocorre na mitocôndria"**: ocorre no citosol e não precisa de O₂.',
        '**"O ciclo de Krebs consome oxigênio"**: não; só a etapa final da cadeia, no complexo IV, consome O₂.',
        '**"A membrana externa é impermeável"**: impermeável é a interna; a externa tem porinas.',
        '**"Os prótons são bombeados para dentro da matriz"**: são bombeados para fora, para o espaço intermembranas; voltam à matriz pela ATP-sintase.',
        '**"O complexo II bombeia prótons"**: não bombeia; por isso o FADH₂ rende menos ATP.',
        '**"O cianeto desacopla a cadeia"**: o cianeto bloqueia o complexo IV; quem desacopla são o dinitrofenol e a termogenina.',
        '**"Todas as proteínas da mitocôndria são codificadas no DNA mitocondrial"**: só 13; cerca de mil vêm do núcleo.',
        '**"As proteínas mitocondriais passam pelo RE e pelo Golgi"**: vêm de ribossomos livres e entram desdobradas pelo TOM e pelo TIM.',
        '**"O pai também transmite o DNA mitocondrial"**: as mitocôndrias do espermatozoide são eliminadas; a herança é materna.',
        '**"Toda doença mitocondrial é de herança materna"**: muitas vêm de genes nucleares e seguem a herança mendeliana.',
      ],
    },
    fontes(
      S.jcEnergia,
      S.jcOxidativa,
      S.jcMembranas,
      S.jcGenoma,
      S.jcDoencas,
      S.albQuimiosmose,
      S.albComplexos,
      S.albOxidase,
      S.albTranslocadores,
      S.albMaterna,
      S.albDoencas,
    ),

    // ------------------------------------------------- caderno
    {
      type: "caderno",
      title: "Para o caderno",
      lines: [
        "Mitocôndria: 0,5–1 × 0,5–10 µm; até 20% do citoplasma; dinâmica (fissão, fusão, rede).",
        "Externa: porinas (até ~5 kDa), colesterol. Interna: impermeável, cardiolipina, ~75% proteína, cristas. Matriz: Krebs, β-oxidação, DNA, ribossomos, grânulos de Ca²⁺.",
        "Cristas tubulares: células de esteroides (adrenal). Corpúsculos elementares = ATP-sintase (F1).",
        "Glicólise (citosol): 2 piruvato + 2 ATP. Piruvato-desidrogenase → acetil-CoA + CO₂. β-oxidação → acetil-CoA.",
        "Krebs: acetil-CoA + oxalacetato → citrato; CO₂ + NADH + FADH₂; não usa O₂.",
        "Cadeia: NADH → I → Q → III → cit c → IV → O₂ → H₂O. Bombeiam: I, III, IV. II não bombeia.",
        "Gradiente: matriz pH ~8 e negativa; ~180 mV (força próton-motriz).",
        "ATP-sintase: Fo (anel c, 8 nos mamíferos; subunidade a) + F1 (3α + 3β); ~8.000 rpm; 3 ATP/volta; ~3 H⁺/ATP; dímeros formam cristas.",
        "ATP por glicose: 38 (Junqueira) ou ~30 (Alberts: NADH 2,5; FADH₂ 1,5). ~Metade da energia vira calor.",
        "Desacopladores: termogenina (gordura parda), dinitrofenol → calor, O₂ sobe, ATP cai. Cianeto e azida: bloqueiam o IV.",
        "Importação: sinal N-terminal anfipático (+); hsp70 fora; TOM + TIM23 no ponto de contato; potencial + ATP; peptidase; hsp60.",
        "DNAmt: circular, 16.569 nt, 37 genes (13 proteínas, 22 tRNA, 2 rRNA); sem íntrons; UGA = Trp; ~1.000 proteínas do núcleo.",
        "Cloranfenicol inibe ribossomo mitocondrial e bacteriano; ciclo-heximida, o citosólico.",
        "Herança materna; ovócito ~100 mil cópias; heteroplasmia + limiar → sintomas variáveis; músculo e nervo.",
        "Luft: desacoplada, metabolismo alto (imita hipertireoidismo). Miopatia mitocondrial infantil: fatal, músculo e rim.",
        "Outras funções: apoptose (cit c → caspases), Ca²⁺, esteroides, ureia, heme, Fe-S, lipídeos.",
        "Endossimbiose: α-proteobactéria; externa do hospedeiro, interna da bactéria; DNA circular; fissão.",
      ],
    },

    // ------------------------------------------------ perguntas
    { type: "secao", title: "Perguntas para testar" },
    {
      type: "perguntas",
      items: [
        {
          q: "**Fixação.** Compare a membrana externa e a membrana interna da mitocôndria quanto à permeabilidade e à composição.",
          a: "A externa tem porinas, que a tornam permeável a moléculas de até cerca de 5.000 dáltons, e tem colesterol, como a membrana da célula. A interna é impermeável a íons, rica em cardiolipina e em proteínas (cadeia respiratória, ATP-sintase e transportadoras) e se dobra em cristas.",
          sources: toSourceRefs([S.jcMembranas, S.jcCristas, S.albMembranas]),
        },
        {
          q: "**Fixação.** Onde ocorrem a glicólise, o ciclo de Krebs e a cadeia respiratória?",
          a: "A glicólise no citosol; o ciclo de Krebs na matriz mitocondrial; a cadeia respiratória e a ATP-sintase na membrana interna, sobretudo nas cristas.",
          sources: toSourceRefs([S.jcOxidativa, S.albCristas]),
        },
        {
          q: "**Fixação.** Coloque em ordem o caminho dos elétrons do NADH até o oxigênio e diga quais complexos bombeiam prótons.",
          a: "NADH → complexo I → ubiquinona → complexo III → citocromo c → complexo IV → O₂, que vira água. Bombeiam prótons os complexos I, III e IV; o complexo II, que recebe os elétrons do FADH₂, não bombeia.",
          sources: toSourceRefs([S.albComplexos, S.albCaminho]),
        },
        {
          q: "**Fixação.** Quantos genes tem o DNA mitocondrial humano e o que eles codificam?",
          a: "Pelo Junqueira, 37 genes em 16.569 nucleotídeos: 2 de RNA ribossômico, 22 de RNA transportador e 13 de RNA mensageiro, que dão proteínas da cadeia respiratória e da ATP-sintase.",
          sources: toSourceRefs([S.jcGenoma, S.albCodigo]),
        },
        {
          q: "**Compreensão.** Explique a teoria quimiosmótica em duas etapas.",
          a: "Primeiro, a energia dos elétrons que descem pela cadeia é usada para bombear prótons da matriz para o espaço intermembranas, criando um gradiente elétrico e de pH. Depois, os prótons voltam à matriz a favor do gradiente pela ATP-sintase, que usa esse fluxo para fazer ATP a partir de ADP e fosfato.",
          sources: toSourceRefs([S.albAcoplamento, S.albGradiente, S.jcMatriz]),
        },
        {
          q: "**Compreensão.** Como o fluxo de prótons vira ATP dentro da ATP-sintase?",
          a: "Os prótons passam pela subunidade a e fazem girar o anel de subunidades c, na membrana. O anel leva junto a haste central, que gira dentro da cabeça F1 de 3 α e 3 β; cada β muda de forma a cada volta, prende ADP e fosfato, forma ATP e o solta. São 3 ATP por volta.",
          sources: toSourceRefs([S.albSintase, S.albAnelC]),
        },
        {
          q: "**Compreensão.** Por que o FADH₂ rende menos ATP que o NADH?",
          a: "Porque os seus elétrons entram pelo complexo II, que não bombeia prótons, e pulam o complexo I. Menos prótons são bombeados por par de elétrons e, por isso, sai menos ATP: cerca de 1,5 contra 2,5 pelo Alberts.",
          sources: toSourceRefs([S.albComplexos, S.albRendimento]),
        },
        {
          q: "**Compreensão.** Por que uma proteína mitocondrial precisa estar desdobrada para entrar, e de onde vem a energia da importação?",
          a: "Porque ela atravessa os canais estreitos do TOM e do TIM23 como uma cadeia esticada; a hsp70 do citosol a mantém assim. A energia vem do ATP gasto pelas hsp70 de fora e de dentro e do potencial elétrico da membrana interna, que puxa o sinal positivo para a matriz negativa.",
          sources: toSourceRefs([S.albDesenoveladas, S.albPotencialImport, S.jcGenoma]),
        },
        {
          q: "**Aplicação.** Um paciente intoxicado por cianeto e outro que tomou dinitrofenol ficam com pouco ATP. Por que o consumo de oxigênio é diferente nos dois?",
          a: "O cianeto bloqueia o complexo IV: os elétrons não chegam ao O₂, a cadeia para e o consumo de oxigênio cai. O dinitrofenol deixa os prótons voltarem pela membrana sem passar pela ATP-sintase: a cadeia acelera e o consumo de oxigênio sobe, mas a energia vira calor em vez de ATP.",
          sources: toSourceRefs([S.albOxidase, S.jcOxidativa, S.jcMatriz]),
        },
        {
          q: "**Aplicação.** Um recém-nascido exposto ao frio mantém a temperatura sem tremer. Que organela e que proteína explicam isso?",
          a: "As mitocôndrias das células do tecido adiposo multilocular (gordura parda), com a termogenina, uma proteína desacopladora da membrana interna. Ela deixa os prótons voltarem à matriz sem passar pela ATP-sintase, e a energia do gradiente sai como calor.",
          sources: toSourceRefs([S.jcMatriz, S.albCarreadores]),
        },
        {
          q: "**Aplicação.** Uma mulher tem uma doença por mutação do DNA mitocondrial. O que esperar dos filhos dela e dos filhos de um irmão afetado?",
          a: "Ela pode transmitir a mutação a todos os filhos, homens e mulheres, porque o DNA mitocondrial vem do óvulo; mas a gravidade varia, pela heteroplasmia e pelo limiar em cada tecido. O irmão afetado não transmite, porque as mitocôndrias do espermatozoide são eliminadas no embrião.",
          sources: toSourceRefs([S.jcDoencas, S.albMaterna, S.albDoencas]),
        },
        {
          q: "**Aplicação.** Por que um antibiótico como o cloranfenicol pode afetar a mitocôndria e não a síntese de proteínas do citosol?",
          a: "Porque os ribossomos mitocondriais são de tipo bacteriano: o cloranfenicol inibe os das bactérias e os da mitocôndria, mas não os do citosol. Em cultura, células tratadas perdem cristas, porque faltam as proteínas da cadeia feitas na mitocôndria.",
          sources: toSourceRefs([S.jcOrigem, S.jcDoencas, S.albOrigem]),
        },
        {
          q: "**Integração.** Cite três evidências de que a mitocôndria descende de uma bactéria.",
          a: "DNA circular próprio; ribossomos de tipo bacteriano, sensíveis aos mesmos antibióticos; divisão por fissão a partir de mitocôndrias que já existem; e a membrana interna parecida com a de bactéria, com cardiolipina e a cadeia respiratória.",
          sources: toSourceRefs([S.jcOrigem, S.jcCristas, S.albOrigem]),
        },
        {
          q: "**Integração.** Na doença de Luft, o músculo tem mais mitocôndrias, e mesmo assim o paciente parece ter hipertireoidismo. Como isso se explica?",
          a: "As mitocôndrias estão desacopladas: a cadeia trabalha e consome oxigênio, mas boa parte da energia sai como calor e não como ATP. O metabolismo basal sobe, como no hipertireoidismo, e o músculo mostra mais mitocôndrias que o normal.",
          sources: toSourceRefs([S.jcDoencas]),
        },
      ],
    },
  ],
};
