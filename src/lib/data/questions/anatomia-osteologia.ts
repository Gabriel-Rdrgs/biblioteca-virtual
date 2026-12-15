import type { BankQuestion } from "@/lib/domain/exam-types";
import { OSTEOLOGIA_SRC as S } from "@/lib/data/topicos/aulas/anatomia-osteologia-geral";

/**
 * Questões do eixo "Osteologia e remodelação óssea", escritas a partir das
 * mesmas páginas citadas na aula (Moore, Gartner, Junqueira e Lippert).
 * Ficam "pendente" até o Gabriel revisar. Não repetem o que o banco antigo
 * já cobra (anat-o20 a o24, anat-d2 e anat-d3: patela sesamoide, biópsia na
 * crista ilíaca, desuso, adenoma de paratireoide, acondroplasia, fratura da
 * lâmina do rádio e osteoporose com bisfosfonato). O nível de cada uma sai
 * da rubrica de docs/DIFICULDADE.md; as notas ficam em
 * docs/dificuldade/classificacao.csv.
 */

const base = {
  areaId: "anatomia",
  axisId: "osteologia-geral",
  topic: "Osteologia e remodelação óssea",
  points: 1,
  reviewStatus: "pendente",
} as const;
const objetiva = { ...base, kind: "objetiva" } as const;
const discursiva = { ...base, kind: "discursiva" } as const;

