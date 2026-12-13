import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { DSS_SRC as D } from "@/lib/data/topicos/aulas/sus-aps-desigualdades-determinantes";

/**
 * Questões da aula de desigualdades e determinantes sociais (IESCG I, tema 5):
 * 10 objetivas e 2 discursivas. Dificuldade na escala de 5 níveis, pela
 * rubrica A–E (demanda cognitiva, passos, contexto, distratores,
 * especificidade). Tudo pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "desigualdades-determinantes",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "desigualdades-determinantes",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-dss-o01",
    topic: "Iniquidade",
    difficulty: 1,
    stem: "Na aula de equidade, a professora pede a definição de iniquidade em saúde.",
    command: "Iniquidade em saúde é a desigualdade:",
    options: {
      a: "que decorre apenas de diferenças de idade entre os grupos.",
      b: "sistemática e relevante que é também evitável, injusta e desnecessária.",
      c: "que aparece só em países de baixa renda.",
      d: "causada exclusivamente por escolhas individuais de estilo de vida.",
    },
    answer: "b",
    explanation:
      "Iniquidade é a desigualdade sistemática e relevante que é também evitável, injusta e desnecessária (Whitehead, em Buss e Pellegrini Filho). Diferenças de idade (a) são esperadas; não é exclusiva de países pobres (c) nem só de escolhas individuais (d).",
    provenance: [D.bussIniq],
  },
  {
    ...obj,
    id: "iescg-dss-o02",
    topic: "Determinantes na lei",
    difficulty: 2,
    stem: "Um colega diz que a lei do SUS “só fala de doença e hospital”.",
    command: "Qual dispositivo mostra o contrário?",
    options: {
      a: "Lei 8.080, art. 3º, que lista alimentação, moradia, saneamento, trabalho, renda, educação e outros fatores como determinantes da saúde.",
      b: "Lei 8.142, art. 1º, que cria os conselhos de saúde.",
      c: "Lei 8.080, art. 9º, que define a direção única.",
      d: "Decreto 7.508, art. 9º, que lista as portas de entrada.",
    },
    answer: "a",
    explanation:
      "O art. 3º da Lei 8.080 diz que os níveis de saúde expressam a organização social e econômica e lista determinantes como alimentação, moradia, saneamento, trabalho, renda e educação. Os demais dispositivos tratam de participação (b), gestão (c) e acesso (d).",
    provenance: [D.l8080Art3],
  },
  {
    ...obj,
    id: "iescg-dss-o03",
    topic: "Desigualdade × iniquidade",
    difficulty: 3,
    stem: "No território da UBS, a equipe observa: (1) idosos têm mais consultas por doenças crônicas que adolescentes; (2) crianças de uma ocupação sem saneamento morrem mais por diarreia que as do bairro vizinho, com rede de esgoto.",
    command: "A melhor classificação é:",
    options: {
      a: "As duas são iniquidades, porque toda diferença de saúde é injusta.",
      b: "As duas são apenas desigualdades naturais, sem relação com o social.",
      c: "A primeira é uma desigualdade ligada à idade; a segunda é uma iniquidade, porque é evitável e decorre de condições sociais injustas.",
      d: "A primeira é iniquidade; a segunda, desigualdade natural.",
    },
    answer: "c",
    explanation:
      "Mais doenças crônicas com a idade é diferença esperada; mortes por diarreia ligadas à falta de saneamento são evitáveis, injustas e desnecessárias, ou seja, iniquidade. Nem toda diferença é injusta (a), a segunda tem causa social clara (b) e a ordem está invertida em (d).",
    provenance: [D.bussIniq, D.l8080Art3],
  },
  {
    ...obj,
    id: "iescg-dss-o04",
    topic: "Modelo de Dahlgren e Whitehead",
    difficulty: 3,
    stem: "Uma usuária perdeu o emprego, mudou para uma casa sem água encanada e deixou de receber ajuda dos vizinhos ao se mudar.",
    command:
      "No modelo de Dahlgren e Whitehead, esses fatores pertencem, respectivamente, às camadas de:",
    options: {
      a: "características individuais; estilo de vida; macrodeterminantes.",
      b: "condições de vida e trabalho; condições de vida e trabalho; redes sociais e comunitárias.",
      c: "estilo de vida; macrodeterminantes; características individuais.",
      d: "redes sociais; características individuais; estilo de vida.",
    },
    answer: "b",
    explanation:
      "Emprego e acesso à água são condições de vida e trabalho; o apoio dos vizinhos é rede social e comunitária. As características individuais são idade, sexo e genética; o estilo de vida são comportamentos; os macrodeterminantes são condições econômicas, culturais e ambientais da sociedade.",
    provenance: [D.bussModelo],
  },
  {
    ...obj,
    id: "iescg-dss-o05",
    topic: "CNDSS",
    difficulty: 3,
    stem: "Para o portfólio, a turma precisa citar a origem da definição brasileira de determinantes sociais da saúde.",
    command: "É correto afirmar que a CNDSS:",
    options: {
      a: "foi criada pela Lei 8.080, em 1990, como órgão permanente.",
      b: "é o conselho municipal de saúde de cada cidade.",
      c: "foi criada em 2006, por decreto presidencial, e define os DSS como fatores sociais, econômicos, culturais, étnico-raciais, psicológicos e comportamentais que influenciam a saúde.",
      d: "é uma comissão da OMS que só define DSS para países europeus.",
    },
    answer: "c",
    explanation:
      "A Comissão Nacional sobre os Determinantes Sociais da Saúde foi criada por decreto presidencial em 13/03/2006, com mandato de dois anos, e é dela a definição citada. Não veio da Lei 8.080 (a), não é conselho municipal (b) nem comissão europeia da OMS (d).",
    provenance: [D.bussDss],
  },
  {
    ...obj,
    id: "iescg-dss-o06",
    topic: "Equidade",
    difficulty: 3,
    stem: "Na reunião de equipe, decide-se reservar horários de visita domiciliar para famílias com crianças desnutridas e sem saneamento, antes das famílias sem risco.",
    command: "A decisão aplica principalmente:",
    options: {
      a: "a equidade, porque dá mais atenção a quem tem maior necessidade, reconhecendo os determinantes sociais.",
      b: "a igualdade, porque todas as famílias recebem o mesmo número de visitas.",
      c: "a hierarquização, porque encaminha as famílias ao hospital.",
      d: "a regionalização, porque organiza serviços entre municípios.",
    },
    answer: "a",
    explanation:
      "Dar mais a quem precisa mais, reconhecendo condições de vida desiguais, é equidade, como o Ministério a descreve. Não há o mesmo número de visitas (b), nem encaminhamento ao hospital (c) ou organização entre municípios (d).",
    provenance: [D.msEquidade, D.d7508],
  },
  {
    ...obj,
    id: "iescg-dss-o07",
    topic: "População em situação de rua",
    difficulty: 3,
    stem: "Um homem em situação de rua chega à UBS com tosse e febre, sem documentos e sem comprovante de endereço.",
    command: "À luz do Decreto 7.053/2009 e dos princípios do SUS, a conduta correta é:",
    options: {
      a: "recusar o atendimento até que ele apresente comprovante de residência.",
      b: "encaminhá-lo direto ao hospital, porque a UBS não atende quem não mora no território.",
      c: "atender e garantir acesso simplificado, articulando a equipe de consultório na rua e a assistência social se necessário.",
      d: "atendê-lo só se houver vaga sobrando no fim do dia.",
    },
    answer: "c",
    explanation:
      "A política garante acesso amplo, simplificado e seguro aos serviços, com atendimento humanizado e universalizado; a APS tem equipes de consultório na rua. Exigir documentos (a), mandar ao hospital sem avaliação (b) ou tratar como resto de agenda (d) criam barreiras que a política manda remover.",
    provenance: [D.dRua, D.msEsf],
  },
  {
    ...obj,
    id: "iescg-dss-o08",
    topic: "Determinantes e intervenção",
    difficulty: 4,
    stem: "Num bairro com alta mortalidade cardiovascular, um gestor propõe apenas palestras sobre dieta e exercício. Um estudante argumenta que isso é insuficiente.",
    command: "O melhor argumento, com base em Buss e Pellegrini Filho, é:",
    options: {
      a: "Palestras são inúteis e devem ser abolidas.",
      b: "Basta aumentar o número de consultas médicas no bairro.",
      c: "Doença cardiovascular é só genética; nenhuma intervenção funciona.",
      d: "As diferenças de mortalidade entre classes persistem mesmo controlando fumo, dieta e sedentarismo; por isso é preciso agir também sobre condições de vida e trabalho e macrodeterminantes.",
    },
    answer: "d",
    explanation:
      "Os autores mostram que as diferenças por classe persistem após controlar fatores individuais, o que exige intervenções em níveis intermediário e macro, além do micro. Educação em saúde não é inútil (a); genética não explica tudo (c); mais consultas não alteram os determinantes (b).",
    provenance: [D.bussNiveis, D.bussModelo],
  },
  {
    ...obj,
    id: "iescg-dss-o09",
    topic: "Equidade na lei",
    difficulty: 4,
    stem: "Considere as afirmações:",
    statements: [
      "A equidade está expressa no art. 7º da Lei 8.080 como princípio do SUS.",
      "O Decreto 7.508 menciona a equidade no acesso às ações e serviços.",
      "O Ministério da Saúde liga a equidade ao reconhecimento dos determinantes sociais.",
      "Equidade e igualdade são sinônimos na legislação do SUS.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e IV, apenas.",
      b: "I, II e III, apenas.",
      c: "III e IV, apenas.",
      d: "II e III, apenas.",
    },
    answer: "d",
    explanation:
      "II (Decreto 7.508, art. 13, I) e III (página de equidade do Ministério) estão corretas. I está errada: o art. 7º fala em igualdade, não em equidade. IV está errada: igualdade (sem privilégios) e equidade (mais a quem precisa) não são sinônimos.",
    provenance: [D.d7508, D.msEquidade],
  },
  {
    ...obj,
    id: "iescg-dss-o10",
    topic: "Caso integrado",
    difficulty: 5,
    stem: "No cadastro do território, a equipe percebe que a mortalidade infantil é três vezes maior numa microárea de ocupação recente, sem saneamento, onde moram sobretudo famílias negras, muitas chefiadas por mulheres com trabalho informal. O campo raça/cor está em branco em metade dos cadastros.",
    command: "Qual plano é mais coerente com os conceitos estudados?",
    options: {
      a: "Tratar a diferença como natural e manter a agenda como está, para garantir igualdade entre as microáreas.",
      b: "Preencher o campo raça/cor pela aparência das pessoas, para ganhar tempo, e fazer palestras sobre higiene.",
      c: "Priorizar a microárea (equidade), completar o campo raça/cor por autodeclaração para tornar a iniquidade visível, e articular saneamento e assistência social para agir sobre condições de vida e trabalho.",
      d: "Encaminhar todas as crianças da microárea ao hospital de referência.",
    },
    answer: "c",
    explanation:
      "A diferença é evitável e injusta (iniquidade), exige priorização (equidade), dados por raça/cor coletados por autodeclaração (como manda a regra do quesito) e ação intersetorial sobre os determinantes. Manter a agenda igual ignora a iniquidade (a); preencher pela aparência viola a autodeclaração e palestra não muda saneamento (b); hospitalizar não age sobre a causa (d).",
    provenance: [D.bussIniq, D.bussModelo, D.msEquidade, D.msVulneraveis],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-dss-d01",
    topic: "Determinantes e equidade",
    difficulty: 3,
    stem: "Numa roda com agentes comunitários, uma ACS pergunta: “se o SUS é para todos, por que existem políticas só para alguns grupos?”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique o que são determinantes sociais da saúde e cite o modelo de Dahlgren e Whitehead.",
        expected: [
          "Fatores sociais, econômicos, culturais, étnico-raciais, psicológicos e comportamentais que influenciam a saúde (CNDSS).",
          "Camadas: indivíduo; estilo de vida; redes sociais e comunitárias; condições de vida e trabalho; macrodeterminantes.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Diferencie desigualdade e iniquidade e explique como a equidade justifica políticas específicas.",
        expected: [
          "Desigualdade é diferença; iniquidade é a desigualdade evitável, injusta e desnecessária.",
          "Equidade: dar mais a quem precisa mais, reconhecendo os determinantes sociais.",
          "As políticas específicas são estratégias dentro do SUS universal para remover barreiras.",
        ],
      },
    ],
    provenance: [D.bussDss, D.bussModelo, D.bussIniq, D.msEquidade],
  },
  {
    ...disc,
    id: "iescg-dss-d02",
    topic: "População em situação de rua",
    difficulty: 4,
    stem: "Na visita de campo, a turma acompanha a equipe de consultório na rua. Um homem que dorme sob um viaduto há dois anos recusa ir à UBS porque “lá pedem documento e olham torto”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Caracterize a população em situação de rua segundo o Decreto 7.053/2009 e explique por que é um grupo de grande vulnerabilidade.",
        expected: [
          "Grupo heterogêneo com pobreza extrema, vínculos familiares interrompidos ou fragilizados e sem moradia convencional regular.",
          "Usa ruas e áreas degradadas para viver, de forma temporária ou permanente.",
          "Acumula determinantes sociais adversos (renda, moradia, redes de apoio).",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Proponha condutas da equipe que respeitem os princípios da política e do SUS.",
        expected: [
          "Garantir acesso amplo, simplificado e seguro, sem exigir documento como condição.",
          "Atendimento humanizado e universalizado; combater a barreira atitudinal (“olhar torto”).",
          "Articular consultório na rua, UBS e assistência social (intersetorialidade).",
        ],
      },
    ],
    provenance: [D.dRua, D.msVulneraveis, D.msEsf],
  },
];

export const iescgDssObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgDssDiscursivas: DiscursiveQuestion[] = discursivas;
