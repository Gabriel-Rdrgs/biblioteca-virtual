import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: cartilagem. Escrita a partir do Gartner (cap. 7) e integrada à
 * Parte 3 (Cap. 7) do Tratado Ilustrado dos Tecidos Conjuntivos; a lâmina
 * é do TCGA (CC BY 3.0).
 */

const TRATADO: FigureCredit = {
  author: "Atlas da Turma XVI (ilustração didática baseada em Gartner)",
  license: "Própria",
};

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });
const q = (question: string, answer: string, ...src: Provenance[]) => ({ q: question, a: answer, sources: toSourceRefs(src) });

export const histologiaCartilagem: Lesson = {
  areaId: "histologia",
  axisId: "cartilagem",
  lead: "Conjuntivo especializado avascular de matriz firme e flexível: pericôndrio, linhagem condrogênica, crescimento intersticial vs. aposição, zoneamento da matriz, três subtipos, regulação hormonal e disco intervertebral.",
  reviewStatus: "ok",
  next: [
    { kind: "topico", slug: "histologia-tecido-osseo", why: "Como a cartilagem hialina serve de molde para o osso endocondral" },
    { kind: "topico", slug: "histologia-pulmao", why: "Onde a cartilagem some na árvore respiratória: o bronquíolo" },
  ],
  sources: G,
  blocks: [
    {
      type: "panorama",
      items: [
        { eyebrow: "Eixo 1 · Avascularidade", title: "Nutrição por difusão na água de hidratação e exceções sem pericôndrio" },
        { eyebrow: "Eixo 2 · Crescimento & Matriz", title: "Intersticial (grupos isógenos) vs. aposição; cápsula, territorial e interterritorial" },
        { eyebrow: "Eixo 3 · Três Subtipos", title: "Hialina (colágeno II), elástica (elastina) e fibrocartilagem (colágeno I)" },
        { eyebrow: "Eixo 4 · Regulação & Disco", title: "Hormônios, vitaminas A/C/D, núcleo pulposo, ânulo fibroso e reparo limitado" },
      ],
    },
    { type: "secao", eyebrow: "Capítulo 7", title: "1. Avascularidade, pericôndrio e linhagem celular" },
    {
      type: "texto",
      text: "A **cartilagem** é um tecido conjuntivo especializado de suporte composto por **condrócitos** alojados em **lacunas** dentro de uma matriz extracelular rígida e flexível. **Não possui vasos sanguíneos, linfáticos nem nervos**: os nutrientes chegam exclusivamente por **difusão através da água de hidratação da matriz** a partir dos vasos do **pericôndrio** — ou, na **cartilagem articular** (desprovida de pericôndrio), a partir do **fluido sinovial**.",
    },
    {
      type: "texto",
      text: "O **pericôndrio** é uma bainha de conjuntivo **denso não modelado** com duas camadas: a **fibrosa externa** (colágeno tipo I, fibroblastos e vasos) e a **celular interna** (células condrogênicas que se diferenciam em condroblastos). **Exceções sem pericôndrio:** cartilagem articular, placa epifisária e fibrocartilagem.",
    },
    {
      type: "figura",
      src: "/api/histologia/figuras/cartilagem-tres-tipos.webp",
      width: 1376,
      height: 768,
      caption:
        "**Comparação histológica dos três tipos de cartilagem:** hialina (pericôndrio, grupos isógenos e matriz territorial basófila), elástica (condrócitos maiores e densa rede de fibras elásticas) e fibrocartilagem (sem pericôndrio, fileiras paralelas de condrócitos entre feixes de colágeno tipo I).",
      credit: TRATADO,
    },
    {
      type: "tabela",
      head: ["Célula", "Origem", "Morfologia & ultraestrutura", "Função"],
      rows: [
        ["**Célula condrogênica**", "Mesênquima (camada interna do pericôndrio)", "Fusiforme estreita; núcleo oval; citoplasma escasso com ribossomos livres abundantes", "Diferencia-se em **condroblasto** ou célula osteoprogenitora"],
        ["**Condroblasto**", "Célula condrogênica ou mesênquima", "Arredondada e **basófila**; REG, Golgi e mitocôndrios desenvolvidos", "Sintetiza ativamente a matriz cartilaginosa"],
        ["**Condrócito**", "Condroblasto aprisionado em lacuna", "Jovem: organelas secretoras e glicogênio. Velho: quiescente, muitos ribossomos livres", "Mantém a matriz; divide-se em **grupos isógenos**; reversível a condroblasto"],
      ],
    },
    fontes(G.cartilagem, G.cartilagemCrescimento),
    { type: "secao", eyebrow: "Biofísica & Matriz", title: "2. Modos de crescimento e zoneamento da matriz hialina" },
    {
      type: "colunas",
      columns: [
        [
          {
            type: "destaque",
            tone: "conceito",
            title: "Crescimento intersticial (de dentro para fora)",
            text: "Mitose de condrócitos dentro das lacunas formando **grupos isógenos** (2 a 4+ células). É o **único modo** na cartilagem articular e alonga as placas epifisárias.",
          },
        ],
        [
          {
            type: "destaque",
            tone: "conceito",
            title: "Crescimento por aposição (da periferia)",
            text: "Células condrogênicas da camada interna do **pericôndrio** diferenciam-se em condroblastos, depositando nova matriz na borda ao longo da vida.",
          },
        ],
      ],
    },
    {
      type: "ficha",
      rows: [
        {
          label: "1. Cápsula pericelular (1–3 µm)",
          text: "Anel fino imediato junto à lacuna; protege o condrócito contra tensões mecânicas.",
        },
        {
          label: "2. Matriz territorial (~50 µm)",
          text: "Halo ao redor da lacuna/grupo isógeno; pobre em colágeno II e muito rica em condroitino-sulfato (**mais basófila e PAS+**).",
        },
        {
          label: "3. Matriz interterritorial",
          text: "Maior volume da matriz; rica em **colágeno tipo II** e relativamente mais pobre em proteoglicanos.",
        },
      ],
    },
    {
      type: "texto",
      text: "**Por que a cartilagem hialina parece homogênea ao microscópio óptico?** Embora o colágeno tipo II represente até 40% do peso seco da matriz, seu índice de refração é praticamente idêntico ao da substância fundamental hidratada. Agregados gigantes de **agrecano** atraem Na⁺ e água até compor **~80% do peso úmido** (resistência à compressão), enquanto ligações eletrostáticas GAG–colágeno e a glicoproteína **condronectina** garantem resistência à tração.",
    },
    fontes(G.cartilagemCrescimento, G.cartilagemTipos),
    { type: "secao", eyebrow: "Subtipos & Regulação", title: "3. Os três tipos de cartilagem e regulação sistêmica" },
    {
      type: "tabela",
      caption: "Comparativo dos três tipos de cartilagem (Gartner, Quadro 7.1).",
      head: ["Critério", "Cartilagem hialina", "Cartilagem elástica", "Fibrocartilagem"],
      rows: [
        ["**Fibras**", "**Colágeno tipo II** (e IX, X, XI)", "Colágeno II + **fibras elásticas**", "Feixes espessos de **colágeno tipo I** (acidófila)"],
        ["**Pericôndrio**", "Sim (exceto articular e placa epifisária)", "Sim (rico em fibras elásticas)", "**Não possui**"],
        ["**Condrócitos**", "Lacunas isoladas ou grupos isógenos", "Maiores e mais numerosos", "Alinhados em **fileiras paralelas**"],
        ["**Localizações**", "Nariz, laringe, traqueia, brônquios, costelas, articular, molde fetal", "Pavilhão auricular, tuba auditiva, epiglote, laringe (cuneiforme)", "**Discos intervertebrais** (ânulo fibroso), sínfise púbica, meniscos, inserção de tendões"],
      ],
    },
    {
      type: "tabela",
      caption: "Regulação hormonal e vitamínica da cartilagem hialina (Gartner, Quadro 7.2).",
      head: ["Fator sistêmico", "Efeito sobre a cartilagem e a placa epifisária"],
      rows: [
        ["**Tiroxina, testosterona, somatotrofina (GH)**", "Estimulam crescimento da cartilagem e formação de matriz (via IGF)"],
        ["**Cortisona, hidrocortisona, estradiol**", "Inibem crescimento da cartilagem e formação da matriz"],
        ["**Hipovitaminose A / Hipervitaminose A**", "Hipo: reduz espessura das placas | Hiper: acelera ossificação precoce das placas"],
        ["**Hipovitaminose C / Ausência de Vit. D**", "Vit. C: deforma placa e reduz matriz (escorbuto) | Vit. D: prolifera normal, mas não calcifica (raquitismo)"],
      ],
    },
    fontes(G.cartilagemTipos, G.cartilagemRegulacao),
    { type: "secao", eyebrow: "Clínica & Lâminas", title: "4. Disco intervertebral, reparo limitado e leitura das lâminas" },
    {
      type: "destaque",
      tone: "memorize",
      title: "Analogia do disco intervertebral: o pneu radial e a câmara de ar",
      text: "No disco intervertebral, o **núcleo pulposo** gelatinoso (derivado da notocorda, rico em ácido hialurônico; suas células desaparecem por volta dos 20 anos) age como uma **câmara de ar** que absorve compressão, enquanto o **ânulo fibroso** (lâminas oblíquas concêntricas de fibrocartilagem com colágeno I) age como os cintos cruzados de um **pneu radial** resistindo à tração. Sua ruptura posterior causa **hérnia de disco** com compressão radicular.",
    },
    {
      type: "texto",
      text: "**Reparo cartilaginoso:** por ser avascular e ter baixa taxa metabólica após a infância, lesões extensas não regeneram em cartilagem hialina perfeita — células do pericôndrio invadem a área e formam uma **cicatriz de tecido conjuntivo denso**. Com o envelhecimento, condrócitos hipertrofiam, morrem e a matriz pode sofrer calcificação.\n\nNa lâmina de **fibrocartilagem**, procure fileiras de condrócitos em \"fila indiana\" entre feixes rosados grossos de colágeno I, sem pericôndrio. Já na lâmina de laringe/faringe em HE, hialina e elástica se parecem; para destacar fibras elásticas usa-se **Orceína** (castanho) ou **Weigert** (azul).",
    },
    fontes(G.cartilagemTipos, G.cartilagemRegulacao),
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "fibrocartilagem" } },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "cartilagem" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Por que a cartilagem articular só cresce de forma intersticial?", "Porque é **desprovida de pericôndrio** (recebe nutrientes por difusão a partir do **fluido sinovial**).", G.cartilagem, G.cartilagemCrescimento),
        q("Qual cartilagem possui colágeno tipo I e ausência de pericôndrio?", "**Fibrocartilagem** (discos intervertebrais, sínfise púbica, meniscos e inserção de tendões).", G.cartilagemTipos),
        q("Qual a função da glicoproteína condronectina na cartilagem hialina?", "Ancora **integrinas** de condroblastos/condrócitos ao **colágeno tipo II** e aos GAGs da matriz.", G.cartilagemTipos, G.mecGlicoproteinas),
        q("O que é um grupo isógeno e qual zona da matriz o envolve imediatamente?", "São **2 a 4 ou mais condrócitos** originados por mitose na mesma lacuna (crescimento intersticial), envolvidos pela cápsula pericelular (1–3 µm) e pela **matriz territorial** (~50 µm, basófila/PAS+).", G.cartilagemCrescimento, G.cartilagemTipos),
        q("Quais são as camadas do pericôndrio e por que lesões extensas cicatrizam mal?", "Camada **fibrosa externa** (denso não modelado) e **celular interna** (condrogênica). Por ser avascular, lesões extensas cicatrizam com **tecido conjuntivo denso**.", G.cartilagemCrescimento, G.cartilagemRegulacao),
      ],
    },
  ],
};