export const anatomiaOsteologiaObjetivas: BankQuestion[] = [
  {
    ...objetiva,
    id: "anat-oss-o1",
    difficulty: 1,
    stem: "Na aula prática de osteologia, a monitora separa os ossos de um esqueleto articulado pela forma e pede à turma que reúna, numa bandeja, apenas os ossos curtos.",
    command: "Devem ir para a bandeja somente os ossos:",
    options: {
      a: "do carpo, do tarso, os metacarpais e as falanges, por serem pequenos.",
      b: "do carpo e a patela, por se articularem com vários ossos.",
      c: "do carpo e do tarso.",
      d: "do tarso e as vértebras, por terem forma cúbica.",
    },
    answer: "c",
    explanation:
      "Ossos curtos, de forma aproximadamente cúbica, são só os do carpo e do tarso. A erra porque metacarpais e falanges são pequenos, mas longos: têm diáfise e epífises — a classificação é pela forma, não pelo tamanho. B inclui a patela, que é sesamoide (forma-se dentro de um tendão). D inclui as vértebras, que são ossos irregulares.",
    provenance: [S.classificacao, S.lTipos, S.lAcidentes],
  },
  {
    ...objetiva,
    id: "anat-oss-o2",
    difficulty: 2,
    figureId: "af15",
    stem: "A figura mostra o esqueleto do membro superior esquerdo no atlas 3D, com um osso aceso em vermelho no punho.",
    command: "O osso aceso e a sua classificação pela forma são:",
    options: {
      a: "o capitato, um osso curto do carpo.",
      b: "o capitato, um osso sesamoide, por estar entre tendões do punho.",
      c: "o terceiro metacarpal, um osso curto.",
      d: "a extremidade distal do rádio, a epífise de um osso longo.",
    },
    answer: "a",
    explanation:
      "O osso aceso está no centro da fileira distal do carpo: é o capitato, e todo osso do carpo é curto. B erra a classificação: sesamoide é o osso que se forma dentro de um tendão, como a patela. C erra duas vezes: o osso aceso fica proximal aos metacarpais, e o metacarpal, apesar de pequeno, é longo. D erra a posição: o rádio termina acima da fileira proximal do carpo.",
    provenance: [S.classificacao, S.lTipos],
  },
  {
    ...objetiva,
    id: "anat-oss-o3",
    difficulty: 2,
    stem: "Durante a cirurgia de uma fratura exposta de tíbia, o residente propõe raspar o periósteo de todo o fragmento intermediário para limpar bem o osso. O cirurgião o impede e explica que aquele segmento depende do periósteo para sobreviver.",
    command: "O cirurgião está certo porque:",
    options: {
      a: "o periósteo é a única fonte de sangue da medula óssea da tíbia.",
      b: "a artéria nutrícia entra pelo periósteo da epífise e nutre todo o osso compacto.",
      c: "sem periósteo, o osso perde a inervação sensitiva e deixa de se remodelar.",
      d: "os ramos periosteais nutrem a maior parte do osso compacto, e o osso descolado do periósteo morre.",
    },
    answer: "d",
    explanation:
      "Os ramos das artérias periosteais irrigam a maior parte do osso compacto; um segmento sem periósteo fica sem sangue e morre. A erra porque a medula é irrigada pela artéria nutrícia, que entra pelo forame nutrício na diáfise. B troca o trajeto e o território da nutrícia (medula, esponjoso e só a parte profunda do compacto). C cita algo real — o periósteo é ricamente inervado —, mas não é a perda da inervação que mata o osso.",
    provenance: [S.fusao],
  },
  {
    ...objetiva,
    id: "anat-oss-o4",
    difficulty: 2,
    stem: "Um menino de 12 anos é levado ao endocrinologista porque é o mais baixo da turma. O médico pede uma radiografia da mão e do punho para estimar a idade óssea.",
    command: "Na radiografia, a idade óssea é estimada principalmente pelo:",
    options: {
      a: "comprimento total dos ossos da mão comparado com o dos colegas de turma.",
      b: "grau de calcificação dos centros de ossificação e pelo estreitamento e desaparecimento das lâminas epifisiais.",
      c: "número de ossos sesamoides presentes no polegar.",
      d: "espessura da medula óssea vermelha na cavidade medular dos metacarpais.",
    },
    answer: "b",
    explanation:
      "A idade óssea se lê pela quantidade de material calcificado nos centros de ossificação e pelo estreitamento e desaparecimento da faixa radiotransparente da lâmina epifisial. A compara tamanho, que depende da altura da criança, não da maturação. C não é critério: sesamoides variam muito de pessoa para pessoa. D não aparece na radiografia simples e não mede maturação.",
    provenance: [S.puncao, S.epifises],
  },
  {
    ...objetiva,
    id: "anat-oss-o5",
    difficulty: 3,
    stem: "Uma mulher de 79 anos tropeça no tapete e cai sobre o quadril. A radiografia mostra fratura do colo do fêmur dentro da cápsula articular. O ortopedista avisa que, mesmo com a fratura fixada, a cabeça do fêmur pode necrosar.",
    command: "O risco de necrose existe porque:",
    options: {
      a: "a artéria nutrícia do fêmur, que irriga a cabeça, entra pelo colo e se rompe na fratura.",
      b: "a cabeça e o colo recebem a maior parte do sangue de ramos da artéria circunflexa femoral medial que sobem pelo colo e se rompem, e a artéria do ligamento da cabeça costuma ser insuficiente.",
      c: "a osteoporose impede a formação de calo ósseo em qualquer fratura do idoso.",
      d: "a cartilagem articular da cabeça do fêmur depende do periósteo do colo, que é arrancado na queda.",
    },
    answer: "b",
    explanation:
      "Na fratura intracapsular, rompem-se as artérias do retináculo, ramos da circunflexa femoral medial que levam quase todo o sangue à cabeça e ao colo; a artéria do ligamento da cabeça pode ser a única fonte e costuma ser inadequada — daí a necrose avascular. A erra o vaso: a nutrícia entra pela diáfise e irriga a medula. C exagera: a osteoporose torna a fratura mais fácil, mas não impede a consolidação. D erra a anatomia: a cartilagem articular não tem periósteo.",
    provenance: [S.coloFemur, S.epifises],
  },
  {
    ...objetiva,
    id: "anat-oss-o6",
    difficulty: 3,
    stem: "Na consulta de puericultura de um lactente de 6 meses, a pediatra palpa a fontanela anterior ainda aberta e explica à mãe que os ossos da cabeça e os dos membros se formam de modos diferentes.",
    command: "A explicação correta é:",
    options: {
      a: "a calvária se forma sobre um molde de cartilagem, e o fêmur se forma direto no mesênquima, por isso as fontanelas fecham antes de o fêmur crescer.",
      b: "os dois se formam por ossificação endocondral, mas a calvária ossifica mais devagar porque não tem centro primário.",
      c: "a calvária ossifica direto no mesênquima (intramembranosa), e o fêmur substitui um molde de cartilagem (endocondral), com centro primário na diáfise e centros secundários nas epífises.",
      d: "a calvária é intramembranosa e o fêmur, endocondral, mas o tecido ósseo final é diferente: na calvária, imaturo por toda a vida.",
    },
    answer: "c",
    explanation:
      "Os ossos planos da calvária se formam por ossificação intramembranosa, sem molde de cartilagem; as fontanelas são as áreas que ainda não ossificaram. O fêmur se forma por ossificação endocondral: um modelo de cartilagem é substituído a partir do centro primário da diáfise, e os centros secundários das epífises surgem quase todos após o nascimento. A inverte os dois processos. B erra porque a calvária não tem molde de cartilagem. D erra no fim: a histologia do osso pronto é a mesma nos dois caminhos.",
    provenance: [S.desenvolvimento, S.centros, S.gIntramembranosa, S.gEndocondral],
  },
  {
    ...objetiva,
    id: "anat-oss-o7",
    difficulty: 3,
    stem: "No laboratório, a turma examina ao microscópio um corte transversal da parede da diáfise do fêmur. Veem lamelas concêntricas em torno de canais centrais, lacunas com osteócitos ligadas por canalículos e alguns canais que atravessam as lamelas, unindo os canais centrais entre si.",
    command: "Sobre a nutrição desse tecido, é correto afirmar que:",
    options: {
      a: "ele é nutrido só por difusão a partir da medula óssea, como as trabéculas do osso esponjoso.",
      b: "os canais centrais não têm vasos; servem só para alojar nervos.",
      c: "os osteócitos ficam isolados nas lacunas e vivem do líquido que atravessa a matriz mineralizada.",
      d: "os vasos chegam aos canais de Havers pelos canais de Volkmann, e os osteócitos recebem nutrientes pelos canalículos, que os ligam entre si e aos canais.",
    },
    answer: "d",
    explanation:
      "É osso compacto: os ósteons têm vasos no canal de Havers, ligados entre si e à superfície pelos canais de Volkmann (os que atravessam as lamelas); os osteócitos se comunicam pelos canalículos e por junções comunicantes, e é por eles que chegam os nutrientes. A descreve o osso esponjoso, que não tem sistemas de Havers. B erra: o canal central contém vasos. C erra porque a matriz mineralizada não deixa a difusão passar — daí a rede de canalículos.",
    provenance: [S.gPeriosteo, S.gOsteocitos, S.gEstrutura, S.jCelulas],
  },
  {
    ...objetiva,
    id: "anat-oss-o8",
    difficulty: 4,
    stem: "Um homem de 31 anos fratura a tíbia jogando futebol e é imobilizado. Na segunda semana, uma biópsia feita durante uma cirurgia mostraria, no espaço entre os fragmentos e longe dos vasos, um tecido que ainda não é osso.",
    command: "Esse tecido é, mais provavelmente:",
    options: {
      a: "cartilagem, porque as células osteoprogenitoras que proliferam longe dos vasos, com pouco oxigênio, se diferenciam em células formadoras de cartilagem.",
      b: "tecido adiposo, porque a medula amarela invade o foco da fratura.",
      c: "osso lamelar maduro, porque a remodelação começa logo depois do hematoma.",
      d: "coágulo sanguíneo, que permanece até ser calcificado diretamente em osso.",
    },
    answer: "a",
    explanation:
      "No reparo, as células do periósteo e do endósteo proliferam; longe dos vasos, com baixa tensão de oxigênio, viram células que formam cartilagem — o calo mole —, depois trocada por osso por ossificação endocondral. B não faz parte da consolidação. C erra a ordem: osso lamelar só aparece na remodelação, depois do calo de osso primário. D erra porque o coágulo é removido por macrófagos e substituído por tecido de granulação; ele não calcifica em osso.",
    provenance: [S.gReparo, S.gCalcio, S.jCrescimento],
  },
  {
    ...objetiva,
    id: "anat-oss-o9",
    difficulty: 3,
    stem: "Um menino de 11 anos cai do skate e sente dor no joelho. Na radiografia, o residente vê, na extremidade distal do fêmur, uma faixa radiotransparente de margens lisas e curvas, e, pouco acima dela, na metáfise, uma linha de margens afiadas e irregulares.",
    command: "A interpretação correta é:",
    options: {
      a: "a faixa lisa é a lâmina epifisial, normal na criança; a linha irregular é a fratura, que merece atenção se chegar à lâmina, porque pode atrasar o crescimento.",
      b: "as duas são fraturas, porque o osso da criança só se rompe em duas linhas paralelas.",
      c: "a faixa lisa é a fratura e a linha irregular é a lâmina epifisial, que tem bordas irregulares.",
      d: "a faixa lisa é um osso acessório e a linha irregular é uma linha de interrupção do crescimento, sem importância.",
    },
    answer: "a",
    explanation:
      "Na criança, a lâmina epifisial aparece como faixa radiotransparente de margens lisas e curvas; a fratura tem margens afiadas e irregulares. Fraturas que acometem a epífise podem atrasar o crescimento do osso. B inventa um padrão. C inverte os achados. D confunde com outras imagens que também enganam na radiografia — ossos acessórios e linhas de interrupção do crescimento —, mas nenhuma delas tem esse aspecto nesse lugar.",
    provenance: [S.epifises, S.acessorios],
  },
  {
    ...objetiva,
    id: "anat-oss-o10",
    difficulty: 4,
    stem: "Uma mulher de 58 anos, na menopausa há seis anos e sem reposição hormonal, faz densitometria de rotina: o resultado é osteoporose. Ela pergunta se o problema é falta de cálcio no osso.",
    command: "A explicação mais correta é:",
    options: {
      a: "sim: a matriz existe, mas não se mineraliza por falta de cálcio, como na osteomalácia.",
      b: "a calcitonina aumentou com a menopausa e passou a estimular os osteoclastos.",
      c: "não: sem estrógeno, os osteoblastos ficam menos ativos e a reabsorção pelos osteoclastos supera a formação; o osso que existe é normal, mas há menos osso.",
      d: "o PTH passou a agir diretamente nos osteoclastos, que não respondiam a ele antes da menopausa.",
    },
    answer: "c",
    explanation:
      "Na osteoporose, a matriz tem cálcio normal; o que falta é quantidade de tecido ósseo, porque a reabsorção supera a formação. O estrógeno ativa os osteoblastos; sem ele, a atividade osteoclástica vence. A descreve a osteomalácia, em que a matriz não se mineraliza. B erra o hormônio e o efeito: a calcitonina inibe os osteoclastos. D erra o alvo: o PTH age nos osteoblastos, que então estimulam os osteoclastos.",
    provenance: [S.gOsteoporose, S.jMetabolico, S.gCalcio],
  },
  {
    ...objetiva,
    id: "anat-oss-o11",
    difficulty: 5,
    stem: "Uma idosa de 84 anos vive há anos acamada numa instituição, quase sem sair ao sol, e come pouco. Tem dores ósseas difusas. Os exames mostram cálcio e fosfato no limite inferior, PTH elevado e vitamina D muito baixa.",
    command: "A cadeia que melhor explica o quadro é:",
    options: {
      a: "a calcitonina sobe para repor o cálcio, estimula os osteoclastos e causa osteoporose, com matriz normal e pouco osso.",
      b: "o PTH elevado age direto nos osteoclastos e, ao mesmo tempo, aumenta a absorção intestinal de cálcio, compensando a falta de vitamina D.",
      c: "a falta de vitamina D reduz a reabsorção óssea, por isso o cálcio cai; a matriz se mineraliza normalmente, mas fica mais fina.",
      d: "a falta de vitamina D reduz a absorção intestinal de cálcio e fosfato; o PTH sobe e, por meio dos osteoblastos, aumenta a reabsorção; e a matriz nova não se mineraliza (osteomalácia).",
    },
    answer: "d",
    explanation:
      "A pele sintetiza vitamina D com o sol, e ela é necessária para absorver cálcio e fosfato no intestino. Com pouca vitamina D, o cálcio tende a cair; o PTH sobe e, agindo nos osteoblastos, estimula os osteoclastos a reabsorver — e ainda aumenta a perda renal de fosfato. A matriz nova não calcifica: é a osteomalácia do adulto. A erra o hormônio (a calcitonina inibe os osteoclastos) e a doença. B erra o alvo do PTH e o papel da vitamina D. C inverte o mecanismo e descreve a osteoporose.",
    provenance: [S.esqueleto, S.jMetabolico, S.gCalcio, S.gOsteomalacia],
  },
  {
    ...objetiva,
    id: "anat-oss-o12",
    difficulty: 4,
    stem: "Um menino de 13 anos, que treina futebol todos os dias, tem dor logo abaixo do joelho, que piora ao chutar, e uma saliência dolorosa na frente da tíbia, alguns centímetros abaixo da patela. O pai, que jogava bola, diz que nunca teve isso depois de adulto.",
    command: "A explicação mais provável é:",
    options: {
      a: "deslizamento da epífise de pressão da tíbia, comum em adultos que treinam muito.",
      b: "irritação por uso excessivo da epífise de tração da tuberosidade da tíbia, que só ocorre enquanto o osso ainda cresce.",
      c: "fratura em galho verde da diáfise da tíbia, típica do osso que já parou de crescer.",
      d: "necrose avascular da tuberosidade da tíbia por lesão da artéria nutrícia.",
    },
    answer: "b",
    explanation:
      "A tuberosidade da tíbia é uma epífise de tração, onde um tendão puxa o osso; o uso excessivo na fase de crescimento causa irritação e inflamação ali (doença de Osgood-Schlatter). Esses problemas acontecem só enquanto as epífises não se fundiram — por isso o pai adulto não os tem. A erra o tipo de epífise e a idade. C erra a idade: galho verde é fratura incompleta do osso em crescimento, e não haveria saliência localizada na tuberosidade. D não se apoia na anatomia: a nutrícia irriga a medula da diáfise.",
    provenance: [S.lEpifises, S.lPatologias, S.alteracoes],
  },
  {
    ...objetiva,
    id: "anat-oss-o13",
    difficulty: 4,
    stem: "Uma estudante de 22 anos cai de bicicleta e chega ao pronto-socorro com dor intensa na tabaqueira anatômica. A radiografia do punho é descrita como normal, e ela pede para ser liberada sem imobilização.",
    command: "A melhor justificativa para não encerrar o caso é:",
    options: {
      a: "a fratura do escafoide ocorre só em idosos com osteoporose, então a dor deve ser de outro osso.",
      b: "a dor na tabaqueira é sempre lesão do tendão, e a radiografia normal confirma isso.",
      c: "a fratura do escafoide pode não aparecer na primeira radiografia, e a parte proximal, irrigada de forma retrógrada, corre risco de necrose avascular se a fratura não for tratada.",
      d: "a radiografia normal exclui fratura, mas o escafoide tem centro secundário que ainda não se fundiu aos 22 anos.",
    },
    answer: "c",
    explanation:
      "Na fratura do escafoide, a radiografia inicial pode ser normal; a linha aparece 10 a 14 dias depois, com a reabsorção óssea, e a RM é mais sensível. O sangue chega ao osso pela parte distal e alcança a proximal de forma retrógrada; por isso o fragmento proximal pode necrosar, e a consolidação é lenta. A erra a epidemiologia. B tira uma conclusão que a radiografia não permite. D erra duas vezes: a radiografia normal não exclui essa fratura, e o detalhe do centro secundário não se aplica.",
    provenance: [S.escafoide, S.escafoideIrrigacao],
  },
  {
    ...objetiva,
    id: "anat-oss-o14",
    difficulty: 5,
    figureId: "af16",
    stem: "A figura mostra um esquema de osso longo de uma criança, em corte frontal, com oito estruturas numeradas. Uma menina de 8 anos sofreu fratura que atravessa a estrutura 3 do fêmur.",
    command: "Sobre as estruturas numeradas, é correto afirmar:",
    options: {
      a: "a lesão da estrutura 3 preocupa porque é ali que o osso cresce em comprimento; a estrutura 7 fornece sangue à maior parte da estrutura 5 e células para a consolidação.",
      b: "a estrutura 1 é coberta pela estrutura 7, que nutre e repara a cartilagem articular.",
      c: "a estrutura 8 irriga a maior parte da estrutura 5; por isso, descolar a estrutura 7 não tem consequência.",
      d: "a estrutura 6 contém medula amarela desde o nascimento, e a estrutura 2 é osso compacto.",
    },
    answer: "a",
    explanation:
      "3 é a lâmina epifisial, onde o osso cresce em comprimento (fratura ali pode atrasar o crescimento); 7 é o periósteo, cujos ramos irrigam a maior parte do compacto (5) e cujas células osteogênicas formam o calo. B erra porque a cartilagem articular (1) não tem periósteo. C troca os papéis: a artéria nutrícia (8) irriga a medula e a parte profunda do compacto; o compacto sem periósteo morre. D erra duas vezes: no recém-nascido toda a medula (6) é vermelha, e a epífise (2) é osso esponjoso.",
    provenance: [S.compacto, S.fusao, S.epifises, S.jMedula, S.gReparo],
  },
];

