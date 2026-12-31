import type { EmbryoStageId } from "@/lib/domain/embryology";

/**
 * Roteiro contínuo em estilo timelapse (Dia 1 → Dia 28 pós-fecundação).
 *
 * Inspirado na clareza esquemática de animações médicas didáticas: cada semana
 * termina exatamente onde a próxima começa, detalhando clivagem, compactação,
 * blastocisto, implantação, disco bilaminar, invaginação celular na
 * gastrulação, indução pela notocorda, neurulação e dobramento.
 *
 * Referência: Moore, Persaud & Torchia — Embriologia Clínica (cap. 2 a 5).
 */

export const PLAYBACK_SPEEDS = [0.25, 0.5, 0.75, 1, 1.5, 2] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

export function formatSpeedLabel(speed: PlaybackSpeed): string {
  return `${String(speed).replace(".", ",")}×`;
}

export interface TimelapseMilestone {
  readonly id: string;
  /** Dia inicial e final dentro da escala contínua 0..28 (0 = ovulação/gametas). */
  readonly dayStart: number;
  readonly dayEnd: number;
  /** Duração mínima recomendada em segundos (velocidade 1×) para leitura didática. */
  readonly minDurationSec: number;
  readonly week: 0 | 1 | 2 | 3 | 4;
  readonly stageId: EmbryoStageId;
  readonly title: string;
  readonly process: string;
  readonly explanation: string;
  /** Explicação mecanística aprofundada aberta pelo botão "O que está acontecendo?". */
  readonly mechanismDetail: string;
  readonly source: string;
  /** Coordenada (x, y) no palco 720×410 para destaque visual (glow pulsante) da estrutura-chave. */
  readonly focusPoint2D: readonly [number, number];
  readonly clinical?: string;
  readonly focusStructureId: string;
}

