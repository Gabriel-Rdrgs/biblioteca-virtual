import type { BankQuestion } from "@/lib/domain/exam-types";
import { REFERENCIAIS_SRC as S } from "@/lib/data/topicos/aulas/anatomia-referenciais";

/**
 * Questões do eixo "Referenciais anatômicos", escritas a partir das mesmas
 * páginas do Moore (cap. 1) citadas na aula. Ficam "pendente" até o Gabriel
 * revisar. Não repetem o que o caderno da N1 já cobra (anat-o16 a o19 e
 * anat-d1: plano axial, verdadeiro/falso de relação, plano da abdução,
 * contralateral e o laudo do fêmur).
 */

const base = {
  areaId: "anatomia",
  axisId: "referenciais",
  topic: "Referenciais anatômicos",
  points: 1,
  reviewStatus: "pendente",
} as const;
const objetiva = { ...base, kind: "objetiva" } as const;
const discursiva = { ...base, kind: "discursiva" } as const;

export const anatomiaReferenciaisObjetivas: BankQuestion[] = [
  // ------------------------------------------------------------ bloco 1 da escala antiga de dificuldade (1 a 3)
  {
    ...objetiva,
    id: "anat-ref-o1",
    difficulty: 1,
    stem: 'Na primeira aula prática, um paciente-modelo está deitado em decúbito ventral para o exame do dorso. A monitora pede que a turma descreva uma lesão de pele "como se ele estivesse na posição anatômica".',
    command: "A posição anatômica de referência é:",
    options: {
      a: "corpo de pé, membros superiores ao lado do tronco com as palmas voltadas medialmente, contra as coxas.",
      b: "corpo de pé, olhar e dedos dos pés voltados para a frente, membros superiores ao lado do tronco com as palmas voltadas anteriormente e pés paralelos.",
      c: "corpo em decúbito dorsal, membros superiores ao lado do tronco com as palmas voltadas anteriormente e pés paralelos.",
      d: "corpo de pé, membros superiores abduzidos a 90° e palmas voltadas inferiormente.",
    },
    answer: "b",
    explanation:
      "A posição anatômica é de pé, com cabeça, olhos e dedos dos pés para a frente, membros superiores ao lado do corpo com as palmas anteriores e membros inferiores próximos, pés paralelos. A descreve a posição relaxada comum (palmas mediais). C confunde a posição de exame (decúbito dorsal) com a de referência: o paciente pode estar deitado, mas a descrição é feita como se estivesse de pé. D não é posição de referência.",
    provenance: [S.posicao],
  },
  {
    ...objetiva,
    id: "anat-ref-o2",
    difficulty: 2,
    stem: 'Uma ultrassonografia de abdome de um homem de 40 anos descreve: "rins tópicos, de dimensões normais; baço homogêneo". Na discussão, o preceptor pergunta como se classificam essas estruturas quanto à lateralidade.',
    command: "É correto afirmar que:",
    options: {
      a: "os rins são unilaterais, porque cada um está de um lado do corpo.",
      b: "o baço é bilateral, porque é atravessado pelo plano mediano.",
      c: "o rim direito e o rim esquerdo são ipsilaterais entre si.",
      d: "os rins são estruturas bilaterais e o baço é uma estrutura unilateral.",
    },
    answer: "d",
    explanation:
      "Bilateral é a estrutura par, com elemento direito e esquerdo (os rins); unilateral é a presente de um lado só (o baço). A inverte o conceito. B é falsa: o baço é unilateral. C erra porque ipsilateral é o que está do mesmo lado — os dois rins estão em lados opostos, ou seja, um é contralateral ao outro.",
    provenance: [S.lateralidade],
  },
  {
    ...objetiva,
    id: "anat-ref-o3",
    difficulty: 1,
    stem: "Uma costureira de 58 anos, após lesão na mão direita, não consegue mais encostar a polpa do polegar na polpa do dedo mínimo. Relata dificuldade para abotoar a camisa e para segurar a xícara pela alça.",
    command: "O movimento perdido chama-se:",
    options: {
      a: "oposição.",
      b: "reposição.",
      c: "adução do polegar.",
      d: "flexão lateral.",
    },
    answer: "a",
    explanation:
      "Oposição é levar a polpa do polegar à polpa de outro dedo — é o movimento de pinçar, abotoar e segurar a xícara pela alça. Reposição é o retorno do polegar à posição anatômica. Adução é aproximar o polegar, não encostar polpa com polpa. Flexão lateral é um movimento do pescoço e do tronco.",
    provenance: [S.movimentosEspeciais],
  },

  // ------------------------------------------------------------ bloco 2 da escala antiga de dificuldade (1 a 3)
  {
    ...objetiva,
    id: "anat-ref-o4",
    difficulty: 3,
    stem: "Na reabilitação após cirurgia do joelho, a fisioterapeuta pede a um homem de 35 anos, de pé e apoiado no espaldar, que dobre o joelho, levando o calcanhar em direção às nádegas.",
    command: "Esse movimento é uma:",
    options: {
      a: "extensão, no plano frontal, porque a perna se move posteriormente.",
      b: "flexão, no plano frontal, em torno de um eixo anteroposterior.",
      c: "flexão, no plano sagital, em torno de um eixo laterolateral (transverso), com a perna movendo-se posteriormente.",
      d: "extensão, no plano sagital, porque o ângulo entre coxa e perna aumenta.",
    },
    answer: "c",
    explanation:
      "Flexão é diminuir o ângulo entre as partes e ocorre no plano sagital, em torno de um eixo laterolateral (transverso). O joelho é a exceção: girado 180° em relação às articulações de cima, flete para trás. A e D chamam de extensão um movimento que diminui o ângulo. B dá o plano e o eixo da abdução.",
    provenance: [S.movimentos],
  },
  {
    ...objetiva,
    id: "anat-ref-o6",
    difficulty: 2,
    stem: 'Uma menina de 9 anos é levada ao ortopedista porque "pisa torto". O exame mostra pés planos, e o médico anota "pés em pronação".',
    command: "No pé, o termo pronação designa:",
    options: {
      a: "a rotação medial do rádio sobre a ulna.",
      b: "uma associação de inversão e adução, com elevação da margem medial do pé.",
      c: "a flexão plantar isolada do tornozelo.",
      d: "uma associação de eversão e abdução, com descida da margem medial do pé.",
    },
    answer: "d",
    explanation:
      "A pronação do pé é eversão com abdução: a margem medial desce, o que se vê no pé plano. B descreve a supinação do pé. A é a pronação do antebraço — mesmo nome, outro movimento. C é a flexão plantar.",
    provenance: [S.movimentosEspeciais],
  },
  {
    ...objetiva,
    id: "anat-ref-o7",
    difficulty: 1,
    stem: 'Um homem de 47 anos tem uma ferida no pé. A enfermeira registra: "lesão no dorso do pé direito, a 3 cm da base do hálux". O plantonista, recém-chegado, pergunta em que face do pé fica a ferida.',
    command: "A ferida está na face:",
    options: {
      a: "superior do pé, oposta à planta.",
      b: "inferior do pé, que toca o chão.",
      c: "posterior do pé, junto ao calcanhar.",
      d: "medial do pé, voltada para o outro pé.",
    },
    answer: "a",
    explanation:
      "Dorso é a face superior das partes que se projetam para a frente, como o pé, a língua e o nariz (e a face posterior da mão). O oposto do dorso do pé é a planta (B). C e D usam outros termos de relação que não correspondem a dorso.",
    provenance: [S.relacaoDorso],
  },
  {
    ...objetiva,
    id: "anat-ref-o8",
    difficulty: 2,
    stem: 'Ao examinar a mão de um digitador de 30 anos, o médico pede que ele afaste os dedos uns dos outros, "abrindo a mão em leque", e depois os junte.',
    command: "Nos dedos da mão, abdução e adução têm como referência:",
    options: {
      a: "o plano mediano do corpo, como nos outros segmentos.",
      b: "o polegar, que permanece fixo durante o movimento.",
      c: "o 3º dedo (médio): abduzir é afastar os dedos dele; o próprio 3º dedo abduz para os dois lados.",
      d: "o 5º dedo, por ser o mais medial na posição anatômica.",
    },
    answer: "c",
    explanation:
      "Exceto nos dedos, abdução é afastar do plano mediano (A). Nos dedos da mão, a referência é o 3º dedo em posição neutra; no pé, o 2º dedo. O 3º dedo abduz medial ou lateralmente. B e D inventam referências que não são usadas.",
    provenance: [S.movimentos],
  },
  {
    ...objetiva,
    id: "anat-ref-o9",
    difficulty: 1,
    stem: "Uma paciente de 25 anos chega ao pronto-socorro com fratura do antebraço. Para a radiografia, o técnico posiciona o membro e precisa deixar a mão com a palma voltada para cima, com o cotovelo fletido.",
    command: "Esse movimento do antebraço chama-se:",
    options: {
      a: "pronação, que gira o rádio medialmente e o cruza sobre a ulna.",
      b: "supinação, que gira o rádio lateralmente e o descruza da ulna.",
      c: "rotação lateral do úmero, que leva a palma para cima.",
      d: "eversão, que gira a palma para longe do plano mediano.",
    },
    answer: "b",
    explanation:
      'Com o cotovelo fletido, a supinação deixa a palma para cima ("segura a sopa"): o rádio gira lateralmente e se descruza da ulna, enquanto a extremidade proximal do rádio gira no lugar. A pronação (A) faz o oposto, palma para baixo. C troca pronação e supinação por rotação do braço. Eversão (D) é movimento do pé.',
    provenance: [S.movimentosEspeciais],
  },

  // ------------------------------------------------------------ bloco 3 da escala antiga de dificuldade (1 a 3)
  {
    ...objetiva,
    id: "anat-ref-o5",
    difficulty: 3,
    stem: "Um residente revisa a TC de abdome, em cortes axiais, de uma paciente de 62 anos com cálculo no rim esquerdo. Um interno estranha que o rim doente aparece do lado direito da tela.",
    command: "A explicação correta é que as imagens axiais de TC são vistas:",
    options: {
      a: "como se o examinador estivesse à cabeceira da maca, olhando o paciente de cima.",
      b: "como se o examinador estivesse aos pés da maca, olhando o paciente em decúbito dorsal de baixo para cima; por isso o lado esquerdo do paciente fica à direita da tela.",
      c: "como se o examinador estivesse do lado esquerdo do paciente.",
      d: "sempre invertidas por convenção do aparelho, sem relação com a posição do examinador.",
    },
    answer: "b",
    explanation:
      "TC e RM axiais são vistas dos pés da maca, com o paciente em decúbito dorsal (ponto de vista inferior): o lado esquerdo do paciente aparece à direita de quem lê, como numa pessoa de frente para nós. A inverte o ponto de vista. C é a convenção das imagens sagitais. D nega uma regra que existe justamente para a leitura ser sempre igual.",
    provenance: [S.tomografia],
  },
  {
    ...objetiva,
    id: "anat-ref-o10",
    difficulty: 4,
    stem: "Um cirurgião de mão avalia um marceneiro de 41 anos após corte na base do polegar. Ele pede que o paciente afaste o polegar da palma, levando-o para a frente, perpendicular à palma, e depois o dobre por sobre a palma.",
    command:
      "Considerando que o polegar é girado em relação aos outros dedos, é correto afirmar que ele:",
    options: {
      a: "abduz no plano frontal e flete no plano sagital, como os outros dedos.",
      b: "flete e abduz no mesmo plano, o transverso.",
      c: "abduz no plano frontal e flete no plano transverso.",
      d: "flete e estende no plano frontal, e abduz e aduz no plano sagital.",
    },
    answer: "d",
    explanation:
      "O polegar é girado 90° (a unha olha lateralmente, não posteriormente). Por isso os planos se invertem: flexão e extensão no plano frontal, abdução e adução no sagital. A repete a regra dos outros dedos, que não vale para o polegar. B e C colocam movimentos num plano que o polegar não usa.",
    provenance: [S.polegar],
  },
  {
    ...objetiva,
    id: "anat-ref-o11",
    difficulty: 4,
    stem: 'Na aula de anatomia seccional, o professor corta transversalmente um pé de peça cadavérica, como quem fatia o pé "de ponta a calcanhar", perpendicular ao comprimento dele. Um aluno afirma que o corte está no plano transverso do corpo.',
    command: "Sobre esse corte, é correto afirmar:",
    options: {
      a: "Está no plano frontal do corpo, porque o corte transverso é perpendicular ao eixo maior da parte, e o eixo do pé é horizontal.",
      b: "Está no plano transverso do corpo, porque todo corte transverso é horizontal.",
      c: "Está no plano sagital, porque divide o pé em partes medial e lateral.",
      d: "É um corte oblíquo, porque o pé não tem eixo longitudinal definido.",
    },
    answer: "a",
    explanation:
      'Corte transverso é a "fatia" perpendicular ao eixo maior do corpo ou da parte. O eixo do pé é horizontal, então o corte transverso do pé fica no plano frontal. B confunde o eixo da parte com o do corpo. C descreve um corte longitudinal. D é falsa: o pé tem eixo maior definido.',
    provenance: [S.planos],
  },
  {
    ...objetiva,
    id: "anat-ref-o12",
    difficulty: 2,
    stem: 'Durante uma colecistectomia, o cirurgião encontra a artéria cística com origem e trajeto diferentes dos do atlas. O interno se surpreende: "o livro está errado?".',
    command: "Sobre as variações anatômicas, é correto afirmar:",
    options: {
      a: "Os nervos são as estruturas neurovasculares que mais variam, e as veias as que menos variam.",
      b: "Toda variação anatômica é uma anomalia congênita com repercussão funcional.",
      c: "O livro descreve o padrão mais comum, que em algumas estruturas aparece em menos da metade das pessoas; por isso a variação precisa ser esperada no exame e na cirurgia.",
      d: "As variações só são descobertas na dissecção, nunca em exames de imagem ou cirurgias.",
    },
    answer: "c",
    explanation:
      "Os livros descrevem o padrão mais frequente, e às vezes ele está em menos da metade das pessoas; a artéria cística é o exemplo clínico do Moore. A inverte a regra: as veias variam mais, e os nervos, menos. B é falsa: a variação em geral não altera a função. D é falsa: variações aparecem em cirurgias, exames de imagem, necropsias e dissecções.",
    provenance: [S.variacoes],
  },
];

