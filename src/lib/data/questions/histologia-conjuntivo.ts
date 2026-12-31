import type { BankQuestion } from "@/lib/domain/exam-types";
import { GARTNER as G } from "./histologia-fontes";

/**
 * 50 questões objetivas integradas de Histologia do Tecido Conjuntivo
 * (Bloco I MEC, Bloco II Células, Bloco III TCPD/Adiposo, Bloco IV Cartilagem,
 * Bloco V Tecido Ósseo), adaptadas do Simulado Integrado (A–D com gabarito
 * balanceado e proveniência no Gartner).
 */

const base = {
  kind: "objetiva" as const,
  areaId: "histologia",
  points: 1,
  reviewStatus: "pendente" as const,
};

const mec = { ...base, axisId: "conjuntivo-geral", topic: "Matriz extracelular" };
const celulas = { ...base, axisId: "conjuntivo-geral", topic: "Células do conjuntivo" };
const tcpd = { ...base, axisId: "tcpd", topic: "TCPD e variedades especiais" };
const adiposo = { ...base, axisId: "tecido-adiposo", topic: "Tecido adiposo" };
const cart = { ...base, axisId: "cartilagem", topic: "Tecido cartilaginoso" };
const osso = { ...base, axisId: "tecido-osseo", topic: "Tecido ósseo" };