export const TIMELAPSE_MILESTONES: readonly TimelapseMilestone[] = [
  {
    id: "ovulacao-gametas",
    dayStart: 0,
    dayEnd: 0.7,
    minDurationSec: 6,
    week: 0,
    stageId: "ovario",
    title: "Ovulação e encontro dos gametas (oócito II + espermatozoides)",
    process: "Folículo de Graaf rompe → oócito II (corona radiata) encontra espermatozoides capacitados",
    explanation:
      "Sob o pico de LH, o folículo maduro (de Graaf) rompe-se e libera o oócito secundário em metáfase II, envolto pela zona pelúcida e pela corona radiata. Na ampola da tuba uterina, espermatozoides capacitados nadam ativamente em direção ao oócito.",
    mechanismDetail:
      "O pico de LH eleva colagenases que enfraquecem a parede folicular (estigma), expulsando o complexo cúmulo-oócito. As fímbrias varrem a superfície ovariana e conduzem o oócito à ampola, onde espermatozoides capacitados (remoção de glicoproteínas da cabeça) chegam por quimiotaxia e batimento flagelar.",
    source: "Moore, Embriologia Clínica, cap. 2; Langman, cap. 2–3.",
    focusPoint2D: [330, 205],
    clinical:
      "O oócito secundário permanece viável por ~12–24 h após a ovulação; espermatozoides sobrevivem 24–72 h no trato genital feminino.",
    focusStructureId: "graaf",
  },
  {
    id: "fecundacao-zigoto",
    dayStart: 0.7,
    dayEnd: 1.6,
    minDurationSec: 8,
    week: 1,
    stageId: "ovario",
    title: "Fecundação, reação cortical e fusão dos pró-núcleos",
    process: "Reação acrossômica → bloqueio da poliespermia → zigoto diploide (46 cromossomos)",
    explanation:
      "Enzimas acrossômicas abrem passagem pela corona radiata e zona pelúcida. Ao tocar a membrana do oócito, grânulos corticais endurecem a zona pelúcida (bloqueio da poliespermia) e os pró-núcleos masculino e feminino convergem e fundem-se.",
    mechanismDetail:
      "A ligação à glicoproteína ZP3 dispara a reação acrossômica (hialuronidase e acrosina). A fusão das membranas libera ondas de Ca²⁺ intracelular, promovendo exocitose dos grânulos corticais (reação zonal), conclusão da meiose II (2º corpúsculo polar) e anfimixia dos pró-núcleos.",
    source: "Moore, Embriologia Clínica, cap. 2; Langman, cap. 3.",
    focusPoint2D: [360, 205],
    clinical:
      "O sexo cromossômico (46,XX ou 46,XY) é definido exatamente na fecundação, conforme o espermatozoide carregue X ou Y.",
    focusStructureId: "graaf",
  },
  {
    id: "clivagem-inicial",
    dayStart: 1.6,
    dayEnd: 3.0,
    minDurationSec: 8,
    week: 1,
    stageId: "luteo",
    title: "Clivagem inicial (2 → 4 → 8 blastômeros)",
    process: "Divisões mitóticas rápidas dentro da zona pelúcida intacta",
    explanation:
      "Enquanto é transportado pela tuba uterina rumo ao útero, o zigoto sofre clivagens mitóticas sucessivas (2, 4 e 8 blastômeros). Como a zona pelúcida permanece íntegra, o volume total do concepto não aumenta.",
    mechanismDetail:
      "Ciclos celulares curtos (quase sem fases G1/G2 de crescimento) subdividem o citoplasma do zigoto em blastômeros cada vez menores. A zona pelúcida impede a aderência prematura à mucosa da tuba uterina durante o trajeto ampola → istmo.",
    source: "Moore, Embriologia Clínica, cap. 2.",
    focusPoint2D: [360, 205],
    focusStructureId: "embrioblasto",
  },
  {
    id: "zigoto-clivagem",
    dayStart: 3.0,
    dayEnd: 4.0,
    minDurationSec: 7,
    week: 1,
    stageId: "luteo",
    title: "Mórula: compactação e polarização celular",
    process: "E-caderina e junções estreitas → mórula compacta (16 células)",
    explanation:
      "Por volta de 16 blastômeros, as células sofrem compactação (mediada por E-caderina) e polarização: as células externas polarizadas darão origem ao trofoblasto, enquanto as internas apolares formarão o embrioblasto.",
    mechanismDetail:
      "A expressão de E-caderina achata os blastômeros uns contra os outros, maximizando o contato e formando junções oclusivas na periferia e junções comunicantes (gap) no interior — primeira decisão de destino celular do embrião humano.",
    source: "Moore, Embriologia Clínica, cap. 2; Langman, cap. 3.",
    focusPoint2D: [360, 205],
    focusStructureId: "embrioblasto",
  },
  {
    id: "blastocisto",
    dayStart: 4.0,
    dayEnd: 6,
    minDurationSec: 10,
    week: 1,
    stageId: "luteo",
    title: "Cavitação osmótica → Blastocele e blastocisto",
    process: "Bombas de Na⁺/K⁺ no trofoblasto puxam fluido para o interior",
    explanation:
      "As células externas (trofoblasto) bombeiam sódio para os espaços intercelulares, atraindo água por osmose. Pequenas cavidades coalescem formando a blastocele, que empurra o embrioblasto para o polo embrionário.",
    mechanismDetail:
      "Bombas de Na⁺/K⁺-ATPase na face basolateral do trofoblasto criam gradiente osmótico que puxa líquido uterino através de aquaporinas. O acúmulo de fluido desloca a massa celular interna (embrioblasto) para um polo e prepara a eclosão da zona pelúcida.",
    source: "Moore, Embriologia Clínica, cap. 2; Langman, cap. 3.",
    focusPoint2D: [360, 240],
    focusStructureId: "embrioblasto",
  },
  {
    id: "implantacao-hcg",
    dayStart: 6,
    dayEnd: 8,
    minDurationSec: 10,
    week: 1,
    stageId: "luteo",
    title: "Implantação: citotrofoblasto × sinciciotrofoblasto",
    process: "Diferenciação do trofoblasto ao contactar o endométrio",
    explanation:
      "Após a eclosão da zona pelúcida, o trofoblasto diferencia-se em citotrofoblasto (interno, celular e mitótico) e sinciciotrofoblasto (externo, massa multinucleada que invade o endométrio e secreta β-hCG).",
    mechanismDetail:
      "Células do citotrofoblasto dividem-se por mitose e fundem suas membranas (via sincitinas) formando o sinciciotrofoblasto invasivo, que libera metaloproteinases para erodir o epitélio endometrial, abrir lacunas com sangue materno e secretar β-hCG.",
    source: "Moore, Embriologia Clínica, cap. 2–3; Langman, cap. 3.",
    focusPoint2D: [360, 315],
    clinical:
      "O β-hCG do sinciciotrofoblasto impede a regressão do corpo lúteo, mantendo a progesterona e o endométrio decidualizado.",
    focusStructureId: "trofoblasto",
  },
  {
    id: "disco-bilaminar",
    dayStart: 8,
    dayEnd: 11,
    minDurationSec: 7,
    week: 2,
    stageId: "extra",
    title: "Diferenciação do disco bilaminar",
    process: "Embrioblasto → epiblasto + hipoblasto",
    explanation:
      "O embrioblasto achata-se em duas camadas celulares nítidas: o epiblasto (células colunares altas, dorsal) e o hipoblasto (células cúbicas, ventral).",
    mechanismDetail:
      "O epiblasto dará origem a todo o embrião propriamente dito (os 3 folhetos na 3ª semana) e ao assoalho da cavidade amniótica; o hipoblasto reveste o teto do saco vitelino primitivo e participa da sinalização de eixo anteroposterior.",
    source: "Moore, Embriologia Clínica, cap. 3.",
    focusPoint2D: [360, 208],
    focusStructureId: "epiblasto",
  },
  {
    id: "anexos-cavidades",
    dayStart: 11,
    dayEnd: 14.5,
    minDurationSec: 7,
    week: 2,
    stageId: "extra",
    title: "Cavidade amniótica, saco vitelino e córion",
    process: "Organização das membranas extraembrionárias",
    explanation:
      "Acima do epiblasto abre-se a cavidade amniótica; abaixo do hipoblasto fecha-se o saco vitelino (hematopoiese primitiva). Todo o conjunto fica envolto pelo córion.",
    mechanismDetail:
      "O mesoderma extraembrionário reveste o trofoblasto formando o córion (com vilosidades coriônicas primárias) e delimita a cavidade coriônica. O embrião fica suspenso pelo pedículo de fixação (futuro cordão umbilical).",
    source: "Moore, Embriologia Clínica, cap. 3.",
    focusPoint2D: [355, 160],
    clinical: "A cavidade coriônica corresponde ao saco gestacional visto na ultrassonografia inicial (~5 sem IG).",
    focusStructureId: "corion",
  },
  {
    id: "linha-primitiva",
    dayStart: 14.5,
    dayEnd: 16.5,
    minDurationSec: 7,
    week: 3,
    stageId: "gastr",
    title: "Início da gastrulação: linha e nó primitivos",
    process: "Eixos craniocaudal e dorsoventral definidos",
    explanation:
      "Na superfície dorsal caudal do epiblasto surge a linha primitiva, culminando cranialmente no nó primitivo — a porta de entrada para a migração celular.",
    mechanismDetail:
      "Sinais Wnt e Nodal na região caudal do epiblasto induzem o espessamento mediano da linha primitiva. A partir desse instante ficam estabelecidos os eixos craniocaudal, dorsoventral e direita-esquerda do corpo.",
    source: "Moore, Embriologia Clínica, cap. 4.",
    focusPoint2D: [360, 195],
    clinical: "3ª semana embrionária (≈ 5 semanas de IG): janela crítica de alta sensibilidade a teratógenos.",
    focusStructureId: "linha-primitiva",
  },
  {
    id: "invaginacao-endoderma",
    dayStart: 16.5,
    dayEnd: 18.5,
    minDurationSec: 7,
    week: 3,
    stageId: "gastr",
    title: "1ª onda de invaginação → Endoderma",
    process: "Células do epiblasto substituem o hipoblasto",
    explanation:
      "Células do epiblasto deslizam até a linha primitiva, mergulham (invaginam) e deslocam as células do hipoblasto para os lados, formando o endoderma embrionário.",
    mechanismDetail:
      "Ao atravessar o sulco primitivo, as células sofrem transição epitélio-mesênquima (perda de E-caderina controlada por FGF8/Snail), migram ventralmente e substituem o hipoblasto originando o revestimento epitelial dos tratos digestório e respiratório.",
    source: "Moore, Embriologia Clínica, cap. 4; Langman, cap. 5.",
    focusPoint2D: [360, 265],
    focusStructureId: "endoderma",
  },
  {
    id: "invaginacao-mesoderma",
    dayStart: 18.5,
    dayEnd: 21,
    minDurationSec: 8,
    week: 3,
    stageId: "gastr",
    title: "2ª onda → Mesoderma e disco trilaminar",
    process: "Epiblasto origina os três folhetos germinativos",
    explanation:
      "Uma segunda onda de células mergulha pela linha primitiva e espalha-se entre as camadas formando o mesoderma; o epiblasto restante torna-se ectoderma.",
    mechanismDetail:
      "As células invaginadas se espalham lateral e cranialmente entre o epiblasto e o endoderma recém-formado, estabelecendo o mesoderma intraembrionário (paraxial, intermediário e lateral). Assim, o epiblasto origina os 3 folhetos germinativos.",
    source: "Moore, Embriologia Clínica, cap. 4.",
    focusPoint2D: [465, 238],
    focusStructureId: "mesoderma",
  },
  {
    id: "notocorda-placa",
    dayStart: 21,
    dayEnd: 23,
    minDurationSec: 7,
    week: 4,
    stageId: "neuro",
    title: "Notocorda e indução da placa neural",
    process: "Sinalização indutora mesoderma → ectoderma",
    explanation:
      "Na linha mediana do mesoderma forma-se a notocorda, que libera sinais indutores fazendo o ectoderma logo acima espessar-se na placa neural.",
    mechanismDetail:
      "A notocorda secreta antagonistas de BMP4 (como nogina, cordina e folistatina) que inibem o destino epidérmico do ectoderma sobrejacente, induzindo sua diferenciação em neuroectoderma (placa neural).",
    source: "Moore, Embriologia Clínica, cap. 4–5; Langman, cap. 6.",
    focusPoint2D: [326, 250],
    focusStructureId: "notocorda",
  },
  {
    id: "sulco-pregas-somitos",
    dayStart: 23,
    dayEnd: 25.5,
    minDurationSec: 8,
    week: 4,
    stageId: "neuro",
    title: "Sulco neural, pregas neurais e somitos",
    process: "Dobra dorsal do ectoderma + segmentação paraxial",
    explanation:
      "A placa neural dobra-se formando o sulco neural e elevando as pregas neurais. Ao lado da notocorda, o mesoderma paraxial condensa-se em somitos.",
    mechanismDetail:
      "Constrição apical mediada por actomiosina nas células medianas dobra a placa neural em sulco; simultaneamente, o mesoderma paraxial segmenta-se em pares de somitos (esclerótomo → vértebras, miótomo → músculos, dermátomo → derme).",
    source: "Moore, Embriologia Clínica, cap. 5.",
    focusPoint2D: [265, 215],
    focusStructureId: "somitos",
  },
  {
    id: "fechamento-tubo",
    dayStart: 25.5,
    dayEnd: 27,
    minDurationSec: 7,
    week: 4,
    stageId: "neuro",
    title: "Fusão das pregas → Tubo neural fechado",
    process: "Fechamento do sistema nervoso central",
    explanation:
      "As pregas neurais tocam-se na linha mediana e fundem-se no tubo neural oco (futuro encéfalo e medula espinal), enquanto o ectoderma superficial fecha por cima.",
    mechanismDetail:
      "O fechamento inicia na região cervical e progride em zíper cranial e caudalmente (neuróporo anterior fecha ~dia 25; posterior ~dia 27), isolando o tubo neural sob o ectoderma superficial (futura epiderme).",
    source: "Moore, Embriologia Clínica, cap. 5; Langman, cap. 6.",
    focusPoint2D: [316, 180],
    clinical: "Falhas nesse fechamento geram defeitos do tubo neural; o ácido fólico reduz drasticamente esse risco.",
    focusStructureId: "tubo-neural",
  },
  {
    id: "crista-dobramento",
    dayStart: 27,
    dayEnd: 28,
    minDurationSec: 6,
    week: 4,
    stageId: "neuro",
    title: "Migração da crista neural e intestino primitivo",
    process: "Dobramento lateral e incorporação do endoderma",
    explanation:
      "Células da crista neural destacam-se da borda dorsal e migram lateralmente (gânglios, Schwann, melanócitos). Abaixo, o dobramento encurva o endoderma fechando o intestino primitivo.",
    mechanismDetail:
      "Células da crista neural sofrem transição epitélio-mesênquima e migram por vias dorsolateral e ventral formando o SNP, medula suprarrenal e melanócitos. O dobramento lateral aproxima as bordas ventrais incorporando parte do saco vitelino no intestino primitivo.",
    source: "Moore, Embriologia Clínica, cap. 5.",
    focusPoint2D: [378, 156],
    focusStructureId: "crista-neural",
  },
];