export const anatomiaReferenciaisDiscursivas: BankQuestion[] = [
  {
    ...discursiva,
    id: "anat-ref-d1",
    difficulty: 3,
    stem: "Uma mulher de 66 anos sofreu fratura do punho e faz reabilitação. Para treinar o uso do antebraço, o terapeuta pede que ela apoie a palma na mesa e depois vire a mão para segurar uma colher de sopa, sempre com o cotovelo dobrado.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Nomeie os dois movimentos pedidos e explique o que acontece com o rádio e com a ulna em cada um.",
        expected: [
          "Apoiar a palma na mesa (cotovelo fletido) é pronação; virar a palma para cima é supinação.",
          "Na pronação, a extremidade distal do rádio gira medialmente e cruza a face anterior da ulna; na supinação, gira lateralmente e se descruza.",
          "A extremidade proximal do rádio gira no lugar; a ulna serve de eixo.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          'Qual dos dois devolve o antebraço à posição anatômica, e por que a "pronação" de um paciente com pé plano é outro movimento?',
        expected: [
          "A supinação devolve à posição anatômica, que tem as palmas voltadas anteriormente.",
          "Regra prática: em supinação a mão segura a sopa; em pronação, derrama.",
          "No pé, pronação é eversão associada a abdução, com descida da margem medial do pé (o pé plano): mesmo nome, outro segmento e outro movimento.",
        ],
      },
    ],
    provenance: [S.movimentosEspeciais],
  },
  {
    ...discursiva,
    id: "anat-ref-d2",
    difficulty: 5,
    stem: 'Um homem de 52 anos faz radiografia de tórax em incidência PA e, depois, TC de tórax com cortes axiais e reconstruções coronais e sagitais. Na reunião, o interno descreve um nódulo "no pulmão direito, porque aparece à direita da imagem", e o residente o corrige.',
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique como se orientam a radiografia de tórax e os cortes axiais, coronais e sagitais da TC, e onde aparece o lado direito do paciente.",
        expected: [
          "A radiografia é vista como se o paciente estivesse de frente para o examinador: o lado direito do paciente fica à esquerda de quem lê.",
          "TC e RM axiais são vistas dos pés da maca, com o paciente em decúbito dorsal: de novo, direita do paciente à esquerda da tela.",
          "Cortes coronais são vistos como se o paciente estivesse de frente; sagitais, como se o examinador estivesse do lado esquerdo do paciente.",
          "Logo, um nódulo à direita da imagem está no pulmão esquerdo.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Por que uma só radiografia não basta para localizar o nódulo, e que vantagem a RM teria quanto aos planos de corte?",
        expected: [
          "A radiografia é uma imagem plana de uma estrutura tridimensional; as estruturas atravessadas pelo feixe se sobrepõem.",
          "Por isso se pedem pelo menos duas incidências perpendiculares (por exemplo, PA e perfil).",
          "A RM reconstrói os dados em qualquer plano (transverso, sagital, frontal ou oblíquo) e em 3D, sem radiação ionizante.",
        ],
      },
    ],
    provenance: [S.radiografia, S.tomografia, S.ressonancia],
  },
  {
    ...discursiva,
    id: "anat-ref-d3",
    difficulty: 3,
    stem: "Um motorista de 34 anos teve o carro atingido na traseira enquanto estava parado no semáforo. Refere dor cervical. No exame, o médico testa os movimentos do pescoço: olhar para o chão, olhar para o teto, encostar a orelha no ombro e olhar para cada lado.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Nomeie os movimentos testados e indique o plano e o eixo da flexão, da extensão e da flexão lateral.",
        expected: [
          "Olhar para o chão é flexão; olhar para o teto é extensão: plano sagital, eixo laterolateral (transverso).",
          "Flexão diminui o ângulo entre as partes; extensão aumenta (retifica).",
          "Encostar a orelha no ombro é flexão lateral: forma especial de abdução do pescoço e do tronco, no plano frontal, em torno de eixo anteroposterior.",
          "Olhar para cada lado é rotação, em torno do eixo longitudinal.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique o que é hiperextensão e como ela se relaciona com o mecanismo deste trauma.",
        expected: [
          "Hiperextensão é a extensão de um segmento além do limite normal, e pode causar lesão.",
          "A lesão em chicotada é a hiperextensão do pescoço numa colisão na traseira do automóvel, como a deste paciente.",
        ],
      },
    ],
    provenance: [S.movimentos, S.movimentosEspeciais],
  },
];

export const anatomiaReferenciaisQuestoes: readonly BankQuestion[] = [
  ...anatomiaReferenciaisDiscursivas,
  ...anatomiaReferenciaisObjetivas,
];
