import type { ObjectiveQuestion } from "@/lib/domain/exam-types";
import { HISTORIA_SRC as H } from "@/lib/data/topicos/aulas/sus-aps-historia-politicas-saude";

/**
 * Objetivas de IESCG I, no estilo da N1: situação de UBS, de território ou de
 * gestão, quatro opções plausíveis e um comentário que diz por que a certa é
 * certa e por que cada outra está errada. A fonte é o dispositivo da norma
 * (`locator`), lido no texto oficial. Evitam cobrar classificação de manual
 * que a lei não faz. Tudo pendente de revisão.
 *
 * Um bloco por eixo, na ordem dos módulos: 10 objetivas por eixo, com
 * dificuldade 1:3, 2:4 e 3:3.
 */

const obj = (axisId: string) =>
  ({
    kind: "objetiva",
    areaId: "sus-aps",
    axisId,
    points: 1,
    reviewStatus: "pendente",
  }) as const;

// --------------------------------------------- História das políticas (T1)
const hist = obj("historia-politicas-saude");

const historia: ObjectiveQuestion[] = [
  // dificuldade 1
  {
    ...hist,
    id: "iescg-hist-o01",
    topic: "Lei Eloy Chaves",
    difficulty: 1,
    stem: "Na aula de IESCG, a preceptora pede que a turma identifique a norma de 1923 apontada como marco inicial da assistência médica previdenciária no Brasil.",
    command: "O que o Decreto nº 4.682/1923 (Lei Eloy Chaves) criou?",
    options: {
      a: "Um instituto nacional único, que reunia todos os trabalhadores urbanos.",
      b: "O Ministério da Saúde, separado do Ministério da Educação.",
      c: "Uma caixa de aposentadoria e pensões em cada empresa de estrada de ferro.",
      d: "Um sistema público de saúde gratuito para toda a população.",
    },
    answer: "c",
    explanation:
      "O art. 1º criou uma caixa em cada empresa ferroviária, para os empregados dela. Um instituto nacional único (a) só veio com o INPS, em 1966; o Ministério da Saúde (b) é de 1953; e um sistema público e universal (d) só nasce com a Constituição de 1988.",
    provenance: [H.eloyArt1, H.dl72, H.l1920],
  },
  {
    ...hist,
    id: "iescg-hist-o02",
    topic: "Constituição de 1988",
    difficulty: 1,
    stem: "Um usuário pergunta ao estudante, na recepção da UBS, por que pode ser atendido mesmo sem nunca ter trabalhado com carteira assinada.",
    command: "Qual dispositivo da Constituição responde melhor à pergunta?",
    options: {
      a: "O art. 196, que faz da saúde direito de todos e dever do Estado, com acesso universal e igualitário.",
      b: "O art. 199, que declara a assistência à saúde livre à iniciativa privada.",
      c: "O art. 194, que inclui a previdência na seguridade social e exige contribuição para o atendimento.",
      d: "O art. 198, § 1º, que condiciona o atendimento à contribuição para a seguridade social.",
    },
    answer: "a",
    explanation:
      "O art. 196 desliga o direito à saúde da contribuição: é direito de todos, com acesso universal e igualitário. O art. 199 (b) trata da participação privada; o art. 194 (c) define a seguridade, mas não exige contribuição para a saúde; e o art. 198, § 1º (d) fala do financiamento do sistema, não de condição para o usuário.",
    provenance: [H.cf196, H.cf194, H.cf198p1, H.cf199],
  },
  {
    ...hist,
    id: "iescg-hist-o03",
    topic: "Extinção do INAMPS",
    difficulty: 1,
    stem: "Ao organizar a linha do tempo para o portfólio, um estudante precisa datar o fim do INAMPS.",
    command: "Por qual norma e em que ano o INAMPS foi extinto?",
    options: {
      a: "Pela Constituição Federal, em 1988.",
      b: "Pela Lei 8.080, em 1990.",
      c: "Pelo Decreto 94.657, em 1987.",
      d: "Pela Lei 8.689, em 1993.",
    },
    answer: "d",
    explanation:
      "A Lei 8.689, de 27/07/1993, extinguiu o INAMPS e passou suas funções às três esferas do SUS. A Constituição (a) criou o sistema único, mas não extinguiu o instituto; a Lei 8.080 (b) organizou o SUS; e o Decreto 94.657 (c) criou o SUDS. Antes da extinção, em 1990, o INAMPS foi vinculado ao Ministério da Saúde.",
    provenance: [H.l8689, H.d99060, H.suds],
  },
  // dificuldade 2
  {
    ...hist,
    id: "iescg-hist-o04",
    topic: "Assistência antes de 1988",
    difficulty: 2,
    stem: "Na visita domiciliar, um senhor de 70 anos conta que, em 1980, era atendido pelo INAMPS porque trabalhava numa fábrica com carteira assinada. A irmã dele, que fazia faxinas sem registro, ia a um hospital mantido por caridade.",
    command: "Qual característica do modelo da época explica a diferença entre os dois?",
    options: {
      a: "O INAMPS atendia apenas quem morava em capitais, e a irmã vivia no interior.",
      b: "A assistência médica previdenciária era, em regra, do segurado e de seus dependentes; quem não contribuía dependia de outras portas, como a filantropia.",
      c: "O Ministério da Saúde era o responsável pela assistência individual, mas só a prestava a idosos.",
      d: "A Constituição então vigente garantia saúde universal, mas o INAMPS descumpria a regra.",
    },
    answer: "b",
    explanation:
      "Pela Lei 6.439/1977, o INAMPS prestava assistência sobretudo a segurados e dependentes; sem vínculo nem renda, restavam a filantropia e as ações do Estado. Não havia regra de capitais (a). Em 1975 a assistência individual era da Previdência, não do Ministério da Saúde (c). A saúde universal só entrou na Constituição em 1988 (d).",
    provenance: [H.l6439Inamps, H.l6229, H.carvFilantropia, H.cf196],
  },
  {
    ...hist,
    id: "iescg-hist-o05",
    topic: "Sistema Nacional de Saúde (1975)",
    difficulty: 2,
    stem: "Um texto de jornal de 1976 diz que “o Ministério da Saúde vai ampliar as consultas médicas para os trabalhadores”. O professor pede que a turma avalie a frase à luz da Lei 6.229/1975.",
    command: "Segundo a lei, como estava dividido o trabalho?",
    options: {
      a: "O Ministério da Saúde prestava todas as consultas, e a Previdência cuidava só das aposentadorias.",
      b: "Estados e municípios eram os únicos responsáveis pela assistência, sem papel federal.",
      c: "Não havia divisão: os dois ministérios tinham as mesmas atribuições.",
      d: "A Saúde cuidava da política nacional e das ações de interesse coletivo; a Previdência, do atendimento médico-assistencial individualizado.",
    },
    answer: "d",
    explanation:
      "O art. 1º da Lei 6.229 deu ao Ministério da Saúde a política nacional e as ações coletivas, e à Previdência e Assistência Social o atendimento individualizado. Por isso a frase do jornal está errada. As outras opções contrariam essa divisão (a, c) ou ignoram o papel federal (b).",
    provenance: [H.l6229],
  },
  {
    ...hist,
    id: "iescg-hist-o06",
    topic: "Custeio dos institutos (1935)",
    difficulty: 2,
    stem: "Para o seminário sobre financiamento, o grupo precisa explicar quem pagava os institutos e caixas de aposentadoria e pensões em 1935.",
    command: "Segundo a Lei 159/1935, a contribuição era:",
    options: {
      a: "igual e obrigatória para empregados, empregadores e União.",
      b: "paga só pela União, com recursos de impostos.",
      c: "voluntária para o empregado e obrigatória para o empregador.",
      d: "paga só pelos empregados, sem participação do empregador.",
    },
    answer: "a",
    explanation:
      "O art. 1º da Lei 159 fixou contribuição igual e obrigatória de empregados, empregadores e União; o empregado pagava de 3% a 8% do salário (art. 2º), e o empregador, quota igual (art. 3º). Não era só da União (b), não era voluntária (c) e não excluía o empregador (d).",
    provenance: [H.l159Art1, H.l159Art2, H.l159Art3],
  },
  {
    ...hist,
    id: "iescg-hist-o07",
    topic: "SUDS",
    difficulty: 2,
    stem: "Em 1987, um secretário estadual de saúde comemora a adesão ao SUDS. O professor pergunta à turma o que o programa trazia de novo.",
    command: "Qual alternativa descreve o SUDS?",
    options: {
      a: "Foi o sistema criado pela Constituição de 1988, com direção única em cada esfera.",
      b: "Foi a unificação dos institutos de aposentadoria no INPS.",
      c: "Foi um programa federal para consolidar as ações integradas de saúde, unificando e descentralizando serviços nos estados.",
      d: "Foi a lei que criou os conselhos e as conferências de saúde.",
    },
    answer: "c",
    explanation:
      "O Decreto 94.657/1987 criou o SUDS para consolidar e aprimorar as ações integradas de saúde, com instruções conjuntas da Saúde e da Previdência; unificar e descentralizar são as palavras do nome. O sistema da Constituição é o SUS (a); a unificação dos institutos é o INPS de 1966 (b); conselhos e conferências vêm da Lei 8.142/1990 (d).",
    provenance: [H.suds, H.carvAis, H.dl72, H.l8142],
  },
  // dificuldade 3
  {
    ...hist,
    id: "iescg-hist-o08",
    topic: "Cronologia",
    difficulty: 3,
    stem: "Um estudante montou quatro afirmações para o portfólio:",
    statements: [
      "O INPS, criado em 1966, unificou os institutos de aposentadoria e pensões.",
      "O INAMPS foi criado em 1977, dentro do SINPAS, para a assistência médica.",
      "A Lei 8.080 extinguiu o INAMPS em 1990.",
      "Em março de 1990, o INAMPS passou a se vincular ao Ministério da Saúde.",
    ],
    command: "Estão corretas:",
    options: {
      a: "I e III, apenas.",
      b: "I, II e IV, apenas.",
      c: "II e III, apenas.",
      d: "I, II, III e IV.",
    },
    answer: "b",
    explanation:
      "I está certa (Decreto-Lei 72/1966); II está certa (Lei 6.439/1977); IV está certa (Decreto 99.060/1990). III está errada: a Lei 8.080 organizou o SUS, mas a extinção do INAMPS veio com a Lei 8.689, em 1993. Por isso as opções com III (a, c, d) caem.",
    provenance: [H.dl72, H.l6439Sinpas, H.d99060, H.l8689],
  },
  {
    ...hist,
    id: "iescg-hist-o09",
    topic: "Participação privada",
    difficulty: 3,
    stem: "O município não tem leitos de internação suficientes e estuda contratar leitos de um hospital privado. Há duas propostas: uma de hospital filantrópico e outra de hospital com fins lucrativos, em condições equivalentes.",
    command: "À luz da Constituição, a decisão mais adequada é:",
    options: {
      a: "Não contratar nenhum dos dois, porque o SUS proíbe a participação privada.",
      b: "Contratar o hospital com fins lucrativos, porque a lei manda escolher o menor preço sem outro critério.",
      c: "Fazer uma subvenção pública ao hospital com fins lucrativos, em vez de contrato.",
      d: "Contratar de forma complementar, por contrato ou convênio, com preferência ao hospital filantrópico.",
    },
    answer: "d",
    explanation:
      "O art. 199, § 1º, admite a participação privada complementar, por contrato de direito público ou convênio, com preferência às entidades filantrópicas e sem fins lucrativos. O SUS não proíbe o privado (a); a preferência às filantrópicas é da própria Constituição (b); e o § 2º do mesmo artigo veda destinar recursos públicos a auxílios ou subvenções a instituições privadas com fins lucrativos (c).",
    provenance: [H.cf199],
  },
  {
    ...hist,
    id: "iescg-hist-o10",
    topic: "EC 140/2026",
    difficulty: 3,
    stem: "Em dezembro de 2026, um prefeito propõe terceirizar todos os agentes comunitários de saúde do município para cortar custos, sem emergência de saúde pública declarada.",
    command: "Diante do texto atual da Constituição, a proposta:",
    options: {
      a: "é vedada, porque a Constituição proíbe a contratação temporária ou terceirizada desses agentes, salvo em emergência de saúde pública.",
      b: "é permitida, porque a Constituição não trata do vínculo dos agentes comunitários.",
      c: "é permitida, desde que o conselho municipal de saúde aprove.",
      d: "é vedada só para os agentes de combate às endemias, não para os agentes comunitários.",
    },
    answer: "a",
    explanation:
      "A EC 140/2026 acrescentou ao art. 198 o inciso IV (atuação obrigatória e permanente de ACS e ACE) e o § 4º-A, que veda a contratação temporária ou terceirizada desses agentes, salvo emergência em saúde pública. A Constituição agora trata do vínculo (b); a aprovação do conselho não afasta a vedação (c); e a regra vale para os dois tipos de agente (d).",
    provenance: [H.ec140],
  },
];

export const iescgObjetivas: ObjectiveQuestion[] = [...historia];
