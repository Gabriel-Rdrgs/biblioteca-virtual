import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { FigureCredit, Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aulas: as lâminas novas do GTEx — cerebelo, córtex cerebral, glândula
 * salivar, tireoide, artéria muscular e cólon. Escritas a partir do
 * Gartner, com palavras próprias e a página de cada trecho; figuras
 * recortadas das lâminas (GTEx, CC BY 4.0).
 */

const GTEX: FigureCredit = {
  author: "GTEx Consortium · NCI Imaging Data Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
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
const q = (question: string, answer: string, ...src: Provenance[]) => ({ q: question, a: answer, sources: toSourceRefs(src) });
const lamina = (ref: string): SummaryBlock => ({ type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref } });

export const histologiaCerebelo: Lesson = {
  areaId: "histologia",
  axisId: "cerebelo",
  lead: "Três camadas de substância cinzenta por fora — molecular, de Purkinje e granulosa — e a substância branca por dentro das folhas.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-cortex-cerebral", why: "O outro córtex: seis camadas" }],
  sources: G,
  blocks: [
    { type: "secao", title: "O córtex cerebelar em três camadas" },
    {
      type: "texto",
      text: "A substância cinzenta da periferia do cerebelo é o **córtex cerebelar**, responsável pela harmonia dos movimentos, pelo equilíbrio, pelo tônus e pela coordenação dos músculos esqueléticos. Ele tem **três camadas**:",
    },
    {
      type: "lista",
      items: [
        "**Molecular** (a mais superficial, sob a pia-máter): poucas células — estreladas e em cesto —, os dendritos das células de Purkinje e axônios amielínicos da granulosa.",
        "**De Purkinje**: uma fileira das grandes **células de Purkinje**, em forma de frasco, que só existem no cerebelo.",
        "**Granulosa** (a mais profunda): muitas **células granulosas** pequenas e os **glomérulos** cerebelares, onde ocorrem as sinapses das fibras que chegam com as granulosas.",
      ],
    },
    fig("cerebelo", 560, 441, "A ~4×: a **granulosa** (roxa, densa) entre faixas de **molecular** (rosa); as células de Purkinje ficam na fronteira entre as duas. Neste corte, a substância branca não aparece."),
    fontes(G.cerebelo),
    lamina("cerebelo"),
    { type: "secao", title: "Na prata" },
    {
      type: "texto",
      text: "Na **impregnação pela prata**, os neurônios aparecem escuros, com os prolongamentos: a prata cora os **neurofilamentos**, que formam as **neurofibrilas** do corpo celular e dos prolongamentos. No cerebelo, isso mostra o corpo das **células de Purkinje** e os dendritos subindo pela camada molecular.",
    },
    {
      type: "figura",
      src: "/api/histologia/figuras/cerebelo-prata-1.webp",
      width: 1000,
      height: 700,
      caption: "Cerebelo na prata: os corpos das **células de Purkinje**, com os **dendritos** subindo (para cima) pela molecular, e a rede de fibras.",
      credit: {
        author: "Lazar.zenit (Wikimedia Commons), recortada",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        url: "https://commons.wikimedia.org/wiki/File:Cerebellum_silver_stain.jpg",
      },
    },
    fontes(G.prata, G.cerebelo),
    lamina("cerebelo-prata"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Quais são as três camadas do córtex cerebelar, de fora para dentro?", "**Molecular → de Purkinje → granulosa**.", G.cerebelo),
        q("Que célula só existe no cerebelo?", "A **célula de Purkinje**, grande e em forma de frasco.", G.cerebelo),
        q("O que há na camada granulosa?", "Muitas **células granulosas** pequenas e os **glomérulos** cerebelares.", G.cerebelo),
        q("Pelo que o córtex cerebelar responde?", "**Harmonia dos movimentos**, equilíbrio, tônus e coordenação muscular.", G.cerebelo),
        q("Como reconhecer o cerebelo a 4×?", "**Folhas** com uma faixa roxa densa (granulosa), uma rosa por fora (molecular) e a branca no meio.", G.cerebelo),
      ],
    },
  ],
};

