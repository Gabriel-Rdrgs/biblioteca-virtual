import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { PS_SRC as P } from "@/lib/data/topicos/aulas/sus-aps-promocao-da-saude";

/**
 * Questões da aula de promoção da saúde (IESCG I, tema 6): 10 objetivas e 2
 * discursivas, na escala de 5 níveis pela rubrica A–E. Tudo pendente de
 * revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "promocao-da-saude",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "promocao-da-saude",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-ps-o01",
    topic: "Carta de Ottawa",
    difficulty: 1,
    stem: "O texto mais citado sobre promoção da saúde é a Carta de Ottawa.",
    command: "Ela resultou de:",
    options: {
      a: "uma lei brasileira de 1988.",
      b: "a 8ª Conferência Nacional de Saúde, no Brasil.",
      c: "a 1ª Conferência Internacional sobre Promoção da Saúde, em 1986.",
      d: "uma portaria do Ministério da Saúde de 2006.",
    },
    answer: "c",
    explanation:
      "A carta foi lançada pela 1ª Conferência Internacional sobre Promoção da Saúde, reunida em Ottawa em 21 de novembro de 1986. Nenhuma lei (a) ou portaria brasileira (d) criou a carta; a 8ª CNS (b) é do mesmo ano, mas é uma conferência nacional.",
    provenance: [P.ottawa, P.cadLinha],
  },
  {
    ...obj,
    id: "iescg-ps-o02",
    topic: "Conceito",
    difficulty: 2,
    stem: "Um colega define promoção da saúde como “orientar o paciente a seguir a prescrição”.",
    command: "Para a Carta de Ottawa, promoção da saúde é:",
    options: {
      a: "o processo de capacitar as pessoas para aumentar o controle sobre a própria saúde e melhorá-la.",
      b: "o conjunto de vacinas e exames de rastreamento oferecidos pela unidade.",
      c: "a assistência curativa prestada pelos hospitais.",
      d: "a responsabilidade exclusiva do setor saúde sobre os hábitos da população.",
    },
    answer: "a",
    explanation:
      "Ottawa define promoção como o processo de capacitar as pessoas a controlar e melhorar a própria saúde. Vacina e rastreamento (b) são prevenção; a assistência curativa (c) é recuperação; a carta diz que a promoção não é responsabilidade exclusiva do setor saúde (d).",
    provenance: [P.ottawa, P.cadConceito],
  },
  {
    ...obj,
    id: "iescg-ps-o03",
    topic: "Prevenção × promoção",
    difficulty: 3,
    stem: "A UBS distribui um folheto com a frase “Evite o sal!” e a lista de riscos da hipertensão.",
    command: "Pelo quadro comparativo do Ministério da Saúde, essa ação é típica de:",
    options: {
      a: "promoção da saúde, porque fala de alimentação.",
      b: "prevenção de doenças: parte do fator de risco, usa recomendação e trata o sujeito como receptor.",
      c: "reorientação dos serviços, campo da Carta de Ottawa.",
      d: "educação popular em saúde, porque usa linguagem simples.",
    },
    answer: "b",
    explanation:
      "Campanhas e recomendações para mudar hábitos, centradas no fator de risco e num sujeito receptivo, são características da prevenção. Tratar de alimentação não basta para ser promoção (a), que mexe nos determinantes. Não é reorientação dos serviços (c) nem educação popular, que parte do diálogo (d).",
    provenance: [P.cadPrevencao],
  },
  {
    ...obj,
    id: "iescg-ps-o04",
    topic: "Campos de ação",
    difficulty: 3,
    stem: "A Câmara Municipal aprova uma lei que reduz a velocidade máxima nas vias urbanas, depois de discussão com a Secretaria de Saúde.",
    command: "Entre os campos de ação da Carta de Ottawa, essa medida é sobretudo:",
    options: {
      a: "desenvolvimento de habilidades pessoais.",
      b: "reorientação dos serviços de saúde.",
      c: "reforço da ação comunitária.",
      d: "elaboração de políticas públicas saudáveis.",
    },
    answer: "d",
    explanation:
      "Uma lei municipal que protege a saúde é política pública saudável. Habilidades pessoais (a) envolvem o indivíduo; reorientação dos serviços (b) muda o próprio sistema de saúde; ação comunitária (c) é a comunidade organizada agindo.",
    provenance: [P.cadCampos],
  },
  {
    ...obj,
    id: "iescg-ps-o05",
    topic: "PNPS",
    difficulty: 3,
    stem: "Numa prova, aparece a frase “A Política Nacional de Promoção da Saúde foi criada em 2014”.",
    command: "A correção mais adequada é:",
    options: {
      a: "a PNPS foi lançada em 2006 e revisada em 2014, pela Portaria GM/MS 2.446.",
      b: "a PNPS foi criada em 1988, junto com a Constituição.",
      c: "a PNPS foi criada em 1986, na Carta de Ottawa.",
      d: "a frase está correta; a PNPS nunca foi revisada.",
    },
    answer: "a",
    explanation:
      "O Ministério lançou a PNPS em 2006 e a revisou em 2014 (Portaria 2.446, de 11 de novembro). A Constituição (b) cita a promoção no art. 196, mas não cria a política; Ottawa (c) é uma carta internacional.",
    provenance: [P.cadPnps, P.cadLinha],
  },
  {
    ...obj,
    id: "iescg-ps-o06",
    topic: "Princípios e eixos",
    difficulty: 3,
    stem: "O caderno do Ministério separa princípios da promoção da saúde e eixos operacionais da PNPS.",
    command: "Qual dos itens é eixo operacional, e não princípio?",
    options: {
      a: "Equidade.",
      b: "Empoderamento.",
      c: "Territorialização.",
      d: "Autonomia.",
    },
    answer: "c",
    explanation:
      "Territorialização é o primeiro dos nove eixos operacionais. Equidade (a), empoderamento (b) e autonomia (d) estão entre os sete princípios, ao lado de intersetorialidade, participação social, sustentabilidade e integralidade.",
    provenance: [P.cadPnps, P.cadConceito],
  },
  {
    ...obj,
    id: "iescg-ps-o07",
    topic: "Condições para a saúde",
    difficulty: 2,
    stem: "A Carta de Ottawa lista as condições e os recursos fundamentais para a saúde.",
    command: "Qual item NÃO está nessa lista?",
    options: {
      a: "Paz.",
      b: "Acesso a hospital de alta complexidade.",
      c: "Renda.",
      d: "Justiça social.",
    },
    answer: "b",
    explanation:
      "A carta lista paz, habitação, educação, alimentação, renda, ecossistema estável, recursos sustentáveis, justiça social e equidade. Hospital não está entre elas: são condições de vida, anteriores ao serviço.",
    provenance: [P.ottawa],
  },
  {
    ...obj,
    id: "iescg-ps-o08",
    topic: "Intersetorialidade",
    difficulty: 4,
    stem: "A Secretaria de Saúde envia à de Educação cartazes prontos sobre alimentação e pede que as escolas os afixem. O relatório chama a ação de “intersetorial”.",
    command: "À luz do caderno do Ministério, a melhor análise é:",
    options: {
      a: "está correta: basta que dois setores participem.",
      b: "seria intersetorial só se a saúde pagasse os cartazes.",
      c: "intersetorialidade não existe na PNPS; é termo da assistência social.",
      d: "é frágil: intersetorialidade não é soma de ações, mas construção conjunta, com objetivos comuns e relação horizontal.",
    },
    answer: "d",
    explanation:
      "O caderno afirma que ação intersetorial não é juntar o que se faz separado: pressupõe horizontalidade, troca de saberes e objetivos comuns. Dois setores envolvidos (a) não bastam; pagar (b) não define a relação; a intersetorialidade é princípio da promoção e aparece nos eixos da PNPS (c).",
    provenance: [P.cadRedes, P.cadPnps],
  },
  {
    ...obj,
    id: "iescg-ps-o09",
    topic: "Estratégias de Ottawa",
    difficulty: 4,
    stem: "Perto de uma escola, comerciantes querem vender bebida alcoólica até tarde, e os moradores reclamam de violência. A equipe da UBS reúne comerciantes, escola, associação de moradores e guarda municipal para chegar a um acordo.",
    command: "A estratégia da Carta de Ottawa que mais se destaca nessa atuação da equipe é:",
    options: {
      a: "mediar entre interesses diferentes da sociedade em favor da saúde.",
      b: "capacitar, porque a equipe dá aula aos comerciantes.",
      c: "reorientar os serviços, porque a UBS muda de horário.",
      d: "advogar, porque a equipe redige uma lei.",
    },
    answer: "a",
    explanation:
      "Articular grupos com interesses diferentes para buscar a saúde é mediar. Não há aula (b), mudança de horário (c) nem redação de lei (d) no caso; advogar seria defender a saúde junto a quem decide as políticas.",
    provenance: [P.ottawa, P.cadCampos],
  },
  {
    ...obj,
    id: "iescg-ps-o10",
    topic: "Análise de uma ação",
    difficulty: 5,
    stem: "A análise de situação de saúde de um município mostra muitos atropelamentos de crianças perto de escolas. Saúde, educação, trânsito e moradores constroem juntos um plano com travessias seguras e redução de velocidade, e a UBS acompanha os indicadores.",
    command: "A análise mais completa é:",
    options: {
      a: "é prevenção de doenças, porque o foco é um fator de risco individual das crianças.",
      b: "não é promoção da saúde, porque a ação não é liderada pelo setor saúde.",
      c: "atende ao tema de mobilidade segura da PNPS, usa a Asis e a intersetorialidade e age sobre ambientes e políticas, o que caracteriza promoção da saúde.",
      d: "só seria promoção se houvesse campanha com a frase “Atravesse na faixa!”.",
    },
    answer: "c",
    explanation:
      "Mobilidade segura é tema prioritário da PNPS; a Asis orienta a ação; vários setores constroem o plano; mudam-se ambiente e regras de trânsito. São marcas da promoção. O foco não é comportamento individual (a); a promoção não depende de liderança do setor saúde (b); campanha de recomendação (d) é recurso típico da prevenção.",
    provenance: [P.cadPnps, P.cadTerritorio, P.cadRedes, P.cadPrevencao],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-ps-d01",
    topic: "Prevenção e promoção",
    difficulty: 3,
    stem: "Para o portfólio, explique a diferença entre prevenção de doenças e promoção da saúde.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Compare as duas quanto ao marco conceitual, ao foco e ao lugar do sujeito.",
        expected: [
          "Prevenção: história natural da doença; foco na doença e nos fatores de risco; sujeito receptivo.",
          "Promoção: determinantes sociais; foco em mudar condições que geram iniquidade; sujeito participativo e corresponsável.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Dê um exemplo de cada uma na atenção primária.",
        expected: [
          "Prevenção: campanha ou orientação para reduzir um fator de risco (por exemplo, folheto sobre o sal).",
          "Promoção: ação intersetorial sobre o ambiente ou uma política (por exemplo, espaços públicos de lazer, mobilidade segura).",
          "As duas são necessárias e podem conviver.",
        ],
      },
    ],
    provenance: [P.cadPrevencao, P.cadPnps],
  },
  {
    ...disc,
    id: "iescg-ps-d02",
    topic: "Plano de promoção",
    difficulty: 4,
    stem: "O território da sua UBS tem muitas crianças com excesso de peso, poucas praças e cantinas escolares que vendem ultraprocessados.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Relacione o problema a temas prioritários da PNPS e a pelo menos dois campos de ação de Ottawa.",
        expected: [
          "Temas: alimentação adequada e saudável; práticas corporais e atividade física.",
          "Campos: políticas públicas saudáveis (regras para a cantina), ambientes favoráveis (praças), ação comunitária, habilidades pessoais.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Proponha ações e diga que princípios da promoção elas usam.",
        expected: [
          "Conhecer o território (Asis) antes de agir.",
          "Construir com escola, famílias e prefeitura (intersetorialidade, participação social).",
          "Pôr a ação no cuidado da APS, por exemplo pelo Saúde na Escola, sem depender só de campanhas.",
          "Princípios como equidade, empoderamento e autonomia.",
        ],
      },
    ],
    provenance: [P.cadPnps, P.cadCampos, P.cadTerritorio, P.cadAps],
  },
];

export const iescgPromocaoObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgPromocaoDiscursivas: DiscursiveQuestion[] = discursivas;
