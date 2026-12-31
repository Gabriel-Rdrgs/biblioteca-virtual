import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: Matriz Extracelular, Fibras e Células do Tecido Conjuntivo.
 * Baseada nos Capítulos 4 e 6 do Gartner (Tratado de Histologia em Cores),
 * integrando a Parte 1 (Cap. 1–4) do Tratado Ilustrado dos Tecidos Conjuntivos.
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

export const histologiaConjuntivoGeral: Lesson = {
  areaId: "histologia",
  axisId: "conjuntivo-geral",
  lead: "Da bioquímica da matriz extracelular à defesa celular: líquido tissular, substância fundamental amorfa, membrana basal, fibras proteicas e células residentes e transitórias.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "histologia-tcpd",
      why: "Como células, SFA e fibras se organizam no TCPD e nas variedades especiais",
    },
    {
      kind: "topico",
      slug: "histologia-tecido-adiposo",
      why: "O conjuntivo especializado em reserva energética e termogênese",
    },
  ],
  sources: G,
  blocks: [
    {
      type: "panorama",
      items: [
        {
          eyebrow: "Eixo 1 · MEC & Fluido",
          title: "Origem mesenquimal, filtração capilar, drenagem linfática e edema",
        },
        {
          eyebrow: "Eixo 2 · SFA & Membrana Basal",
          title: "GAGs aniônicos, agregados de agrecano, glicoproteínas e lâmina basal",
        },
        {
          eyebrow: "Eixo 3 · Fibras Proteicas",
          title: "Biossíntese do colágeno (67 nm), tipos I–VII, reticulares e elastina",
        },
        {
          eyebrow: "Eixo 4 · Populações Celulares",
          title: "Células fixas, macrófagos híbridos, mastócitos (IgE) e transitórias",
        },
      ],
    },
    {
      type: "destaque",
      tone: "conceito",
      title: "Cadeia causal universal dos tecidos conjuntivos",
      text: "Todo tecido conjuntivo obedece a uma mesma lógica integrativa: **Molécula** (GAGs, colágenos, elastina, hidroxiapatita) → **Biofísica** (hidratação, tração, elasticidade, rigidez) → **Microscopia** (HE, PAS, prata, orceína, metacromasia) → **Fisiologia** (trocas, defesa, suporte, termogênese) → **Clínica** (edema, escorbuto, raquitismo, anemias).",
    },
    fig(
      "conjuntivo-geral-mec-3d",
      1376,
      768,
      "**Arquitetura tridimensional da matriz extracelular:** rede integrada de fibras colágenas, elásticas e reticulares imersas na substância fundamental hidratada, sustentando células residentes e capilares sanguíneos.",
    ),
    {
      type: "secao",
      eyebrow: "Capítulo 1",
      title: "1. Visão integrada da matriz extracelular (MEC) e líquido tissular",
    },
    {
      type: "texto",
      text: "Ao contrário dos epitélios — lâminas celulares coesas com escasso espaço intercelular —, os **tecidos conjuntivos** caracterizam-se por diversos tipos celulares imersos em uma abundante **matriz extracelular (MEC)** secretada por eles mesmos. Mantêm um contínuo funcional com os tecidos epitelial, muscular e nervoso, garantindo sustentação estrutural, meio para trocas metabólicas, defesa imunológica e reserva lipídica.",
    },
    {
      type: "texto",
      text: "**Origem embrionária:** quase todos os tecidos conjuntivos derivam da **mesoderme**, via tecido embrionário multipotente denominado **mesênquima** (na cabeça e no pescoço, parte do mesênquima origina-se também da crista neural). Mesmo no adulto, células mesenquimais indiferenciadas (**células adventícias**) permanecem em reserva para reparo e cicatrização.",
    },
    fig(
      "conjuntivo-geral-frouxo-3d",
      1376,
      768,
      "**Organização tridimensional do tecido conjuntivo frouxo:** fibroblasto estrelado junto a feixes colágenos, fibras elásticas finas, rede reticular delicada e SFA hidratada permeada por capilar sanguíneo e macrófago residente.",
    ),
    { type: "subsecao", title: "Dinâmica do líquido tissular (plasma intersticial)" },
    {
      type: "etapas",
      items: [
        {
          title: "1. Capilar arterial",
          text: "Pressão hidrostática sanguínea > pressão tecidual → saída de plasma rico em O₂ e nutrientes.",
        },
        {
          title: "2. Plasma intersticial",
          text: "O fluido percola pela **água de hidratação** da SFA, permitindo trocas rápidas com as células.",
        },
        {
          title: "3. Extremidade venular",
          text: "Pressão tecidual supera a sanguínea → retorno da maior parte do fluido com CO₂ e excretas.",
        },
        {
          title: "4. Capilar linfático",
          text: "Drena a pequena fração residual, impedindo o acúmulo líquido nos espaços intercelulares.",
        },
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Obstrução linfática, inflamação e edema",
      text: "Quando a drenagem linfática falha — classicamente na **elefantíase** por obstrução de vasos linfáticos — ou quando mediadores inflamatórios (**histamina** e **leucotrienos**) aumentam abruptamente a permeabilidade venular, o fluido extravasado acumula-se na SFA, gerando **edema intersticial**.",
    },
    fontes(G.mecVisaoGeral),
    {
      type: "secao",
      eyebrow: "Capítulo 2",
      title: "2. Substância fundamental amorfa (SFA), adesão e membrana basal",
    },
    {
      type: "texto",
      text: "A **substância fundamental amorfa (SFA)** é um gel amorfo e incolor que preenche os espaços entre células e fibras, conferindo **resistência à compressão**, barreira física contra microrganismos e meio de difusão de solutos. Compõe-se de **glicosaminoglicanos (GAGs)**, **proteoglicanos** e **glicoproteínas multiadesivas**.",
    },
    { type: "subsecao", title: "Glicosaminoglicanos (GAGs) — a base aniônica hidratada" },
    {
      type: "texto",
      text: "Polissacarídios longos e não ramificados formados pela repetição de dissacarídios (um **aminoaçúcar** — *N*-acetilglicosamina ou *N*-acetilgalactosamina — + um **ácido urônico**, glicurônico ou idurônico). Grupos sulfato e carboxila conferem **elevada carga negativa**, atraindo **Na⁺** e grandes volumes de água; a repulsão eletrostática entre moléculas gera textura escorregadia (muco, humor vítreo e fluido sinovial).",
    },
    {
      type: "tabela",
      caption: "Principais GAGs da matriz extracelular (Gartner, Quadro 4.1).",
      head: ["GAG", "Massa (Da)", "Dissacarídios", "Sulfatado", "Lig. covalente à proteína", "Localização"],
      rows: [
        ["**Ácido hialurônico**", "10⁷–10⁸", "Glicuronato + N-acetilglicosamina", "**Não**", "**Não**", "Maioria dos conjuntivos, líquido sinovial, cartilagem, derme"],
        ["**Queratansulfato**", "10–30 mil", "Galactose + N-acetilglicosamina", "Sim", "Sim", "Cartilagem, córnea, disco intervertebral"],
        ["**Heparansulfato**", "15–20 mil", "Glicuronato/iduronato + N-acetilgalactosamina", "Sim", "Sim", "Vasos sanguíneos, pulmão, lâmina basal"],
        ["**Heparina**", "15–20 mil", "Glicuronato/iduronato + N-acetilglicosamina", "Sim", "**Não**", "Grânulos de mastócitos, fígado, pulmão, pele"],
        ["**Condroitin-4-sulfato**", "10–30 mil", "Glicuronato + N-acetilgalactosamina", "Sim", "Sim", "Cartilagem, osso, córnea, vasos"],
        ["**Condroitin-6-sulfato**", "10–30 mil", "Glicuronato + N-acetilgalactosamina", "Sim", "Sim", "Cartilagem, gelatina de Wharton, vasos"],
        ["**Dermatansulfato**", "10–30 mil", "Glicuronato/iduronato + N-acetilgalactosamina", "Sim", "Sim", "Válvulas cardíacas, pele, vasos"],
      ],
    },
    fig(
      "conjuntivo-geral-grafico-gags",
      1400,
      543,
      "**Escala logarítmica de massa molecular dos GAGs** (Gartner, Quadro 4.1): destaque para o ácido hialurônico (10⁷–10⁸ Da), único não sulfatado e sem ligação covalente à proteína.",
    ),
    { type: "subsecao", title: "Proteoglicanos e agregados de agrecano" },
    {
      type: "texto",
      text: "Nos **proteoglicanos**, GAGs sulfatados ligam-se covalentemente a um eixo proteico sintetizado no REG (com sulfatação e epimerização no Golgi) — **predomina a fração glicídica sobre a proteica**. Variam de ~50 kDa (decorina, betaglicano) a 3 MDa (**agrecano**). Na cartilagem e no TCPD, dezenas de agrecanos prendem-se de modo **iônico não covalente** ao longo de uma cadeia de **ácido hialurônico** (até 20 µm), estabilizados por **proteínas de ligação**, formando supercomplexos em **escova de garrafa** que sustentam o estado de gel da MEC.",
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Hialuronidase bacteriana e disseminação de infecções",
      text: "Bactérias patogênicas como *Staphylococcus aureus* secretam **hialuronidase**, que cliva o ácido hialurônico em fragmentos pequenos, convertendo a matriz do **estado de gel** para o **estado de sol fluido** e facilitando a rápida disseminação bacteriana pelos tecidos.",
    },
    { type: "subsecao", title: "Glicoproteínas multiadesivas, integrinas e membrana basal" },
    {
      type: "texto",
      text: "Nas **glicoproteínas de adesão**, ao contrário dos proteoglicanos, **predomina a fração proteica**. Conectam a MEC entre si e às células via **integrinas** e **distroglicanos** transmembrana (ligados a talina e α-actinina no citoesqueleto). Embora cada ligação individual da integrina seja fraca, sua altíssima densidade na membrana compensa a baixa afinidade e viabiliza a **migração celular**.",
    },
    {
      type: "tabela",
      head: ["Glicoproteína", "Estrutura", "Ligantes e função", "Distribuição"],
      rows: [
        ["**Fibronectina**", "Dímero em 'V' (~220 kDa/subunidade)", "Colágeno, heparina, heparan-S, ácido hialurônico e integrinas (**RGD**); migração embrionária", "MEC, plasma e superfície celular"],
        ["**Laminina**", "3 cadeias em cruz (~950 kDa)", "Colágeno IV, heparan-S, entactina, integrinas e distroglicanos; ancora epitélio", "Quase restrita à lâmina basal"],
        ["**Entactina**", "Glicoproteína sulfatada", "Liga braços curtos da laminina ao colágeno IV", "Lâmina basal (lâmina lúcida)"],
        ["**Tenascina**", "6 cadeias ('6 pernas')", "Sindecanas e fibronectina", "Sobretudo tecido embrionário"],
        ["**Condronectina**", "Semelhante à fibronectina", "Colágeno II, condroitin-4/6-S, ácido hialurônico e integrinas de condrócitos", "Cartilagem"],
        ["**Osteonectina**", "Semelhante à fibronectina", "Colágeno I, proteoglicanos, integrinas e nucleação de hidroxiapatita", "Tecido ósseo"],
      ],
    },
    {
      type: "ficha",
      rows: [
        {
          label: "Lâmina lúcida (~50 nm)",
          text: "Secretada pelo epitélio; contém **laminina**, **entactina** e domínios extracelulares de integrinas e distroglicanos.",
        },
        {
          label: "Lâmina densa (~50 nm)",
          text: "Secretada pelo epitélio; rede de **colágeno tipo IV** (sem estrias de 67 nm), **perlacano** (heparan-sulfato aniônico) e fibronectina. Forma um filtro físico e eletrostático.",
        },
        {
          label: "Lâmina reticular",
          text: "Secretada por fibroblastos do conjuntivo; colágenos I e III presos à lâmina densa por **fibrilas de ancoragem (colágeno VII)** e microfibrilas de **fibrilina**.",
        },
        {
          label: "Lâmina externa",
          text: "Estrutura homóloga à lâmina basal que envolve **músculo liso, músculo esquelético, adipócitos e células de Schwann**.",
        },
      ],
    },
    fig(
      "conjuntivo-geral-membrana-basal",
      1376,
      768,
      "**Ultraestrutura da interface epitélio–conjuntivo (membrana basal):** células epiteliais com integrinas na base, lâmina lúcida (laminina em cruz), lâmina densa (rede de colágeno IV + perlacano) e lâmina reticular (colágenos I/III presos por fibrilas de ancoragem de colágeno VII).",
    ),
    {
      type: "destaque",
      tone: "prova",
      title: "Armadilhas clássicas de SFA e membrana basal",
      text: "1. **Proteoglicano × Glicoproteína:** no proteoglicano predomina o açúcar; na glicoproteína predomina a proteína.\n2. **Exceções dos GAGs:** ácido hialurônico e heparina **não** se ligam covalentemente a proteínas; e o **ácido hialurônico** é o único não sulfatado.\n3. **Lâmina basal ≠ Membrana basal:** a lâmina basal (lúcida + densa) é epitelial; a membrana basal soma a lâmina reticular conjuntiva.\n4. **Colorações:** HE deixa a SFA do conjuntivo frouxo clara (na cartilagem é basófila); **PAS** cora membrana basal e glicoproteínas em **magenta**; **azul de toluidina** exibe **metacromasia** (vira púrpura diante de poliânions).",
    },
    fontes(G.mecSfaGags, G.mecProteoglicanos, G.mecGlicoproteinas, G.mecMembranaBasal),
    {
      type: "secao",
      eyebrow: "Capítulo 3",
      title: "3. Fibras do tecido conjuntivo: colágenas, reticulares e elásticas",
    },
    {
      type: "texto",
      text: "O **colágeno** é a proteína mais abundante do corpo, inelástico e de altíssima resistência à tração. Suas subunidades de **tropocolágeno** (280 nm) são triplas hélices de cadeias α (~1.000 aminoácidos), nas quais **cada terceiro aminoácido é glicina** (empacotamento íntimo), acompanhada de prolina, **hidroxiprolina** (estabiliza a tripla hélice por pontes de hidrogênio) e **hidroxilisina** (forma ligações cruzadas covalentes entre fibrilas).",
    },
    {
      type: "fluxo",
      steps: [
        "**REG (intracelular):** tradução do pré-procolágeno, **hidroxilação dependente de vitamina C** e glicosilação.",
        "**Procolágeno:** alinhamento das 3 cadeias em tripla hélice com propeptídios terminais que impedem agregação precoce dentro da célula.",
        "**Golgi → Exocitose:** adição de oligossacarídios e secreção para o espaço extracelular.",
        "**Peptidases extracelulares:** clivagem dos propeptídios formando o **tropocolágeno** (280 nm).",
        "**Fibrilogênese:** automontagem escalonada cabeça-cauda criando regiões lacunares e de sobreposição → **estrias axiais de 67 nm** + enlaces covalentes entre hidroxilisinas.",
      ],
    },
    {
      type: "tabela",
      caption: "Principais tipos de colágeno (Gartner, Quadro 4.2).",
      head: ["Tipo", "Fórmula", "Células sintetizadoras", "Função principal", "Localização"],
      rows: [
        ["**I**", "[α1(I)]₂ α2(I)", "Fibroblasto, osteoblasto, odontoblasto, cementoblasto", "Resiste à **tensão** (fibras espessas, 67 nm)", "Derme, tendão, ligamentos, cápsulas, osso, dentina"],
        ["**II**", "[α1(II)]₃", "Condroblastos", "Resiste à **pressão** (fibras delgadas)", "Cartilagem hialina e elástica"],
        ["**III**", "[α1(III)]₃", "Fibroblasto, célula reticular, músculo liso, hepatócito", "Esqueleto estrutural (**fibras reticulares**)", "Baço, fígado, linfonodos, adiposo, pulmão, pele"],
        ["**IV**", "[α1(IV)]₂ α2(IV)", "Epiteliais, musculares e Schwann", "Rede da lâmina densa: sustentação e filtração (**sem 67 nm**)", "Lâmina basal"],
        ["**V**", "[α1(V)]₂ α2(V)", "Fibroblastos, mesenquimatosas", "Associado ao colágeno I (67 nm)", "Derme, tendão, ligamentos, osso, placenta"],
        ["**VII**", "[α1(VII)]₃", "Células da epiderme", "**Fibrilas de ancoragem** (lâmina densa → reticular)", "Junção epiderme–derme"],
      ],
    },
    {
      type: "tabela",
      caption: "Comparação entre fibras colágenas, reticulares e elásticas.",
      head: ["Propriedade", "Colágenas (Tipo I)", "Reticulares (Colágeno III)", "Elásticas"],
      rows: [
        ["**Composição**", "Colágeno tipo I", "Colágeno III altamente glicosilado (0,5–2 µm)", "Núcleo amorfo de **elastina** + microfibrilas de **fibrilina**"],
        ["**Estabilização**", "Hidroxiprolina e hidroxilisina", "Hidroxiprolina, hidroxilisina e açúcares", "**Desmosina** (4 lisinas; **sem hidroxilisina**)"],
        ["**Mecânica**", "Inelásticas; tração extrema", "Rede tridimensional delicada", "Distensão reversível até **150%**"],
        ["**Coloração**", "Rosa (HE); Azul (Tricrômico)", "**Preto (Prata / argirófilas)**; Magenta (PAS)", "**Castanho (Orceína)**; **Azul (Weigert)**"],
      ],
    },
    fig(
      "conjuntivo-geral-grafico-cicatriz",
      1400,
      528,
      "**Maturação da cicatriz cutânea:** recuperação da resistência tênsil pela substituição gradual de colágeno tipo III (~10% na 1ª semana) por colágeno tipo I (~80% na 5ª semana).",
    ),
    {
      type: "destaque",
      tone: "clinica",
      title: "Escorbuto, Ehlers-Danlos e maturação de cicatrizes",
      text: "• **Escorbuto (deficiência de vitamina C):** falha na hidroxilação da prolina impede hélices estáveis de tropocolágeno → sangramento gengival, dentes frouxos e atraso cicatricial.\n• **Síndrome de Ehlers-Danlos:** deficiência de **lisil-hidroxilase** gera ligações cruzadas anormais → pele hiperextensível e articulações hipermóveis.\n• **Cicatrização cutânea e queloide:** deposição inicial de **colágeno III** (~10% da resistência na 1ª semana), substituído por **colágeno I** (~80% em 4–5 semanas); excesso de deposição forma **queloide**.",
    },
    fontes(G.mecColageno, G.mecColagenoTipos, G.mecReticularesElastinas),
    {
      type: "secao",
      eyebrow: "Capítulo 4",
      title: "4. Células do tecido conjuntivo: residentes e transitórias",
    },
    fig(
      "conjuntivo-geral-celulas",
      1376,
      768,
      "**Células residentes e transitórias do conjuntivo:** mastócito repleto de grânulos metacromáticos junto a capilar, plasmócito com núcleo excêntrico em face de relógio e halo de Golgi, macrófago irregular e fibroblasto fusiforme junto a feixes colágenos.",
    ),
    {
      type: "colunas",
      columns: [
        [
          { type: "subsecao", title: "Células fixas (residentes)" },
          {
            type: "lista",
            items: [
              "**Fibroblastos (e fibrócitos):** célula fixa mais abundante; sintetiza quase toda a MEC. Ativos são alongados junto ao colágeno; quiescentes são achatados (**fibrócitos**).",
              "**Pericitos:** circundam parcialmente capilares e vênulas dentro de lâmina basal própria; têm traços de músculo liso/endotélio e conservam **pluripotência**.",
              "**Adipócitos:** células diferenciadas para armazenar triglicerídios (ver [tecido adiposo](topico:histologia-tecido-adiposo)).",
              "**Mastócitos:** diferenciam-se no conjuntivo a partir de precursores medulares (**origem distinta do basófilo**); grânulos púrpuras **metacromáticos**.",
              "**Macrófagos (híbridos):** existem como fixos residentes (ex.: células de Kupffer no fígado) e como migrantes derivados de monócitos. Fazem fagocitose e apresentação de antígenos (APCs).",
            ],
          },
        ],
        [
          { type: "subsecao", title: "Células transitórias (migrantes)" },
          {
            type: "lista",
            items: [
              "**Plasmócito:** deriva do linfócito B (vida de 2–3 semanas); citoplasma muito basófilo (REG), halo claro justanuclear (Golgi) e núcleo excêntrico em **face de relógio** (raios de roda). Secreta anticorpos.",
              "**Neutrófilo:** 9–12 µm; núcleo com 3–4 lóbulos (corpúsculo de Barr); fagocitose bacteriana aguda (pus) e surto respiratório.",
              "**Eosinófilo:** 10–14 µm; núcleo bilobulado; grânulos rosa-escuros; combate parasitas e fagocita complexos Ag–Ac.",
              "**Basófilo:** 8–10 µm; núcleo em S; grânulos metacromáticos; receptores FcεRI (inflamação/alergia).",
              "**Monócito:** 12–15 µm (maior); núcleo reniforme excêntrico; origina macrófagos teciduais.",
              "**Linfócito:** 8–10 µm; núcleo redondo denso e halo fino azulado; imunidade celular (T) e humoral (B).",
            ],
          },
        ],
      ],
    },
    { type: "subsecao", title: "Cascata de desgranulação e mediadores dos mastócitos" },
    {
      type: "fluxo",
      steps: [
        "**Gatilho imune:** antígeno faz ligação cruzada com moléculas de **IgE** presas aos receptores Fc da membrana.",
        "**Sinalização intracelular:** ativação de adenilato ciclase → proteína quinase → entrada de **Ca²⁺**.",
        "**Exocitose (mediadores primários pré-formados):** liberação imediata de **histamina**, **heparina**, **condroitin-S**, **aril-sulfatase**, **proteases neutras**, **ECF** e **NCF**.",
        "**Síntese de novo (mediadores secundários):** fosfolipases sobre lipídios da membrana → ácido araquidônico → **leucotrienos (C₄, D₄, E₄)** (milhares de vezes mais potentes que histamina), **PGD₂**, **tromboxano A₂**, **bradicinina** e **PAF**.",
      ],
    },
    {
      type: "destaque",
      tone: "clinica",
      title: "Doença granulomatosa crônica (deficiência de NADPH oxidase)",
      text: "Após fagocitar bactérias, o neutrófilo depende da **NADPH oxidase** para gerar o **surto respiratório** (superóxido, peróxido de hidrogênio e ácido hipocloroso) no fagossomo. Crianças com deficiência genética dessa enzima sofrem infecções bacterianas graves e recorrentes.",
    },
    fontes(G.conjuntivoCelulasFixas, G.conjuntivoMastocitos, G.conjuntivoCelulasTransitorias),
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "pele" } },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "aorta" } },
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q(
          "Qual o único GAG não sulfatado e sem ligação covalente à proteína?",
          "**Ácido hialurônico** (forma o eixo central dos agregados de agrecano).",
          G.mecSfaGags,
        ),
        q(
          "Qual colágeno forma a rede da lâmina densa sem periodicidade de 67 nm?",
          "**Colágeno tipo IV** (atua como filtro molecular na lâmina basal).",
          G.mecColagenoTipos,
          G.mecMembranaBasal,
        ),
        q(
          "Qual enzima bacteriana converte a SFA de estado de gel em estado de sol?",
          "**Hialuronidase** (ex.: *S. aureus*), facilitando a disseminação tecidual.",
          G.mecProteoglicanos,
        ),
        q(
          "Por que as integrinas permitem migração celular mesmo tendo baixa afinidade?",
          "Porque são **muito mais numerosas** na membrana do que receptores hormonais clássicos.",
          G.mecGlicoproteinas,
        ),
        q(
          "Qual estrutura ancora a lâmina densa aos feixes de colágeno I/III subjacentes?",
          "**Fibrilas de ancoragem (colágeno tipo VII)** e microfibrilas de **fibrilina**.",
          G.mecMembranaBasal,
          G.mecColagenoTipos,
        ),
        q(
          "Qual vitamina é cofator essencial para a hidroxilação da prolina no colágeno?",
          "**Vitamina C** (sua deficiência causa o **escorbuto**).",
          G.mecColageno,
        ),
        q(
          "Qual a proporção de glicina na sequência de aminoácidos do colágeno e o papel da hidroxiprolina?",
          "**1/3** (cada terceiro aminoácido) é glicina para empacotamento da tripla hélice; a **hidroxiprolina** estabiliza a hélice por pontes de hidrogênio (enquanto a hidroxilisina faz ligações cruzadas).",
          G.mecColageno,
        ),
        q(
          "Na cicatrização cutânea, qual colágeno inicial é substituído pelo colágeno tipo I?",
          "**Colágeno tipo III** (a resistência tênsil sobe de ~10% na 1ª semana para ~80% em 4–5 semanas).",
          G.mecReticularesElastinas,
        ),
        q(
          "Por que a elastina permite distensão reversível de até 150% sem hidroxilisina?",
          "Pelas **ligações transversais de desmosina** entre quatro lisinas de cadeias distintas.",
          G.mecReticularesElastinas,
        ),
        q(
          "O que são pericitos e qual a característica nuclear do plasmócito?",
          "**Pericitos** são células multipotentes que circundam capilares e vênulas em lâmina basal própria; o **plasmócito** tem núcleo esférico excêntrico com heterocromatina em **face de relógio**.",
          G.conjuntivoCelulasFixas,
          G.conjuntivoCelulasTransitorias,
        ),
      ],
    },
  ],
};