export const histologiaCortexCerebral: Lesson = {
  areaId: "histologia",
  axisId: "cortex-cerebral",
  lead: "A substância cinzenta dobrada em giros e sulcos, em seis camadas de neurônios, sobre a substância branca.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-cerebelo", why: "Compare com o córtex do cerebelo, de três camadas" }],
  sources: G,
  blocks: [
    { type: "secao", title: "Seis camadas" },
    {
      type: "texto",
      text: "O **córtex cerebral** é a substância cinzenta da periferia dos hemisférios, dobrada em **giros e sulcos**; responde pelo aprendizado, pela memória, pela análise de informações, pelo início das respostas motoras e pela integração sensorial. Tem **seis camadas** de neurônios, cada uma com morfologia típica: a mais superficial fica logo abaixo da **pia-máter**, e a sexta, a mais profunda, faz fronteira com a **substância branca**.",
    },
    fig("cortex-cerebral", 561, 441, "A ~4×: a **substância cinzenta** — núcleos de neurônios e glia espalhados no neurópilo rosa, com pequenos vasos."),
    fontes(G.cortexCerebral),
    lamina("cortex-cerebral"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Quantas camadas tem o córtex cerebral?", "**Seis**, de neurônios com morfologia típica de cada uma.", G.cortexCerebral),
        q("Onde fica a camada mais superficial? E a mais profunda?", "A 1ª logo abaixo da **pia-máter**; a 6ª na fronteira com a **substância branca**.", G.cortexCerebral),
        q("O córtex cerebral é substância cinzenta ou branca?", "**Cinzenta**, dobrada em giros e sulcos.", G.cortexCerebral),
        q("Pelo que o córtex cerebral responde?", "Aprendizado, **memória**, análise de informações, início da resposta **motora** e integração **sensorial**.", G.cortexCerebral),
        q("Córtex cerebral × cerebelar: camadas.", "Cerebral: **seis**. Cerebelar: **três** (molecular, Purkinje, granulosa).", G.cortexCerebral, G.cerebelo),
      ],
    },
  ],
};

export const histologiaGlandulaSalivar: Lesson = {
  areaId: "histologia",
  axisId: "glandula-salivar",
  lead: "Ácinos e túbulos de células serosas e mucosas, abraçados por células mioepiteliais, drenando em ductos.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-tireoide", why: "A glândula endócrina: secreção sem ductos" }],
  sources: G,
  blocks: [
    { type: "secao", title: "A porção secretora" },
    {
      type: "texto",
      text: "A porção secretora das glândulas salivares é feita de células **serosas** e/ou **mucosas**, organizadas em **ácinos** (alvéolos) ou **túbulos**, apoiados em **células mioepiteliais**. A célula serosa tem forma de pirâmide truncada e um **núcleo redondo, basal**. As mioepiteliais abraçam os ácinos e os ductos intercalares com prolongamentos ricos em actina e miosina: ao se contraírem, espremem a secreção para o ducto.",
    },
    fig("glandula-salivar", 561, 441, "A ~4×: **lóbulos** de ácinos (roxos) separados por **septos** de conjuntivo, com **ductos**."),
    fontes(G.salivarSecretora, G.salivarMioepitelial),
    lamina("glandula-salivar"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("De que células é feita a porção secretora?", "Células **serosas** e/ou **mucosas**, em ácinos ou túbulos.", G.salivarSecretora),
        q("Como é o núcleo da célula serosa?", "**Redondo e basal**; a célula tem forma de pirâmide truncada.", G.salivarSecretora),
        q("O que fazem as células mioepiteliais?", "**Contraem-se** e espremem os ácinos, ajudando a secreção a sair para o ducto.", G.salivarMioepitelial),
        q("Onde ficam as células mioepiteliais?", "Em volta dos **ácinos** e dos **ductos intercalares**, sobre a lâmina basal.", G.salivarMioepitelial),
        q("Glândula exócrina × endócrina.", "A exócrina (salivar) entrega a secreção num **ducto**; a endócrina (tireoide), no **sangue**.", G.salivarSecretora, G.tireoide),
      ],
    },
  ],
};

export const histologiaTireoide: Lesson = {
  areaId: "histologia",
  axisId: "tireoide",
  lead: "Uma glândula endócrina que guarda o hormônio fora das células: na luz de folículos cheios de coloide.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-glandula-salivar", why: "A glândula exócrina, com ductos" }],
  sources: G,
  blocks: [
    { type: "secao", title: "O folículo" },
    {
      type: "texto",
      text: "Ao contrário da maioria das glândulas endócrinas, a tireoide **armazena a secreção fora das células**, na luz dos **folículos**: estruturas como cistos, de **0,2 a 0,9 mm**, com uma parede de **epitélio cúbico simples** em volta de uma luz cheia de **coloide**. Os hormônios **T4 e T3** ficam no coloide, ligados à **tireoglobulina**; cada folículo guarda hormônio para várias semanas.",
    },
    fig("tireoide", 561, 441, "A ~4×: os **folículos** — anéis de epitélio cúbico em volta do **coloide** (rosa)."),
    fontes(G.tireoide),
    lamina("tireoide"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("Onde a tireoide guarda o hormônio?", "**Fora das células**, no **coloide** da luz dos folículos.", G.tireoide),
        q("Que epitélio forma o folículo?", "**Cúbico simples**.", G.tireoide),
        q("A que proteína os hormônios estão ligados no coloide?", "À **tireoglobulina**.", G.tireoide),
        q("Que tamanho tem um folículo?", "De **0,2 a 0,9 mm** de diâmetro.", G.tireoide),
        q("Quanto tempo de hormônio um folículo guarda?", "O suficiente para **várias semanas**.", G.tireoide),
      ],
    },
  ],
};

