import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { LISOSSOMOS_SRC as S } from "@/lib/data/topicos/aulas/lisossomos-peroxissomos";

/**
 * Questões da aula de lisossomos, peroxissomos e autofagia (AES 1,
 * Citologia I), no estilo da prova de AES: caso curto e comando claro.
 * `explanation` diz por que a certa é certa e por que cada outra está
 * errada. Tudo pendente de revisão da turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "lisossomos-peroxissomos",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "lisossomos-peroxissomos",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // ------------------------------------------------ bloco 1 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-lis-o01",
    topic: "pH do lisossomo",
    difficulty: 2,
    stem: "As hidrolases lisossômicas são chamadas de hidrolases ácidas.",
    command: "Qual é a faixa de pH do lúmen do lisossomo e o que a mantém?",
    options: {
      a: "pH 7,2, mantido pelo tampão do citosol.",
      b: "pH 4,5 a 5, mantido por uma bomba de prótons que gasta ATP.",
      c: "pH 6,5, mantido pela difusão de H⁺ a favor do gradiente.",
      d: "pH 8, mantido pela catalase.",
    },
    answer: "b",
    explanation:
      "Uma ATPase do tipo V gasta ATP e bombeia H⁺ para dentro, mantendo o lúmen em pH 4,5 a 5. O pH 7,2 (a) é o do citosol; 6,5 (c) é o do endossomo precoce, e o H⁺ entra contra o gradiente, não a favor; a catalase (d) é do peroxissomo.",
    provenance: [S.albLisossomos, S.albDuplaProtecao, S.jcLisossomos],
  },
  {
    ...obj,
    id: "aes1-lis-o02",
    topic: "Peroxissomo",
    difficulty: 2,
    stem: "Numa eletromicrografia de hepatócito, o aluno identifica uma vesícula de membrana simples, com centro cristalino, sem DNA nem ribossomos.",
    command: "Qual enzima é a marca dessa organela?",
    options: {
      a: "Fosfatase ácida.",
      b: "Glicose-6-fosfatase.",
      c: "Catalase.",
      d: "ATP sintase.",
    },
    answer: "c",
    explanation:
      "É o peroxissomo, que guarda a maior parte da catalase da célula para desfazer o H₂O₂ das oxidases. A fosfatase ácida (a) marca o lisossomo; a glicose-6-fosfatase (b), o retículo; a ATP sintase (d), a membrana interna da mitocôndria.",
    provenance: [S.jcPeroxissomos, S.albPeroxissomos],
  },
  {
    ...obj,
    id: "aes1-lis-o03",
    topic: "As vias até o lisossomo",
    difficulty: 1,
    stem: "Num jejum prolongado, células do fígado passam a envolver porções do próprio citoplasma em vesículas de membrana dupla que se fundem com lisossomos.",
    command: "Como se chama esse processo?",
    options: {
      a: "Autofagia.",
      b: "Fagocitose.",
      c: "Pinocitose.",
      d: "Transcitose.",
    },
    answer: "a",
    explanation:
      "Na autofagia, uma membrana dupla envolve parte da própria célula e forma o autofagossomo, que se funde com o lisossomo; ela aumenta na falta de nutrientes. Fagocitose (b) e pinocitose (c) trazem material de fora; transcitose (d) atravessa a célula sem digerir.",
    provenance: [S.albVias, S.albAutofagia, S.jcFagocitica],
  },
  {
    ...obj,
    id: "aes1-lis-o04",
    topic: "Proteassomo",
    difficulty: 1,
    stem: "Um fator de transcrição precisa ser destruído logo depois de agir, sem que o resto do citosol seja digerido.",
    command: "Qual marca leva essa proteína ao proteassomo?",
    options: {
      a: "A manose-6-fosfato.",
      b: "A sequência SKL na ponta C.",
      c: "A sequência KDEL.",
      d: "Uma cadeia de várias ubiquitinas.",
    },
    answer: "d",
    explanation:
      "A poliubiquitina, posta pelas enzimas E1, E2 e E3, é a marca reconhecida pela tampa 19S do proteassomo. A manose-6-fosfato (a) leva enzimas ao lisossomo; a SKL (b) leva proteínas ao peroxissomo; a KDEL (c) devolve proteínas ao RE.",
    provenance: [S.jcProteassomo, S.jcUbiquitina],
  },
  {
    ...obj,
    id: "aes1-lis-o05",
    topic: "Lipofuscina",
    difficulty: 2,
    stem: "Na lâmina de miocárdio de uma pessoa idosa aparecem grânulos pardo-amarelados perto do núcleo das fibras.",
    command: "O que são esses grânulos?",
    options: {
      a: "Glicogênio acumulado por falta de enzima.",
      b: "Lipofuscina: corpos residuais com restos não digeridos pelos lisossomos.",
      c: "Peroxissomos aumentados pela idade.",
      d: "Grânulos de secreção que não foram liberados.",
    },
    answer: "b",
    explanation:
      "Em células que não se dividem, como a fibra cardíaca e o neurônio, os corpos residuais se juntam em grânulos pardos de lipofuscina, que aumentam com a idade. Glicogênio (a) não é pardo e acumula em doenças como a de Pompe; (c) e (d) não explicam o pigmento.",
    provenance: [S.jcResiduais],
  },

  // ------------------------------------------------ bloco 2 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-lis-o06",
    topic: "Dupla proteção",
    difficulty: 3,
    stem: "Num experimento, um lisossomo se rompe e algumas hidrolases caem no citosol, mas a célula sobrevive.",
    command: "O que melhor explica isso?",
    options: {
      a: "As hidrolases são destruídas na hora pelo proteassomo.",
      b: "O citosol não tem nenhuma proteína que as hidrolases consigam digerir.",
      c: "As hidrolases quase não funcionam no pH perto de 7,2 do citosol.",
      d: "A catalase do citosol inativa as hidrolases.",
    },
    answer: "c",
    explanation:
      "As hidrolases são ácidas: no pH neutro do citosol, quase não trabalham. É a segunda barreira da dupla proteção, ao lado da membrana. Não há destruição imediata pelo proteassomo (a); o citosol tem muito substrato (b); a catalase fica no peroxissomo e não age em hidrolases (d).",
    provenance: [S.albDuplaProtecao, S.jcProtecao],
  },
  {
    ...obj,
    id: "aes1-lis-o07",
    topic: "Endossomo tardio e lisossomo",
    difficulty: 4,
    stem: "Ao estudar uma organela da via endocítica com anticorpos, o pesquisador encontra hidrolases ácidas, pH perto de 5 e nenhum receptor de manose-6-fosfato.",
    command: "Qual é a organela?",
    options: {
      a: "Lisossomo.",
      b: "Endossomo precoce.",
      c: "Endossomo tardio.",
      d: "Rede trans do Golgi.",
    },
    answer: "a",
    explanation:
      "Pelo Junqueira, o que distingue o lisossomo do endossomo tardio é a falta total do receptor de manose-6-fosfato, junto com o pH perto de 5. O endossomo precoce (b) tem pH perto de 6,5 e ainda não tem as hidrolases; o tardio (c) recebe as enzimas presas ao receptor; a rede trans (d) é onde o receptor as pega.",
    provenance: [S.jcTardio, S.jcEndocitica],
  },
  {
    ...obj,
    id: "aes1-lis-o08",
    topic: "Transferrina",
    difficulty: 2,
    stem: "A transferrina leva ferro às células por endocitose mediada por receptor.",
    command: "O que acontece no endossomo ácido?",
    options: {
      a: "A transferrina se solta do receptor e é digerida no lisossomo.",
      b: "O receptor e a transferrina são destruídos juntos no lisossomo.",
      c: "O ferro fica preso à transferrina e é levado de volta ao sangue.",
      d: "O ferro se solta, e a transferrina sem ferro volta à superfície ainda presa ao receptor.",
    },
    answer: "d",
    explanation:
      "No pH ácido, o ferro sai, mas a transferrina sem ferro continua ligada ao receptor e volta com ele; só se solta no pH neutro de fora. Ela não é digerida (a, b); o ferro fica na célula (c).",
    provenance: [S.albTransferrina],
  },
  {
    ...obj,
    id: "aes1-lis-o09",
    topic: "Regulação negativa",
    difficulty: 3,
    stem: "Depois de horas de exposição a EGF, uma linhagem de células passa a responder menos ao mesmo fator, porque há menos receptor na superfície.",
    command: "Qual mecanismo explica a queda do número de receptores?",
    options: {
      a: "O receptor ativado recebe ubiquitina, vai às vesículas internas do endossomo tardio e é digerido no lisossomo.",
      b: "O receptor é devolvido ao retículo pela sequência KDEL.",
      c: "O receptor é exportado em exossomos para outras células.",
      d: "A célula para de fazer clatrina e não consegue mais endocitar.",
    },
    answer: "a",
    explanation:
      "É a regulação negativa (infrarregulação): o receptor de EGF ativado é marcado com ubiquitina, separado nas vesículas intraluminais pelos ESCRT e destruído com o ligante. KDEL (b) é para proteínas solúveis do RE; exossomos (c) não explicam a queda; a endocitose continua (d).",
    provenance: [S.albEgf, S.albEscrt, S.jcEndocitica],
  },
  {
    ...obj,
    id: "aes1-lis-o10",
    topic: "Fagocitose",
    difficulty: 2,
    stem: "Um neutrófilo engole uma bactéria coberta de anticorpos.",
    command: "Qual afirmação sobre esse processo é correta?",
    options: {
      a: "É contínuo e ocorre do mesmo modo em quase todas as células do corpo.",
      b: "Usa só fossas de clatrina com vesículas menores que 100 nm.",
      c: "É disparado pela ligação dos anticorpos aos receptores Fc, que levam a actina a formar pseudópodos.",
      d: "O fagossomo se funde com o peroxissomo, que digere a bactéria.",
    },
    answer: "c",
    explanation:
      "A fagocitose precisa de gatilho: os anticorpos ligados aos receptores Fc ativam a actina, que forma pseudópodos em volta da partícula; o fagossomo se funde com o lisossomo. Quem é contínua em quase toda célula é a pinocitose (a); as vesículas de clatrina (b) são pequenas demais para uma bactéria; quem digere é o lisossomo, não o peroxissomo (d).",
    provenance: [S.albFagocitos, S.albMeComa, S.jcFagocitica],
  },
  {
    ...obj,
    id: "aes1-lis-o11",
    topic: "Funções do peroxissomo",
    difficulty: 2,
    stem: "Sobre as funções do peroxissomo nos mamíferos, foram feitas quatro afirmações.",
    command: "Qual delas está correta?",
    options: {
      a: "Faz a síntese de proteínas da sua matriz em ribossomos próprios.",
      b: "Faz a β-oxidação de ácidos graxos, em especial os de cadeia muito longa, e o primeiro passo dos plasmalogênios da mielina.",
      c: "Converte gordura em glicose pelo ciclo do glioxilato.",
      d: "Gera ATP por fosforilação oxidativa.",
    },
    answer: "b",
    explanation:
      "β-oxidação e plasmalogênios são funções centrais do peroxissomo. Ele não tem DNA nem ribossomos (a); o ciclo do glioxilato (c) é dos glioxissomos de plantas, e os animais não convertem gordura em açúcar; a fosforilação oxidativa (d) é da mitocôndria.",
    provenance: [S.albPeroxissomos, S.albPeroxFuncoes, S.jcPeroxissomos],
  },
  {
    ...obj,
    id: "aes1-lis-o12",
    topic: "Proteassomo 26S",
    difficulty: 2,
    stem: "Sobre a estrutura do proteassomo 26S, um aluno escreveu quatro frases.",
    command: "Qual está correta?",
    options: {
      a: "É uma organela de membrana simples, ácida como o lisossomo.",
      b: "A ubiquitina é a enzima que corta a proteína dentro do cilindro.",
      c: "Fica apenas no núcleo.",
      d: "Tem um cilindro 20S de quatro anéis (dois α e dois β) e uma tampa 19S em cada ponta, que tira a ubiquitina e desdobra a proteína.",
    },
    answer: "d",
    explanation:
      "Os anéis β, no meio, têm os sítios que cortam; as tampas 19S, com ATPases, reconhecem a cadeia, retiram a ubiquitina para reuso e desdobram a proteína. Não tem membrana (a); a ubiquitina é só a marca (b); está no citosol e no núcleo (c).",
    provenance: [S.jcProteassomo, S.jcUbiquitina],
  },

  // ------------------------------------------------ bloco 3 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-lis-o13",
    topic: "Hipercolesterolemia familiar",
    difficulty: 4,
    stem: "Um homem de 28 anos tem infarto. A LDL do sangue está muito alta. Nos seus fibroblastos, o receptor de LDL é feito e chega à membrana, prende a LDL normalmente, mas fica espalhado fora das fossas revestidas.",
    command: "O que acontece com a LDL nessas células?",
    options: {
      a: "Entra normalmente, porque a ligação ao receptor basta para a endocitose.",
      b: "Entra por cavéolas e é digerida do mesmo jeito.",
      c: "Fica presa ao receptor na superfície e não é internalizada, porque só o receptor nas fossas de clatrina entra.",
      d: "Entra, mas não se solta do receptor no endossomo.",
    },
    answer: "c",
    explanation:
      "Num dos defeitos da hipercolesterolemia familiar, o receptor liga a LDL mas não se junta nas fossas; sem a fossa, não há internalização, e a LDL fica no sangue. A ligação sozinha não basta (a); as cavéolas não compensam (b); o problema é antes da entrada (d).",
    provenance: [S.albLdl, S.albFiltros],
  },
  {
    ...obj,
    id: "aes1-lis-o14",
    topic: "Síndrome de Zellweger",
    difficulty: 2,
    stem: "Um recém-nascido tem lesões no cérebro, no fígado e nos rins e morre pouco depois do nascimento. A biópsia mostra peroxissomos vazios e as enzimas peroxissomais no citosol.",
    command: "Qual é o defeito mais provável?",
    options: {
      a: "Falta da catalase.",
      b: "Falha na importação de proteínas para o peroxissomo, como no receptor Pex5.",
      c: "Falta da marca de manose-6-fosfato nas hidrolases.",
      d: "Falta da glicosidase lisossômica.",
    },
    answer: "b",
    explanation:
      "Na síndrome de Zellweger (cérebro-hepatorrenal), as enzimas são feitas mas não entram: o defeito é na importação, como em Pex5. Faltar uma só enzima (a) não esvaziaria a organela; a manose-6-fosfato (c) é do caminho lisossômico; a glicosidase (d) é da doença de Pompe.",
    provenance: [S.albPex5, S.jcPeroxDoencas],
  },
  {
    ...obj,
    id: "aes1-lis-o15",
    topic: "Mitofagia",
    difficulty: 3,
    stem: "Uma família tem casos de doença de Parkinson de início precoce, ligados a mutações em Pink1 ou Parkin.",
    command: "Qual processo celular está prejudicado?",
    options: {
      a: "A remoção seletiva de mitocôndrias danificadas por autofagia.",
      b: "A importação de proteínas para o peroxissomo.",
      c: "A secreção regulada de neurotransmissores.",
      d: "A reciclagem do receptor de LDL.",
    },
    answer: "a",
    explanation:
      "Na mitofagia, a mitocôndria que perde o gradiente acumula Pink1 na superfície, que recruta a ubiquitina ligase Parkin; a organela é marcada e engolida por autofagia. Sem isso, mitocôndrias defeituosas se acumulam. As outras vias (b, c, d) não dependem de Pink1 e Parkin.",
    provenance: [S.albMitofagia],
  },
  {
    ...obj,
    id: "aes1-lis-o16",
    topic: "Etapas da autofagia",
    difficulty: 3,
    stem: "Sobre a formação do autolisossomo, foram feitas quatro afirmações.",
    command: "Qual está correta?",
    options: {
      a: "O autofagossomo tem membrana simples, que se funde inteira com o lisossomo.",
      b: "A autofagia é ativada quando a cinase mTORC1 está muito ativa, com nutrientes em excesso.",
      c: "A membrana externa do autofagossomo se funde com o lisossomo, e a vesícula interna, solta no lúmen, é digerida.",
      d: "O autofagossomo se forma por brotamento da rede trans do Golgi, com capa de clatrina.",
    },
    answer: "c",
    explanation:
      "O autofagossomo tem membrana dupla: a externa se funde com o lisossomo (por SNAREs) e passa a fazer parte do autolisossomo; a interna, com a carga, é digerida. A membrana é dupla (a); a mTORC1 freia a autofagia e se desliga na fome (b); o fagóforo cresce com vesículas de ATG9, não brota do Golgi com clatrina (d).",
    provenance: [S.albAutofagia, S.jcFagocitica, S.jcResiduais],
  },
  {
    ...obj,
    id: "aes1-lis-o17",
    topic: "Importação no peroxissomo",
    difficulty: 3,
    stem: "Um pesquisador troca, numa enzima peroxissomal, os três últimos aminoácidos (Ser-Lys-Leu) por outros.",
    command: "O que ele deve observar?",
    options: {
      a: "A enzima entra no RE e é secretada.",
      b: "A enzima entra no peroxissomo, mas desdobrada.",
      c: "A enzima vai ao lisossomo pela manose-6-fosfato.",
      d: "A enzima fica no citosol, porque o receptor Pex5 deixa de reconhecê-la.",
    },
    answer: "d",
    explanation:
      "A SKL na ponta C é o sinal reconhecido pelo Pex5 no citosol; sem ela, a proteína não é levada ao peroxissomo e fica no citosol (é o que ocorre com as enzimas na síndrome de Zellweger). Para ir ao RE seria preciso um sinal N-terminal (a); a importação normal é de proteínas dobradas, e sem sinal não há importação (b); a M6P (c) é posta no Golgi em proteínas que passaram pelo RE.",
    provenance: [S.albSkl, S.albPex5, S.jcPeroxissomos],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-lis-d01",
    topic: "O caminho da LDL",
    difficulty: 3,
    stem: "Uma célula precisa de colesterol e o capta do sangue, na forma de LDL.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o caminho da LDL da superfície até a liberação do colesterol, citando o receptor, a fossa revestida, o endossomo e o lisossomo.",
        expected: [
          "A apoB da LDL se liga ao receptor de LDL, que se junta numa fossa revestida de clatrina (pela AP2).",
          "A fossa vira vesícula, perde a capa e se funde ao endossomo precoce.",
          "No pH ácido do endossomo, a LDL se solta do receptor.",
          "A LDL segue ao lisossomo, onde as hidrolases liberam colesterol livre, que vai ao citosol.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "O que acontece com o receptor de LDL depois de soltar a partícula, e por que a falta desse receptor causa aterosclerose precoce?",
        expected: [
          "O receptor vazio volta à membrana plasmática pelos endossomos de reciclagem e pode trazer mais LDL.",
          "Na hipercolesterolemia familiar, o receptor falta ou é defeituoso (por exemplo, não vai às fossas).",
          "A LDL não é retirada do sangue e se deposita nas artérias.",
          "Resultado: aterosclerose e infarto em idade jovem.",
        ],
      },
    ],
    provenance: [S.albLdl, S.albFiltros, S.albTransferrina, S.jcEndocitica],
  },
  {
    ...disc,
    id: "aes1-lis-d02",
    topic: "Lisossomo e proteassomo",
    difficulty: 3,
    stem: "A célula tem dois grandes sistemas de degradação: o lisossomo e a via ubiquitina-proteassomo.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Compare os dois sistemas quanto à localização, ao que degradam e a como escolhem o alvo.",
        expected: [
          "O lisossomo é uma organela de membrana simples, com lúmen ácido e cerca de 40 hidrolases.",
          "O lisossomo digere quase tudo (proteínas, lipídeos, ácidos nucleicos, açúcares, organelas) que chega por endocitose, fagocitose ou autofagia, sem distinguir proteínas individuais.",
          "O proteassomo é um complexo sem membrana, no citosol e no núcleo.",
          "O proteassomo degrada proteínas uma a uma, escolhidas pela cadeia de poliubiquitina.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique como uma proteína é marcada e destruída pelo proteassomo 26S.",
        expected: [
          "A E1 ativa a ubiquitina gastando ATP e a passa à E2.",
          "A E3 reconhece a proteína-alvo e, com a E2, prende a ubiquitina às lisinas; repetido, forma-se a cadeia de poliubiquitina.",
          "A tampa 19S reconhece a cadeia, retira a ubiquitina para reuso e desdobra a proteína (ATPases).",
          "No cilindro 20S, os anéis β cortam a proteína em peptídeos, que vão ao citosol.",
        ],
      },
    ],
    provenance: [S.albLisossomos, S.albVias, S.jcProteassomo, S.jcUbiquitina],
  },
  {
    ...disc,
    id: "aes1-lis-d03",
    topic: "O peroxissomo",
    difficulty: 3,
    stem: "O peroxissomo é muito abundante no fígado e no rim, e suas doenças atingem sobretudo o sistema nervoso.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Escreva as duas reações típicas do peroxissomo e explique como elas ajudam a destoxificar o organismo.",
        expected: [
          "As oxidases tiram hidrogênio de um substrato e o passam ao O₂: RH₂ + O₂ → R + H₂O₂.",
          "A catalase desfaz o excesso de peróxido: 2 H₂O₂ → 2 H₂O + O₂.",
          "A catalase também usa o H₂O₂ para oxidar outras moléculas, como etanol, formaldeído e ácido fórmico.",
          "Por isso fígado e rim, ricos em peroxissomos, destoxificam parte do álcool e de outras substâncias.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Como as proteínas chegam ao peroxissomo, e por que a falha dessa importação lesa o sistema nervoso (síndrome de Zellweger)?",
        expected: [
          "As proteínas são feitas em ribossomos livres e têm um sinal de três aminoácidos na ponta C (SKL).",
          "O receptor Pex5 reconhece o sinal no citosol e leva a proteína, já dobrada, pelo poro de peroxinas; depois volta.",
          "Na síndrome de Zellweger, a importação falha: os peroxissomos ficam vazios e as enzimas no citosol.",
          "Faltam a β-oxidação dos ácidos graxos de cadeia muito longa e os plasmalogênios, fosfolipídeos de que a mielina depende.",
        ],
      },
    ],
    provenance: [
      S.albPeroxissomos,
      S.albPeroxFuncoes,
      S.albSkl,
      S.albPex5,
      S.jcPeroxissomos,
      S.jcPeroxDoencas,
    ],
  },
];

export const aes1LisossomosObjetivas: BankQuestion[] = objetivas;
export const aes1LisossomosDiscursivas: BankQuestion[] = discursivas;
