import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: Sangue, Esfregaço, Medula Óssea e Hematopoese.
 * Escrita a partir do Gartner (cap. 10) e integrada à Parte 5 (Cap. 10–11)
 * do Tratado Ilustrado dos Tecidos Conjuntivos; a figura é recortada da
 * lâmina (Cancer Moonshot Biobank, IDC, CC BY 4.0).
 */

const CMB: FigureCredit = {
  author: "Cancer Moonshot Biobank (NCI) · NCI Imaging Data Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};

const TRATADO: FigureCredit = {
  author: "Atlas da Turma XVI (ilustração didática baseada em Gartner)",
  license: "Própria",
};

const fontes = (...list: Provenance[]): SummaryBlock => ({ type: "fontes", sources: toSourceRefs(list) });
const fig = (n: number, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/esfregaco-sangue-${n}.webp`,
  width,
  height,
  caption,
  credit: CMB,
});
const figTratado = (file: string, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/${file}.webp`,
  width,
  height,
  caption,
  credit: TRATADO,
});
const q = (question: string, answer: string, ...src: Provenance[]) => ({ q: question, a: answer, sources: toSourceRefs(src) });

export const histologiaEsfregacoSangue: Lesson = {
  areaId: "histologia",
  axisId: "esfregaco-sangue",
  lead: "Plasma vs. soro, hemácias (banda 3), plaquetas (grânulos α, δ e λ), os cinco leucócitos no esfregaço de Romanovsky, medula óssea e hematopoese pré e pós-natal.",
  reviewStatus: "ok",
  next: [
    { kind: "topico", slug: "histologia-arteria-muscular", why: "O vaso por onde o sangue corre" },
    { kind: "topico", slug: "histologia-tecido-osseo", why: "O osso que abriga a medula hematopoética" },
  ],
  sources: G,
  blocks: [
    {
      type: "panorama",
      items: [
        { eyebrow: "Eixo 1 · Plasma & Hemácias", title: "Hematócrito, plasma vs. soro, proteínas hepáticas e proteína banda 3" },
        { eyebrow: "Eixo 2 · Plaquetas & Leucócitos", title: "Grânulos α, δ e λ; granulócitos, agranulócitos e células nulas (NK)" },
        { eyebrow: "Eixo 3 · Medula & Pré-Natal", title: "Medula vermelha vs. amarela reversível e 4 fases pré-natais" },
        { eyebrow: "Eixo 4 · Linhagens & Fatores", title: "Eritropoese, granulocitopoese, endomitose (64N) e fator steel/EPO/CSFs" },
      ],
    },
    { type: "secao", eyebrow: "Capítulo 10", title: "1. Sangue, plasma vs. soro e coloração do esfregaço" },
    {
      type: "texto",
      text: "O **sangue** é um tecido conjuntivo especializado fluido (pH 7,4; ~7% do peso corporal; ~5 litros no adulto) composto por elementos figurados suspensos no **plasma**. Centrifugado com anticoagulante (heparina), forma o **hematócrito**: **~55% plasma**, **~1% camada leucocitária** (leucócitos e plaquetas) e **~44% hemácias**. Sem anticoagulante, coagula e libera o **soro** (plasma desprovido dos fatores consumidos na coagulação).",
    },
    {
      type: "texto",
      text: "No esfregaço corado por misturas de **Romanovsky** (**Wright** ou **Giemsa**), o **azul de metileno** cora componentes ácidos em azul, a **eosina** cora componentes básicos em rosa e os **azures** conferem tons azul-avermelhados/púrpuras.",
    },
    figTratado(
      "esfregaco-sangue-elementos",
      1376,
      768,
      "**Atlas dos elementos figurados do sangue periférico (Romanovsky):** hemácias bicôncavas anucleadas (7,5 µm), plaquetas (2–4 µm), neutrófilo multilobulado, eosinófilo bilobulado, basófilo em S, linfócito e monócito reniforme.",
    ),
    figTratado(
      "esfregaco-sangue-grafico-hematocrito",
      1400,
      537,
      "**Frações do hematócrito (~55% plasma, ~44% hemácias, ~1% camada leucocitária) e distribuição percentual normal dos leucócitos** (Gartner, Quadro 10.3).",
    ),
    {
      type: "tabela",
      caption: "Principais proteínas plasmáticas (Gartner, Quadro 10.1).",
      head: ["Proteína plasmática", "Fonte", "Função fisiológica principal"],
      rows: [
        ["**Albumina** (60–69 kDa)", "Fígado", "Mantém a **pressão osmótica coloidal** e transporta metabólitos insolúveis"],
        ["**α- e β-Globulinas**", "Fígado", "Transportam íons metálicos, lipídios e vitaminas lipossolúveis"],
        ["**γ-Globulinas**", "**Plasmócitos**", "**Anticorpos** da defesa imunológica humoral"],
        ["**Fatores da coagulação**", "Fígado", "Protrombina e fibrinogênio → filamentos de fibrina na hemostasia"],
        ["**Complemento (C1–C9)**", "Fígado", "Destruição de microrganismos e amplificação inflamatória"],
        ["**Quilomícrons / VLDL / LDL**", "Intestino / Fígado", "Transporte de triglicerídios (quilomícrons, VLDL) e colesterol (LDL)"],
      ],
    },
    fontes(G.sangueTecido, G.sangueEsfregaco, G.sanguePlasmaProteinas),
    { type: "secao", eyebrow: "Elementos figurados", title: "2. Hemácias, plaquetas e os cinco leucócitos" },
    {
      type: "lista",
      items: [
        "**Hemácia (eritrócito):** disco **bicôncavo** anucleado de **7,5 µm** (vida média ~120 dias; removidas por macrófagos do baço, medula e fígado). Sem organelas, obtém ATP por **glicólise anaeróbica** e NADPH pela via das pentoses. A **anidrase carbônica** converte CO₂ em H⁺ + HCO₃⁻, que sai pela proteína integral **banda 3** em troca por Cl⁻ (**deslocamento do cloreto**). Na anemia ferropriva tornam-se microcíticas (palidez e unhas em colher).",
        "**Plaqueta (250–400 mil/mm³):** fragmento discoide anucleado de megacariócito (2–4 µm), com **hialômero** periférico (10–15 microtúbulos) e **granulômero** central.",
        "**Células nulas:** população linfocitoide circulante sem marcadores clássicos de T ou B, dividida em células-tronco circulantes e células **natural killer (NK)**, que destroem células tumorais ou infectadas por vírus independentemente do timo.",
      ],
    },
    {
      type: "tabela",
      caption: "Ultraestrutura plaquetária (Gartner, Quadro 10.4).",
      head: ["Estrutura plaquetária", "Localização", "Conteúdo e função"],
      rows: [
        ["**Sistema de túbulo aberto**", "Hialômero", "Acelera captação e liberação rápida de moléculas na ativação"],
        ["**Sistema tubular denso**", "Hialômero", "Sequestra **Ca²⁺** evitando adesividade precoce das plaquetas"],
        ["**Grânulos α** (300–500 nm)", "Granulômero", "Fibrinogênio, PDGF, tromboplastina plaquetária, trombospondina (reparo e coagulação)"],
        ["**Grânulos δ (corpos densos)**", "Granulômero", "Ca²⁺, ADP, ATP, serotonina, histamina, pirofosfatase (agregação e vasoconstrição)"],
        ["**Grânulos λ (lisossomos)**", "Granulômero", "Enzimas hidrolíticas para reabsorção posterior do coágulo"],
      ],
    },
    {
      type: "tabela",
      caption: "Quadro comparativo completo dos leucócitos (Gartner, Quadro 10.3).",
      head: ["Célula (%)", "Diâmetro", "Núcleo", "Grânulos específicos", "Conteúdo / função"],
      rows: [
        ["**Neutrófilo** (60–70%)", "9–12 µm", "3–4 lóbulos (Barr)", "0,1 µm, rosa-claro", "Colagenase IV, lactoferrina, lisozima; **fagocitose de bactérias**"],
        ["**Eosinófilo** (2–4%)", "10–14 µm", "2 lóbulos (salsicha)", "1–1,5 µm, rosa-escuro", "Proteína básica principal, histaminase; **parasitas e complexos Ag–Ac**"],
        ["**Basófilo** (<1%)", "8–10 µm", "Em forma de S", "0,5 µm, metacromáticos", "Histamina, heparina, ECF, NCF; receptores IgE; **inflamação/alergia**"],
        ["**Linfócito** (20–25%)", "8–10 µm", "Redondo e denso", "Nenhum", "T (celular) e B (humoral); faixa fina de citoplasma azul-claro"],
        ["**Monócito** (3–8%)", "**12–15 µm** (maior)", "**Reniforme**, excêntrico", "Nenhum", "HLA classe II, receptores Fc; migra ao conjuntivo e vira **macrófago**"],
      ],
    },
    fig(1, 800, 600, "A ~40×: hemácias rosadas, sem núcleo, um **neutrófilo** (no centro, núcleo em lóbulos) e um **linfócito** (embaixo, à direita, núcleo redondo e denso)."),
    fontes(G.hemacias, G.hemaciasCor, G.plaquetas, G.plaquetasUltraestrutura, G.leucocitos, G.quadroLeucocitos, G.eosinofilos, G.basofilos, G.monocitosLinfocitos),
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "esfregaco-sangue" } },
    { type: "secao", eyebrow: "Capítulo 11", title: "3. Medula óssea e hematopoese pré e pós-natal" },
    {
      type: "texto",
      text: "A **medula óssea** (~5% do peso corporal) ocupa a cavidade medular e os espaços entre trabéculas esponjosas. No recém-nascido predomina a **medula óssea vermelha** (ativa); por volta dos 20 anos, as diáfises abrigam **medula óssea amarela** (células reticulares adventiciais acumulam gordura), que permanece **reversível para vermelha** em hemorragias graves ou leucemias.",
    },
    figTratado(
      "esfregaco-sangue-medula",
      1376,
      768,
      "**Histologia da medula óssea vermelha ativa:** sinusoide vascular central, adipócitos claros, megacariócito gigante com núcleo lobulado poliploide liberando plaquetas, ilha eritroblástica ao redor de macrófago e ninhos de granulócitos em maturação.",
    ),
    { type: "subsecao", title: "As 4 fases da hematopoese pré-natal" },
    {
      type: "etapas",
      items: [
        { title: "1. Mesoblástica", text: "2ª semana · Saco vitelino (mesoderma); eritrócitos nucleados." },
        { title: "2. Hepática", text: "~6ª sem. até fim da gestação · Fígado; leucócitos surgem na ~8ª sem." },
        { title: "3. Esplênica", text: "2º trimestre · Baço em paralelo ao fígado." },
        { title: "4. Mieloide", text: "Fim do 2º trim. → Adulto · Medula óssea assume." },
      ],
    },
    { type: "subsecao", title: "Fatores de crescimento hematopoéticos (Gartner, Quadro 10.6)" },
    {
      type: "tabela",
      head: ["Fator de crescimento", "Ação principal", "Local de origem"],
      rows: [
        ["**Fator steel** (célula-tronco)", "Promove hematopoese por **contato direto célula–célula**", "Células do estroma da medula óssea"],
        ["**IL-1, IL-3 e IL-6**", "Proliferação de PHSC (CD34+, c-kit+), CFU-S e CFU-Ly", "Monócitos, macrófagos, endotélio, fibroblastos, T/B"],
        ["**GM-CSF / G-CSF / M-CSF**", "Mitose e diferenciação de CFU-GM, CFU-G (neutrófilos) e CFU-M (monócitos)", "Células T, macrófagos e células endoteliais"],
        ["**IL-5 / IL-7**", "IL-5: CFU-Eo (eosinófilos) | IL-7: CFU-LyB e células NK", "IL-5: células T | IL-7: células reticulares adventiciais"],
        ["**Eritropoetina (EPO)**", "Diferenciação de CFU-E e mitose de BFU-E", "**Endotélio peritubular do rim** e hepatócitos"],
        ["**Trombopoetina**", "Proliferação e diferenciação de CFU-Meg e megacarioblastos", "Fígado/rins (segundo Gartner, origem ainda em definição)"],
      ],
    },
    fontes(G.medulaOssea, G.hematopoeseFatores),
    { type: "secao", eyebrow: "Maturação", title: "4. Maturação das linhagens (eritropoese, granulocitopoese, plaquetas e linfócitos)" },
    figTratado(
      "esfregaco-sangue-grafico-prod",
      1400,
      504,
      "**Produção diária estimada de células sanguíneas na medula óssea adulta** (escala logarítmica; Gartner, Cap. 10).",
    ),
    {
      type: "tabela",
      caption: "Resumo das cinco linhagens hematopoéticas.",
      head: ["Linhagem", "Sequência de maturação", "Marcos citológicos e provas"],
      rows: [
        ["**Eritropoese**", "Pró-eritroblasto → Eritroblasto basófilo → E. policromatófilo → E. ortocromático → Reticulócito → Eritrócito", "Mitose cessa no **ortocromático** (expulsão nuclear); reticulócito mostra retículo azul com **azul-de-cresil**"],
        ["**Granulocitopoese**", "Mieloblasto → Promielócito (azurófilos) → Mielócito (específicos) → Metamielócito → Bastonete → Maduro", "**Mielócito** é o último estágio com mitose e onde surgem **grânulos específicos**; saída perfurando endotélio"],
        ["**Monocitopoese**", "CFU-GM → Monoblasto → Promonócito → Monócito → Macrófago", "Núcleo reniforme; circula 1–2 dias antes de migrar ao conjuntivo"],
        ["**Trombocitopoese**", "CFU-Meg → Megacarioblasto → Megacariócito (até **64N**) → Plaquetas", "**Núcleo único poliploide lobulado** por **endomitose** (não é multinucleado!)"],
        ["**Linfopoese**", "CFU-Ly → CFU-LyB (medula) / CFU-LyT (córtex e medula do timo)", "**~98% dos timócitos** morrem por apoptose no córtex tímico; medula tem corpúsculos de Hassall"],
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Armadilhas clássicas de hematopoese e sangue",
      text: "1. **Fator steel:** preso à membrana do estroma medular — exige **contato direto** para mitose das células-tronco (explica por que a hematopoese adulta restringe-se à medula).\n2. **Eritropoetina:** produzida por **células endoteliais peritubulares do rim** (e hepatócitos).\n3. **Megacariócito:** possui **núcleo único poliploide lobulado** por endomitose, e **não** múltiplos núcleos.\n4. **Saída de neutrófilos:** os neutrófilos recém-formados saem da medula **perfurando as células endoteliais** dos sinusoides.",
    },
    fontes(G.eritropoese, G.granulocitopoese),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Qual a diferença prática entre plasma e soro?", "O **soro** é o plasma **desprovido dos fatores consumidos na coagulação** (como o fibrinogênio).", G.sanguePlasmaProteinas),
        q("Qual proteína eritrocitária media o deslocamento do cloreto (HCO₃⁻/Cl⁻)?", "A proteína integral de membrana **banda 3** (após ação da anidrase carbônica).", G.hemacias),
        q("Qual o último estágio com mitose na granulocitopoese e o que surge nele?", "O **mielócito**, que também é o estágio em que surgem os **grânulos específicos**.", G.granulocitopoese),
        q("Como os neutrófilos recém-formados saem da medula óssea?", "**Perfurando as células endoteliais** dos sinusoides medulares.", G.granulocitopoese),
        q("Qual evento ocorre no córtex do timo durante a maturação dos linfócitos T?", "Seleção tímica com morte por apoptose de **~98% dos timócitos** (fagocitados por macrófagos de corpo corável).", G.granulocitopoese),
        q("O que é endomitose no megacariócito?", "Duplicação de DNA sem divisão celular, formando um **núcleo único poliploide lobulado** (até 64N), e não múltiplos núcleos.", G.granulocitopoese),
      ],
    },
  ],
};
