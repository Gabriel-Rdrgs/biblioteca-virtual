import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { TRANSPORTE_SRC as S } from "@/lib/data/topicos/aulas/transporte-homeostase";

/**
 * Questões da aula de transporte e homeostase (AES 1, Citologia I), no estilo
 * da prova de AES: caso curto e comando claro. `explanation` diz por que a
 * certa é certa e por que cada outra está errada. Tudo pendente de revisão da
 * turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "homeostase-transporte",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "homeostase-transporte",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "aes1-tra-o01",
    topic: "Permeabilidade da bicamada",
    difficulty: 1,
    stem: "Numa aula prática, o grupo compara a passagem de quatro substâncias por uma bicamada de lipídeo puro, sem nenhuma proteína.",
    command: "Qual delas praticamente não atravessa, mesmo a favor do gradiente?",
    options: {
      a: "O₂.",
      b: "CO₂.",
      c: "Ureia.",
      d: "Na⁺.",
    },
    answer: "d",
    explanation:
      "Íons não entram no miolo apolar: a carga e a água que os envolve tornam a passagem desfavorável demais. O₂ e CO₂ (pequenos e apolares) passam rápido; a ureia, pequena, polar e sem carga, passa devagar.",
    provenance: [S.albTabela, S.lehGradiente],
  },
  {
    ...obj,
    id: "aes1-tra-o02",
    topic: "Tonicidade",
    difficulty: 1,
    stem: "Por engano, uma amostra de sangue é diluída em água destilada em vez de soro fisiológico.",
    command: "O que acontece com as hemácias?",
    options: {
      a: "Murcham, porque a água sai delas para o meio.",
      b: "Não mudam, porque a membrana é impermeável à água.",
      c: "Incham, porque a água entra a favor do soluto que fica dentro, e podem se romper.",
      d: "Incham, porque a bomba de Na⁺/K⁺ passa a pôr água para dentro.",
    },
    answer: "c",
    explanation:
      "A água destilada é hipotônica: a água entra na célula, que incha e pode lisar. Murchar (a) é o que ocorre em meio hipertônico; a membrana deixa a água passar (b); bomba não transporta água (d).",
    provenance: [S.jcAgua],
  },
  {
    ...obj,
    id: "aes1-tra-o03",
    topic: "Transportadoras e canais",
    difficulty: 1,
    stem: "Duas proteínas de membrana são comparadas: a primeira forma um poro e deixa passar milhões de íons por segundo; a segunda liga o soluto e muda de forma para soltá-lo do outro lado.",
    command: "Qual afirmação está correta?",
    options: {
      a: "Só a primeira pode fazer transporte ativo.",
      b: "Só a segunda pode fazer transporte ativo; a primeira é sempre passiva.",
      c: "As duas são sempre passivas.",
      d: "As duas podem ser acopladas à hidrólise de ATP.",
    },
    answer: "b",
    explanation:
      "Canais formam poros e só deixam passar a favor do gradiente eletroquímico. O transporte ativo é feito sempre por transportadoras acopladas a uma fonte de energia.",
    provenance: [S.albClasses, S.albPassivoAtivo],
  },
  {
    ...obj,
    id: "aes1-tra-o04",
    topic: "Bomba de Na⁺/K⁺",
    difficulty: 1,
    stem: "A Na⁺/K⁺-ATPase está presente em quase todas as células animais.",
    command: "A cada molécula de ATP hidrolisada, a bomba:",
    options: {
      a: "leva 3 Na⁺ para fora e 2 K⁺ para dentro.",
      b: "leva 2 Na⁺ para fora e 3 K⁺ para dentro.",
      c: "leva 3 Na⁺ para dentro e 2 K⁺ para fora.",
      d: "troca 1 Na⁺ por 1 K⁺, sem mover carga.",
    },
    answer: "a",
    explanation:
      "São três Na⁺ para fora e dois K⁺ para dentro, os dois contra o gradiente; como sai uma carga positiva a mais, a bomba é eletrogênica (por isso d está errada).",
    provenance: [S.albNaK],
  },
  {
    ...obj,
    id: "aes1-tra-o05",
    topic: "Tipos de transporte acoplado",
    difficulty: 1,
    stem: "Uma proteína leva Na⁺ e glicose juntos, no mesmo sentido, para dentro da célula.",
    command: "Como ela se classifica?",
    options: {
      a: "Uniporte.",
      b: "Simporte.",
      c: "Antiporte.",
      d: "Canal iônico.",
    },
    answer: "b",
    explanation:
      "Dois solutos no mesmo sentido é simporte. Uniporte leva um soluto só; antiporte leva dois em sentidos opostos; canal não liga o soluto nem acopla dois deles.",
    provenance: [S.albAcoplados, S.jcGradiente],
  },
  {
    ...obj,
    id: "aes1-tra-o06",
    topic: "Difusão facilitada",
    difficulty: 2,
    stem: "Medindo a entrada de glicose em hemácias, o grupo aumenta aos poucos a concentração de glicose fora. A velocidade sobe no início e, a partir de certo ponto, quase não muda mais. A L-glicose, nas mesmas condições, quase não entra.",
    command: "Esses dados indicam que a glicose entra por:",
    options: {
      a: "difusão simples pela bicamada.",
      b: "um canal iônico aberto.",
      c: "uma transportadora passiva (difusão facilitada), específica e saturável.",
      d: "transporte ativo primário, porque satura.",
    },
    answer: "c",
    explanation:
      "Saturação e estereoespecificidade mostram uma proteína que liga o soluto: é o GLUT1, um uniporte passivo. Difusão simples e canal crescem em reta, sem saturar do mesmo modo; saturar não indica gasto de energia (d), só que há sítios de ligação.",
    provenance: [S.jcAgua, S.albCinetica, S.lehGlut1],
  },
  {
    ...obj,
    id: "aes1-tra-o07",
    topic: "Cinética do transporte",
    difficulty: 2,
    stem: "O GLUT1 da hemácia tem Kt de cerca de 6 mM para a D-glicose e de cerca de 30 mM para a D-galactose.",
    command: "O que esses valores indicam?",
    options: {
      a: "O transportador tem mais afinidade pela galactose.",
      b: "O transportador tem mais afinidade pela glicose, pois chega à metade da velocidade máxima com menos dela.",
      c: "A galactose não é transportada.",
      d: "A velocidade máxima com glicose é cinco vezes maior.",
    },
    answer: "b",
    explanation:
      "Kt é a concentração que dá metade da velocidade máxima: quanto menor, maior a afinidade. A galactose é transportada, só com afinidade menor (c errada); Kt não informa a Vmáx (d).",
    provenance: [S.lehCinetica, S.albCinetica],
  },
  {
    ...obj,
    id: "aes1-tra-o08",
    topic: "Transporte ativo secundário",
    difficulty: 2,
    stem: "Um enterócito é tratado com ouabaína, que bloqueia a bomba de Na⁺/K⁺. Depois de alguns minutos, a absorção de glicose pelo ápice da célula cai muito.",
    command: "Por que a absorção cai, se a bomba não transporta glicose?",
    options: {
      a: "A ouabaína bloqueia também o GLUT2 da base da célula.",
      b: "Sem a bomba, o Na⁺ se acumula dentro e desaparece o gradiente que move o simporte Na⁺-glicose.",
      c: "A glicose precisa ser fosforilada pela bomba para entrar.",
      d: "A falta de ATP fecha as junções oclusivas.",
    },
    answer: "b",
    explanation:
      "O simporte apical é transporte ativo secundário: usa a entrada de Na⁺ a favor do gradiente, e esse gradiente depende da bomba. Parada a bomba, o gradiente se desfaz e a glicose deixa de ser acumulada.",
    provenance: [S.albTranscelular, S.lehSglt, S.jcGradiente, S.lehOuabaina],
  },
  {
    ...obj,
    id: "aes1-tra-o09",
    topic: "Bombas",
    difficulty: 2,
    stem: "Os lisossomos mantêm o interior ácido, com pH perto de 5, enquanto o citosol fica perto de 7,2.",
    command: "Que bomba é responsável por isso?",
    options: {
      a: "Uma ATPase do tipo V, que bombeia H⁺ para dentro da organela.",
      b: "A ATP-sintase (tipo F), que usa o gradiente de H⁺ para fazer ATP.",
      c: "A bomba de Na⁺/K⁺.",
      d: "Um canal de H⁺ aberto para o citosol.",
    },
    answer: "a",
    explanation:
      "As bombas tipo V bombeiam prótons para dentro de lisossomos, endossomos e vesículas, acidificando-os. A tipo F normalmente trabalha ao contrário, fazendo ATP; a de Na⁺/K⁺ não move H⁺; canal não acumula H⁺ contra o gradiente.",
    provenance: [S.albPh, S.albBombas, S.lehTipoVF],
  },
  {
    ...obj,
    id: "aes1-tra-o10",
    topic: "Aquaporinas",
    difficulty: 2,
    stem: "Um paciente elimina grandes volumes de urina diluída, mesmo com níveis normais de vasopressina. O sequenciamento mostra mutação no gene de uma proteína do ducto coletor.",
    command: "Que proteína é a mais provável?",
    options: {
      a: "GLUT4.",
      b: "Aquaporina 2.",
      c: "CFTR.",
      d: "Bomba de Ca²⁺ do retículo.",
    },
    answer: "b",
    explanation:
      "A vasopressina leva a AQP2 à membrana apical do ducto coletor para reabsorver água; com AQP2 defeituosa, o rim não concentra a urina (diabetes insípido). GLUT4 responde à insulina; CFTR é canal de Cl⁻ (fibrose cística); a bomba de Ca²⁺ age no músculo.",
    provenance: [S.lehQuadroDiabetes, S.lehAqp],
  },
  {
    ...obj,
    id: "aes1-tra-o11",
    topic: "Potencial de repouso",
    difficulty: 2,
    stem: "Numa célula em repouso, o interior é negativo em relação ao exterior.",
    command: "O que mais contribui para esse potencial?",
    options: {
      a: "A saída de K⁺ pelos canais de escape, deixando ânions fixos dentro.",
      b: "A entrada de Na⁺ por canais controlados por voltagem.",
      c: "A bomba de Na⁺/K⁺, que gera diretamente quase todo o potencial.",
      d: "A entrada de Cl⁻ por difusão simples pela bicamada.",
    },
    answer: "a",
    explanation:
      "O K⁺ sai pelos canais de escape até a força elétrica igualar a da concentração; os ânions fixos ficam. A bomba contribui diretamente com no máximo cerca de 10% (c); a entrada de Na⁺ despolariza (b); íons não passam pela bicamada (d).",
    provenance: [S.albRepouso, S.albPoucosIons],
  },
  {
    ...obj,
    id: "aes1-tra-o12",
    topic: "Equação de Nernst",
    difficulty: 3,
    stem: "Num experimento, a concentração de K⁺ fora de uma célula é elevada de 5 mM para 50 mM, com 140 mM dentro. A membrana em repouso é quase só permeável ao K⁺. (Use: a 37 °C, V = 61,5 mV × log(fora/dentro).)",
    command: "O que acontece com o potencial de repouso?",
    options: {
      a: "Fica mais negativo, de cerca de −89 para −150 mV.",
      b: "Fica menos negativo, de cerca de −89 para cerca de −27 mV: a célula despolariza.",
      c: "Não muda, porque a bomba de Na⁺/K⁺ o mantém.",
      d: "Fica positivo, porque o K⁺ passa a entrar.",
    },
    answer: "b",
    explanation:
      "Com 5 mM fora: 61,5 × log(5/140) ≈ −89 mV. Com 50 mM: 61,5 × log(50/140) ≈ −27 mV. O gradiente de K⁺ diminui, e a voltagem que o equilibra também: a célula despolariza. A bomba não fixa o potencial (c), e ele continua negativo enquanto houver mais K⁺ dentro (d).",
    provenance: [S.albNernst, S.albRepouso],
  },
  {
    ...obj,
    id: "aes1-tra-o13",
    topic: "Canal de K⁺",
    difficulty: 3,
    stem: "O Na⁺ (raio de 0,095 nm) é menor que o K⁺ (0,133 nm), mas o canal de K⁺ conduz o K⁺ cerca de 10 mil vezes mais.",
    command: "O que explica essa seletividade?",
    options: {
      a: "O poro é largo demais para o Na⁺ hidratado.",
      b: "Os oxigênios de carbonila do filtro substituem bem a água do K⁺ desidratado, mas ficam longe demais para compensar a desidratação do Na⁺.",
      c: "O Na⁺ é repelido por cargas positivas no filtro.",
      d: "O Na⁺ é transportado de volta pela bomba antes de passar.",
    },
    answer: "b",
    explanation:
      "No filtro, o íon perde a água; para o K⁺, os oxigênios de carbonila estão na distância certa e pagam esse custo. O Na⁺, menor, não alcança todos e a desidratação não é compensada. Não é questão de tamanho do poro (a) nem de cargas positivas (c).",
    provenance: [S.albCanalK, S.lehCanalK],
  },
  {
    ...obj,
    id: "aes1-tra-o14",
    topic: "Potencial de ação",
    difficulty: 3,
    stem: "Logo depois de um potencial de ação, um segundo estímulo, mesmo forte, não dispara outro potencial naquele trecho do axônio.",
    command: "Qual a explicação?",
    options: {
      a: "Os canais de Na⁺ estão no estado inativado e só voltam a abrir quando a membrana retorna ao potencial de repouso.",
      b: "Acabou o Na⁺ fora da célula.",
      c: "A bomba de Na⁺/K⁺ está parada até o ATP ser reposto.",
      d: "Os canais de K⁺ se inativam e impedem a despolarização.",
    },
    answer: "a",
    explanation:
      "É o período refratário: o canal de Na⁺ passa de aberto a inativado e não reabre até a membrana se repolarizar. Os íons que atravessam num potencial de ação são pouquíssimos (b); a bomba não participa diretamente do disparo (c).",
    provenance: [S.albEstados, S.albVoltagem],
  },
  {
    ...obj,
    id: "aes1-tra-o15",
    topic: "Toxinas e canais",
    difficulty: 3,
    stem: "Um animal de laboratório recebe tubocurarina e fica paralisado, embora o nervo motor continue conduzindo impulsos normalmente.",
    command: "Onde a tubocurarina age?",
    options: {
      a: "Nos canais de Na⁺ por voltagem do axônio.",
      b: "No receptor de acetilcolina da placa motora, um canal de cátion controlado por transmissor.",
      c: "Nos canais de liberação de Ca²⁺ do retículo sarcoplasmático.",
      d: "Na acetilcolinesterase, impedindo a destruição da acetilcolina.",
    },
    answer: "b",
    explanation:
      "A tubocurarina (do curare) bloqueia o receptor nicotínico: a acetilcolina é liberada, mas a membrana muscular não despolariza. Se agisse nos canais de Na⁺ do axônio (a), como a tetrodotoxina, o nervo não conduziria.",
    provenance: [S.lehToxinas, S.albAch, S.albJnm],
  },
  {
    ...obj,
    id: "aes1-tra-o16",
    topic: "Transportadores ABC",
    difficulty: 3,
    stem: "Um tumor tratado com doxorrubicina passa a resistir também a vinblastina e a outros quimioterápicos que nunca recebeu.",
    command: "Que mecanismo explica melhor essa resistência múltipla?",
    options: {
      a: "Excesso de glicoproteína P (MDR1), um transportador ABC que bombeia fármacos hidrofóbicos para fora da célula.",
      b: "Perda dos canais de escape de K⁺.",
      c: "Aumento de aquaporinas, que diluem o fármaco.",
      d: "Uma mutação que torna a bicamada impermeável a moléculas apolares.",
    },
    answer: "a",
    explanation:
      "A glicoproteína P usa ATP para expulsar vários fármacos hidrofóbicos, e seu excesso dá resistência a todos de uma vez. As demais alternativas não têm relação com a entrada ou saída de quimioterápicos.",
    provenance: [S.albMdr, S.lehAbc],
  },
  {
    ...obj,
    id: "aes1-tra-o17",
    topic: "Transporte em quantidade",
    difficulty: 2,
    stem: "Precursores das hemácias captam do plasma grandes quantidades de transferrina, a proteína que carrega ferro, sem trazer junto muito líquido.",
    command: "Que processo é esse?",
    options: {
      a: "Fagocitose com pseudópodos.",
      b: "Pinocitose não seletiva.",
      c: "Endocitose mediada por receptor (pinocitose seletiva).",
      d: "Difusão facilitada por um uniporte.",
    },
    answer: "c",
    explanation:
      "A transferrina se liga primeiro a receptores da superfície, e só então a membrana se invagina: é seletivo e concentra a molécula sem muita água. Fagocitose é para partículas grandes; a pinocitose comum pega o líquido com o que estiver dissolvido; proteína não passa por uniporte.",
    provenance: [S.jcPinocitose],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-tra-d01",
    topic: "Classificação do transporte",
    difficulty: 2,
    stem: "No estudo de casos, o grupo precisa explicar por que entram na célula o O₂, a glicose e o Na⁺, e como o Na⁺ volta a sair.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Classifique o transporte de cada um (O₂, glicose na hemácia, entrada de Na⁺, saída de Na⁺) quanto ao gradiente, à energia e à proteína.",
        expected: [
          "O₂: difusão simples, a favor do gradiente, sem proteína e sem energia.",
          "Glicose na hemácia: difusão facilitada pelo GLUT1, a favor do gradiente, sem gasto de energia.",
          "Entrada de Na⁺: passiva, a favor do gradiente eletroquímico, por canal ou junto com outro soluto em transportadora.",
          "Saída de Na⁺: transporte ativo primário pela bomba de Na⁺/K⁺, contra o gradiente, gastando ATP.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Diferencie transporte ativo primário e secundário, com um exemplo de cada, e explique por que o secundário depende do primário.",
        expected: [
          "Primário: energia direto do ATP (bomba de Na⁺/K⁺, SERCA, bombas tipo V).",
          "Secundário: energia da descida de um íon pelo gradiente (simporte Na⁺-glicose, trocador Na⁺/H⁺).",
          "O gradiente usado pelo secundário é montado e mantido pela bomba.",
          "Se a bomba para, o gradiente se desfaz e o transporte secundário para.",
        ],
      },
    ],
    provenance: [S.albTabela, S.albPassivoAtivo, S.albAcoplados, S.jcAgua, S.lehGlut1],
  },
  {
    ...disc,
    id: "aes1-tra-d02",
    topic: "Absorção intestinal de glicose",
    difficulty: 3,
    stem: "A glicose da refeição precisa sair do lúmen do intestino e chegar ao sangue atravessando o enterócito.",
    items: [
      {
        label: "a",
        points: 0.6,
        prompt:
          "Descreva as proteínas envolvidas em cada face da célula e o tipo de transporte de cada uma.",
        expected: [
          "Face apical: simporte Na⁺-glicose, que acumula glicose contra o gradiente (ativo secundário).",
          "Face basolateral: uniporte passivo (GLUT2), glicose a favor do gradiente.",
          "Face basolateral: bomba de Na⁺/K⁺ devolve o Na⁺ e mantém o gradiente (ativo primário).",
          "Microvilos aumentam a área de absorção (mais de 25 vezes).",
        ],
      },
      {
        label: "b",
        points: 0.4,
        prompt: "Qual o papel das junções oclusivas nesse processo?",
        expected: [
          "Vedam a passagem entre as células, obrigando a glicose a atravessar pela célula.",
          "Impedem que as proteínas apicais e basolaterais se misturem na membrana.",
          "Permitem manter concentrações diferentes nas duas faces do epitélio.",
        ],
      },
    ],
    provenance: [S.albTranscelular, S.jcOclusiva, S.lehSglt],
  },
  {
    ...disc,
    id: "aes1-tra-d03",
    topic: "Do nervo ao músculo",
    difficulty: 3,
    stem: "Uma pessoa decide mexer o dedo. O impulso desce pelo nervo motor e o músculo contrai.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique as fases do potencial de ação no axônio, dizendo que canal participa de cada uma.",
        expected: [
          "Repouso negativo, mantido sobretudo pelos canais de escape de K⁺.",
          "Despolarização além do limiar abre canais de Na⁺ por voltagem: o Na⁺ entra (retroalimentação positiva).",
          "Pico perto do potencial de equilíbrio do Na⁺.",
          "Repolarização: inativação dos canais de Na⁺ e abertura dos canais de K⁺ por voltagem.",
          "Período refratário: canais de Na⁺ inativados; o impulso segue num sentido só.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Siga o sinal na junção neuromuscular até a liberação de Ca²⁺ no músculo, e diga onde agem o curare e a tetrodotoxina.",
        expected: [
          "Canais de Ca²⁺ por voltagem no terminal: entrada de Ca²⁺ e liberação de acetilcolina.",
          "Receptor de acetilcolina (canal de cátion) na placa: entra Na⁺ e a membrana despolariza.",
          "Canais de Na⁺ por voltagem no músculo: potencial de ação.",
          "Canais de Ca²⁺ do túbulo T e canais de liberação de Ca²⁺ do retículo sarcoplasmático.",
          "Curare (tubocurarina) bloqueia o receptor de acetilcolina; tetrodotoxina bloqueia o canal de Na⁺ por voltagem.",
        ],
      },
    ],
    provenance: [S.albVoltagem, S.albEstados, S.albJnm, S.albAch, S.lehToxinas],
  },
];

export const aes1TransporteObjetivas: BankQuestion[] = objetivas;
export const aes1TransporteDiscursivas: BankQuestion[] = discursivas;