/**
 * Avança o `day` respeitando a duração mínima didática (`minDurationSec`) de cada etapa.
 * Em vez de um avanço linear em dias/s (onde ovulação/fecundação duravam <1s), cada marco
 * biológico recebe 6s a 10s completos em 1×, escalados por `speed` (0,25× a 2×).
 *
 * Quando `autoPause` é `false` (padrão contínuo), atravessa o limite da etapa sem parar
 * e continua suavemente na etapa seguinte. Quando `autoPause` é `true`, para exatamente
 * no final da etapa atual (`m.dayEnd - 1e-4`) para o aluno ler com calma antes de clicar
 * em "Continuar".
 */
export function advanceDayByPace(
  currentDay: number,
  dtSec: number,
  speed: PlaybackSpeed,
  autoPause = false,
): { readonly nextDay: number; readonly crossedMilestone: boolean; readonly ended: boolean } {
  const m = milestoneAtDay(currentDay);
  const spanDays = Math.max(0.05, m.dayEnd - m.dayStart);
  const daysPerSec = (spanDays / m.minDurationSec) * speed;
  const candidate = currentDay + dtSec * daysPerSec;

  if (candidate >= 28) {
    return { nextDay: 28, crossedMilestone: true, ended: true };
  }
  if (candidate >= m.dayEnd && m.dayEnd < 28) {
    if (autoPause) {
      return {
        nextDay: Math.max(currentDay, m.dayEnd - 0.0005),
        crossedMilestone: true,
        ended: false,
      };
    }
    return { nextDay: candidate, crossedMilestone: true, ended: false };
  }
  return { nextDay: candidate, crossedMilestone: false, ended: false };
}

