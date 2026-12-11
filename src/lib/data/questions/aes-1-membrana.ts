import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { MEMBRANA_SRC as S } from "@/lib/data/topicos/aulas/membrana-plasmatica";

/**
 * Questões da aula de membrana plasmática (AES 1, Citologia I), no estilo da
 * prova de AES: caso curto e comando claro. `explanation` diz por que a certa
 * é certa e por que cada outra está errada. Somam-se às três objetivas e à
 * discursiva do piloto que passaram para este eixo (aes1-cel-o03, o09, o10 e
 * d03). Tudo pendente de revisão da turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "membrana-plasmatica",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "membrana-plasmatica",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "aes1-mem-o01",
    topic: "Bicamada e efeito hidrofóbico",
    difficulty: 1,
    stem: "Num laboratório de biologia celular, fosfolipídeos purificados são agitados em água. Sem nenhuma enzima ou fonte de energia, formam-se vesículas fechadas com água dentro e fora.",
    command: "O que explica a formação espontânea dessas vesículas?",
    options: {
      a: "Ligações covalentes entre as caudas dos fosfolipídeos vizinhos.",
      b: "O efeito hidrofóbico: as caudas apolares se agrupam longe da água, e a bicamada se fecha para não deixar bordas expostas.",
      c: "A atração elétrica entre cabeças com cargas opostas, que funciona como cola.",
      d: "Proteínas de fusão contaminando a preparação.",
    },
    answer: "b",
    explanation:
      "Moléculas anfifílicas escondem as caudas da água porque isso reduz a água ordenada em volta delas (efeito hidrofóbico); a bicamada aberta tem bordas desfavoráveis e por isso se fecha num compartimento. Não há ligação covalente entre os lipídeos (a), as cabeças da maioria dos fosfolipídeos são neutras no total (c), e lipossomos se formam com lipídeo puro, sem proteína (d).",
    provenance: [S.albColesterol, S.lehBicamada],
  },
  {
    ...obj,
    id: "aes1-mem-o02",
    topic: "Lipídeos da membrana",
    difficulty: 1,
    stem: "Ao estudar a composição da membrana plasmática, o grupo compara as cabeças polares dos quatro fosfolipídeos mais abundantes nas células de mamíferos.",
    command: "Qual deles tem carga total negativa em pH fisiológico?",
    options: {
      a: "Fosfatidilcolina.",
      b: "Esfingomielina.",
      c: "Fosfatidilserina.",
      d: "Fosfatidiletanolamina.",
    },
    answer: "c",
    explanation:
      "Dos quatro principais, só a fosfatidilserina tem carga total negativa. Fosfatidilcolina, esfingomielina e fosfatidiletanolamina têm uma carga positiva e uma negativa na cabeça e são neutras no total.",
    provenance: [S.albFosfolipideos],
  },
  {
    ...obj,
    id: "aes1-mem-o03",
    topic: "Fluidez",
    difficulty: 1,
    stem: "Um lipídeo marcado com fluorescência é acompanhado na membrana de uma célula viva por alguns minutos.",
    command: "Que movimento ele quase não fará sem a ajuda de uma enzima?",
    options: {
      a: "Difusão lateral dentro do mesmo folheto.",
      b: "Rotação em torno do próprio eixo.",
      c: "Flexão das caudas de ácido graxo.",
      d: "Passagem de um folheto para o outro (flip-flop).",
    },
    answer: "d",
    explanation:
      "O flip-flop exige que a cabeça polar atravesse o miolo apolar; sem enzima, leva horas. Difusão lateral (cerca de 10 milhões de trocas por segundo), rotação e flexão das caudas são rápidas e espontâneas.",
    provenance: [S.albMobilidade, S.lehFlipFlop],
  },
  {
    ...obj,
    id: "aes1-mem-o04",
    topic: "Glicocálice e reconhecimento",
    difficulty: 1,
    stem: "Um paciente do tipo sanguíneo B precisa de transfusão. A residente revisa o que define os grupos ABO na hemácia.",
    command: "O que diferencia a hemácia do tipo A da do tipo B?",
    options: {
      a: "Um açúcar numa posição das cadeias da superfície: N-acetilgalactosamina no A, galactose no B.",
      b: "A presença de colesterol na membrana do tipo A e a ausência no tipo B.",
      c: "A espectrina, que é diferente em cada grupo.",
      d: "O tipo de fosfolipídeo do folheto interno.",
    },
    answer: "a",
    explanation:
      "O grupo ABO depende do açúcar numa posição das cadeias de glicolipídeos e glicoproteínas da superfície: N-acetilgalactosamina no A, galactose no B, os dois no AB, nada no O. O colesterol existe em todas (b); a espectrina fica por dentro e não define grupo (c); o folheto interno não tem açúcares (d).",
    provenance: [S.jcHemacia],
  },
  {
    ...obj,
    id: "aes1-mem-o05",
    topic: "Proteínas de membrana",
    difficulty: 2,
    stem: "Para purificar proteínas da membrana de hemácias, um pesquisador lava as membranas com solução de alta força iônica. Uma proteína se solta; outra só sai depois que ele usa detergente.",
    command: "Como se classificam essas duas proteínas?",
    options: {
      a: "A primeira é transmembrana; a segunda, periférica.",
      b: "A primeira é periférica; a segunda é integral (por exemplo, transmembrana).",
      c: "As duas são periféricas, com afinidades diferentes pelo sal.",
      d: "A primeira está ancorada por GPI; a segunda é periférica.",
    },
    answer: "b",
    explanation:
      "Periféricas se prendem a outras proteínas por interações fracas e saem com extração suave (força iônica, pH), sem romper a bicamada. Integrais (transmembrana ou ancoradas por lipídeo) só saem rompendo a bicamada com detergente. Proteína com GPI também não sai com sal (d), e o critério de extração separa justamente integrais de periféricas (a, c).",
    provenance: [S.albModos, S.lehExtracao, S.jcFusao],
  },
  {
    ...obj,
    id: "aes1-mem-o06",
    topic: "Fluidez",
    difficulty: 2,
    stem: "Bactérias cultivadas a 37 °C são transferidas para 15 °C. Horas depois, a análise mostra que a composição de ácidos graxos das membranas mudou.",
    command: "Que mudança é esperada para manter a membrana fluida no frio?",
    options: {
      a: "Mais ácidos graxos saturados e de cadeia longa.",
      b: "Acúmulo de colesterol, que as bactérias passam a sintetizar.",
      c: "Mais ácidos graxos com ligações duplas cis.",
      d: "Troca dos fosfolipídeos por triacilgliceróis.",
    },
    answer: "c",
    explanation:
      "Duplas cis dobram as caudas, que se encaixam pior e baixam a temperatura de transição para o gel: a membrana continua fluida no frio. Caudas saturadas e longas fariam o oposto (a); a membrana bacteriana em geral não tem colesterol (b); triacilgliceróis não têm cabeça polar e não formam bicamada (d).",
    provenance: [S.albFluidez, S.albGotas],
  },
  {
    ...obj,
    id: "aes1-mem-o07",
    topic: "Assimetria",
    difficulty: 2,
    stem: "Hemácias intactas são tratadas com uma fosfolipase que não atravessa a membrana. Ela libera muita colina e quase nenhuma serina.",
    command: "O que esse resultado indica?",
    options: {
      a: "A fosfatidilcolina predomina no folheto externo e a fosfatidilserina, no interno.",
      b: "A hemácia não tem fosfatidilserina.",
      c: "Os dois folhetos têm a mesma composição, mas a enzima prefere colina.",
      d: "A fosfatidilserina está no centro da bicamada, protegida da enzima.",
    },
    answer: "a",
    explanation:
      "Na célula intacta, a fosfolipase só alcança o folheto externo; o que ela libera mostra o que está lá fora. Na hemácia, os lipídeos com colina ficam fora e a fosfatidilserina, dentro. Ela existe, só está no folheto interno (b); a assimetria é real (c); nenhum fosfolipídeo fica no miolo (d).",
    provenance: [S.lehBicamada, S.albAssimetria],
  },
  {
    ...obj,
    id: "aes1-mem-o08",
    topic: "Assimetria",
    difficulty: 2,
    stem: "Numa célula que inicia a apoptose, o cálcio do citosol sobe e, em pouco tempo, a fosfatidilserina aparece no folheto externo.",
    command: "Que par de eventos explica essa mudança?",
    options: {
      a: "Ativação da flipase e da flopase, ambas dependentes de ATP.",
      b: "Desligamento do translocador que devolvia a fosfatidilserina para dentro e ativação da scramblase.",
      c: "Síntese de nova fosfatidilserina diretamente no folheto externo.",
      d: "Fusão de lisossomos com a membrana plasmática.",
    },
    answer: "b",
    explanation:
      "O translocador que mantém a fosfatidilserina dentro é desligado, e a scramblase, ativada pelo cálcio e sem gastar ATP, mistura os lipídeos entre os folhetos. A flipase faz o contrário, levando a fosfatidilserina para dentro (a); fosfolipídeos são feitos no folheto citosólico do RE (c); a fusão de lisossomos não é o mecanismo descrito (d).",
    provenance: [S.albAssimetria, S.lehFlipases],
  },
  {
    ...obj,
    id: "aes1-mem-o09",
    topic: "Proteínas de membrana",
    difficulty: 2,
    stem: "O gráfico de hidropatia de uma proteína de membrana recém-sequenciada mostra sete picos, cada um com cerca de 20 aminoácidos muito hidrofóbicos.",
    command: "Qual a interpretação mais provável?",
    options: {
      a: "Proteína periférica com sete sítios de ligação a lipídeos.",
      b: "Porina em barril β com sete fitas.",
      c: "Proteína transmembrana de passagem múltipla, com sete α-hélices atravessando a bicamada.",
      d: "Proteína ancorada por GPI com sete açúcares.",
    },
    answer: "c",
    explanation:
      "Trechos de 20 a 30 resíduos hidrofóbicos atravessam a bicamada como α-hélice e aparecem como picos; sete picos sugerem sete hélices (como a bacteriorrodopsina). Fitas β de barril têm 10 resíduos ou menos, só em parte hidrofóbicos, e não formam picos (b); periféricas e ancoradas por GPI não atravessam a bicamada (a, d).",
    provenance: [S.albHelice, S.albHelices],
  },
  {
    ...obj,
    id: "aes1-mem-o10",
    topic: "Hemácia",
    difficulty: 2,
    stem: "Na hemácia, uma proteína transmembrana de passagem múltipla está ligada à malha de espectrina pela anquirina.",
    command: "Que proteína é essa e qual a sua função?",
    options: {
      a: "Glicoforina, que leva o grupo MN na face externa.",
      b: "Caveolina, que curva a membrana para dentro.",
      c: "Banda 4.1, que liga a actina à glicoforina.",
      d: "Banda 3, que troca bicarbonato por cloreto através da membrana.",
    },
    answer: "d",
    explanation:
      "A banda 3 é a transmembrana de passagem múltipla presa à espectrina pela anquirina; é o caminho dos ânions, trocando bicarbonato por cloreto. A glicoforina atravessa uma vez só e se liga pela banda 4.1 (a); a banda 4.1 não é transmembrana (c); a caveolina é das cavéolas, não da hemácia (b).",
    provenance: [S.jcHemacia, S.albEspectrina, S.lehBalsas],
  },
  {
    ...obj,
    id: "aes1-mem-o11",
    topic: "Domínios",
    difficulty: 2,
    stem: "Numa célula do epitélio intestinal, enzimas digestivas ficam na membrana apical e não aparecem na basolateral, embora a membrana seja contínua e fluida.",
    command: "O que mantém essa separação?",
    options: {
      a: "As junções compactas, que impedem a passagem de proteínas e lipídeos entre os domínios.",
      b: "A ausência de difusão lateral nas membranas epiteliais.",
      c: "A parede de celulose que separa os polos da célula.",
      d: "As balsas lipídicas, que são ilhas fixas e permanentes.",
    },
    answer: "a",
    explanation:
      "No epitélio, as junções compactas fazem a barreira entre o domínio apical e o basolateral. Dentro de cada domínio as moléculas continuam se difundindo (b); célula animal não tem parede (c); balsas são agrupamentos pequenos e passageiros (d).",
    provenance: [S.albDominiosCelula, S.jcUnidade],
  },
  {
    ...obj,
    id: "aes1-mem-o12",
    topic: "Glicocálice e reconhecimento",
    difficulty: 2,
    stem: "Células normais cultivadas numa lamínula param de se dividir ao formar uma camada única. Células de um tumor, no mesmo experimento, continuam se dividindo e se amontoam.",
    command: "Que propriedade da superfície celular as células tumorais perderam?",
    options: {
      a: "A permeabilidade à água.",
      b: "A capacidade de formar bicamada.",
      c: "A assimetria dos lipídeos.",
      d: "A inibição por contato.",
    },
    answer: "d",
    explanation:
      "Células normais param as mitoses quando encostam umas nas outras (inibição por contato); as cancerosas perdem essa resposta e se amontoam. As outras opções descrevem propriedades da bicamada que não explicam o achado e não são o que o experimento mede.",
    provenance: [S.jcReconhecimento],
  },
  {
    ...obj,
    id: "aes1-mem-o13",
    topic: "Proteínas de membrana",
    difficulty: 3,
    stem: "Uma proteína de sinalização é sintetizada no citosol e só depois se prende à face interna da membrana plasmática. Quando o sinal cessa, ela volta ao citosol, porque o grupo lipídico que a segurava foi removido.",
    command: "Qual âncora lipídica tem esse comportamento reversível?",
    options: {
      a: "Âncora de GPI.",
      b: "Miristoil ligado à glicina do início da cadeia.",
      c: "Palmitoil ligado a uma cisteína.",
      d: "Segmento transmembrana em α-hélice.",
    },
    answer: "c",
    explanation:
      "O palmitoil, preso a uma cisteína, é adicionado em resposta a um sinal e removido quando a via se desliga, e a proteína (como a cinase Src) volta ao citosol. O miristoil é posto durante a síntese, no ribossomo, e não é o que entra e sai com o sinal (b); a âncora de GPI fica na face externa (a); um segmento transmembrana não é removido (d).",
    provenance: [S.albAncoras, S.albModos],
  },
  {
    ...obj,
    id: "aes1-mem-o14",
    topic: "Fluidez",
    difficulty: 3,
    stem: 'Na tutoria, um aluno afirma: "O colesterol sempre deixa a membrana menos fluida." O tutor pede ao grupo que corrija a frase com base nos livros de aprofundamento.',
    command: "Qual correção é a mais completa?",
    options: {
      a: "O colesterol não tem efeito na fluidez; só aumenta a espessura.",
      b: "O colesterol sempre aumenta a fluidez, porque separa os fosfolipídeos.",
      c: "O colesterol só existe nas membranas das organelas, não na plasmática.",
      d: "O colesterol imobiliza o começo das caudas e reduz a permeabilidade, mas também impede a cristalização: tampona a fluidez, e o efeito depende das caudas vizinhas.",
    },
    answer: "d",
    explanation:
      "Para o Alberts, o colesterol enrijece a região perto das cabeças e reduz a permeabilidade sem diminuir a fluidez, e impede a cristalização; para o Lehninger, o efeito é paradoxal, compactando caudas insaturadas e fluidificando as saturadas longas. A frase do aluno é a versão simplificada do Junqueira. Ele tem efeito (a), não só aumenta a fluidez (b) e é abundante na plasmática (c).",
    provenance: [S.albFluidez, S.lehEstados, S.jcMosaico],
  },
  {
    ...obj,
    id: "aes1-mem-o15",
    topic: "Hemácia",
    difficulty: 3,
    stem: "Uma criança com anemia tem, no esfregaço de sangue, hemácias esféricas em vez de bicôncavas, que se rompem com facilidade. A investigação aponta um defeito genético numa proteína da membrana.",
    command: "Qual proteína e qual mecanismo são os mais prováveis?",
    options: {
      a: "Banda 3, que deixa de trocar bicarbonato por cloreto e acidifica a hemácia.",
      b: "Espectrina, cuja malha sob a membrana dá a forma bicôncava e a resistência à deformação.",
      c: "Glicoforina, que perde os açúcares do glicocálice.",
      d: "Uma flipase, que deixa a fosfatidilserina do lado de fora.",
    },
    answer: "b",
    explanation:
      "A malha de espectrina, presa à membrana pela anquirina e pela banda 4.1, dá à hemácia a forma bicôncava e a deixa resistir à passagem por capilares; defeitos na espectrina causam hemácias esféricas, frágeis e anemia proporcional à deficiência. As outras proteínas existem na hemácia, mas o mecanismo descrito nas fontes para esse quadro é o da espectrina.",
    provenance: [S.albEspectrina, S.jcHemacia],
  },
  {
    ...obj,
    id: "aes1-mem-o16",
    topic: "Glicocálice e reconhecimento",
    difficulty: 3,
    stem: "Um paciente com cólera tem diarreia intensa. A toxina se liga a um lipídeo da superfície do enterócito e, dentro da célula, eleva o AMP cíclico.",
    command: "Qual é o receptor e qual a sequência que leva à diarreia?",
    options: {
      a: "Fosfatidilserina; a toxina causa apoptose do enterócito e a perda de células causa a diarreia.",
      b: "Colesterol das balsas; a toxina abre poros na bicamada e a água sai livre.",
      c: "Gangliosídeo GM1; o AMP cíclico alto provoca saída de cloreto, seguida de sódio, potássio, bicarbonato e água.",
      d: "Glicoforina; a toxina bloqueia a banda 3 e o bicarbonato fica retido.",
    },
    answer: "c",
    explanation:
      "O gangliosídeo GM1 é o receptor da toxina da cólera, que só entra em células que o têm, como as intestinais; o AMP cíclico alto provoca grande saída de Cl⁻, seguida de Na⁺, K⁺, HCO₃⁻ e água. As outras opções trocam o receptor e o mecanismo; glicoforina e banda 3 são proteínas da hemácia (d).",
    provenance: [S.albColera, S.albGlicolipideos],
  },
  {
    ...obj,
    id: "aes1-mem-o17",
    topic: "Fusão de membranas",
    difficulty: 3,
    stem: "Um paciente é internado com intoxicação pela toxina do Clostridium botulinum, uma protease que age no terminal nervoso e impede a neurotransmissão.",
    command: "Que etapa da liberação do neurotransmissor ela impede?",
    options: {
      a: "A fusão da vesícula sináptica com a membrana, ao cortar as SNAREs e a SNAP25.",
      b: "A síntese do neurotransmissor no corpo do neurônio.",
      c: "A formação da bicamada da vesícula.",
      d: "A ligação do neurotransmissor ao receptor pós-sináptico.",
    },
    answer: "a",
    explanation:
      "A toxina botulínica é uma protease que corta pontos específicos das SNAREs e da SNAP25; sem o feixe de hélices que aproxima as membranas, a vesícula não se funde e o neurotransmissor não sai. Ela não age na síntese (b), na montagem da bicamada (c) nem no receptor (d).",
    provenance: [S.lehSnare, S.lehAdesao],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-mem-d01",
    topic: "Assimetria e sinalização",
    difficulty: 2,
    stem: "Na tutoria, o caso é de um paciente em investigação de distúrbio de coagulação. O tutor aproveita para discutir por que a membrana plasmática não é igual dos dois lados.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva a distribuição dos lipídeos e dos açúcares entre os dois folhetos e explique como essa assimetria é mantida.",
        expected: [
          "Fora: fosfatidilcolina, esfingomielina e glicolipídeos; dentro: fosfatidiletanolamina, fosfatidilserina e fosfatidilinositol.",
          "Açúcares (de glicolipídeos e glicoproteínas) só na face externa, porque são adicionados no lúmen do RE e do Golgi.",
          "O flip-flop espontâneo é muito lento.",
          "Flipases (fora → dentro, com ATP) e flopases (dentro → fora, com ATP) mantêm a assimetria; a scramblase a desfaz.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique o que acontece quando a fosfatidilserina passa para o folheto externo na plaqueta e numa célula em apoptose.",
        expected: [
          "A scramblase (ativada pelo cálcio) e o desligamento do translocador levam a fosfatidilserina para fora.",
          "Na plaqueta, a fosfatidilserina no folheto externo permite participar da formação do coágulo.",
          "Na apoptose, a fosfatidilserina exposta sinaliza aos macrófagos que fagocitem a célula.",
        ],
      },
    ],
    provenance: [S.albAssimetria, S.albGlicolipideos, S.lehExtracao, S.lehFlipFlop, S.lehFlipases],
  },
  {
    ...disc,
    id: "aes1-mem-d02",
    topic: "Hemácia",
    difficulty: 3,
    stem: "A hemácia foi o modelo que revelou a estrutura da membrana. Explique por quê, usando o que se sabe sobre ela.",
    items: [
      {
        label: "a",
        points: 0.4,
        prompt:
          "Por que a hemácia é bom material para estudar a membrana, e o que acontece com ela em soluções de NaCl a 0,9%, 1,5% e 0,4%?",
        expected: [
          "Não tem núcleo nem organelas: a única membrana é a plasmática, fácil de isolar após hemólise.",
          "NaCl a 0,9% é isotônico: forma e volume se mantêm.",
          "A 1,5% (hipertônico) perde água e murcha.",
          "A 0,4% (hipotônico) ganha água, incha e pode romper (hemólise).",
        ],
      },
      {
        label: "b",
        points: 0.6,
        prompt:
          "Descreva o citoesqueleto da hemácia, as proteínas que o prendem à membrana e o que acontece quando a espectrina falta.",
        expected: [
          "Malha de espectrina na face interna, com nós de actina curta e banda 4.1.",
          "A anquirina prende a espectrina à banda 3 (trocador de cloreto e bicarbonato).",
          "A banda 4.1 prende a malha à glicoforina.",
          "A malha dá a forma bicôncava e a resistência à deformação nos capilares.",
          "Sem espectrina suficiente: hemácias esféricas e frágeis, anemia proporcional à deficiência.",
        ],
      },
    ],
    provenance: [S.jcFuncoes, S.jcMosaico, S.jcHemacia, S.albEspectrina, S.lehBalsas],
  },
  {
    ...disc,
    id: "aes1-mem-d03",
    topic: "Proteínas de membrana",
    difficulty: 3,
    stem: "No laboratório, o grupo recebe uma proteína de membrana desconhecida e precisa descobrir como ela se prende à bicamada.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Que experimentos de extração e de análise de sequência ajudam a classificá-la? O que cada resultado indicaria?",
        expected: [
          "Extração suave (sal, pH, quelante de cálcio): se sai, é periférica.",
          "Se só sai com detergente, é integral (transmembrana ou ancorada por lipídeo).",
          "Se sai com fosfolipase C, sugere âncora de GPI.",
          "Gráfico de hidropatia: cada pico de 20 a 30 resíduos hidrofóbicos sugere uma α-hélice transmembrana.",
          "Barril β não aparece no gráfico; precisa de estrutura (cristalografia).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Se for transmembrana, de que lado estarão os açúcares e as ligações dissulfeto, e por quê?",
        expected: [
          "Açúcares só na face externa (não citosólica).",
          "Dissulfetos também só na face externa.",
          "Açúcares são adicionados no lúmen do RE e do Golgi, equivalente ao exterior.",
          "O citosol é redutor e mantém as cisteínas na forma –SH.",
        ],
      },
    ],
    provenance: [S.albModos, S.albHelice, S.albBarril, S.albGlicosiladas, S.lehExtracao],
  },
];

export const aes1MembranaObjetivas: BankQuestion[] = objetivas;
export const aes1MembranaDiscursivas: BankQuestion[] = discursivas;
