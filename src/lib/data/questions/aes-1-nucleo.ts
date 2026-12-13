import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { NUCLEO_SRC as S } from "@/lib/data/topicos/aulas/nucleo";

/**
 * Questões da aula de núcleo (AES 1, Citologia II), no estilo da prova de
 * AES: caso curto e comando claro. `explanation` diz por que a certa é certa
 * e por que cada outra está errada. Onde os livros dão números diferentes
 * (pares de bases no cerne do nucleossomo, limite da passagem livre pelo
 * poro), a questão evita cobrar o número exato.
 * Tudo pendente de revisão da turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "nucleo",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "nucleo",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // ------------------------------------------------ bloco 1 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-nuc-o01",
    topic: "Envoltório nuclear",
    difficulty: 2,
    stem: "O envoltório nuclear é formado por duas membranas separadas pelo espaço perinuclear.",
    command: "Qual afirmação sobre essas membranas está correta?",
    options: {
      a: "A membrana interna tem ribossomos e continua no retículo endoplasmático rugoso.",
      b: "A membrana externa tem ribossomos e continua no retículo endoplasmático rugoso.",
      c: "As duas membranas ficam separadas em todo o contorno do núcleo, sem se tocar.",
      d: "A lâmina nuclear fica do lado de fora da membrana externa.",
    },
    answer: "b",
    explanation:
      "A membrana externa tem ribossomos na face citoplasmática e continua no retículo rugoso; por isso o espaço perinuclear se comunica com a luz do retículo. A interna (a) se apoia na lâmina e não tem ribossomos; as duas se fundem nos poros (c); a lâmina fica por dentro, junto à membrana interna (d).",
    provenance: [S.jcNucleo, S.jcPoros],
  },
  {
    ...obj,
    id: "aes1-nuc-o02",
    topic: "Nucléolo",
    difficulty: 1,
    stem: "Ao microscópio, o núcleo de uma célula que secreta muita proteína mostra um nucléolo grande e bem visível.",
    command: "Qual é a principal função do nucléolo?",
    options: {
      a: "Replicar o DNA na fase S.",
      b: "Guardar o cromossomo X inativo.",
      c: "Produzir o RNA ribossômico e montar as subunidades do ribossomo.",
      d: "Traduzir as proteínas que serão exportadas.",
    },
    answer: "c",
    explanation:
      "O nucléolo transcreve o pré-rRNA 45S, processa-o e monta as subunidades do ribossomo com as proteínas importadas; por isso é grande em células que fazem muita proteína. A replicação (a) ocorre em toda a cromatina; o X inativo (b) é a cromatina sexual; a tradução (d) ocorre no citoplasma.",
    provenance: [S.jcHetero, S.jcNucleolo, S.albNucleolo],
  },
  {
    ...obj,
    id: "aes1-nuc-o03",
    topic: "Nucleossomo",
    difficulty: 1,
    stem: "Ao microscópio eletrônico, a cromatina descondensada parece um colar de contas.",
    command: "Do que é formado o cerne de cada conta (nucleossomo)?",
    options: {
      a: "De um octâmero com duas cópias de cada uma das histonas H2A, H2B, H3 e H4.",
      b: "De uma única histona H1 com o DNA enrolado em volta.",
      c: "De proteínas não histônicas ácidas, como a condensina.",
      d: "De RNA ribossômico ligado ao DNA.",
    },
    answer: "a",
    explanation:
      "O cerne é um octâmero: um tetrâmero de H3 e H4 e dois dímeros de H2A e H2B, com o DNA dando cerca de 1,7 volta. A H1 (b) fica por fora, na entrada e na saída do DNA; a condensina (c) atua no cromossomo mitótico; o RNA (d) não faz parte do nucleossomo.",
    provenance: [S.jcNucleossomo, S.albNucleossomo],
  },
  {
    ...obj,
    id: "aes1-nuc-o04",
    topic: "Cromatina e cromossomo",
    difficulty: 2,
    stem: "Um aluno escreveu que a cromatina some na mitose e é substituída pelos cromossomos.",
    command: "Qual é a relação correta entre cromatina e cromossomo?",
    options: {
      a: "O cromossomo é feito só de DNA, e a cromatina, só de proteína.",
      b: "A cromatina existe apenas nas células procariontes.",
      c: "O cromossomo é formado a partir do nucléolo na prófase.",
      d: "São o mesmo material, DNA com proteínas, em graus diferentes de condensação.",
    },
    answer: "d",
    explanation:
      "Cromatina e cromossomo são o mesmo DNA com histonas e proteínas não histônicas: na intérfase, a cromatina tem vários graus de condensação; na divisão, condensa-se ao máximo e forma os cromossomos. Os dois têm DNA e proteína (a); a cromatina é eucariótica (b); o nucléolo se desfaz na prófase, não vira cromossomo (c).",
    provenance: [S.jcCromatina, S.jcCromossomo],
  },
  {
    ...obj,
    id: "aes1-nuc-o05",
    topic: "Cariótipo",
    difficulty: 2,
    stem: "Para montar o cariótipo, o laboratório trata as células com colchicina antes de corar os cromossomos.",
    command: "Por que se usa a colchicina?",
    options: {
      a: "Porque ela cora as bandas G dos cromossomos.",
      b: "Porque ela impede o fuso e para a divisão na metáfase, quando os cromossomos estão mais condensados.",
      c: "Porque ela desfaz o envoltório nuclear na intérfase.",
      d: "Porque ela acelera a replicação do DNA.",
    },
    answer: "b",
    explanation:
      "A colchicina impede a montagem dos microtúbulos do fuso, e as células param na metáfase, com os cromossomos no grau máximo de condensação. As bandas G vêm da tripsina com Giemsa (a); a colchicina não age no envoltório (c) nem na replicação (d).",
    provenance: [S.jcTelomeros, S.jcCariotipo],
  },

  // ------------------------------------------------ bloco 2 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-nuc-o06",
    topic: "Transporte nuclear e Ran",
    difficulty: 3,
    stem: "As importinas levam proteínas do citoplasma ao núcleo e voltam vazias para buscar outra carga.",
    command: "O que faz a importina soltar a carga dentro do núcleo?",
    options: {
      a: "A ligação da RanGTP, que predomina no núcleo.",
      b: "A ligação da RanGDP, que predomina no núcleo.",
      c: "O corte do sinal de localização nuclear da proteína.",
      d: "A hidrólise de ATP pela própria importina.",
    },
    answer: "a",
    explanation:
      "O GEF da Ran fica no núcleo, preso à cromatina, e mantém lá a Ran com GTP; a RanGTP se liga à importina e a faz soltar a carga. A RanGDP predomina no citoplasma (b); o sinal não é cortado, e a proteína pode voltar ao núcleo depois da mitose (c); a energia vem do GTP da Ran, não de ATP da importina (d).",
    provenance: [S.jcTransporte, S.jcRan, S.albRan],
  },
  {
    ...obj,
    id: "aes1-nuc-o07",
    topic: "Sinal de localização nuclear",
    difficulty: 2,
    stem: "Uma polimerase recém-traduzida no citoplasma precisa chegar ao núcleo. Ela é grande demais para passar livre pelo poro.",
    command: "O que permite que ela seja levada para dentro?",
    options: {
      a: "Uma sequência hidrofóbica que a insere na membrana externa.",
      b: "O desdobramento da proteína para atravessar o canal em fio.",
      c: "Um sinal de localização nuclear curto, rico em lisina e arginina, reconhecido por uma importina.",
      d: "Uma vesícula que a leva do Golgi até o envoltório.",
    },
    answer: "c",
    explanation:
      "O sinal de localização nuclear, curto e rico em aminoácidos básicos, é reconhecido pela importina, que leva a proteína pelo poro deslizando nas repetições FG. A proteína não entra na membrana (a), passa dobrada (b) e não vai em vesícula, porque o poro é um canal aquoso (d).",
    provenance: [S.jcTransporte, S.albNpcTrafego, S.albImportinas],
  },
  {
    ...obj,
    id: "aes1-nuc-o08",
    topic: "Acetilação das histonas",
    difficulty: 2,
    stem: "Um fármaco inibe as desacetilases de histonas, e as caudas das histonas ficam muito acetiladas.",
    command: "O que se espera da cromatina dessas células?",
    options: {
      a: "Que se condense em heterocromatina e cale os genes.",
      b: "Que perca os nucleossomos e vire DNA nu.",
      c: "Que forme cromossomos metafásicos na intérfase.",
      d: "Que fique mais aberta, como fibra de 10 nm, e mais acessível à transcrição.",
    },
    answer: "d",
    explanation:
      "A acetilação desenrola a fibra de 30 nm em fibra de 10 nm e favorece a transcrição; sem a desacetilase, o acetil não é retirado. O efeito é o oposto da heterocromatina (a); os nucleossomos continuam lá (b); a condensação em cromossomo é da divisão (c).",
    provenance: [S.jcFibras, S.jcHetero, S.albModificacoes],
  },
  {
    ...obj,
    id: "aes1-nuc-o09",
    topic: "Heterocromatina",
    difficulty: 2,
    stem: "A heterocromatina dos centrômeros e telômeros fica condensada em todas as células do corpo, ao contrário da que cobre um dos X da mulher.",
    command: "Como se classificam essas duas heterocromatinas, nessa ordem?",
    options: {
      a: "Facultativa e constitutiva.",
      b: "Constitutiva e facultativa.",
      c: "Eucromatina e heterocromatina.",
      d: "As duas são facultativas.",
    },
    answer: "b",
    explanation:
      "A constitutiva fica sempre condensada, em todas as células, e é feita de DNA muito repetitivo, como o dos centrômeros e telômeros. A facultativa se condensa em umas células e não em outras; o exemplo é o X inativo. A ordem invertida (a) e as outras opções (c, d) não correspondem.",
    provenance: [S.jcHetero],
  },
  {
    ...obj,
    id: "aes1-nuc-o10",
    topic: "Cromatina sexual",
    difficulty: 2,
    stem: "No esfregaço de sangue de uma pessoa, alguns neutrófilos mostram um pequeno apêndice em forma de raquete preso ao núcleo.",
    command: "O que esse apêndice representa?",
    options: {
      a: "Um nucléolo que saiu do núcleo.",
      b: "Um fragmento do envoltório nuclear após a mitose.",
      c: "O cromossomo X inativo, condensado como heterocromatina facultativa.",
      d: "Um cromossomo Y condensado.",
    },
    answer: "c",
    explanation:
      "É a cromatina sexual: um dos X, inativado ao acaso no embrião, fica condensado; no neutrófilo aparece como a raquete, o que permite o diagnóstico citológico do sexo. Não é nucléolo (a) nem resto de envoltório (b); o Y não forma essa estrutura (d).",
    provenance: [S.jcHetero],
  },
  {
    ...obj,
    id: "aes1-nuc-o11",
    topic: "Lâmina nuclear na mitose",
    difficulty: 2,
    stem: "No início da mitose o envoltório nuclear se desfaz em fragmentos, e na telófase ele se refaz em volta de cada conjunto de cromossomos.",
    command: "Qual evento desmonta a lâmina nuclear no início da mitose?",
    options: {
      a: "A fosforilação das laminas pela cinase dependente de ciclina.",
      b: "A digestão das laminas pelos lisossomos.",
      c: "A acetilação das laminas pelas mesmas enzimas que acetilam as histonas.",
      d: "A ligação da RanGDP às laminas.",
    },
    answer: "a",
    explanation:
      "A Cdk fosforila as laminas e as proteínas do poro: a lâmina se desmonta e o envoltório se fragmenta. Na telófase, a desfosforilação permite que tudo se refaça; por isso não há digestão (b). A acetilação (c) é uma marca das histonas, e a Ran (d) atua no transporte.",
    provenance: [S.jcLamina, S.albMitose],
  },
  {
    ...obj,
    id: "aes1-nuc-o12",
    topic: "Regiões do nucléolo",
    difficulty: 2,
    stem: "Ao microscópio eletrônico, o nucléolo mostra três regiões: centro fibrilar, componente fibrilar denso e componente granular.",
    command: "Onde ficam o DNA ribossômico e a RNA-polimerase I?",
    options: {
      a: "No componente granular, onde as subunidades são acabadas.",
      b: "No nucleoplasma, fora do nucléolo.",
      c: "Na membrana que envolve o nucléolo.",
      d: "No centro fibrilar.",
    },
    answer: "d",
    explanation:
      "O centro fibrilar tem o DNA ribossômico e a RNA-polimerase I; o pré-rRNA recém-feito aparece no componente fibrilar denso e as subunidades são acabadas no granular (a). O rDNA forma o nucléolo, não fica fora dele (b); o nucléolo não tem membrana (c).",
    provenance: [S.jcNucleolo],
  },

  // ------------------------------------------------ bloco 3 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-nuc-o13",
    topic: "Envelopatias",
    difficulty: 3,
    stem: "Um rapaz de 17 anos tem contraturas nos calcanhares, cotovelos e pescoço e alterações da condução elétrica do coração. O exame genético mostra mutação na emerina.",
    command: "Qual é o diagnóstico e onde fica a proteína alterada?",
    options: {
      a: "Distrofia de Duchenne; proteína do sarcolema.",
      b: "Distrofia muscular de Emery-Dreifuss; membrana nuclear interna.",
      c: "Doença de depósito lisossômico; membrana do lisossomo.",
      d: "Doença mitocondrial; membrana mitocondrial interna.",
    },
    answer: "b",
    explanation:
      "A emerina é uma proteína da membrana nuclear interna que ajuda a prender a lâmina e a cromatina; sua mutação causa a distrofia de Emery-Dreifuss, uma envelopatia com contraturas e risco cardíaco. As outras opções (a, c, d) põem a proteína em compartimentos que não têm emerina.",
    provenance: [S.jcLamina],
  },
  {
    ...obj,
    id: "aes1-nuc-o14",
    topic: "Ribossomos: caminho pelo núcleo",
    difficulty: 4,
    stem: "Uma célula produz ribossomos em ritmo intenso.",
    command: "Qual sequência descreve corretamente a produção das subunidades?",
    options: {
      a: "O rRNA 45S é traduzido no citoplasma, e o ribossomo montado entra no núcleo pelo poro.",
      b: "As proteínas ribossômicas são feitas no nucléolo, e o rRNA vem do citoplasma.",
      c: "As proteínas ribossômicas vêm do citoplasma; o 45S é cortado em 18S, 5,8S e 28S; o 5S vem de fora do nucléolo; as subunidades saem separadas.",
      d: "O ribossomo sai inteiro do núcleo, já preso ao mRNA.",
    },
    answer: "c",
    explanation:
      "As proteínas são traduzidas no citoplasma e importadas; no nucléolo, o 45S é cortado nos rRNAs 18S, 5,8S e 28S, e o 5S, feito pela RNA-polimerase III fora do nucléolo, se junta; as subunidades 40S e 60S saem separadas e se unem no citoplasma. O rRNA não é traduzido (a), as proteínas não são feitas no nucléolo (b) e o ribossomo não sai inteiro (d).",
    provenance: [S.jcNucleolo, S.jcSubunidades, S.albNucleolo],
  },
  {
    ...obj,
    id: "aes1-nuc-o15",
    topic: "Efeito de posição",
    difficulty: 4,
    stem: "Por uma quebra e religação de um cromossomo, um gene ativo foi parar ao lado de um bloco de heterocromatina. A sequência do gene não mudou, mas ele deixou de ser expresso em parte das células.",
    command: "Como se explica esse silenciamento?",
    options: {
      a: "O gene perdeu os éxons na religação.",
      b: "O gene passou a ser transcrito pela RNA-polimerase I.",
      c: "O nucléolo passou a se formar sobre o gene.",
      d: "A heterocromatina vizinha se espalhou sobre o gene e o compactou (efeito de posição).",
    },
    answer: "d",
    explanation:
      "A heterocromatina tende a se espalhar e a se propagar para as células-filhas; um gene colocado ao lado dela pode ser calado sem mudar de sequência, o efeito de posição. A sequência não mudou (a); a polimerase I transcreve só o rRNA (b); o nucléolo depende das regiões organizadoras, não de genes quaisquer (c).",
    provenance: [S.albHetero, S.albHeteroX],
  },
  {
    ...obj,
    id: "aes1-nuc-o16",
    topic: "Exportação nuclear",
    difficulty: 3,
    stem: "Um pesquisador faz a RanGTP se acumular no citoplasma, em vez de ficar concentrada no núcleo.",
    command: "Qual efeito se espera sobre o transporte?",
    options: {
      a: "As importinas passariam a soltar a carga ainda no citoplasma, e a importação falharia.",
      b: "A importação ficaria mais rápida, porque a RanGTP ajuda a importina a pegar a carga.",
      c: "Nada mudaria, porque o transporte pelo poro não depende da Ran.",
      d: "As moléculas pequenas deixariam de passar livremente pelo poro.",
    },
    answer: "a",
    explanation:
      "A RanGTP faz a importina soltar a carga; se ela estiver no citoplasma, a importina soltaria a proteína antes de atravessar, e o sentido do transporte se perderia. A RanGTP não ajuda a pegar a carga (b); o sentido depende da Ran (c); a passagem livre das moléculas pequenas é por difusão e não depende da Ran (d).",
    provenance: [S.jcRan, S.albRan],
  },
  {
    ...obj,
    id: "aes1-nuc-o17",
    topic: "Classificação dos cromossomos",
    difficulty: 2,
    stem: "No cariótipo humano, os cromossomos 13, 14, 15, 21 e 22 têm o centrômero perto de uma das pontas e, no braço curto, uma constrição secundária.",
    command: "Como se classificam e o que há nessas constrições secundárias?",
    options: {
      a: "Metacêntricos; os telômeros.",
      b: "Acrocêntricos; as regiões organizadoras do nucléolo, com os genes do rRNA.",
      c: "Telocêntricos; o cinetócoro.",
      d: "Submetacêntricos; o DNA mitocondrial.",
    },
    answer: "b",
    explanation:
      "Com o centrômero perto da ponta, são acrocêntricos; suas constrições secundárias são as regiões organizadoras do nucléolo, com centenas de cópias dos genes do rRNA, em torno das quais o nucléolo se forma. Metacêntricos têm o centrômero no meio (a); o cinetócoro fica no centrômero (c); o DNA mitocondrial não está nos cromossomos (d).",
    provenance: [S.jcNucleolo, S.jcCromossomo, S.jcTelomeros],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-nuc-d01",
    topic: "Poro nuclear e transporte",
    difficulty: 3,
    stem: "O núcleo troca moléculas com o citoplasma o tempo todo, e só pelos poros.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o complexo de poro e diga o que passa por ele livremente e o que depende de transporte.",
        expected: [
          "Estrutura grande, de cerca de 30 tipos de nucleoporinas em muitas cópias, com dois anéis de simetria óctupla, canal central e cesta nuclear.",
          "O canal tem nucleoporinas com repetições FG, que formam uma malha.",
          "Água, íons e moléculas pequenas passam livres, por difusão.",
          "Proteínas grandes, RNAs e subunidades do ribossomo passam ligados a importinas ou exportinas.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique como a Ran dá sentido à importação de uma proteína nuclear.",
        expected: [
          "A importina reconhece o sinal de localização nuclear (rico em lisina e arginina) no citoplasma e atravessa o poro com a carga.",
          "No núcleo há RanGTP, porque o GEF fica preso à cromatina; a RanGTP faz a importina soltar a carga.",
          "A importina volta ao citoplasma com a RanGTP; lá, a GAP faz a Ran hidrolisar o GTP, e a importina fica livre.",
        ],
      },
    ],
    provenance: [S.jcPoros, S.jcTransporte, S.jcRan, S.albNpc, S.albRan],
  },
  {
    ...disc,
    id: "aes1-nuc-d02",
    topic: "Cromatina e expressão gênica",
    difficulty: 2,
    stem: "O DNA de uma célula humana precisa ser compactado para caber no núcleo, mas os genes ativos precisam ficar acessíveis.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Descreva o nucleossomo e os níveis de compactação até o cromossomo metafásico.",
        expected: [
          "Nucleossomo: octâmero de histonas (duas H2A, H2B, H3 e H4) com cerca de 1,7 volta de DNA; um a cada cerca de 200 pares de bases.",
          "Colar de contas: fibra de 10 nm.",
          "Fibra de 30 nm, com a histona H1.",
          "Alças presas à matriz e ao esqueleto, que se enovelam até o cromossomo metafásico.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Compare eucromatina e heterocromatina e explique o papel da acetilação.",
        expected: [
          "Eucromatina: frouxa, clara, transcrita; tende a ficar no centro do núcleo.",
          "Heterocromatina: compacta, corada, calada; tende a ficar na periferia; constitutiva ou facultativa.",
          "A acetilação das caudas desenrola a fibra de 30 nm em fibra de 10 nm e favorece a transcrição; a retirada do acetil volta a compactar.",
        ],
      },
    ],
    provenance: [
      S.jcNucleossomo,
      S.jcFibras,
      S.jcHetero,
      S.jcMatriz,
      S.albNucleossomo,
      S.albModificacoes,
    ],
  },
  {
    ...disc,
    id: "aes1-nuc-d03",
    topic: "Nucléolo e cromossomo na clínica",
    difficulty: 4,
    stem: "O nucléolo e os cromossomos aparecem em exames de rotina, do esfregaço ao cariótipo.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique onde e como o nucléolo produz as subunidades do ribossomo.",
        expected: [
          "Forma-se em torno das regiões organizadoras do nucléolo, nas constrições secundárias dos acrocêntricos 13, 14, 15, 21 e 22.",
          "No centro fibrilar, a RNA-polimerase I transcreve o pré-rRNA 45S, processado no componente fibrilar denso em 18S, 5,8S e 28S.",
          "As proteínas vêm do citoplasma, e o 5S é feito fora do nucléolo; no componente granular, as subunidades são montadas.",
          "As subunidades 40S e 60S saem separadas pelos poros e se juntam no citoplasma.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Descreva o cromossomo metafásico e como o cariótipo é obtido e lido.",
        expected: [
          "Duas cromátides-irmãs unidas pela coesina, com o centrômero e o cinetócoro, onde se prendem os microtúbulos do fuso; telômeros com TTAGGG nas pontas.",
          "Classificação pela posição do centrômero: metacêntrico, submetacêntrico, acrocêntrico e telocêntrico.",
          "Colchicina para a divisão na metáfase; tripsina e Giemsa dão as bandas G, que identificam cada cromossomo.",
          "Ser humano: 2n = 46, com 22 pares de autossomos e um par sexual.",
        ],
      },
    ],
    provenance: [S.jcNucleolo, S.jcSubunidades, S.jcCromossomo, S.jcTelomeros, S.jcCariotipo],
  },
];

export const aes1NucleoObjetivas: BankQuestion[] = objetivas;
export const aes1NucleoDiscursivas: BankQuestion[] = discursivas;