export const WEEK_MARKS = [
  { week: 0 as const, label: "Ovulação", subtitle: "Gametas e fecundação", day: 0 },
  { week: 1 as const, label: "1ª semana", subtitle: "Clivagem e blastocisto", day: 2.2 },
  { week: 2 as const, label: "2ª semana", subtitle: "Disco bilaminar e anexos", day: 9 },
  { week: 3 as const, label: "3ª semana", subtitle: "Gastrulação e folhetos", day: 15.5 },
  { week: 4 as const, label: "4ª semana", subtitle: "Neurulação e dobramento", day: 22 },
] as const;

export function milestoneAtDay(day: number): TimelapseMilestone {
  const clamped = Math.max(0, Math.min(28, day));
  if (clamped >= 28) {
    return TIMELAPSE_MILESTONES[TIMELAPSE_MILESTONES.length - 1]!;
  }
  return (
    TIMELAPSE_MILESTONES.find((m) => clamped >= m.dayStart && clamped < m.dayEnd) ??
    TIMELAPSE_MILESTONES[TIMELAPSE_MILESTONES.length - 1]!
  );
}

/** Converte dia pós-fecundação em idade gestacional clínica aproximada (DUM ≈ +14 dias). */
export function gestationalWeekLabel(day: number): string {
  const igWeeks = (day + 14) / 7;
  return `≈ ${igWeeks.toFixed(1).replace(".", ",")} sem de IG`;
}