export const histologiaConjuntivoObjetivas: BankQuestion[] = [
  // -------------------- BLOCO I — MATRIZ EXTRACELULAR (Q01–Q14) --------------------
  {
    ...mec,
    id: "histo-conj-01",
    difficulty: 3,
    stem: "Um pesquisador analisa a cartilagem articular de um joelho submetido a carga axial cíclica. Ao tratar o tecido com uma enzima que cliva cadeias de dissacarídeos repetitivos carregados negativamente, observa-se colapso imediato da resistência à compressão, embora a resistência à tração permaneça preservada.",
    command: "A enzima utilizada degradou especificamente:",
    options: {
      a: "fibrilas de tropocolágeno tipo I.",
      b: "glicosaminoglicanos (GAGs) da substância fundamental.",
      c: "ligações transversais de desmosina da elastina.",
      d: "receptores transmembrana do tipo integrina.",
    },
    answer: "b",
    explanation:
      "A substância fundamental hidratada (GAGs aniônicos) atrai Na⁺ e água, conferindo resistência à compressão; já as fibras colágenas respondem pela resistência à tração.",
    provenance: [G.mecSfaGags],
  },
  {
    ...mec,
    id: "histo-conj-02",
    difficulty: 2,
    stem: "Um paciente de 58 anos com insuficiência cardíaca direita apresenta edema depressível bilateral em membros inferiores.",
    command:
      "Do ponto de vista microscópico, o acúmulo de fluido extracelular que compromete a troca rápida de nutrientes e metabólitos ocorre primariamente porque o fluido percola através da:",
    options: {
      a: "água de hidratação da substância fundamental amorfa.",
      b: "camada de queratina da epiderme.",
      c: "zona basal dos osteoclastos na cortical óssea.",
      d: "gotícula lipídica central dos adipócitos uniloculares.",
    },
    answer: "a",
    explanation:
      "O plasma intersticial percola pela água de hidratação da substância fundamental amorfa, viabilizando a troca rápida de nutrientes e metabólitos com as células.",
    provenance: [G.mecVisaoGeral],
  },
  {
    ...mec,
    id: "histo-conj-03",
    difficulty: 3,
    stem: "Durante a revisão de um caso de mucopolissacaridose, o residente precisa diferenciar as macromoléculas da matriz extracelular.",
    command:
      "Qual característica distingue corretamente o ácido hialurônico dos demais glicosaminoglicanos da substância fundamental?",
    options: {
      a: "É o único GAG altamente sulfatado e exclusivo da matriz óssea.",
      b: "Possui carga líquida positiva que repele íons sódio (Na⁺).",
      c: "É um GAG não sulfatado que se associa aos proteoglicanos formando grandes agregados de agrecano.",
      d: "Apresenta predomínio da fração proteica sobre a fração glicídica.",
    },
    answer: "c",
    explanation:
      "O ácido hialurônico é o único GAG não sulfatado e não se liga covalentemente a proteínas, formando o eixo central dos grandes agregados de agrecano em escova de garrafa.",
    provenance: [G.mecSfaGags, G.mecProteoglicanos],
  },
  {
    ...mec,
    id: "histo-conj-04",
    difficulty: 4,
    stem: "Em um ensaio de migração celular in vitro, fibroblastos deslocam-se sobre uma superfície revestida por fibronectina. Ao bloquear as proteínas transmembrana que conectam o citoesqueleto intracelular à fibronectina extracelular, a migração cessa.",
    command: "Sobre essas proteínas transmembrana (integrinas), é correto afirmar que:",
    options: {
      a: "sua afinidade individual pelo ligante é muito maior que a de receptores hormonais clássicos.",
      b: "ligam-se exclusivamente a moléculas sinalizadoras solúveis, nunca a proteínas da matriz.",
      c: "são constituídas por três cadeias alfa enroladas em tripla hélice rígida.",
      d: "compensam a associação relativamente fraca com seus ligantes sendo muito mais numerosas na membrana, o que viabiliza a migração celular.",
    },
    answer: "d",
    explanation:
      "As integrinas conectam componentes estruturais da MEC ao citoesqueleto; embora sua afinidade individual seja menor que a de receptores hormonais, são muito mais numerosas na membrana, permitindo a migração celular.",
    provenance: [G.mecGlicoproteinas],
  },
  {
    ...mec,
    id: "histo-conj-05",
    difficulty: 3,
    stem: "Um paciente apresenta hematúria microscópica e proteinúria por defeito genético na lâmina densa da membrana basal glomerular. A microscopia eletrônica revela desorganização da malha elétron-densa de cerca de 50 nm sintetizada pelas células epiteliais.",
    command: "Qual componente estrutural está primariamente alterado nessa região?",
    options: {
      a: "Colágeno tipo I com periodicidade axial de 67 nm.",
      b: "Colágeno tipo III glicosilado (fibras reticulares).",
      c: "Colágeno tipo IV disposto em rede sem formar fibras com periodicidade de 67 nm.",
      d: "Elastina associada a microfibrilas de fibrilina.",
    },
    answer: "c",
    explanation:
      "A lâmina densa (~50 nm), produzida pelo epitélio, é estruturada por uma rede de colágeno tipo IV sem estrias axiais de 67 nm, atuando como filtro físico junto ao perlacano.",
    provenance: [G.mecMembranaBasal, G.mecColagenoTipos],
  },
  {
    ...mec,
    id: "histo-conj-06",
    difficulty: 3,
    stem: "Em uma biópsia de pele de paciente com doença bolhosa subepidérmica, observa-se descolamento entre a lâmina basal e o tecido conjuntivo subjacente.",
    command:
      "Qual estrutura molecular responsável por ancorar a lâmina densa aos feixes de colágeno tipos I e III da lâmina reticular encontra-se defeituosa?",
    options: {
      a: "Fibrilas de ancoragem de colágeno tipo VII.",
      b: "Moléculas de osteonectina.",
      c: "Agregados de agrecano da cápsula pericelular.",
      d: "Fibras oxitalânicas sem ligação ao colágeno.",
    },
    answer: "a",
    explanation:
      "Fibrilas de ancoragem de colágeno tipo VII (em arco) e microfibrilas de fibrilina prendem a lâmina densa aos feixes de colágeno tipos I e III da lâmina reticular.",
    provenance: [G.mecMembranaBasal, G.mecColagenoTipos],
  },
  {
    ...mec,
    id: "histo-conj-07",
    difficulty: 2,
    stem: "Um estudante analisa a composição de aminoácidos de uma amostra purificada de tendão de Aquiles e encontra altíssima proporção de glicina, prolina, hidroxiprolina e hidroxilisina organizadas em subunidades helicoidais de três cadeias alfa.",
    command: "Essa subunidade elementar denomina-se:",
    options: {
      a: "desmosina.",
      b: "tropocolágeno.",
      c: "laminina.",
      d: "agrecano.",
    },
    answer: "b",
    explanation:
      "O tropocolágeno (280 nm) é a subunidade helicoidal de três cadeias alfa rica em glicina (1/3 dos resíduos), prolina, hidroxiprolina e hidroxilisina.",
    provenance: [G.mecColageno],
  },
  {
    ...mec,
    id: "histo-conj-08",
    difficulty: 2,
    stem: "Um marinheiro idoso dá entrada com equimoses difusas, sangramento gengival espontâneo e deiscência de ferida operatória abdominal após dieta desprovida de frutas cítricas por meses.",
    command: "O defeito bioquímico subjacente compromete diretamente a capacidade das células mesenquimais de:",
    options: {
      a: "absorver cálcio no intestino delgado por falta de vitamina D.",
      b: "produzir anticorpos IgE contra alérgenos alimentares.",
      c: "armazenar triglicerídios em gotículas únicas nos adipócitos.",
      d: "sintetizar e manter a matriz extracelular e o colágeno adequados para a cicatrização.",
    },
    answer: "d",
    explanation:
      "Na deficiência de vitamina C (escorbuto), falha a hidroxilação da prolina, impedindo a formação de hélices estáveis de tropocolágeno e comprometendo a síntese de MEC e a cicatrização.",
    provenance: [G.mecColageno],
  },
  {
    ...mec,
    id: "histo-conj-09",
    difficulty: 3,
    stem: "Quatro semanas após uma incisão cirúrgica limpa na parede abdominal, o cirurgião explica ao paciente que a cicatriz ainda não recuperou sua resistência mecânica máxima.",
    command:
      "Histologicamente, a maturação da ferida envolve a substituição gradual do colágeno depositado inicialmente por qual tipo de colágeno?",
    options: {
      a: "Substituição de colágeno tipo IV por colágeno tipo II.",
      b: "Substituição de colágeno tipo III por colágeno tipo I.",
      c: "Substituição de colágeno tipo I por elastina não glicosilada.",
      d: "Substituição de colágeno tipo VII por fibras reticulares.",
    },
    answer: "b",
    explanation:
      "Na cicatrização cutânea, deposita-se inicialmente colágeno tipo III (~10% da força tênsil na 1ª semana), que é gradualmente substituído por colágeno tipo I (~80% em 4–5 semanas).",
    provenance: [G.mecReticularesElastinas],
  },
  {
    ...mec,
    id: "histo-conj-10",
    difficulty: 3,
    stem: "Na autópsia de um paciente com aneurisma dissecante da aorta torácica, analisa-se a túnica média elástica.",
    command:
      "Diferentemente do colágeno, a proteína central das fibras elásticas (elastina) permite distensão reversível de até 150% do comprimento de repouso porque:",
    options: {
      a: "forma ligações transversais covalentes de desmosina entre quatro moléculas de lisina de quatro cadeias distintas.",
      b: "contém alta concentração de hidroxilisina ligada a cadeias de queratan-sulfato.",
      c: "organiza-se em estrias transversais rígidas com periodicidade de 67 nm.",
      d: "é secretada exclusivamente por osteoblastos polarizados.",
    },
    answer: "a",
    explanation:
      "A elastina não contém hidroxilisina; quatro lisinas de cadeias distintas formam ligações transversais covalentes de desmosina, altamente deformáveis, permitindo distensão de até 150%.",
    provenance: [G.mecReticularesElastinas],
  },
  {
    ...mec,
    id: "histo-conj-11",
    difficulty: 2,
    stem: "Ao examinar um linfonodo em aula prática, o monitor mostra uma rede delicada de sustentação corada em negro intenso que não se destacava bem na coloração de rotina (H&E).",
    command: "Essa técnica histológica e a composição da fibra evidenciada correspondem, respectivamente, a:",
    options: {
      a: "tricrômico de Masson / colágeno tipo I não glicosilado.",
      b: "Sudan Black / triglicerídios de adipócitos multiloculares.",
      c: "impregnação por sais de prata (argirófila) / colágeno tipo III altamente glicosilado.",
      d: "hematoxilina férrica / colágeno tipo IV da lâmina lúcida.",
    },
    answer: "c",
    explanation:
      "As fibras reticulares são constituídas por colágeno tipo III altamente glicosilado, corando-se em negro por sais de prata (argirófilas) e em magenta pelo PAS.",
    provenance: [G.mecReticularesElastinas],
  },
  {
    ...mec,
    id: "histo-conj-12",
    difficulty: 2,
    stem: "Um patologista observa ao microscópio eletrônico uma estrutura elétron-densa semelhante à lâmina basal envolvendo individualmente células musculares esqueléticas, adipócitos e células de Schwann.",
    command: "Essa estrutura é corretamente denominada:",
    options: {
      a: "lâmina reticular.",
      b: "pericôndrio fibroso.",
      c: "linha cimentante de ósteon.",
      d: "lâmina externa.",
    },
    answer: "d",
    explanation:
      "Estruturas homólogas à lâmina basal que envolvem individualmente células musculares (esqueléticas e lisas), adipócitos e células de Schwann denominam-se lâmina externa.",
    provenance: [G.mecMembranaBasal],
  },
  {
    ...mec,
    id: "histo-conj-13",
    difficulty: 3,
    stem: "Um exame compara três tecidos distintos: epitélio sobre membrana basal, cartilagem hialina e matriz conjuntiva em geral.",
    command:
      "A glicoproteína de adesão predominante na lâmina basal, na cartilagem e no tecido conjuntivo em geral são, respectivamente:",
    options: {
      a: "laminina, condronectina e fibronectina.",
      b: "fibronectina, osteonectina e desmosina.",
      c: "osteonectina, laminina e heparina.",
      d: "condronectina, elastina e ácido hialurônico.",
    },
    answer: "a",
    explanation:
      "A laminina restringe-se praticamente à lâmina basal, a condronectina ancora condrócitos ao colágeno II na cartilagem e a fibronectina distribui-se amplamente na MEC.",
    provenance: [G.mecGlicoproteinas],
  },
  {
    ...mec,
    id: "histo-conj-14",
    difficulty: 2,
    stem: "Durante uma discussão sobre a interface epitélio–conjuntivo, um aluno afirma que a 'membrana basal' visível ao microscópio óptico é produzida integralmente pelo epitélio.",
    command: "A correção rigorosa desse erro conceitual estabelece que:",
    options: {
      a: "a membrana basal é produzida exclusivamente por fibroblastos da derme.",
      b: "a membrana basal resulta da união da lâmina basal (elaborada pelo epitélio: lâmina lúcida + lâmina densa) com a lâmina reticular (produzida pelo tecido conjuntivo).",
      c: "a lâmina lúcida é secretada por macrófagos alveolares e a lâmina densa por condroblastos.",
      d: "a lâmina reticular localiza-se acima da lâmina lúcida, em contato direto com os hemidesmossomos.",
    },
    answer: "b",
    explanation:
      "A lâmina basal (lúcida + densa) é secretada pelo epitélio; a membrana basal vista ao microscópio óptico soma a lâmina basal epitelial à lâmina reticular produzida por fibroblastos do conjuntivo.",
    provenance: [G.mecMembranaBasal],
  },

  // -------------------- BLOCO II — CÉLULAS DO CONJUNTIVO (Q15–Q22) --------------------
  {
    ...celulas,
    id: "histo-conj-15",
    difficulty: 2,
    stem: "Um adulto sofre lesão extensa em tecido conjuntivo subcutâneo. A regeneração local depende da ativação de células indiferenciadas remanescentes que conservam potencial de diferenciação semelhante ao tecido embrionário de origem mesodérmica.",
    command: "Esse tecido embrionário e essas células são, respectivamente:",
    options: {
      a: "ectoderma / plasmócitos.",
      b: "endoderma / osteoclastos multinucleados.",
      c: "mesênquima / células mesenquimais indiferenciadas.",
      d: "neuroectoderma / adipócitos uniloculares.",
    },
    answer: "c",
    explanation:
      "A maioria dos tecidos conjuntivos deriva do mesênquima (mesoderme), e células mesenquimais indiferenciadas (adventícias) persistem no adulto em reserva para reparo e cicatrização.",
    provenance: [G.mecVisaoGeral],
  },
  {
    ...celulas,
    id: "histo-conj-16",
    difficulty: 1,
    stem: "Em uma lâmina de tendão em crescimento, observam-se células fusiformes alinhadas paralelamente ao eixo maior dos feixes colágenos, com citoplasma basófilo e retículo endoplasmático granular desenvolvido. Em repouso metabólico, tornam-se mais achatadas e quiescentes (fibrócitos).",
    command: "Trata-se de estados funcionais distintos dos:",
    options: {
      a: "mastócitos.",
      b: "linfócitos B.",
      c: "monócitos circulantes.",
      d: "fibroblastos.",
    },
    answer: "d",
    explanation:
      "Fibroblastos são as células fixas mais abundantes do tecido conjuntivo e sintetizam quase toda a MEC; quando quiescentes e achatados, recebem o nome de fibrócitos.",
    provenance: [G.conjuntivoCelulasFixas],
  },
  {
    ...celulas,
    id: "histo-conj-17",
    difficulty: 3,
    stem: "Ao estudar micrografias eletrônicas de capilares contínuos e pequenas vênulas da derme, um estudante identifica células alongadas que circundam parcialmente o endotélio e compartilham ou fundem sua própria lâmina basal com a das células endoteliais.",
    command: "Sobre essas células (pericitos), é correto afirmar:",
    options: {
      a: "Possuem características de células musculares lisas e endoteliais, podendo diferenciar-se em outras células sob certas condições.",
      b: "São células transitórias de vida curta que migram apenas durante infecções bacterianas agudas.",
      c: "Armazenam histamina e heparina para liberação via IgE.",
      d: "Não possuem lâmina basal própria em nenhuma região do corpo.",
    },
    answer: "a",
    explanation:
      "Pericitos envolvem parcialmente capilares e vênulas dentro de lâmina basal própria, apresentando características de músculo liso e endotélio e conservando pluripotência.",
    provenance: [G.conjuntivoCelulasFixas],
  },
  {
    ...celulas,
    id: "histo-conj-18",
    difficulty: 4,
    stem: "Uma jovem de 22 anos desenvolve broncoespasmo e edema de glote minutos após picada de abelha. A cascata intracelular desencadeada nos mastócitos teciduais inicia-se pela ligação cruzada do antígeno aos complexos IgE–receptor Fc, ativando adenilato ciclase, proteína quinase e liberação de Ca²⁺.",
    command: "Esse evento culmina na:",
    options: {
      a: "fagocitose exclusiva de bactérias Gram-positivas por neutrófilos residentes.",
      b: "desgranulação de mediadores pré-formados (histamina, heparina, ECF, NCF) e síntese secundária de leucotrienos, tromboxanos e prostaglandinas a partir do ácido araquidônico.",
      c: "secreção de colágeno tipo II para formar uma cápsula pericelular protetora.",
      d: "inibição total da permeabilidade capilar venular.",
    },
    answer: "b",
    explanation:
      "A ligação cruzada antígeno–IgE nos receptores Fc do mastócito dispara a exocitose imediata dos mediadores primários (histamina, heparina, ECF, NCF) e a síntese de novo de mediadores secundários derivados do ácido araquidônico.",
    provenance: [G.conjuntivoMastocitos],
  },
  {
    ...celulas,
    id: "histo-conj-19",
    difficulty: 2,
    stem: "Na lâmina própria do intestino delgado de um paciente com infecção parasitária crônica, observa-se intenso infiltrado de células originadas na medula óssea que circularam no sangue antes de migrar para o tecido conjuntivo frouxo.",
    command:
      "Assinale a alternativa que contém apenas células classicamente classificadas como transitórias (livres/migrantes) segundo o Gartner:",
    options: {
      a: "Fibroblastos, pericitos e células adiposas.",
      b: "Mastócitos, condrócitos e osteócitos.",
      c: "Plasmócitos, linfócitos, neutrófilos, eosinófilos e basófilos.",
      d: "Fibroblastos, osteoblastos e células de Kupffer.",
    },
    answer: "c",
    explanation:
      "Plasmócitos, linfócitos, neutrófilos, eosinófilos, basófilos e monócitos são células transitórias originadas na medula óssea que migram ao conjuntivo diante de estímulos.",
    provenance: [G.conjuntivoCelulasTransitorias],
  },
  {
    ...celulas,
    id: "histo-conj-20",
    difficulty: 3,
    stem: "Em uma biópsia hepática, o patologista destaca células fagocíticas residentes nos sinusoides (células de Kupffer).",
    command:
      "Considerando a classificação celular do tecido conjuntivo no Gartner, os macrófagos ocupam uma posição peculiar porque:",
    options: {
      a: "não possuem origem na medula óssea nem relação com monócitos.",
      b: "são incapazes de fagocitar restos celulares ou partículas estranhas.",
      c: "sintetizam toda a elastina dos grandes vasos arteriais.",
      d: "apresentam propriedades tanto de células fixas (como as células de Kupffer) quanto de células transitórias derivadas de monócitos.",
    },
    answer: "d",
    explanation:
      "Os macrófagos têm comportamento híbrido: existem como populações fixas residentes (ex.: células de Kupffer no fígado) e como células migrantes induzidas derivadas de monócitos circulantes.",
    provenance: [G.conjuntivoCelulasFixas],
  },
  {
    ...celulas,
    id: "histo-conj-21",
    difficulty: 3,
    stem: "Durante uma crise de rinite alérgica, a mucosa nasal torna-se edemaciada e hiperêmica em poucos minutos.",
    command:
      "Qual par de mediadores primários liberados pelos grânulos dos mastócitos explica diretamente o recrutamento seletivo de eosinófilos e neutrófilos para a lâmina própria?",
    options: {
      a: "Fator quimiotático para eosinófilos (ECF) e fator quimiotático para neutrófilos (NCF).",
      b: "Osteocalcina e osteopontina.",
      c: "Tropocolágeno tipo III e desmosina.",
      d: "Calcitonina e paratormônio.",
    },
    answer: "a",
    explanation:
      "ECF (fator quimiotático para eosinófilos) e NCF (fator quimiotático para neutrófilos) são mediadores primários pré-formados nos grânulos dos mastócitos que atraem essas células ao foco inflamatório.",
    provenance: [G.conjuntivoMastocitos],
  },
  {
    ...celulas,
    id: "histo-conj-22",
    difficulty: 2,
    stem: "Ao analisar a lâmina própria da mucosa respiratória em H&E, um aluno confunde fibroblastos ativos com células produtoras de anticorpos (plasmócitos).",
    command: "Qual critério microscópico e funcional permite distingui-los corretamente?",
    options: {
      a: "Fibroblastos são células transitórias de vida curta; plasmócitos são residentes de vida longa que sintetizam colágeno tipo I.",
      b: "Fibroblastos são células fixas alongadas associadas a feixes de colágeno que sintetizam quase toda a MEC; plasmócitos são células transitórias originadas de linfócitos B que produzem anticorpos.",
      c: "Plasmócitos possuem uma gotícula lipídica central em anel de sinete; fibroblastos possuem borda ondulada acidófila.",
      d: "Fibroblastos secretam histamina após ligação de IgE; plasmócitos secretam elastina.",
    },
    answer: "b",
    explanation:
      "Fibroblastos são células fixas sintetizadoras de MEC; plasmócitos derivam de linfócitos B (vida curta de 2–3 semanas), têm núcleo excêntrico em face de relógio e secretam anticorpos.",
    provenance: [G.conjuntivoCelulasFixas, G.conjuntivoCelulasTransitorias],
  },

  // -------------------- BLOCO III — TCPD, ESPECIAIS E ADIPOSO (Q23–Q32) --------------------
  {
    ...tcpd,
    id: "histo-conj-23",
    difficulty: 1,
    stem: "Um paciente apresenta quadro de gastroenterite bacteriana aguda.",
    command:
      "A primeira barreira tecidual onde células transitórias do sistema imune saem dos capilares para combater invasores logo abaixo do epitélio intestinal é o:",
    options: {
      a: "tecido conjuntivo denso modelado.",
      b: "tecido cartilaginoso fibroso.",
      c: "tecido conjuntivo frouxo (areolar) da lâmina própria.",
      d: "tecido conjuntivo elástico dos ligamentos amarelos.",
    },
    answer: "c",
    explanation:
      "O tecido conjuntivo frouxo (areolar) da lâmina própria possui rica vascularização, abundante SFA e alta celularidade imune, constituindo o palco do primeiro ataque a invasores.",
    provenance: [G.conjuntivoFrouxoDenso],
  },
  {
    ...tcpd,
    id: "histo-conj-24",
    difficulty: 2,
    stem: "Um atleta sofre ruptura completa do tendão calcâneo (de Aquiles). O ortopedista alerta que o reparo cirúrgico é necessário e que a cicatrização espontânea desse tecido é lenta e difícil.",
    command: "A explicação histológica para essa dificuldade de reparo no tecido conjuntivo denso modelado é:",
    options: {
      a: "ausência total de fibras colágenas tipo I.",
      b: "excesso de substância fundamental amorfa calcificada.",
      c: "disposição aleatória das fibras elásticas impedindo a sutura.",
      d: "pequena quantidade de capilares sanguíneos presentes entre os feixes colágenos paralelos.",
    },
    answer: "d",
    explanation:
      "Tendões (conjuntivo denso modelado) apresentam feixes paralelos compactos de colágeno tipo I com escassa vascularização capilar, o que torna o reparo espontâneo lento.",
    provenance: [G.conjuntivoDensoModelado],
  },
  {
    ...tcpd,
    id: "histo-conj-25",
    difficulty: 2,
    stem: "Na realização de uma incisão cirúrgica cutânea, o cirurgião percebe grande resistência multidirecional ao corte na camada profunda da derme.",
    command: "Esse comportamento mecânico deve-se à presença de:",
    options: {
      a: "tecido conjuntivo denso não modelado (irregular), cujos feixes colágenos dispõem-se ao acaso.",
      b: "tecido conjuntivo frouxo rico em fluido intersticial e pobre em fibras.",
      c: "tecido conjuntivo denso modelado com fibras paralelas unidirecionais.",
      d: "tecido conjuntivo mucoso semelhante ao cordão umbilical.",
    },
    answer: "a",
    explanation:
      "A derme reticular é formada por tecido conjuntivo denso não modelado, cujos feixes espessos de colágeno tipo I orientados ao acaso resistem à tração em múltiplas direções.",
    provenance: [G.conjuntivoFrouxoDenso, G.pele],
  },
  {
    ...tcpd,
    id: "histo-conj-26",
    difficulty: 2,
    stem: "Durante a preparação de um enxerto ósseo e cartilaginoso, o residente precisa identificar corretamente a camada fibrosa externa que reveste ossos e cartilagens (periósteo e pericôndrio).",
    command: "Segundo a classificação tecidual do Gartner, essa bainha fibrosa externa é constituída por:",
    options: {
      a: "tecido conjuntivo frouxo.",
      b: "tecido conjuntivo denso não modelado.",
      c: "tecido reticular argirófilo.",
      d: "tecido mucoso (gelatina de Wharton).",
    },
    answer: "b",
    explanation:
      "A camada fibrosa externa tanto do periósteo quanto do pericôndrio é formada por tecido conjuntivo denso não modelado (enquanto a camada interna é celular/osteogênica ou condrogênica).",
    provenance: [G.conjuntivoFrouxoDenso, G.cartilagemCrescimento],
  },
  {
    ...tcpd,
    id: "histo-conj-27",
    difficulty: 3,
    stem: "Ao comparar a parede da aorta com os ligamentos amarelos da coluna vertebral, um estudante nota que ambos resistem a grandes variações de volume ou estiramento com retorno elástico passivo.",
    command: "Histologicamente, esses locais caracterizam-se por:",
    options: {
      a: "ausência de matriz extracelular e predomínio de junções comunicantes entre osteócitos.",
      b: "rede de colágeno tipo III associada a linfócitos B.",
      c: "lâminas concêntricas fenestradas ou feixes paralelos curtos ricos em fibras elásticas produzidas por músculo liso vascular ou fibroblastos.",
      d: "cartilagem fibrosa desprovida de elastina.",
    },
    answer: "c",
    explanation:
      "O tecido elástico apresenta feixes paralelos curtos de fibras elásticas nos ligamentos amarelos e de 40 a 70 membranas elásticas fenestradas concêntricas na túnica média da aorta.",
    provenance: [G.conjuntivoEspeciais, G.arteriaElastica],
  },
  {
    ...tcpd,
    id: "histo-conj-28",
    difficulty: 2,
    stem: "Em uma biópsia de medula óssea e baço, observa-se um arcabouço tridimensional delicado que sustenta células linfoides e hematopoéticas.",
    command: "Esse estroma especializado é formado por:",
    options: {
      a: "tecido conjuntivo denso modelado rico em colágeno tipo I.",
      b: "tecido conjuntivo mucoso rico em ácido hialurônico sem células.",
      c: "cartilagem elástica rica em condronectina.",
      d: "tecido reticular composto por fibras de colágeno tipo III evidenciadas por impregnação argêntica.",
    },
    answer: "d",
    explanation:
      "O tecido reticular forma o arcabouço interno de baço, linfonodos e medula óssea por meio de uma rede delicada de colágeno tipo III glicosilado, corada em negro por sais de prata.",
    provenance: [G.conjuntivoEspeciais],
  },
  {
    ...tcpd,
    id: "histo-conj-29",
    difficulty: 1,
    stem: "Ao examinar um corte transversal do cordão umbilical de um recém-nascido (gelatina de Wharton), o estudante observa um tecido de consistência gelatinosa, com predomínio marcante de substância fundamental amorfa e poucas fibras.",
    command: "Esse tecido é classificado como:",
    options: {
      a: "tecido conjuntivo mucoso.",
      b: "tecido conjuntivo denso não modelado.",
      c: "tecido adiposo unilocular.",
      d: "fibrocartilagem articular.",
    },
    answer: "a",
    explanation:
      "A gelatina de Wharton do cordão umbilical é o exemplo clássico de tecido conjuntivo mucoso, marcado por SFA abundante rica em ácido hialurônico e poucas fibras.",
    provenance: [G.conjuntivoEspeciais],
  },
  {
    ...adiposo,
    id: "histo-conj-30",
    difficulty: 2,
    stem: "Um paciente com obesidade é submetido a biópsia de tecido subcutâneo abdominal. Ao microscópio óptico, os adipócitos maduros medem até 120 µm, assumem forma poliédrica quando compactados e exibem perfil em 'anel de sinete'.",
    command: "Sobre essas células, é correto afirmar que:",
    options: {
      a: "passam por mitoses contínuas após a diferenciação completa na vida adulta.",
      b: "são completamente diferenciadas, não sofrem divisão celular e armazenam triglicerídios em uma única gotícula volumosa que desloca citoplasma e núcleo para a periferia.",
      c: "contêm múltiplas pequenas gotículas lipídicas e núcleo central esférico.",
      d: "são exclusivas do período fetal, desaparecendo totalmente após o nascimento.",
    },
    answer: "b",
    explanation:
      "Adipócitos uniloculares maduros não se dividem (o ganho ponderal adulto ocorre por hipertrofia) e armazenam triglicerídios em uma única gotícula que comprime o núcleo contra a borda (anel de sinete).",
    provenance: [G.adiposo],
  },
  {
    ...adiposo,
    id: "histo-conj-31",
    difficulty: 2,
    stem: "Ao comparar os dois tipos de tecido adiposo descritos no Gartner, um aluno precisa listar as diferenças estruturais e funcionais entre o tecido adiposo unilocular (branco) e o multilocular (pardo).",
    command: "Assinale a alternativa correta:",
    options: {
      a: "A gordura parda é muito mais abundante no adulto do que a gordura branca.",
      b: "A gordura branca possui matriz calcificada e lacunas de Howship.",
      c: "Os dois tipos diferem quanto à organização das gotículas lipídicas (única grande vs. múltiplas pequenas), cor, vascularização e atividade metabólica.",
      d: "Os adipócitos uniloculares são células transitórias originadas de basófilos sanguíneos.",
    },
    answer: "c",
    explanation:
      "A gordura branca (unilocular) armazena energia e secreta leptina com uma gotícula única; a parda (multilocular) tem múltiplas gotículas, rica rede capilar e abundantes mitocôndrios com termogenina para gerar calor.",
    provenance: [G.adiposo, G.adiposoPardo],
  },
  {
    ...adiposo,
    id: "histo-conj-32",
    difficulty: 1,
    stem: "Na preparação rotineira de lâminas em parafina coradas por H&E, o interior dos adipócitos uniloculares aparece opticamente vazio (branco).",
    command: "Esse aspecto deve-se ao fato de que:",
    options: {
      a: "os adipócitos não contêm organelas nem lipídios no organismo vivo.",
      b: "a hematoxilina destrói seletivamente as mitocôndrias dos adipócitos.",
      c: "a gotícula lipídica é composta por ácido hialurônico solúvel em sais de prata.",
      d: "os solventes orgânicos usados no processamento histológico dissolvem os triglicerídios da gotícula lipídica, restando apenas o contorno do citoplasma periférico e do núcleo achatado.",
    },
    answer: "d",
    explanation:
      "Os solventes orgânicos da inclusão em parafina extraem os lipídios neutros, deixando um vacúolo claro; para preservá-los, utilizam-se cortes congelados corados com Sudan.",
    provenance: [G.adiposoExtraido],
  },

  // -------------------- BLOCO IV — TECIDO CARTILAGINOSO (Q33–Q40) --------------------
  {
    ...cart,
    id: "histo-conj-33",
    difficulty: 3,
    stem: "Um paciente de 64 anos com osteoartrite avançada apresenta dor e limitação de movimento no joelho por desgaste da cartilagem articular.",
    command:
      "Considerando a histologia da cartilagem hialina que reveste as superfícies articulares móveis, por que sua capacidade de regeneração é tão limitada?",
    options: {
      a: "Porque a cartilagem não possui vasos sanguíneos, linfáticos ou nervos, e nas superfícies articulares é desprovida de pericôndrio, dependendo da difusão de nutrientes pelo fluido sinovial.",
      b: "Porque a cartilagem articular é ricamente inervada e sofre necrose isquêmica arterial imediata.",
      c: "Porque sua matriz é composta exclusivamente por colágeno tipo I sem proteoglicanos.",
      d: "Porque o ácido hialurônico repele íons sódio e impede a hidratação da matriz.",
    },
    answer: "a",
    explanation:
      "A cartilagem é avascular e sem nervos; nas superfícies articulares não possui pericôndrio, nutrindo-se exclusivamente por difusão do líquido sinovial e tendo baixa capacidade de regeneração.",
    provenance: [G.cartilagem, G.cartilagemRegulacao],
  },
  {
    ...cart,
    id: "histo-conj-34",
    difficulty: 3,
    stem: "Cerca de 80% do peso úmido da cartilagem hialina é composto por água, permitindo que atue como amortecedor contra forças de compressão.",
    command: "Qual mecanismo bioquímico descrito no Gartner promove essa hidratação extrema?",
    options: {
      a: "O colágeno tipo II possui cargas positivas que bombeiam água ativamente por gasto de ATP extracelular.",
      b: "As abundantes cargas negativas dos agregados de agrecano (condroitino-4-sulfato, condroitino-6-sulfato e heparan-sulfato ligados ao ácido hialurônico) atraem cátions, sobretudo Na⁺, que atraem moléculas de água.",
      c: "A elastina forma canais hidrofóbicos impermeáveis que aprisionam plasma sinovial.",
      d: "Os condrócitos secretam histamina continuamente para aumentar a permeabilidade de capilares intracartilaginosos.",
    },
    answer: "b",
    explanation:
      "As cargas aniônicas concentradas nos agregados de agrecano atraem íons Na⁺ e grandes volumes de água de hidratação (~80% do peso úmido), garantindo a resistência à compressão.",
    provenance: [G.cartilagemTipos, G.mecProteoglicanos],
  },
  {
    ...cart,
    id: "histo-conj-35",
    difficulty: 2,
    stem: "Ao observar uma lâmina de cartilagem hialina corada em H&E e PAS, o estudante nota um halo intensamente basófilo e PAS-positivo de cerca de 50 µm ao redor de cada lacuna, contrastando com o restante da matriz.",
    command: "Essa região imediatamente ao redor das lacunas e sua composição são:",
    options: {
      a: "matriz interterritorial, pobre em proteoglicanos e rica em colágeno tipo I.",
      b: "cápsula pericelular, composta por hidroxiapatita e osteonectina.",
      c: "matriz territorial, pobre em colágeno e rica em condroitino-sulfato.",
      d: "pericôndrio fibroso, composto por células condrogênicas em mitose.",
    },
    answer: "c",
    explanation:
      "A matriz territorial (~50 µm ao redor da lacuna) é mais pobre em colágeno tipo II e muito rica em condroitino-sulfato, o que explica sua forte basofilia e positividade ao PAS.",
    provenance: [G.cartilagemTipos],
  },
  {
    ...cart,
    id: "histo-conj-36",
    difficulty: 3,
    stem: "Embora o colágeno constitua até 40% da matriz da cartilagem hialina, ela aparece como uma massa amorfa e homogênea ao microscópio óptico.",
    command: "Esse fenômeno óptico ocorre porque:",
    options: {
      a: "o colágeno tipo II é totalmente dissolvido durante a fixação em formol.",
      b: "as fibras colágenas da cartilagem hialina coram-se apenas por impregnação de prata.",
      c: "o colágeno tipo II está presente apenas na cápsula pericelular externa.",
      d: "os índices de refração das fibrilas de colágeno tipo II e da substância fundamental são quase os mesmos.",
    },
    answer: "d",
    explanation:
      "Os índices de refração das finas fibrilas de colágeno tipo II e da substância fundamental hidratada são praticamente idênticos, mascarando as fibrilas e conferindo aspecto vítreo homogêneo.",
    provenance: [G.cartilagemTipos],
  },
  {
    ...cart,
    id: "histo-conj-37",
    difficulty: 2,
    stem: "Durante uma cirurgia reconstrutiva do pavilhão auricular e avaliação da epiglote, o residente manipula um tipo de cartilagem mais flexível e amarelada que a cartilagem hialina.",
    command: "A matriz desse tecido contém:",
    options: {
      a: "colágeno tipo II associado a abundantes fibras elásticas dispersas por toda a matriz.",
      b: "colágeno tipo I e ausência de pericôndrio.",
      c: "exclusivamente fibras reticulares de colágeno tipo III.",
      d: "cristais de fosfato de cálcio depositados sobre osteoide.",
    },
    answer: "a",
    explanation:
      "A cartilagem elástica (pavilhão auricular, epiglote, tuba auditiva e cuneiforme da laringe) combina colágeno tipo II com densa rede de fibras elásticas, reveladas por Orceína ou Weigert.",
    provenance: [G.cartilagemTipos],
  },
  {
    ...cart,
    id: "histo-conj-38",
    difficulty: 2,
    stem: "Um paciente jovem apresenta hérnia de disco intervertebral após levantamento de peso excessivo.",
    command:
      "O ânulo fibroso do disco intervertebral e os meniscos do joelho são compostos por um tecido capaz de resistir a grandes forças de tração e compressão combinadas, caracterizado por:",
    options: {
      a: "cartilagem hialina com pericôndrio espesso e matriz 100% homogênea.",
      b: "fibrocartilagem, cuja matriz contém feixes espessos de fibras colágenas do tipo I.",
      c: "cartilagem elástica rica em desmosina e sem condrócitos em lacunas.",
      d: "tecido conjuntivo frouxo com abundantes mastócitos e eosinófilos.",
    },
    answer: "b",
    explanation:
      "A fibrocartilagem (ânulo fibroso, meniscos, sínfise púbica) não possui pericôndrio e apresenta fileiras de condrócitos entre feixes espessos acidófilos de colágeno tipo I.",
    provenance: [G.cartilagemTipos, G.cartilagemRegulacao],
  },
  {
    ...cart,
    id: "histo-conj-39",
    difficulty: 3,
    stem: "Um adolescente em estirão puberal apresenta alongamento rápido dos ossos longos na placa epifisária.",
    command: "Diferenciando os dois modos de crescimento da cartilagem hialina, é correto afirmar que:",
    options: {
      a: "o crescimento por aposição ocorre no interior da matriz a partir de grupos isógenos de condrócitos maduros.",
      b: "a cartilagem articular cresce exclusivamente por aposição a partir de seu pericôndrio espesso.",
      c: "o crescimento intersticial decorre da divisão mitótica de condrócitos dentro das lacunas pré-existentes, enquanto o crescimento por aposição ocorre a partir da camada celular interna (condrogênica) do pericôndrio.",
      d: "as células condrogênicas do pericôndrio não têm potencial para originar condroblastos.",
    },
    answer: "c",
    explanation:
      "O crescimento intersticial (de dentro para fora) ocorre por mitose de condrócitos formando grupos isógenos; o crescimento por aposição (periférico) parte das células condrogênicas da camada interna do pericôndrio.",
    provenance: [G.cartilagemCrescimento],
  },
  {
    ...cart,
    id: "histo-conj-40",
    difficulty: 4,
    stem: "Uma criança com hipotireoidismo congênito não tratado apresenta retardo severo do crescimento estatural, enquanto outra criança exposta a doses crônicas de glicocorticoides (cortisona/hidrocortisona) também desenvolve déficit de crescimento.",
    command: "De acordo com os efeitos hormonais sobre a cartilagem hialina descritos no Gartner (Quadro 7.2):",
    options: {
      a: "tiroxina, testosterona e somatotropina inibem o crescimento da cartilagem, enquanto a cortisona o estimula.",
      b: "a vitamina C em excesso acelera o fechamento precoce das placas epifisárias por calcificação.",
      c: "a hipovitaminose A acelera a ossificação das placas epifisárias gerando gigantismo.",
      d: "tiroxina, testosterona e somatotropina estimulam o crescimento da cartilagem e a formação da matriz; cortisona, hidrocortisona e estradiol inibem o crescimento da cartilagem e a formação da matriz.",
    },
    answer: "d",
    explanation:
      "Conforme o Quadro 7.2 do Gartner, tiroxina, testosterona e somatotrofina (via IGF) estimulam o crescimento cartilaginoso e a síntese de matriz, enquanto cortisona, hidrocortisona e estradiol os inibem.",
    provenance: [G.cartilagemRegulacao],
  },

  // -------------------- BLOCO V — TECIDO ÓSSEO (Q41–Q50) --------------------
  {
    ...osso,
    id: "histo-conj-41",
    difficulty: 2,
    stem: "Um astronauta retorna de uma missão espacial prolongada com redução da densidade mineral óssea nos membros inferiores, enquanto um tenista profissional apresenta aumento da espessura cortical no braço dominante.",
    command: "Esse comportamento ilustra a propriedade dinâmica do osso descrita no Gartner:",
    options: {
      a: "Pressões excessivas sobre o osso levam à sua reabsorção, enquanto a tração mecânica estimula o desenvolvimento de novo tecido ósseo.",
      b: "O osso é um tecido estático cuja forma não muda após a puberdade.",
      c: "Os osteócitos são células mortas incapazes de responder a estímulos de tensão.",
      d: "O esqueleto armazena apenas 10% do cálcio corporal, sem papel na homeostase mineral.",
    },
    answer: "a",
    explanation:
      "O osso remodela-se continuamente às forças mecânicas: pressões excessivas induzem reabsorção e a tração estimula neoformação óssea; além disso, o esqueleto armazena ~99% do cálcio corporal.",
    provenance: [G.ossoMatriz],
  },
  {
    ...osso,
    id: "histo-conj-42",
    difficulty: 3,
    stem: "Durante a consolidação de uma fratura com imobilização inadequada e baixa tensão de oxigênio local no foco de reparo, observa-se formação abundante de cartilagem antes da substituição óssea.",
    command:
      "Segundo o Gartner, qual célula do periósteo e do endósteo tem a capacidade de se diferenciar em células condrogênicas sob baixa tensão de oxigênio?",
    options: {
      a: "Osteoclasto multinucleado.",
      b: "Célula osteoprogenitora.",
      c: "Osteócito maduro aprisionado em lacuna.",
      d: "Plasmócito secretor de IgG.",
    },
    answer: "b",
    explanation:
      "As células osteoprogenitoras da camada interna do periósteo e do endósteo originam osteoblastos em boa oxigenação, mas diferenciam-se em células condrogênicas/condroblastos sob baixa tensão de O₂.",
    provenance: [G.ossoCelulas],
  },
  {
    ...osso,
    id: "histo-conj-43",
    difficulty: 2,
    stem: "Ao examinar uma região de osso em formação ativa, o estudante observa uma lâmina de células cuboides a colunares com citoplasma intensamente basófilo, complexo de Golgi desenvolvido e vesículas secretoras PAS-positivas.",
    command:
      "Quando cessam a síntese de matriz orgânica e tornam-se quiescentes na superfície óssea, essas células passam a ser chamadas de:",
    options: {
      a: "osteoclastos de borda ondulada.",
      b: "células de Kupffer.",
      c: "células de revestimento ósseo.",
      d: "condroblastos pericondrais.",
    },
    answer: "c",
    explanation:
      "Osteoblastos que cessam a síntese de osteoide e tornam-se achatados e quiescentes sobre a superfície óssea passam a ser denominados células de revestimento ósseo.",
    provenance: [G.ossoCelulas],
  },
  {
    ...osso,
    id: "histo-conj-44",
    difficulty: 3,
    stem: "Os osteócitos (20.000 a 30.000 por mm³ de osso) residem em lacunas calcificadas, aparentemente isolados, mas respondem rapidamente a tensões mecânicas liberando cAMP, osteocalcina e IGF para recrutar pré-osteoblastos.",
    command: "A comunicação e a nutrição dessas células dentro da matriz mineralizada dependem de:",
    options: {
      a: "capilares linfáticos que atravessam diretamente cada lacuna individual.",
      b: "difusão gasosa direta através da cavidade medular sem fluido extracelular.",
      c: "ação contínua de enzimas lisossômicas da zona basal dos osteoclastos.",
      d: "canalículos irradiados das lacunas contendo fluido extracelular e prolongamentos citoplasmáticos conectados por junções comunicantes (gap junctions).",
    },
    answer: "d",
    explanation:
      "Os osteócitos nutrem-se e comunicam-se por meio de canalículos repletos de fluido extracelular que abrigam prolongamentos citoplasmáticos unidos por junções comunicantes (gap junctions).",
    provenance: [G.ossoCelulas],
  },
  {
    ...osso,
    id: "histo-conj-45",
    difficulty: 4,
    stem: "Um paciente com hiperparatireoidismo primário apresenta hipercalcemia e lesões líticas ósseas.",
    command:
      "Na biologia celular da reabsorção óssea estimulada pelo hormônio paratireoidiano (PTH), qual afirmação descreve corretamente a interação celular?",
    options: {
      a: "O PTH liga-se a receptores nos osteoblastos, estimulando-os a secretar ligante osteoprotegerina (OPGL), fator osteoclastoestimulante e enzimas que removem o osteoide para expor o osso mineralizado aos osteoclastos.",
      b: "O PTH atua diretamente em receptores nucleares dos osteoclastos, inibindo os osteoblastos.",
      c: "A calcitonina potencializa a secreção de colagenase e gelatinase pelos osteoclastos na borda ondulada.",
      d: "Os osteoclastos derivam diretamente da fusão de osteócitos aprisionados nos canais de Havers.",
    },
    answer: "a",
    explanation:
      "O PTH não inicia a reabsorção diretamente no osteoclasto: ele atua em receptores dos osteoblastos, que removem o osteoide e secretam OPGL para ativar os osteoclastos; calcitonina e OPG freiam esse processo.",
    provenance: [G.ossoControleHormonal],
  },
  {
    ...osso,
    id: "histo-conj-46",
    difficulty: 1,
    stem: "Em uma preparação de osso compacto por desgaste, o aluno identifica sistemas cilíndricos concêntricos (ósteons) centrados por canais longitudinais de 20 a 100 µm que abrigam feixes neurovasculares.",
    command:
      "Os canais vasculares de orientação oblíqua ou perpendicular que interconectam canais de Havers de ósteons adjacentes são denominados:",
    options: {
      a: "lacunas de Howship.",
      b: "canais de Volkmann.",
      c: "canalículos interterritoriais.",
      d: "linhas cimentantes de colágeno III.",
    },
    answer: "b",
    explanation:
      "Os canais de Volkmann (canais perfurantes) correm de forma oblíqua ou perpendicular, ligando os canais de Havers entre si e às superfícies perióstea e endóstea.",
    provenance: [G.canaisHaversVolkmann, G.osteon],
  },
  {
    ...osso,
    id: "histo-conj-47",
    difficulty: 4,
    stem: "Durante o desenvolvimento fetal de um fêmur, forma-se inicialmente um molde de cartilagem hialina.",
    command:
      "Na sequência da formação do centro primário de ossificação na diáfise, qual evento marca a transição crítica que leva à morte dos condrócitos centrais e à invasão vascular?",
    options: {
      a: "O pericôndrio transforma-se em tecido adiposo multilocular que dissolve o colágeno tipo II.",
      b: "Os osteoblastos da epífise migram pelo fluido sinovial sem necessidade de vasos sanguíneos.",
      c: "Os condrócitos centrais hipertrofiam-se com acúmulo de glicogênio, os septos cartilaginosos calcificam-se e o colar ósseo subperiósteo impede a difusão de nutrientes para o centro, formando lacunas confluentes invadidas pelo botão periósteo.",
      d: "A ossificação intramembranosa substitui diretamente o mesênquima sem passar por molde cartilaginoso.",
    },
    answer: "c",
    explanation:
      "No centro primário, o colar ósseo subperiósteo bloqueia a difusão de nutrientes aos condrócitos hipertróficos em matriz calcificada, levando à morte celular e à invasão pelo botão periósteo.",
    provenance: [G.ossoOssificacao],
  },
  {
    ...osso,
    id: "histo-conj-48",
    difficulty: 4,
    stem: "Em uma radiografia de punho de uma criança em crescimento, avalia-se a placa epifisária (cartilagem de conjugação) que garante o alongamento longitudinal do osso.",
    command:
      "Histologicamente, em relação à polaridade dessa placa e ao início da calcificação óssea, é correto afirmar que:",
    options: {
      a: "a proliferação de condrócitos ocorre no lado diafisário e a substituição por osso ocorre no lado epifisário.",
      b: "a calcificação óssea inicia-se pela deposição de ácido hialurônico sobre fibras elásticas de desmosina.",
      c: "o crescimento em espessura da diáfise ocorre por ossificação endocondral, nunca subperióstea.",
      d: "a proliferação ocorre no lado epifisário e a substituição por osso dá-se no lado diafisário, dividida em cinco zonas distintas; a calcificação começa com a deposição de fosfato de cálcio sobre a fibrila de colágeno.",
    },
    answer: "d",
    explanation:
      "As 5 zonas da placa epifisária seguem do lado epifisário (reserva → proliferação → hipertrofia → calcificação) ao lado diafisário (ossificação), e a calcificação inicia-se por nucleação heterogênea sobre o colágeno I.",
    provenance: [G.ossoOssificacao],
  },
  {
    ...osso,
    id: "histo-conj-49",
    difficulty: 3,
    stem: "Um paciente de 28 anos sofre fratura fechada da tíbia e evolui com formação de calo externo visível à radiografia após algumas semanas.",
    command:
      "Segundo a descrição do reparo de fraturas ósseas no Gartner, o calo externo que une os fragmentos fraturados organiza-se em três camadas características (da profundidade à superfície):",
    options: {
      a: "(1) camada de osso novo cimentado ao osso do fragmento, (2) camada intermediária de cartilagem e (3) camada superficial osteogênica em proliferação.",
      b: "(1) camada de músculo liso vascular, (2) camada de adipócitos uniloculares e (3) camada de tecido mucoso.",
      c: "(1) lâmina lúcida, (2) lâmina densa e (3) lâmina reticular.",
      d: "(1) zona basal osteoclástica, (2) borda ondulada e (3) lacuna de Howship.",
    },
    answer: "a",
    explanation:
      "Na consolidação de fraturas, o calo externo organiza-se da profundidade para a superfície em: (1) osso novo cimentado ao fragmento, (2) camada intermediária de cartilagem e (3) camada superficial osteogênica.",
    provenance: [G.ossoRemodelacaoFraturas],
  },
  {
    ...osso,
    id: "histo-conj-50",
    difficulty: 3,
    stem: "Uma criança de 3 anos vivendo em região de baixa insolação e dieta pobre em suplementação apresenta atraso na deambulação e arqueamento progressivo dos membros inferiores (geno varo).",
    command: "A fisiopatologia desse quadro (raquitismo) decorre diretamente de:",
    options: {
      a: "deficiência de vitamina C impedindo a hidroxilação da elastina nos tendões.",
      b: "deficiência de vitamina D, impedindo a absorção intestinal de cálcio mesmo com ingestão dietária adequada, o que causa distúrbios da ossificação das cartilagens epifisárias, desorientação celular na metáfise e matriz óssea pouco calcificada.",
      c: "excesso de calcitonina estimulando a atividade reabsortiva dos osteoclastos na borda ondulada.",
      d: "hipervitaminose A acelerando a calcificação das placas epifisárias na vida adulta.",
    },
    answer: "b",
    explanation:
      "A hipovitaminose D impede a absorção intestinal de cálcio, provocando desorientação metafisária e matriz óssea pouco calcificada (raquitismo na criança e osteomalacia no adulto).",
    provenance: [G.ossoRemodelacaoFraturas],
  },
];