export const anatomiaOsteologiaDiscursivas: BankQuestion[] = [
  {
    ...discursiva,
    id: "anat-oss-d1",
    difficulty: 3,
    stem: "Uma criança de 2 anos chega ao pronto-socorro em choque, e a equipe não consegue puncionar uma veia. O médico decide fazer infusão intraóssea na tíbia, com uma agulha que atravessa a cortical até a cavidade medular, e avisa que a agulha deve ser trocada em até 24 horas.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Por que a cavidade medular serve de via para a infusão, e que tipo de medula se espera encontrar nessa idade?",
        expected: [
          "A medula óssea é um espaço vascularizado, ligado à circulação: o que se infunde ali chega ao sangue.",
          "Na criança pequena, quase toda a medula é vermelha (hematopoética); a amarela, com gordura, ocupa as cavidades dos ossos longos com a idade.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Que camadas a agulha atravessa, qual delas dói mais e por que a agulha não deve ficar muito tempo?",
        expected: [
          "Atravessa a pele, o periósteo e o osso compacto (cortical) até a cavidade medular e o esponjoso.",
          "O periósteo tem rica inervação sensitiva; o osso em si tem poucas terminações.",
          "A agulha deixada por tempo demais aumenta o risco de osteomielite, a infecção do osso; por isso se troca em até 24 horas.",
        ],
      },
    ],
    provenance: [S.puncao, S.intraossea, S.inervacao, S.jMedula],
  },
  {
    ...discursiva,
    id: "anat-oss-d2",
    difficulty: 4,
    stem: "Um homem de 35 anos sofre fratura fechada da diáfise da tíbia. O ortopedista alinha os fragmentos, imobiliza a perna e explica que o osso vai se consolidar sem deixar cicatriz. No mesmo dia, atende uma criança de 7 anos com fratura no mesmo osso.",
    items: [
      {
        label: "a",
        points: 0.625,
        prompt:
          "Descreva, em ordem, as etapas da consolidação da fratura do adulto, dizendo que tecido predomina em cada uma.",
        expected: [
          "Hematoma: os vasos rompidos formam um coágulo; osteócitos perto da linha da fratura morrem.",
          "Tecido de granulação: macrófagos removem o coágulo; chegam vasos e fibroblastos.",
          "Calo mole: células do periósteo e do endósteo proliferam; longe dos vasos, com pouco oxigênio, formam cartilagem.",
          "Calo duro: a cartilagem é substituída por osso (ossificação endocondral, com ossificação intramembranosa perto dos vasos) — um calo de osso primário une os fragmentos.",
          "Remodelação: as forças sobre o osso guiam a troca por osso lamelar e a reabsorção do excesso; o osso se repara sem cicatriz.",
        ],
      },
      {
        label: "b",
        points: 0.375,
        prompt: "Por que foi preciso alinhar e imobilizar, e o que muda na fratura da criança?",
        expected: [
          "A consolidação exige fragmentos alinhados (redução) e estáveis.",
          "Na criança, a consolidação é mais rápida que no adulto.",
          "Se a fratura da criança atingir a epífise ou a lâmina epifisial, pode atrasar o crescimento do osso.",
        ],
      },
    ],
    provenance: [S.alteracoes, S.epifises, S.gReparo, S.gCalcio, S.jCrescimento],
  },
  {
    ...discursiva,
    id: "anat-oss-d3",
    difficulty: 4,
    stem: "No mesmo ambulatório, há duas pacientes com falta prolongada de vitamina D: uma criança de 2 anos com ossos deformados e crescimento alterado, e uma mulher de 45 anos com dores ósseas, sem deformidade. Uma terceira paciente, de 70 anos, tem osteoporose.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Qual é o mecanismo comum às duas primeiras pacientes, e como se chama cada doença?",
        expected: [
          "A vitamina D é necessária para absorver cálcio e fosfato no intestino; sem ela, a matriz óssea não se calcifica direito.",
          "Na criança, raquitismo; no adulto, osteomalácia.",
        ],
      },
      {
        label: "b",
        points: 0.25,
        prompt: "Por que a criança deforma e cresce mal, e a adulta não?",
        expected: [
          "Na criança, a matriz da lâmina epifisial não calcifica, as traves de cartilagem se deformam e os ossos não crescem normalmente.",
          "No adulto, as lâminas já se fundiram: a falha atinge a matriz nova da remodelação, sem deformar ossos longos nem atrasar o crescimento.",
        ],
      },
      {
        label: "c",
        points: 0.25,
        prompt: "Em que a osteoporose da terceira paciente é diferente?",
        expected: [
          "Na osteoporose, a matriz tem cálcio normal; há menos tecido ósseo, porque a reabsorção supera a formação.",
          "Uma é falta de mineralização; a outra, falta de quantidade de osso.",
        ],
      },
    ],
    provenance: [S.jMetabolico, S.gOsteoporose, S.gOsteomalacia],
  },
  {
    ...discursiva,
    id: "anat-oss-d4",
    difficulty: 5,
    stem: "Uma menina de 7 anos tem mamas em desenvolvimento e cresceu muito no último ano; é a mais alta da turma. A endocrinologista diagnostica puberdade precoce, pede radiografia da mão e explica aos pais que, sem tratamento, a altura final dela deve ficar abaixo do esperado.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique como um osso longo cresce em comprimento e em espessura, citando as zonas da lâmina epifisial.",
        expected: [
          "O comprimento cresce na lâmina epifisial, por ossificação endocondral: a cartilagem se forma do lado da epífise e é trocada por osso do lado da diáfise.",
          "Zonas, da epífise para a diáfise: reserva, proliferação, hipertrofia, calcificação e ossificação.",
          "A espessura cresce por aposição de osso sob o periósteo, com reabsorção por dentro que alarga a cavidade medular.",
          "No fim do crescimento, a lâmina se ossifica e epífise e diáfise se fundem; na radiografia, fica a linha epifisial.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Por que a menina é alta agora, mas deve ficar baixa no fim, e o que a radiografia da mão deve mostrar?",
        expected: [
          "Os hormônios sexuais estimulam o crescimento e a formação óssea, por isso ela cresce rápido agora.",
          "Eles também aceleram o fechamento das lâminas: a cartilagem epifisária é substituída cedo, e o crescimento para antes da hora.",
          "A radiografia da mão deve mostrar idade óssea avançada: centros de ossificação mais calcificados e lâminas epifisiais mais estreitas do que o esperado para 7 anos.",
          "Contraste: no hipogonadismo, as lâminas persistem e a pessoa pode ficar mais alta.",
        ],
      },
    ],
    provenance: [S.jHormonios, S.gOsteoporose, S.gPlaca, S.jCrescimento, S.puncao],
  },
];

export const anatomiaOsteologiaQuestoes: BankQuestion[] = [
  ...anatomiaOsteologiaDiscursivas,
  ...anatomiaOsteologiaObjetivas,
];