export const histologiaArteriaMuscular: Lesson = {
  areaId: "histologia",
  axisId: "arteria-muscular",
  lead: "Uma média de músculo liso em camadas helicoidais, entre duas limitantes elásticas — a interna e a externa.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-aorta", why: "Compare com a artéria elástica" }],
  sources: G,
  blocks: [
    { type: "secao", title: "A artéria muscular" },
    {
      type: "lista",
      items: [
        "**Íntima**: endotélio e, por fora, a **limitante elástica interna** — uma lâmina fenestrada de elastina que separa a íntima da média e deixa nutrientes chegarem à parede.",
        "**Média**: a túnica mais espessa, de **camadas concêntricas de músculo liso** em hélice, com algumas fibras elásticas, colágeno tipo III e proteoglicanos; por fora, a **limitante elástica externa**.",
        "**Adventícia**: conjuntivo, com os **vasa vasorum**.",
      ],
    },
    fig("arteria-muscular", 561, 441, "A ~4×: a **média** muscular espessa, a **adventícia** por fora e, junto à luz, a **íntima** — aqui espessada."),
    fontes(G.arteriaMuscular, G.adventiciaVasa),
    {
      type: "destaque",
      tone: "atencao",
      title: "Elástica × muscular",
      text: "Na **elástica** (aorta), a média é de **membranas elásticas** fenestradas; na **muscular**, de **músculo liso**, entre as duas limitantes elásticas.",
    },
    fontes(G.arteriaElastica, G.arteriaMuscular),
    lamina("arteria-muscular"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("De que é feita a média da artéria muscular?", "**Camadas concêntricas de músculo liso**, em hélice.", G.arteriaMuscular),
        q("O que separa a íntima da média?", "A **limitante elástica interna**, uma lâmina fenestrada de elastina.", G.arteriaMuscular),
        q("Para que servem as fenestras da limitante interna?", "Deixam substâncias **difundirem** e nutrirem as camadas mais profundas.", G.arteriaMuscular),
        q("Onde fica a limitante elástica externa?", "Na **média**, junto à adventícia.", G.arteriaElastica),
        q("Elástica × muscular: a média.", "Elástica: **membranas elásticas**. Muscular: **músculo liso**.", G.arteriaElastica, G.arteriaMuscular),
      ],
    },
  ],
};

export const histologiaColon: Lesson = {
  areaId: "histologia",
  axisId: "colon",
  lead: "Sem vilosidades e cheio de criptas retas, com muitas células caliciformes: a mucosa que absorve água e faz muco.",
  reviewStatus: "ok",
  next: [{ kind: "topico", slug: "histologia-esofago", why: "O outro extremo do tubo digestório" }],
  sources: G,
  blocks: [
    { type: "secao", title: "A mucosa do cólon" },
    {
      type: "texto",
      text: "O cólon absorve a maior parte da **água** e dos íons do quimo e o compacta em fezes. A mucosa **não tem vilosidades**, mas é rica em **criptas de Lieberkühn**, parecidas com as do delgado, só que **sem células de Paneth**. As **células absortivas** são as mais numerosas; as **caliciformes** aumentam do ceco ao sigmoide. O muco protege a mucosa e ajuda a compactar as fezes.",
    },
    fig("colon", 561, 441, "A ~4×: a **mucosa** com as criptas (roxa), a **submucosa** e a **muscular externa**."),
    fontes(G.colon, G.colonMuco),
    {
      type: "texto",
      text: "Como no resto do tubo digestório, por fora da submucosa fica a **muscular externa**, em geral de músculo liso numa camada **circular interna** e outra **longitudinal externa**, com o **plexo mioentérico de Auerbach** entre elas.",
    },
    fontes(G.muscularExterna),
    lamina("colon"),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q("O cólon tem vilosidades?", "**Não**: tem muitas **criptas de Lieberkühn**.", G.colon),
        q("Que célula falta nas criptas do cólon?", "A **célula de Paneth**.", G.colon),
        q("Qual é a célula mais numerosa do epitélio do cólon?", "A **célula absortiva** superficial.", G.colon),
        q("Para que serve o muco do cólon?", "**Protege** a mucosa e ajuda a **compactar** as fezes.", G.colonMuco),
        q("Onde fica o plexo de Auerbach?", "Entre as camadas **circular interna** e **longitudinal externa** da muscular externa.", G.muscularExterna),
      ],
    },
  ],
};