export type ClinicalScenarioId = "normal" | "ectopica" | "hcg-baixo" | "teratoma" | "tubo-aberto";

export interface ClinicalScenario {
  readonly id: ClinicalScenarioId;
  readonly label: string;
  readonly shortLabel: string;
  readonly day: number;
  readonly summary: string;
  readonly mechanism: string;
  readonly preventionOrNote: string;
  readonly source: string;
}

export const CLINICAL_SCENARIOS: readonly ClinicalScenario[] = [
  {
    id: "normal",
    label: "Desenvolvimento normal",
    shortLabel: "Normal",
    day: 17.5,
    summary: "Sequência fisiológica da fecundação ao fechamento do tubo neural.",
    mechanism: "Clivagem, implantação, gastrulação e neurulação sem desvios.",
    preventionOrNote: "Use os outros botões para comparar o que acontece quando uma etapa falha.",
    source: "Moore, Embriologia Clínica, cap. 2 a 5.",
  },
  {
    id: "ectopica",
    label: "Gestação ectópica tubária (1ª semana)",
    shortLabel: "Gestação ectópica",
    day: 6.4,
    summary:
      "O blastocisto eclode da zona pelúcida e implanta-se antes de chegar à cavidade uterina (95% na tuba uterina, principalmente na ampola).",
    mechanism:
      "Atrasos no transporte tubário (ex.: aderências ou doença inflamatória pélvica) fazem o sinciciotrofoblasto invadir a parede da tuba, que não suporta o crescimento do concepto.",
    preventionOrNote:
      "Emergência obstétrica: dor pélvica, sangramento e β-hCG positivo sem saco gestacional intrauterino na ultrassonografia.",
    source: "Moore, Embriologia Clínica, cap. 3; Langman, cap. 3.",
  },
  {
    id: "hcg-baixo",
    label: "Queda de β-hCG (1ª–2ª semana)",
    shortLabel: "β-hCG baixo",
    day: 7.2,
    summary: "Sem β-hCG suficiente do sinciciotrofoblasto, o corpo lúteo regride precocemente.",
    mechanism:
      "A queda da progesterona desestabiliza o endométrio decidualizado, comprometendo a manutenção da gestação inicial.",
    preventionOrNote:
      "Na prática clínica, o β-hCG seriado avalia se a evolução inicial do trofoblasto está adequada.",
    source: "Moore, Embriologia Clínica, cap. 2 e 3.",
  },
  {
    id: "teratoma",
    label: "Persistência da linha primitiva (3ª semana)",
    shortLabel: "Teratoma sacrococcígeo",
    day: 19.5,
    summary: "Remanescentes da linha primitiva na extremidade caudal continuam proliferando.",
    mechanism:
      "Como as células da linha primitiva são pluripotentes, o tumor pode conter tecidos derivados dos três folhetos germinativos (ectoderma, mesoderma e endoderma).",
    preventionOrNote:
      "É o tumor de células germinativas mais comum no recém-nascido; normalmente a linha primitiva regride até o fim da 4ª semana.",
    source: "Moore, Embriologia Clínica, cap. 4 (Gastrulação).",
  },
  {
    id: "tubo-aberto",
    label: "Falha no fechamento do tubo neural (4ª semana)",
    shortLabel: "Defeito do tubo neural",
    day: 26.8,
    summary: "As pregas neurais não se fundem completamente na linha mediana dorsal.",
    mechanism:
      "O neuroectoderma permanece aberto (ex.: espinha bífida na região caudal ou anencefalia na cranial), expondo o tecido nervoso em desenvolvimento.",
    preventionOrNote:
      "A suplementação de ácido fólico antes da concepção e no início da gestação reduz significativamente o risco.",
    source: "Moore, Embriologia Clínica, cap. 4 e 17 (Neurulação).",
  },
];

export function scenarioById(id: ClinicalScenarioId): ClinicalScenario {
  return CLINICAL_SCENARIOS.find((s) => s.id === id) ?? CLINICAL_SCENARIOS[0]!;
}
