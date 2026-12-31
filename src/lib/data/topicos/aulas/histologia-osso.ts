import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: Tecido Ósseo, Ossificação e Placa Epifisária.
 * Baseada no Capítulo 7 do Gartner, integrando a Parte 4 (Cap. 8–9)
 * do Tratado Ilustrado dos Tecidos Conjuntivos.
 */

const TRATADO: FigureCredit = {
  author: "Atlas da Turma XVI (ilustração didática baseada em Gartner)",
  license: "Própria",
};

const fig = (file: string, width: number, height: number, caption: string): SummaryBlock => ({
  type: "figura",
  src: `/api/histologia/figuras/${file}.webp`,
  width,
  height,
  caption,
  credit: TRATADO,
});

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const q = (question: string, answer: string, ...src: Provenance[]) => ({
  q: question,
  a: answer,
  sources: toSourceRefs(src),
});

export const histologiaOsso: Lesson = {
  areaId: "histologia",
  axisId: "tecido-osseo",
  lead: "Matriz calcificada dinâmica (65% hidroxiapatita, 35% colágeno I), acoplamento PTH → osteoblasto → OPGL → osteoclasto, ósteons, ossificação endocondral, placa epifisária e reparo de fraturas.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "histologia-compacto",
      why: "Treinar o reconhecimento de ósteons e canais no roteiro prático",
    },
    {
      kind: "topico",
      slug: "histologia-esponjoso",
      why: "Comparar trabéculas e medula na estação de osso esponjoso",
    },
    {
      kind: "topico",
      slug: "histologia-esfregaco-sangue",
      why: "Seguir para o sangue e a medula óssea abrigada no osso",
    },
  ],
  sources: G,
  blocks: [
    {
      type: "panorama",
      items: [
        {
          eyebrow: "Eixo 1 · Matriz & Métodos",
          title: "65% hidroxiapatita vs. 35% orgânica (colágeno I); descalcificação vs. desgaste",
        },
        {
          eyebrow: "Eixo 2 · Células & Eixo PTH/OPGL",
          title: "Mecanotransdução dos osteócitos e acoplamento indireto osteoblasto → osteoclasto",
        },
        {
          eyebrow: "Eixo 3 · Compacto vs. Esponjoso",
          title: "Sistemas de Havers, canais de Volkmann e lamelas intersticiais vs. trabéculas",
        },
        {
          eyebrow: "Eixo 4 · Ossificação & Fraturas",
          title: "Intramembranosa, endocondral (5 zonas da placa epifisária) e calo em 3 camadas",
        },
      ],
    },
    {
      type: "secao",
      eyebrow: "Capítulo 8",
      title: "1. Matriz óssea e métodos de preparação histológica",
    },
    {
      type: "texto",
      text: "O **osso** é um tecido conjuntivo dinâmico de matriz calcificada que se remodela continuamente às forças mecânicas: pressões excessivas induzem reabsorção, enquanto a tração estimula neoformação óssea. Armazena cerca de **99% do cálcio corporal**, protege órgãos vitais, atua como alavanca muscular e abriga a medula óssea.",
    },
    fig(
      "tecido-osseo-arquitetura",
      1376,
      768,
      "**Arquitetura tridimensional do osso compacto e trabecular:** sistemas de Havers (ósteons) com lamelas concêntricas ao redor do canal central, interligados por canais de Volkmann, osteócitos em lacunas com canalículos, periósteo externo e trabéculas do osso esponjoso.",
    ),
    fig(
      "tecido-osseo-grafico-matriz",
      1400,
      539,
      "**Proporções bioquímicas fundamentais:** cartilagem hialina (~80% água de hidratação no peso úmido) vs. matriz óssea (~65% inorgânica de hidroxiapatita e ~35% orgânica de colágeno tipo I no peso seco).",
    ),
    {
      type: "ficha",
      rows: [
        {
          label: "Inorgânica (~65% peso seco)",
          text: "Cristais de **hidroxiapatita** [Ca₁₀(PO₄)₆(OH)₂] alinhados ao longo do colágeno I, envoltos por uma capa de hidratação para troca iônica rápida.",
        },
        {
          label: "Orgânica (~35% peso seco)",
          text: "**80–90% de colágeno tipo I** (estrias de 67 nm), proteoglicanos e glicoproteínas: **osteonectina** (ancora hidroxiapatita ao colágeno I), **osteocalcina** e **osteopontina** (ambas estimuladas por vitamina D) e **sialoproteína óssea**.",
        },
        {
          label: "Cortes descalcificados",
          text: "Removem sais de cálcio com ácido/EDTA: **preservam células** para H&E/PAS (osteoblastos em fileira, osteoclastos em lacunas de Howship), mas distorcem osteócitos.",
        },
        {
          label: "Cortes por desgaste",
          text: "Lixamento fino do osso seco: **preservam ósteons, canais de Havers/Volkmann e canalículos** escuros, mas destroem as células vivas.",
        },
      ],
    },
    fontes(G.ossoMatriz),
    {
      type: "secao",
      eyebrow: "Dinâmica celular",
      title: "2. Células ósseas e eixo hormonal PTH / OPGL / Calcitonina",
    },
    {
      type: "tabela",
      head: ["Célula", "Localização / origem", "Morfologia e marca", "Função"],
      rows: [
        ["**Osteoprogenitora**", "Camada interna do periósteo, endósteo, canais de Havers", "Fusiforme, ribossomos livres, mitótica", "Origina osteoblastos (ou condroblastos sob baixa tensão de O₂)"],
        ["**Osteoblasto**", "Superfície óssea em lâmina cuboide/colunar", "Basófilo, polarizado, vesículas PAS+, **fosfatase alcalina**", "Sintetiza **osteoide**; possui **receptor de PTH**; quiescente → célula de revestimento"],
        ["**Osteócito**", "Lacunas (20–30 mil/mm³)", "Achatado; prolongamentos em **canalículos** com *gap junctions*", "Mantém matriz e faz **mecanotransdução** (cAMP, osteocalcina, IGF)"],
        ["**Osteoclasto**", "**Lacunas de Howship**; fusão de **GM-CFU**", "Gigante (~150 µm), até 50 núcleos, acidófilo; 4 zonas", "Reabsorção óssea; inibido por **calcitonina** e **OPG**"],
      ],
    },
    {
      type: "fluxo",
      steps: [
        "**Hipocalcemia → PTH:** o paratormônio **NÃO** inicia diretamente no osteoclasto; liga-se primeiro ao receptor no **osteoblasto**.",
        "**Resposta do osteoblasto:** interrompe a síntese de matriz, remove o osteoide de proteção e secreta **OPGL** (ligante de osteoprotegerina) + fator osteoclasto-estimulante.",
        "**Ativação & freio:** precursores GM-CFU fundem-se em **osteoclasto ativo** na lacuna de Howship. **OPG (osteoprotegerina)** e **calcitonina** bloqueiam a reabsorção.",
      ],
    },
    {
      type: "ficha",
      rows: [
        {
          label: "Zona basal",
          text: "Abriga os múltiplos núcleos, Golgi e organelas (voltada para longe do osso).",
        },
        {
          label: "Zona vesicular",
          text: "Transporta enzimas lisossomais (colagenase, gelatinase) para exocitose e produtos endocitados da reabsorção.",
        },
        {
          label: "Zona clara",
          text: "Anel de filamentos de **actina** (induzido por OPGL) + integrinas formando a **zona de vedação selada** ao redor da área de reabsorção.",
        },
        {
          label: "Borda ondulada",
          text: "Pregas digitiformes voltadas ao **compartimento subosteoclástico**, onde ocorre acidificação e dissolução da matriz.",
        },
      ],
    },
    fontes(G.ossoCelulas, G.ossoControleHormonal),
    {
      type: "secao",
      eyebrow: "Arquitetura",
      title: "3. Osso compacto (cortical) vs. osso esponjoso (trabecular)",
    },
    {
      type: "tabela",
      head: ["Critério", "Osso compacto (cortical)", "Osso esponjoso (trabecular)"],
      rows: [
        ["**Unidade estrutural**", "**Ósteons (sistemas de Havers):** lamelas concêntricas ao redor do canal de Havers", "Trabéculas e espículas irregulares; **sem ósteons**"],
        ["**Vascularização**", "**Canais de Volkmann** (oblíquos/perpendiculares) conectam canais de Havers entre si e ao periósteo/endósteo", "Nutrição direta por difusão a partir da **medula óssea**"],
        ["**Regulação**", "Sobretudo sistêmica (**PTH e calcitonina**)", "Forte influência parácrina medular (IL-1, TNF, OPG, OPGL, TGF-β)"],
      ],
    },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "osso-compacto" } },
    fontes(G.ossoTipos, G.osteon, G.canaisHaversVolkmann),
    {
      type: "secao",
      eyebrow: "Capítulo 9",
      title: "4. Ossificação, placa epifisária e reparo de fraturas",
    },
    {
      type: "texto",
      text: "Embriologicamente, o osso forma-se por via **intramembranosa** (condensação direta do mesênquima em osteoblastos formando trabéculas, tábuas interna/externa, diploê e fontanelas nos ossos chatos do crânio) ou por via **endocondral** (substituição de um molde prévio de cartilagem hialina). O primeiro tecido formado é sempre **osso primário (imaturo)**, depois substituído por **osso secundário (lamelar maduro)**.",
    },
    fig(
      "tecido-osseo-endocondral",
      1376,
      768,
      "**Estágios progressivos da ossificação endocondral de um osso longo:** (1) molde de cartilagem hialina; (2) hipertrofia central e colar ósseo subperiósteo; (3) invasão pelo botão periósteo no centro primário; (4) expansão medular e centros secundários epifisários (sem colar ósseo); (5) osso maduro com cartilagem articular e placa epifisária.",
    ),
    { type: "subsecao", title: "Sequência da ossificação endocondral (Gartner, Quadro 7.3)" },
    {
      type: "tabela",
      head: ["Etapa", "Descrição histológica e fisiológica"],
      rows: [
        ["**1. Molde hialino**", "Molde em miniatura de cartilagem hialina no embrião; condrócitos centrais hipertrofiam e a matriz calcifica"],
        ["**2. Pericôndrio → Periósteo**", "Vascularização do pericôndrio na diáfise média; células condrogênicas tornam-se **osteoprogenitoras**"],
        ["**3. Colar ósseo**", "Osteoblastos depositam **colar ósseo subperiósteo** por ossificação intramembranosa"],
        ["**4. Morte dos condrócitos**", "O colar impede difusão de nutrientes; condrócitos degeneram abrindo lacunas confluentes"],
        ["**5. Botão periósteo**", "Osteoclastos escavam furos no colar; vasos e células osteoprogenitoras invadem o molde"],
        ["**6. Complexo cart./osso**", "Osso **acidófilo (rosa/vermelho)** é depositado sobre septos de cartilagem calcificada **basófila (azul)**"],
        ["**7. Centro secundário**", "Nas epífises, semelhante ao primário, **exceto pela ausência de colar ósseo**"],
        ["**8. Fusão epífise–diáfise**", "Por volta dos 18–20 anos cessa a proliferação na placa epifisária e as cavidades medulares se fundem"],
      ],
    },
    { type: "subsecao", title: "As 5 zonas da placa epifisária (lado epifisário → diafisário)" },
    {
      type: "etapas",
      items: [
        { title: "1. Reserva", text: "Cartilagem hialina em repouso." },
        { title: "2. Proliferação", text: "Condrócitos em mitose formando fileiras isogênicas paralelas." },
        { title: "3. Hipertrofia", text: "Condrócitos aumentam de volume e acumulam glicogênio." },
        { title: "4. Calcificação", text: "Matriz cartilaginosa calcifica e os condrócitos morrem." },
        { title: "5. Ossificação", text: "Deposição de osso acidófilo sobre septos de cartilagem basófila." },
      ],
    },
    {
      type: "texto",
      text: "**Calcificação (nucleação heterogênea):** o colágeno I atua como sítio de nucleação estimulado por osteonectina e sialoproteína óssea; a **fosfatase alcalina** cliva o pirofosfato inibidor e cristais liberados de vesículas da matriz crescem e se fundem.\n\n**Remodelação e fraturas:** na remodelação cortical (**acoplamento**), osteoclastos escavam túneis invadidos por vasos e osteoblastos depositam novos ósteons (os restos antigos persistem como **lamelas intersticiais** delimitadas por linhas cimentantes). Na **consolidação de fraturas**, o coágulo é substituído por tecido de granulação, calo interno trabecular e **calo externo em 3 camadas** (da profundidade à superfície): **(1) osso novo cimentado ao fragmento**, **(2) camada intermediária de cartilagem** e **(3) camada superficial osteogênica**.",
    },
    {
      type: "tabela",
      caption: "Distúrbios vitamínicos no esqueleto (Gartner, Quadro 7.4).",
      head: ["Condição", "Mecanismo esquelético", "Manifestação clínica"],
      rows: [
        ["**Deficiência de vitamina A**", "Descoordenação osteoblasto/osteoclasto; falha de remodelação craniana", "Lesão grave do SNC"],
        ["**Hipervitaminose A**", "Erosão das colunas cartilaginosas; obliteração precoce da placa", "Parada prematura do crescimento"],
        ["**Deficiência de vitamina C**", "Falha na síntese de colágeno e MEC", "**Escorbuto** (retardo de crescimento e cicatrização)"],
        ["**Deficiência de vitamina D**", "Intestino não absorve cálcio; desorientação metafisária e matriz pouco calcificada", "**Raquitismo** (crianças) / **Osteomalacia** (adultos)"],
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Armadilhas clássicas de osso e ossificação",
      text: "• **Centro secundário:** ocorre como o primário, exceto por **NÃO formar colar ósseo**.\n• **Crescimento em espessura da diáfise:** ocorre por ossificação **intramembranosa subperióstea (aposição)**, e não endocondral.\n• **Complexo cartilagem/osso calcificados:** cartilagem calcificada cora-se em **azul (basófila)**; osso calcificado cora-se em **rosa/vermelho (acidófilo)**.",
    },
    fontes(G.ossoOssificacao, G.ossoRemodelacaoFraturas),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q(
          "Onde age o PTH para iniciar a reabsorção óssea?",
          "Nos **osteoblastos** (que param a síntese de matriz, removem o osteoide e secretam **OPGL** para ativar osteoclastos).",
          G.ossoControleHormonal,
        ),
        q(
          "O que é a zona clara do osteoclasto e qual seu papel?",
          "É um anel de **filamentos de actina** (via OPGL) + integrinas que forma a **zona de vedação selada** ao redor do compartimento subosteoclástico.",
          G.ossoControleHormonal,
        ),
        q(
          "O que diferencia o centro secundário de ossificação do primário?",
          "A **ausência de colar ósseo subperiósteo** na epífise.",
          G.ossoOssificacao,
        ),
        q(
          "Quais são as três camadas do calo externo na consolidação de fraturas (da profundidade à superfície)?",
          "**(1) Osso novo cimentado** ao fragmento, **(2) camada intermediária de cartilagem** e **(3) camada superficial osteogênica**.",
          G.ossoRemodelacaoFraturas,
        ),
        q(
          "Por que a hipovitaminose D causa raquitismo na criança?",
          "Impede a absorção intestinal de **Ca²⁺**, gerando desorientação metafisária e matriz óssea pouco calcificada (pernas arqueadas; em adultos, **osteomalacia**).",
          G.ossoRemodelacaoFraturas,
        ),
      ],
    },
  ],
};
