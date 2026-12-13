import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { MITOCONDRIA_SRC as S } from "@/lib/data/topicos/aulas/mitocondria";

/**
 * Questões da aula de mitocôndria (AES 1, Citologia II), no estilo da prova
 * de AES: caso curto e comando claro. `explanation` diz por que a certa é
 * certa e por que cada outra está errada. Onde os livros dão números
 * diferentes (ATP por glicose), o enunciado diz de qual livro é a conta.
 * Tudo pendente de revisão da turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "mitocondria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "mitocondria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // ------------------------------------------------ bloco 1 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-mit-o01",
    topic: "Membranas mitocondriais",
    difficulty: 1,
    stem: "As duas membranas da mitocôndria têm propriedades bem diferentes.",
    command: "Qual característica pertence à membrana externa?",
    options: {
      a: "É rica em cardiolipina e impermeável a íons.",
      b: "Contém a cadeia respiratória e a ATP-sintase.",
      c: "Tem porinas e deixa passar moléculas pequenas, de até cerca de 5.000 dáltons.",
      d: "Forma as cristas, dobras voltadas para a matriz.",
    },
    answer: "c",
    explanation:
      "As porinas fazem canais na membrana externa, que fica permeável a moléculas de até cerca de 5 kDa. A cardiolipina e a impermeabilidade (a), a cadeia e a ATP-sintase (b) e as cristas (d) são todas da membrana interna.",
    provenance: [S.jcMembranas, S.albMembranas],
  },
  {
    ...obj,
    id: "aes1-mit-o02",
    topic: "Local das etapas",
    difficulty: 1,
    stem: "A oxidação completa da glicose passa por várias etapas, em lugares diferentes da célula.",
    command: "Onde ocorre o ciclo de Krebs?",
    options: {
      a: "No citosol.",
      b: "Na matriz mitocondrial.",
      c: "No espaço intermembranas.",
      d: "Na membrana externa.",
    },
    answer: "b",
    explanation:
      "O ciclo de Krebs fica na matriz, junto com a β-oxidação. O citosol (a) é o lugar da glicólise; o espaço intermembranas (c) recebe os prótons bombeados, e a membrana externa (d) não tem as enzimas do ciclo.",
    provenance: [S.jcOxidativa, S.jcMatriz, S.albCristas],
  },
  {
    ...obj,
    id: "aes1-mit-o03",
    topic: "Aceptor final",
    difficulty: 1,
    stem: "Na cadeia respiratória, os elétrons passam de um complexo para outro até chegar a um aceptor final.",
    command: "Qual é esse aceptor e em que ele se transforma?",
    options: {
      a: "O NAD⁺, que vira NADH.",
      b: "O CO₂, que vira glicose.",
      c: "O oxigênio, que vira água.",
      d: "O ADP, que vira ATP.",
    },
    answer: "c",
    explanation:
      "No complexo IV, o O₂ recebe quatro elétrons e quatro prótons e forma duas moléculas de água. O NAD⁺ (a) é reduzido no ciclo de Krebs, antes da cadeia; o CO₂ (b) é produto, não aceptor; o ADP (d) vira ATP na ATP-sintase, mas não recebe elétrons.",
    provenance: [S.albComplexos, S.albOxidase, S.jcOxidativa],
  },
  {
    ...obj,
    id: "aes1-mit-o04",
    topic: "Herança mitocondrial",
    difficulty: 1,
    stem: "O DNA mitocondrial tem um padrão de herança próprio.",
    command: "De quem uma criança herda o DNA mitocondrial?",
    options: {
      a: "Só da mãe.",
      b: "Só do pai.",
      c: "Metade de cada um, como os cromossomos.",
      d: "Do pai nos meninos e da mãe nas meninas.",
    },
    answer: "a",
    explanation:
      "As mitocôndrias do zigoto vêm do óvulo; as do espermatozoide são eliminadas no embrião. Por isso a herança é materna, para filhos e filhas. Não há contribuição do pai (b, c, d).",
    provenance: [S.jcDoencas, S.albMaterna],
  },
  {
    ...obj,
    id: "aes1-mit-o05",
    topic: "Glicólise",
    difficulty: 1,
    stem: "Uma célula sem oxigênio ainda consegue tirar um pouco de energia da glicose.",
    command: "Qual etapa ela usa e quanto ATP ganha por glicose?",
    options: {
      a: "O ciclo de Krebs, com 36 ATP.",
      b: "A glicólise, no citosol, com 2 ATP.",
      c: "A cadeia respiratória, com 2 ATP.",
      d: "A β-oxidação, com 126 ATP.",
    },
    answer: "b",
    explanation:
      "A glicólise é anaeróbia, ocorre no citosol e rende só 2 ATP por glicose. O Krebs (a) e a cadeia (c) estão na mitocôndria e dependem, direta ou indiretamente, do O₂; a β-oxidação (d) oxida ácidos graxos, não glicose, e também depende da respiração.",
    provenance: [S.jcEnergia, S.albQuimiosmose],
  },

  // ------------------------------------------------ bloco 2 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-mit-o06",
    topic: "Bombas de prótons",
    difficulty: 2,
    stem: "Os elétrons do FADH₂ rendem menos ATP que os do NADH.",
    command: "Qual fato da cadeia respiratória explica isso?",
    options: {
      a: "O FADH₂ entra pelo complexo II, que não bombeia prótons, e pula o complexo I.",
      b: "O FADH₂ entrega seus elétrons direto ao oxigênio.",
      c: "O FADH₂ é oxidado no citosol, fora da mitocôndria.",
      d: "O FADH₂ inibe a ATP-sintase.",
    },
    answer: "a",
    explanation:
      "O complexo II (succinato-desidrogenase) passa os elétrons à ubiquinona sem bombear prótons; como pulam o complexo I, menos prótons são bombeados. Os elétrons do FADH₂ não vão direto ao O₂ (b), passam pelo III e pelo IV; ele é oxidado na membrana interna, não no citosol (c), e não inibe a ATP-sintase (d).",
    provenance: [S.albComplexos, S.albRendimento],
  },
  {
    ...obj,
    id: "aes1-mit-o07",
    topic: "Ordem da cadeia",
    difficulty: 2,
    stem: "Um aluno precisa montar o caminho dos elétrons do NADH até o oxigênio.",
    command: "Qual é a sequência correta?",
    options: {
      a: "NADH → complexo IV → citocromo c → complexo III → ubiquinona → O₂.",
      b: "NADH → complexo II → complexo I → ubiquinona → O₂.",
      c: "NADH → complexo I → ubiquinona → complexo III → citocromo c → complexo IV → O₂.",
      d: "NADH → ATP-sintase → complexo I → complexo IV → O₂.",
    },
    answer: "c",
    explanation:
      "O NADH entrega elétrons ao complexo I; a ubiquinona os leva ao III, o citocromo c ao IV, e o IV os passa ao O₂. A alternativa a está invertida; o complexo II (b) recebe do succinato, não do NADH; a ATP-sintase (d) não transporta elétrons, usa o fluxo de prótons.",
    provenance: [S.albCaminho, S.albComplexos],
  },
  {
    ...obj,
    id: "aes1-mit-o08",
    topic: "Gradiente de prótons",
    difficulty: 3,
    stem: "Durante a respiração, a cadeia bombeia prótons através da membrana interna.",
    command: "Como fica a matriz em relação ao espaço intermembranas?",
    options: {
      a: "Mais ácida e positiva.",
      b: "Mais alcalina (pH perto de 8) e negativa.",
      c: "Com o mesmo pH, sem diferença elétrica.",
      d: "Mais ácida e negativa.",
    },
    answer: "b",
    explanation:
      "Os prótons saem da matriz para o espaço intermembranas; a matriz fica com menos H⁺, pH perto de 8, e negativa. Essa diferença de pH e de voltagem é a força próton-motriz. As alternativas a e d põem o ácido do lado errado; c negaria o gradiente que move a ATP-sintase.",
    provenance: [S.albGradiente],
  },
  {
    ...obj,
    id: "aes1-mit-o09",
    topic: "ATP-sintase",
    difficulty: 2,
    stem: "A ATP-sintase é descrita como uma turbina de proteína.",
    command: "O que faz girar o rotor dessa enzima?",
    options: {
      a: "A hidrólise de ATP na cabeça F1.",
      b: "A entrada de ADP pela membrana externa.",
      c: "A passagem de elétrons pelo citocromo c.",
      d: "O fluxo de prótons de volta à matriz, a favor do gradiente, pelo anel de subunidades c.",
    },
    answer: "d",
    explanation:
      "Os prótons voltam à matriz pela subunidade a e fazem girar o anel c, que leva junto a haste central; ela muda a forma das subunidades β e forma ATP. Gastar ATP (a) é o modo inverso, que ocorre quando o gradiente cai; os elétrons (c) movem as bombas, não a sintase; a troca ADP/ATP (b) é feita por uma transportadora da membrana interna.",
    provenance: [S.albSintase, S.albAnelC, S.albAcoplamento],
  },
  {
    ...obj,
    id: "aes1-mit-o10",
    topic: "Rendimento da glicose",
    difficulty: 3,
    stem: "Pelo Junqueira, a glicólise rende 2 ATP por glicose e a fosforilação oxidativa rende mais 36.",
    command: "Qual é o total e por que o Alberts chega a um número diferente?",
    options: {
      a: "38 ATP; o Alberts usa cerca de 2,5 ATP por NADH e 1,5 por FADH₂ e chega a cerca de 30.",
      b: "36 ATP; o Alberts conta só a glicólise.",
      c: "126 ATP; o Alberts conta só o ciclo de Krebs.",
      d: "38 ATP; o Alberts conta também a gordura e chega a 126.",
    },
    answer: "a",
    explanation:
      "2 + 36 = 38 ATP pelo Junqueira, que conta três pontos de síntese na cadeia. O Alberts usa as medidas atuais (cerca de 2,5 ATP por NADH e 1,5 por FADH₂) e chega a cerca de 30. O total não é 36 (b); 126 ATP (c, d) é o rendimento de um ácido palmítico no Junqueira, não da glicose.",
    provenance: [S.jcEnergia, S.jcOxidativa, S.albRendimento],
  },
  {
    ...obj,
    id: "aes1-mit-o11",
    topic: "Importação de proteínas",
    difficulty: 3,
    stem: "Uma enzima do ciclo de Krebs é codificada no núcleo e precisa chegar à matriz.",
    command: "Como ela chega lá?",
    options: {
      a: "É feita no RER, passa pelo Golgi e chega em vesícula.",
      b: "É feita em ribossomo livre e entra desdobrada pelos translocadores TOM e TIM23, guiada por um sinal positivo na ponta.",
      c: "É feita nos ribossomos da própria mitocôndria.",
      d: "Entra já dobrada por um poro do tipo do poro nuclear.",
    },
    answer: "b",
    explanation:
      "Proteínas da matriz são feitas no citosol com um sinal N-terminal de cargas positivas e entram esticadas pelo TOM e pelo TIM23, puxadas pelo potencial da membrana interna e pela hsp70. Elas não usam a via do RE e do Golgi (a); o DNA mitocondrial codifica só 13 proteínas da cadeia e da ATP-sintase (c); proteína já dobrada não entra (d).",
    provenance: [S.albTranslocadores, S.albDesenoveladas, S.albPotencialImport, S.jcGenoma],
  },
  {
    ...obj,
    id: "aes1-mit-o12",
    topic: "DNA mitocondrial",
    difficulty: 2,
    stem: "O genoma mitocondrial humano é pequeno e muito compacto.",
    command: "O que ele codifica, segundo o Junqueira?",
    options: {
      a: "Todas as proteínas da mitocôndria.",
      b: "As enzimas do ciclo de Krebs e da β-oxidação.",
      c: "Só RNAs, nenhuma proteína.",
      d: "37 genes: 13 proteínas, 22 RNAs transportadores e 2 RNAs ribossômicos.",
    },
    answer: "d",
    explanation:
      "São 37 genes em 16.569 nucleotídeos: 13 de proteínas da cadeia e da ATP-sintase, 22 de tRNA e 2 de rRNA. A maior parte das cerca de mil proteínas da organela (a), entre elas as enzimas do Krebs e da β-oxidação (b), vem do núcleo; ele codifica, sim, proteínas (c).",
    provenance: [S.jcGenoma, S.albGenomaSimples],
  },

  // ------------------------------------------------ bloco 3 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-mit-o13",
    topic: "Cianeto",
    difficulty: 3,
    stem: "Um paciente é trazido de um incêndio com intoxicação por cianeto. O sangue chega com oxigênio aos tecidos, mas as células ficam sem energia.",
    command: "Qual mecanismo explica o quadro?",
    options: {
      a: "O cianeto desacopla a cadeia e a energia sai como calor.",
      b: "O cianeto destrói a membrana externa da mitocôndria.",
      c: "O cianeto se liga ao ferro do heme da citocromo c oxidase; os elétrons não chegam ao O₂, a cadeia para e não se forma ATP.",
      d: "O cianeto bloqueia a glicólise no citosol.",
    },
    answer: "c",
    explanation:
      "O cianeto prende o complexo IV: sem passagem de elétrons ao oxigênio, não há bombeamento, nem gradiente, nem ATP, mesmo com O₂ disponível. Desacoplar (a) é o efeito do dinitrofenol e da termogenina, com consumo de O₂ aumentado; a membrana externa (b) e a glicólise (d) não são o alvo.",
    provenance: [S.albOxidase, S.jcOxidativa],
  },
  {
    ...obj,
    id: "aes1-mit-o14",
    topic: "Desacopladores",
    difficulty: 3,
    stem: "Uma pessoa usa dinitrofenol para emagrecer e chega com febre alta e respiração acelerada.",
    command: "O que o dinitrofenol faz na mitocôndria?",
    options: {
      a: "Inibe o complexo IV e reduz o consumo de oxigênio.",
      b: "Bloqueia a entrada de piruvato na matriz.",
      c: "Aumenta o número de ATP-sintases e o ATP sobe.",
      d: "Deixa os prótons atravessarem a membrana interna sem passar pela ATP-sintase: a cadeia acelera, o ATP cai e sobra calor.",
    },
    answer: "d",
    explanation:
      "O dinitrofenol, molécula anfipática, desfaz o gradiente: a energia da oxidação vira calor em vez de ATP, e a cadeia trabalha mais para compensar, consumindo mais O₂. Inibir o complexo IV (a) é o efeito do cianeto; o ATP cai, não sobe (c); a entrada de piruvato (b) não é o alvo descrito.",
    provenance: [S.jcOxidativa, S.jcMatriz, S.albDnp],
  },
  {
    ...obj,
    id: "aes1-mit-o15",
    topic: "Heteroplasmia",
    difficulty: 3,
    stem: "Uma mãe com uma mutação no DNA mitocondrial tem três filhos: um sem sintomas, um com fraqueza muscular leve e um com doença muscular e neurológica grave.",
    command: "Qual conceito explica a diferença entre os irmãos?",
    options: {
      a: "Herança ligada ao X.",
      b: "Heteroplasmia: cada filho e cada tecido recebem, ao acaso, proporções diferentes de mitocôndrias mutadas, e só passam do limiar os mais afetados.",
      c: "Os filhos herdaram mutações diferentes do pai.",
      d: "Dominância incompleta de um gene nuclear.",
    },
    answer: "b",
    explanation:
      "O óvulo leva uma mistura de DNA normal e mutado; nas divisões, as mitocôndrias se repartem ao acaso, e a gravidade depende da proporção em cada tecido. Músculo e nervo, que gastam muito ATP, sofrem primeiro. Não é herança ligada ao X (a) nem mendeliana (d), e o pai não transmite mitocôndrias (c).",
    provenance: [S.jcDoencas, S.albMaterna, S.albDoencas],
  },
  {
    ...obj,
    id: "aes1-mit-o16",
    topic: "Endossimbiose",
    difficulty: 2,
    stem: "Um antibiótico que inibe a síntese de proteínas das bactérias também reduz a síntese de algumas proteínas da mitocôndria, mas não a do citosol.",
    command: "Qual fato explica esse efeito e qual teoria ele apoia?",
    options: {
      a: "Os ribossomos mitocondriais são de tipo bacteriano; apoia a origem endossimbiótica da mitocôndria.",
      b: "As mitocôndrias importam ribossomos do citosol; apoia a origem da mitocôndria a partir do RE.",
      c: "O antibiótico destrói o DNA nuclear; apoia a herança materna.",
      d: "A mitocôndria não tem ribossomos; apoia a teoria quimiosmótica.",
    },
    answer: "a",
    explanation:
      "O cloranfenicol inibe os ribossomos das bactérias e os da mitocôndria, não os do citosol: os ribossomos mitocondriais são de tipo bacteriano, uma das evidências de que a mitocôndria descende de uma bactéria englobada. Ela tem ribossomos próprios (b, d), e o antibiótico não age no DNA nuclear (c).",
    provenance: [S.jcOrigem, S.jcDoencas, S.albOrigem],
  },
  {
    ...obj,
    id: "aes1-mit-o17",
    topic: "Gordura parda",
    difficulty: 2,
    stem: "Um recém-nascido exposto ao frio mantém a temperatura. As células do seu tecido adiposo multilocular (gordura parda) são ricas em mitocôndrias.",
    command: "Que proteína mitocondrial explica a produção de calor?",
    options: {
      a: "A termogenina, proteína desacopladora que deixa os prótons voltarem à matriz sem passar pela ATP-sintase.",
      b: "O citocromo c, que sai para o citosol e ativa caspases.",
      c: "A ATP-sintase, que gira mais rápido no frio.",
      d: "A porina, que abre a membrana externa.",
    },
    answer: "a",
    explanation:
      "No tecido adiposo multilocular (gordura parda), a termogenina desacopla a respiração: a energia do gradiente sai como calor. O citocromo c no citosol (b) é sinal de apoptose; a ATP-sintase (c) produz ATP, não calor como função; a porina (d) não desfaz o gradiente da membrana interna.",
    provenance: [S.jcMatriz, S.albCarreadores],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-mit-d01",
    topic: "Acoplamento quimiosmótico",
    difficulty: 3,
    stem: "A mitocôndria produz a maior parte do ATP da célula por fosforilação oxidativa.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o caminho dos elétrons do NADH até o oxigênio e diga quais complexos bombeiam prótons e para onde.",
        expected: [
          "NADH → complexo I → ubiquinona → complexo III → citocromo c → complexo IV → O₂, que vira água.",
          "Os complexos I, III e IV bombeiam prótons da matriz para o espaço intermembranas.",
          "O complexo II, que recebe os elétrons do FADH₂, não bombeia.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Explique como a ATP-sintase usa o gradiente para fazer ATP.",
        expected: [
          "O gradiente de prótons (pH e voltagem) é a força próton-motriz.",
          "Os prótons voltam à matriz pela subunidade a e fazem girar o anel de subunidades c.",
          "A haste central gira dentro da cabeça F1 (3 α e 3 β) e muda a forma das subunidades β, que formam ATP a partir de ADP e fosfato.",
          "São 3 ATP por volta; a haste lateral impede a cabeça de girar.",
        ],
      },
    ],
    provenance: [S.albAcoplamento, S.albGradiente, S.albCaminho, S.albSintase, S.albAnelC],
  },
  {
    ...disc,
    id: "aes1-mit-d02",
    topic: "Cianeto e desacopladores",
    difficulty: 4,
    stem: "Dois pacientes chegam ao pronto-socorro com falta de ATP nas células: um intoxicado por cianeto, outro por dinitrofenol.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique o mecanismo de cada substância na mitocôndria.",
        expected: [
          "O cianeto se liga ao ferro do heme da citocromo c oxidase (complexo IV) e bloqueia a passagem de elétrons ao O₂.",
          "Com a cadeia parada, não há bombeamento de prótons nem gradiente, e a ATP-sintase não trabalha.",
          "O dinitrofenol é anfipático e deixa os prótons atravessarem a membrana interna sem passar pela ATP-sintase: desacopla a respiração.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Compare o consumo de oxigênio e a produção de calor nos dois casos, e cite um exemplo fisiológico de desacoplamento.",
        expected: [
          "Com o cianeto, o consumo de O₂ cai, porque os elétrons não chegam ao oxigênio.",
          "Com o dinitrofenol, a cadeia acelera, o consumo de O₂ sobe e a energia sai como calor (hipertermia).",
          "Exemplo fisiológico: a termogenina da gordura parda (tecido adiposo multilocular) do recém-nascido e dos animais que hibernam.",
        ],
      },
    ],
    provenance: [S.albOxidase, S.jcOxidativa, S.jcMatriz, S.albCarreadores],
  },
  {
    ...disc,
    id: "aes1-mit-d03",
    topic: "Genoma, herança e origem",
    difficulty: 3,
    stem: "A mitocôndria tem DNA próprio, mas depende do núcleo.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o DNA mitocondrial humano e explique por que as doenças causadas por ele têm herança materna e gravidade tão variável.",
        expected: [
          "DNA circular, em várias cópias, com cerca de 16.600 pares de bases e 37 genes: 13 proteínas da cadeia e da ATP-sintase, 22 tRNAs e 2 rRNAs; sem íntrons.",
          "As mitocôndrias do zigoto vêm do óvulo; as do espermatozoide são eliminadas. Só a mãe transmite, a filhos e filhas.",
          "Heteroplasmia: mitocôndrias normais e mutadas na mesma célula, repartidas ao acaso; a célula falha acima de um limiar.",
          "Músculo e sistema nervoso, que gastam muito ATP, são os mais afetados.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Cite três evidências da origem endossimbiótica da mitocôndria.",
        expected: [
          "DNA circular próprio, como o das bactérias.",
          "Ribossomos de tipo bacteriano, inibidos pelo cloranfenicol, e não pela ciclo-heximida.",
          "Divisão por fissão; mitocôndrias não se formam do nada.",
          "Membrana interna parecida com a de bactéria (cardiolipina, cadeia respiratória); externa parecida com a da célula hospedeira.",
        ],
      },
    ],
    provenance: [S.jcGenoma, S.jcOrigem, S.jcDoencas, S.albMaterna, S.albDoencas, S.albOrigem],
  },
];

export const aes1MitocondriaObjetivas: BankQuestion[] = objetivas;
export const aes1MitocondriaDiscursivas: BankQuestion[] = discursivas;
