import type { BankQuestion, DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { ENDOMEMBRANAS_SRC as S } from "@/lib/data/topicos/aulas/endomembranas";

/**
 * Questões da aula de retículo, Golgi e via secretora (AES 1, Citologia I),
 * no estilo da prova de AES: caso curto e comando claro. `explanation` diz
 * por que a certa é certa e por que cada outra está errada. Tudo pendente de
 * revisão da turma.
 */

const obj = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "endomembranas",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "endomembranas",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  // ------------------------------------------------ bloco 1 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-end-o01",
    topic: "Ribossomos livres e presos ao RE",
    difficulty: 2,
    stem: "Num estudo dirigido, o grupo lista quatro proteínas e precisa dizer qual delas é feita em ribossomos presos ao retículo endoplasmático rugoso.",
    command: "Qual é?",
    options: {
      a: "A hemoglobina do eritroblasto.",
      b: "Uma proteína da matriz mitocondrial.",
      c: "Uma enzima digestiva da célula acinosa do pâncreas.",
      d: "Uma histona do núcleo.",
    },
    answer: "c",
    explanation:
      "Proteínas de secreção nascem com sequência sinal e são feitas no RER, entrando na cisterna durante a síntese. Hemoglobina (a) fica no citosol; proteínas mitocondriais (b) e nucleares (d) são feitas em ribossomos livres e importadas depois de prontas.",
    provenance: [S.jcPolirribossomos, S.albDiverso],
  },
  {
    ...obj,
    id: "aes1-end-o02",
    topic: "Morfologia do retículo",
    difficulty: 2,
    stem: "Na lâmina de pâncreas exócrino corada por HE, a base das células acinosas aparece intensamente roxa.",
    command: "O que explica essa basofilia?",
    options: {
      a: "O RNA dos ribossomos do retículo rugoso, abundante na base da célula.",
      b: "O glicogênio guardado no retículo liso.",
      c: "Os grânulos de zimogênio, que ficam na base.",
      d: "O DNA das mitocôndrias, concentradas na base.",
    },
    answer: "a",
    explanation:
      "O RNA ribossômico é ácido e se cora com a hematoxilina: a base cheia de RER fica basófila (o antigo ergastoplasma). O glicogênio não é basófilo (b); os grânulos ficam no ápice (c); o DNA mitocondrial é pouco e não explica a cor (d).",
    provenance: [S.jcMorfologia, S.jcTiposCelulares],
  },
  {
    ...obj,
    id: "aes1-end-o03",
    topic: "Polaridade do Golgi",
    difficulty: 1,
    stem: "Ao microscópio eletrônico, uma pilha do Golgi mostra uma face voltada para o retículo e o núcleo e outra voltada para a membrana plasmática.",
    command: "Sobre essas faces, é correto afirmar:",
    options: {
      a: "A face trans recebe as vesículas do RE e a cis expede para a membrana.",
      b: "A face cis recebe o que vem do RE e a face trans expede para os destinos finais.",
      c: "As duas faces são iguais; a carga entra e sai por qualquer uma.",
      d: "A face cis expede para os lisossomos e a trans devolve ao RE.",
    },
    answer: "b",
    explanation:
      "O Golgi tem polaridade: a face cis, perto do RE, recebe; a carga avança pelas cisternas e a rede trans a separa para lisossomo, secreção e membrana. A troca das faces (a, d) inverte o sentido; a pilha não é simétrica (c).",
    provenance: [S.albCisTrans, S.jcGolgi],
  },
  {
    ...obj,
    id: "aes1-end-o04",
    topic: "Funções do retículo liso",
    difficulty: 2,
    stem: "Uma célula intersticial do testículo, que produz testosterona, é examinada ao microscópio eletrônico.",
    command: "Que organela deve estar muito desenvolvida nela?",
    options: {
      a: "Retículo rugoso, para fazer a testosterona nos ribossomos.",
      b: "Lisossomos, para quebrar o colesterol.",
      c: "Peroxissomos, que fazem os hormônios esteroides.",
      d: "Retículo liso, onde (junto com a mitocôndria) se fazem os esteroides.",
    },
    answer: "d",
    explanation:
      "Hormônios esteroides são lipídeos feitos a partir do colesterol no REL, com etapas na mitocôndria; por isso as células de esteroides têm REL abundante. Ribossomos fazem proteína, não esteroide (a); lisossomos e peroxissomos não fabricam esteroides (b, c).",
    provenance: [S.jcMorfologia, S.jcEsteroides, S.albDiverso],
  },
  {
    ...obj,
    id: "aes1-end-o05",
    topic: "Vesículas revestidas",
    difficulty: 2,
    stem: "Um estudante monta uma tabela com o caminho de cada tipo de vesícula revestida.",
    command: "Qual associação está correta?",
    options: {
      a: "COPII: do RE para o Golgi.",
      b: "COPI: do RE para o Golgi.",
      c: "Clatrina: do Golgi de volta ao RE.",
      d: "COPII: do Golgi de volta ao RE.",
    },
    answer: "a",
    explanation:
      "A COPII leva a carga do RE ao Golgi (anterógrado). A COPI faz o caminho de volta e o transporte entre cisternas (b e d invertem); a clatrina atua na endocitose e na saída da rede trans para os endossomos, não na volta ao RE (c).",
    provenance: [S.albCapas, S.albCopii, S.albKdel],
  },

  // ------------------------------------------------ bloco 2 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-end-o06",
    topic: "A hipótese do sinal",
    difficulty: 4,
    stem: "Nos anos 1970, o mRNA de uma proteína de secreção foi traduzido em tubo de ensaio, com e sem microssomos (vesículas de RE rugoso).",
    command: "Qual resultado levou à ideia da sequência sinal?",
    options: {
      a: "Com microssomos, a proteína saía maior, porque ganhava açúcares.",
      b: "Sem microssomos, a proteína não era feita.",
      c: "Sem microssomos, a proteína saía maior, com um trecho extra no começo que era cortado ao entrar no RE.",
      d: "Com ou sem microssomos, a proteína tinha o mesmo tamanho.",
    },
    answer: "c",
    explanation:
      "Sem microssomos, sobrava no começo da cadeia o sinal, que a peptidase sinal corta quando a proteína entra no RE; com microssomos, a proteína saía do tamanho natural e protegida dentro deles. A síntese acontece sem RE (b), e o tamanho diferia (d); o achado não foi sobre açúcares (a).",
    provenance: [S.albDescoberta, S.albSinais],
  },
  {
    ...obj,
    id: "aes1-end-o07",
    topic: "PRS e translócon",
    difficulty: 3,
    stem: "Num experimento, as células perdem a partícula de reconhecimento de sinal (PRS).",
    command: "O que se espera para uma proteína de secreção?",
    options: {
      a: "Ela passa a ser feita em ribossomos presos ao RE mesmo assim, porque o ribossomo já é do RE.",
      b: "Ela deixa de ser levada ao RE durante a síntese e tende a ficar no citosol.",
      c: "Ela entra no RE, mas não tem o sinal cortado.",
      d: "Ela vai direto para a mitocôndria.",
    },
    answer: "b",
    explanation:
      "É a PRS que reconhece o sinal, pausa a tradução e leva o ribossomo ao receptor e ao translócon. Sem ela, o ribossomo segue livre e a proteína termina no citosol. Ribossomos livres e presos são idênticos (a); sem entrar, não há corte (c); o sinal do RE não leva à mitocôndria (d).",
    provenance: [S.albSrp, S.albRibossomos, S.jcSinal],
  },
  {
    ...obj,
    id: "aes1-end-o08",
    topic: "Topologia das proteínas de membrana",
    difficulty: 4,
    stem: "Uma proteína tem sinal N-terminal cortável e, mais adiante, uma única sequência de parada da transferência.",
    command: "Como ela fica na membrana do RE e, depois, na membrana plasmática?",
    options: {
      a: "Passagem única: ponta N no lúmen do RE e, na membrana plasmática, voltada para fora da célula.",
      b: "Passagem única: ponta N no citosol, nas duas membranas.",
      c: "Solúvel no lúmen, porque o sinal é cortado.",
      d: "Passagem única: ponta N no lúmen do RE, mas voltada para o citosol na membrana plasmática.",
    },
    answer: "a",
    explanation:
      "O sinal inicia a passagem e é cortado; a sequência de parada trava na membrana, deixando N no lúmen e C no citosol. O lúmen equivale ao exterior e as vesículas não invertem a membrana: a ponta N fica fora da célula. A sequência de parada impede que ela seja solúvel (c) e a orientação não muda (b, d).",
    provenance: [S.albParada, S.albTopologia],
  },
  {
    ...obj,
    id: "aes1-end-o09",
    topic: "Glicosilação N-ligada",
    difficulty: 2,
    stem: "Sobre a glicosilação que começa no retículo endoplasmático:",
    command: "Qual afirmação está correta?",
    options: {
      a: "Os açúcares são postos um a um no citosol e depois a proteína entra no RE.",
      b: "Um bloco de 14 açúcares, preso ao dolicol, é transferido inteiro para uma asparagina da cadeia.",
      c: "O bloco é preso à hidroxila de serinas e treoninas.",
      d: "As glicoses são acrescentadas no Golgi, ao fim do processamento.",
    },
    answer: "b",
    explanation:
      "A oligossacaril transferase passa de uma vez o bloco de 14 açúcares (2 N-acetilglicosaminas, 9 manoses, 3 glicoses) do dolicol para a asparagina (Asn-X-Ser/Thr). Não é no citosol (a); ligação em serina e treonina é a O-ligada (c); as glicoses vêm no bloco e saem no RE (d).",
    provenance: [S.albGlicosilacao, S.albPoda, S.jcGlicosilacao],
  },
  {
    ...obj,
    id: "aes1-end-o10",
    topic: "Recuperação para o RE",
    difficulty: 3,
    stem: "Um laboratório remove, por engenharia genética, os quatro últimos aminoácidos (KDEL) da chaperona BiP.",
    command: "O que acontece com a BiP modificada?",
    options: {
      a: "Fica presa no citosol.",
      b: "Vai para o lisossomo, por falta de endereço.",
      c: "É degradada no proteassomo logo depois de feita.",
      d: "Escapa do RE e deixa de ser recuperada no Golgi, sendo lentamente secretada.",
    },
    answer: "d",
    explanation:
      "Proteínas solúveis do RE escapam o tempo todo; o receptor de KDEL as recolhe no Golgi e as devolve em vesículas COPI. Sem a marca, a BiP segue a via padrão e é secretada. Ela continua entrando no RE pelo sinal (a); lisossomo exige manose-6-fosfato (b); a falta de KDEL não a desdobra (c).",
    provenance: [S.albKdel, S.albRetencao, S.jcRetencao],
  },
  {
    ...obj,
    id: "aes1-end-o11",
    topic: "Processamento no Golgi",
    difficulty: 2,
    stem: "Uma glicoproteína da membrana plasmática tem cadeias de açúcar com galactose e ácido siálico nas pontas.",
    command: "Onde essas pontas foram acrescentadas?",
    options: {
      a: "No lúmen do RE, junto com o bloco de 14 açúcares.",
      b: "Na face citosólica da membrana plasmática.",
      c: "Nas cisternas trans do Golgi, ao formar as cadeias complexas.",
      d: "No citosol, antes de a proteína entrar no RE.",
    },
    answer: "c",
    explanation:
      "No Golgi, a cadeia perde manoses (cis e média) e ganha N-acetilglicosamina e depois galactose e ácido siálico (trans): são as cadeias complexas. O bloco do RE não tem galactose nem ácido siálico (a); açúcares nunca ficam do lado do citosol (b, d).",
    provenance: [S.albCisTrans, S.albComplexos, S.jcGolgiFuncoes],
  },
  {
    ...obj,
    id: "aes1-end-o12",
    topic: "Vias de secreção",
    difficulty: 2,
    stem: "Um fibroblasto secreta colágeno sem parar; uma célula acinosa do pâncreas guarda enzimas em grânulos e só as libera depois de uma refeição.",
    command: "Essas células usam, respectivamente:",
    options: {
      a: "A via constitutiva e a via regulada.",
      b: "A via regulada e a via constitutiva.",
      c: "A via regulada nas duas.",
      d: "A via constitutiva nas duas, com velocidades diferentes.",
    },
    answer: "a",
    explanation:
      "A via constitutiva existe em toda célula e sai sem esperar sinal, como o colágeno do fibroblasto. A regulada guarda a carga concentrada em grânulos até um sinal (em geral Ca²⁺), como as enzimas pancreáticas. As outras opções trocam ou igualam as vias.",
    provenance: [S.albConstitutiva, S.albSinalCa, S.jcSecrecao],
  },

  // ------------------------------------------------ bloco 3 da escala antiga de dificuldade (1 a 3)
  {
    ...obj,
    id: "aes1-end-o13",
    topic: "Controle de qualidade no RE",
    difficulty: 3,
    stem: "Um menino com fibrose cística tem a mutação mais comum no CFTR. Em cultura, o canal mutante funciona quando é forçado a chegar à membrana.",
    command: "Por que, então, falta canal na membrana das células do paciente?",
    options: {
      a: "O mRNA mutante não é traduzido.",
      b: "O canal chega à membrana, mas é endocitado logo em seguida.",
      c: "O canal não tem sequência sinal e fica no citosol.",
      d: "O canal dobra levemente errado, é retido pelo controle de qualidade do RE e degradado no proteassomo.",
    },
    answer: "d",
    explanation:
      "O controle de qualidade do RE (calnexina, glicosiltransferase, manosidase) segura o CFTR mal dobrado e o devolve ao citosol para ser destruído no proteassomo, mesmo que ainda funcionasse. A proteína é feita (a) e entra no RE (c); o defeito está na saída do RE, não depois (b).",
    provenance: [S.albSaida, S.albCalnexina, S.albErad],
  },
  {
    ...obj,
    id: "aes1-end-o14",
    topic: "Ciclo da calnexina",
    difficulty: 4,
    stem: "No ciclo da calnexina, uma glicoproteína recém-chegada ao RE é seguida passo a passo.",
    command: "Qual sequência descreve o que acontece com uma proteína que demora a dobrar?",
    options: {
      a: "Perde duas glicoses, a calnexina a segura pela glicose que sobra, perde a última, ganha uma glicose de volta da glicosiltransferase e é segura de novo.",
      b: "Ganha três glicoses, a calnexina a segura e ela vai direto ao Golgi.",
      c: "A calnexina se liga às manoses e a solta quando todas são retiradas.",
      d: "Perde todas as glicoses de uma vez e é mandada ao lisossomo.",
    },
    answer: "a",
    explanation:
      "Saem duas glicoses; a calnexina reconhece a única glicose restante; sai a última e a proteína é solta; se ainda está mal dobrada, a glicosiltransferase devolve uma glicose e o ciclo recomeça. As glicoses vêm no bloco e são retiradas, não acrescentadas no início (b); a calnexina reconhece a glicose (c); o destino do mal dobrado é o proteassomo, não o lisossomo (d).",
    provenance: [S.albPoda, S.albCalnexina, S.jcGlicosilacao],
  },
  {
    ...obj,
    id: "aes1-end-o15",
    topic: "Manose-6-fosfato",
    difficulty: 4,
    stem: "Uma criança tem atraso do desenvolvimento e alterações do esqueleto. As hidrolases lisossômicas estão muito altas no plasma, e as células em cultura mostram grandes inclusões; os hepatócitos têm lisossomos normais.",
    command: "Qual é o defeito mais provável?",
    options: {
      a: "Falta do receptor de KDEL.",
      b: "Falta da GlcNAc-fosfotransferase, que inicia a marca de manose-6-fosfato.",
      c: "Falta de uma única hidrolase lisossômica, como na síndrome de Hurler.",
      d: "Falta da peptidase sinal.",
    },
    answer: "b",
    explanation:
      "Sem a GlcNAc-fosfotransferase, nenhuma hidrolase ganha M6P: elas são secretadas (aparecem no sangue) e os lisossomos se enchem de material não digerido (doença de inclusão celular). Os hepatócitos usam uma via independente de M6P. Falta de uma hidrolase só (c) não secreta todas; KDEL (a) e peptidase sinal (d) não explicam o quadro.",
    provenance: [S.albM6p, S.albCelulaI, S.albHepatocito],
  },
  {
    ...obj,
    id: "aes1-end-o16",
    topic: "Endo H e o trânsito pelo Golgi",
    difficulty: 4,
    stem: "Um pesquisador acompanha uma glicoproteína recém-feita: no começo, suas cadeias de açúcar são cortadas pela enzima Endo H; meia hora depois, tornam-se resistentes a ela.",
    command: "O que essa mudança indica?",
    options: {
      a: "A proteína foi degradada no proteassomo.",
      b: "A proteína perdeu todas as cadeias de açúcar.",
      c: "A proteína saiu do RE e suas cadeias foram processadas no Golgi em cadeias complexas.",
      d: "A proteína ganhou mais glicoses no RE.",
    },
    answer: "c",
    explanation:
      "A Endo H corta só as cadeias ricas em manose; depois que as manosidases e a N-acetilglicosamina transferase do Golgi agem, a cadeia vira complexa e resistente. Ganhar a resistência mostra que a proteína chegou ao Golgi. Ela continua com açúcar (b) e inteira (a); glicoses a mais não dão resistência (d).",
    provenance: [S.albComplexos, S.albEndoH],
  },
  {
    ...obj,
    id: "aes1-end-o17",
    topic: "Processamento proteolítico",
    difficulty: 3,
    stem: "A pró-opiomelanocortina (POMC) é a mesma proteína na hipófise anterior e no lobo intermediário, mas cada região libera hormônios diferentes.",
    command: "Como isso é possível?",
    options: {
      a: "Cada região lê um gene diferente para a POMC.",
      b: "A POMC é uma poliproteína cortada nos grânulos de secreção, e cada tipo de célula tem proteases que cortam em pontos diferentes.",
      c: "A diferença vem da glicosilação no RE.",
      d: "A POMC é cortada no citosol antes de entrar no RE.",
    },
    answer: "b",
    explanation:
      "Muitas proteínas de secreção são ativadas por cortes tardios, em pares de aminoácidos básicos, nos grânulos; a POMC dá ACTH no lobo anterior e sobretudo MSH no lobo intermediário. O gene é o mesmo (a); açúcares não definem os peptídeos (c); os cortes são dentro da via secretora, não no citosol (d).",
    provenance: [S.albProteolise, S.jcConcentracao],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "aes1-end-d01",
    topic: "O caminho da insulina",
    difficulty: 4,
    stem: "A célula beta do pâncreas faz insulina e só a libera quando a glicose do sangue sobe.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o caminho da insulina do ribossomo até a entrada no RE, citando a sequência sinal, a PRS, o translócon e a peptidase sinal.",
        expected: [
          "A síntese começa num ribossomo livre; a cadeia nasce com uma sequência sinal apolar.",
          "A PRS prende o sinal, pausa a tradução e leva o ribossomo ao seu receptor na membrana do RE.",
          "O ribossomo passa ao translócon (Sec61); a PRS se solta (GTP) e a cadeia entra no lúmen enquanto é feita.",
          "A peptidase sinal corta o sinal no lúmen (pré-pró-insulina vira pró-insulina).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Do RE à secreção: que caminho a pró-insulina faz, que via de secreção a célula usa e onde a pró-insulina vira insulina?",
        expected: [
          "Sai do RE em vesículas COPII, passa pelo compartimento intermediário e atravessa o Golgi de cis a trans.",
          "Na rede trans, entra em grânulos da via regulada, que se concentram e esperam o sinal.",
          "A pró-insulina é cortada em insulina dentro dos grânulos de secreção (corte tardio).",
          "A exocitose é disparada pelo sinal, em geral a subida de Ca²⁺ no citosol.",
        ],
      },
    ],
    provenance: [
      S.albSrp,
      S.albSec61,
      S.albCopii,
      S.albGranulos,
      S.albProteolise,
      S.jcConcentracao,
    ],
  },
  {
    ...disc,
    id: "aes1-end-d02",
    topic: "Controle de qualidade e doença",
    difficulty: 5,
    stem: "Na fibrose cística mais comum, o canal CFTR quase não chega à membrana, embora pudesse funcionar.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique como a glicosilação N-ligada e o ciclo da calnexina servem de controle de qualidade no RE.",
        expected: [
          "O bloco de 14 açúcares é posto de uma vez na asparagina; duas glicoses saem e sobra uma.",
          "A calnexina segura a proteína pela glicose restante e a ajuda a dobrar; sai a última glicose e ela é solta.",
          "Se continua mal dobrada, a glicosiltransferase devolve uma glicose e o ciclo recomeça.",
          "Só a proteína bem dobrada sai do RE para o Golgi.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "O que acontece com uma proteína que nunca dobra, e por que isso explica a doença?",
        expected: [
          "Uma manosidase lenta funciona como cronômetro e marca a proteína.",
          "Ela volta ao citosol pelo translócon (retrotranslocação), recebe ubiquitina e é degradada no proteassomo.",
          "O CFTR mutante é retido e destruído no RE: falta canal de cloreto na membrana, mesmo sendo funcional.",
        ],
      },
    ],
    provenance: [S.albGlicosilacao, S.albCalnexina, S.albErad, S.albSaida],
  },
  {
    ...disc,
    id: "aes1-end-d03",
    topic: "Endereçamento ao lisossomo",
    difficulty: 5,
    stem: "Na doença de inclusão celular, as enzimas lisossômicas aparecem no sangue em vez de dentro dos lisossomos.",
    items: [
      {
        label: "a",
        points: 0.6,
        prompt:
          "Descreva como uma hidrolase normal chega ao lisossomo, citando onde a marca é posta, onde é lida e onde a enzima é solta.",
        expected: [
          "A GlcNAc-fosfotransferase reconhece a hidrolase e inicia a marca de manose-6-fosfato na rede cis do Golgi.",
          "Na rede trans, o receptor de M6P prende a enzima (pH cerca de 6,5–6,7) e a leva em vesículas de clatrina.",
          "No endossomo, o pH mais ácido (cerca de 6) solta a enzima, e o receptor volta à rede trans.",
        ],
      },
      {
        label: "b",
        points: 0.4,
        prompt:
          "Explique o que falha na doença de inclusão celular e por que os hepatócitos são poupados.",
        expected: [
          "Falta a GlcNAc-fosfotransferase: nenhuma hidrolase recebe M6P.",
          "Sem a marca, as hidrolases seguem a via padrão e são secretadas (aparecem no sangue); os lisossomos acumulam material.",
          "Os hepatócitos usam uma via independente de M6P para endereçar hidrolases.",
        ],
      },
    ],
    provenance: [S.albM6p, S.albCelulaI, S.albHepatocito],
  },
];

export const aes1EndomembranasObjetivas: BankQuestion[] = objetivas;
export const aes1EndomembranasDiscursivas: BankQuestion[] = discursivas;
