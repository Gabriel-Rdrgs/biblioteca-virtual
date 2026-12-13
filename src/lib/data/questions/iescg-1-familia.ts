import type { DiscursiveQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { FAM_SRC as F } from "@/lib/data/topicos/aulas/sus-aps-abordagem-familiar-comunitaria";

/**
 * Questões da aula de abordagem familiar e comunitária (IESCG I): 10
 * objetivas e 2 discursivas, na escala de 5 níveis pela rubrica A–E. Tudo
 * pendente de revisão.
 */

const obj = {
  kind: "objetiva",
  areaId: "sus-aps",
  axisId: "abordagem-familiar-comunitaria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const disc = {
  kind: "discursiva",
  areaId: "sus-aps",
  axisId: "abordagem-familiar-comunitaria",
  points: 1,
  reviewStatus: "pendente",
} as const;

const objetivas: ObjectiveQuestion[] = [
  {
    ...obj,
    id: "iescg-fam-o01",
    topic: "Genograma",
    difficulty: 1,
    stem: "A preceptora pede que a turma faça o genograma de uma família do território.",
    command: "O genograma é:",
    options: {
      a: "a lista de medicamentos da família.",
      b: "o mapa das ruas do território.",
      c: "o cartão de vacinas da criança.",
      d: "a representação gráfica da família, com símbolos padronizados, em pelo menos três gerações.",
    },
    answer: "d",
    explanation:
      "O genograma representa graficamente a família, sua estrutura e suas relações, em pelo menos três gerações. As demais opções descrevem outros registros.",
    provenance: [F.genDef],
  },
  {
    ...obj,
    id: "iescg-fam-o02",
    topic: "Símbolos",
    difficulty: 2,
    stem: "No genograma de uma família, aparece um quadrado com um X dentro.",
    command: "Esse símbolo indica:",
    options: {
      a: "um homem falecido.",
      b: "uma mulher grávida.",
      c: "uma criança adotada.",
      d: "um membro que mora em outra cidade.",
    },
    answer: "a",
    explanation:
      "No genograma, o quadrado representa o homem, e o X marca o falecimento, anotando-se a idade e a causa da morte. A mulher é representada por círculo.",
    provenance: [F.genSimbolos],
  },
  {
    ...obj,
    id: "iescg-fam-o03",
    topic: "Linhas do ecomapa",
    difficulty: 3,
    stem: "No ecomapa, a família está ligada à igreja por uma linha contínua e à UBS por uma linha pontilhada.",
    command: "A leitura correta é:",
    options: {
      a: "a família está em conflito com a UBS.",
      b: "a ligação com a igreja é forte, e a ligação com a UBS é frágil.",
      c: "a família não frequenta a igreja.",
      d: "a UBS envia recursos à família.",
    },
    answer: "b",
    explanation:
      "Linha contínua indica ligação forte; pontilhada, ligação frágil. Conflito (a) se desenha com linha tortuosa, e fluxo de recursos (d), com seta.",
    provenance: [F.genDef],
  },
  {
    ...obj,
    id: "iescg-fam-o04",
    topic: "Escolha da ferramenta",
    difficulty: 3,
    stem: "A equipe quer saber com que apoios fora de casa uma família pode contar: escola, igreja, vizinhos, assistência social.",
    command: "A ferramenta mais indicada é:",
    options: {
      a: "o genograma.",
      b: "o cartão de vacinas.",
      c: "o ecomapa.",
      d: "o prontuário da UBS.",
    },
    answer: "c",
    explanation:
      "O ecomapa mostra as relações da família com a comunidade e ajuda a avaliar redes e apoios sociais. O genograma (a) mostra a família por dentro, em gerações.",
    provenance: [F.genDef],
  },
  {
    ...obj,
    id: "iescg-fam-o05",
    topic: "Escolha da ferramenta",
    difficulty: 3,
    stem: "O médico quer ver quem compõe a família em três gerações, quem mora junto, quem morreu e de quê, e onde há conflito entre os membros.",
    command: "A ferramenta mais indicada é:",
    options: {
      a: "o genograma.",
      b: "o ecomapa.",
      c: "o mapa do território.",
      d: "a ficha de cadastro do domicílio.",
    },
    answer: "a",
    explanation:
      "Estrutura em gerações, domicílio, falecimentos com causa e relações internas são o que o genograma mostra. O ecomapa (b) olha para fora da família.",
    provenance: [F.genDef, F.genSimbolos],
  },
  {
    ...obj,
    id: "iescg-fam-o06",
    topic: "Consentimento",
    difficulty: 3,
    stem: "A equipe decide que um paciente acamado será acompanhado em casa, mas a família diz que não concorda e que ninguém pode cuidar dele.",
    command: "Pelo Caderno de Atenção Domiciliar:",
    options: {
      a: "a equipe deve impor a atenção domiciliar, porque é melhor para o paciente.",
      b: "a primeira condição da atenção domiciliar é o consentimento da família e a existência de um cuidador; o cuidado não pode ser imposto.",
      c: "o consentimento só é exigido em internação hospitalar.",
      d: "o cuidador precisa ser técnico de enfermagem contratado pela família.",
    },
    answer: "b",
    explanation:
      "O caderno afirma que a assistência domiciliar não pode ser imposta e exige consentimento e cuidador, com termo assinado. O cuidador não precisa ter formação técnica (d).",
    provenance: [F.cadConsent],
  },
  {
    ...obj,
    id: "iescg-fam-o07",
    topic: "Cuidador",
    difficulty: 2,
    stem: "A vizinha de uma idosa que mora sozinha se oferece para cuidar dela todos os dias.",
    command: "Segundo o Caderno de Atenção Domiciliar, a vizinha:",
    options: {
      a: "não pode ser cuidadora, porque não é da família.",
      b: "só pode cuidar se tiver curso técnico.",
      c: "pode ser a cuidadora: o cuidador pode ser ou não da família, não precisa de formação técnica e é orientado pela equipe.",
      d: "passa a ser responsável legal pelos remédios injetáveis.",
    },
    answer: "c",
    explanation:
      "O cuidador presta cuidados contínuos, pode ser ou não familiar e não tem formação técnica; a equipe o orienta. Medicação por via parenteral não está entre as tarefas do cuidador (d).",
    provenance: [F.cadConsent],
  },
  {
    ...obj,
    id: "iescg-fam-o08",
    topic: "Leitura de ecomapa",
    difficulty: 4,
    stem: "O ecomapa de uma família mostra: linha tortuosa com a escola do filho, seta da igreja para a família, linha pontilhada com a UBS e nenhuma ligação com o Cras.",
    command: "A interpretação mais adequada é:",
    options: {
      a: "a família está bem apoiada em todos os serviços.",
      b: "a família recebe recursos da escola e tem conflito com a igreja.",
      c: "o ecomapa é permanente e não precisa ser refeito.",
      d: "há conflito com a escola, a igreja oferece recursos, o vínculo com a UBS é frágil e falta ligação com a assistência social; a equipe pode reforçar esses vínculos.",
    },
    answer: "d",
    explanation:
      "Tortuosa indica estresse ou conflito; seta, fluxo de recursos; pontilhada, ligação frágil; ausência de linha, falta de conexão. Família com poucas conexões pede mais investimento da equipe. O ecomapa retrata um momento e muda (c).",
    provenance: [F.genDef, F.genUso],
  },
  {
    ...obj,
    id: "iescg-fam-o09",
    topic: "Ação comunitária",
    difficulty: 4,
    stem: "Depois de um levantamento no território, a equipe e os ACS fazem uma reunião na associação de moradores para mostrar os resultados e planejar ações junto com a comunidade.",
    command: "Essa ação corresponde, na Lei 11.350, a:",
    options: {
      a: "atividades compartilhadas com a equipe: dar à comunidade conhecimento dos levantamentos e participar dos planos sobre os determinantes.",
      b: "atividade exclusiva do médico.",
      c: "atividade proibida, porque os dados são sigilosos.",
      d: "atividade técnica que exige curso técnico do ACS.",
    },
    answer: "a",
    explanation:
      "O art. 3º, § 5º, III e IV, prevê, como atividades compartilhadas, ações para que a comunidade conheça os levantamentos da equipe e a participação em planos sobre os determinantes. O curso técnico (d) só é exigido para os procedimentos do § 4º.",
    provenance: [F.leiCompart],
  },
  {
    ...obj,
    id: "iescg-fam-o10",
    topic: "Plano para uma família",
    difficulty: 5,
    stem: "Um homem de 70 anos, acamado após AVC, é cuidado só pela filha, que está exausta. Ela não fala com o irmão, que mora perto. A família não tem contato com nenhum serviço além da UBS.",
    command: "O plano mais coerente com a abordagem familiar e comunitária é:",
    options: {
      a: "fazer só a prescrição médica, porque a questão familiar não é da equipe.",
      b: "usar o genograma para ver quem pode dividir o cuidado e onde está o conflito, o ecomapa para buscar apoios na comunidade, pactuar o cuidado com a família em reunião e apoiar a cuidadora, por exemplo com grupo de cuidadores.",
      c: "obrigar o irmão a cuidar do pai, por ordem da equipe.",
      d: "indicar a internação hospitalar definitiva para aliviar a filha.",
    },
    answer: "b",
    explanation:
      "Conflitos e apoios familiares interferem na saúde; o genograma mostra a estrutura e os conflitos, o ecomapa os apoios externos; o caderno manda pactuar com a família, sem imposição, e apoiar o cuidador sobrecarregado. Ignorar a família (a), impor (c) ou internar sem indicação clínica (d) contrariam essas orientações.",
    provenance: [F.genDef, F.cadConsent, F.cadPacto, F.cadRedes],
  },
];

const discursivas: DiscursiveQuestion[] = [
  {
    ...disc,
    id: "iescg-fam-d01",
    topic: "Genograma e ecomapa",
    difficulty: 3,
    stem: "Para o portfólio, explique o genograma e o ecomapa.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Defina cada um e diga como se desenham.",
        expected: [
          "Genograma: família em pelo menos três gerações; quadrado homem, círculo mulher, X falecido, linha do casal, linha em volta do domicílio.",
          "Ecomapa: família no centro e comunidade em volta; contínua forte, pontilhada frágil, tortuosa conflito, seta recursos.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Diga que pergunta clínica cada um ajuda a responder.",
        expected: [
          "Genograma: estrutura, relações e doenças na família.",
          "Ecomapa: apoios disponíveis e vínculos com serviços e comunidade.",
        ],
      },
    ],
    provenance: [F.genDef, F.genSimbolos],
  },
  {
    ...disc,
    id: "iescg-fam-d02",
    topic: "Família e comunidade no cuidado",
    difficulty: 4,
    stem: "Uma senhora com demência vive com o marido idoso, que é o único cuidador. O casal tem poucas relações no bairro.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt: "Explique como a equipe deve trabalhar com o cuidador e a família.",
        expected: [
          "Consentimento e pactuação em reuniões periódicas; cuidado não imposto.",
          "Orientar e apoiar o cuidador, que tende à sobrecarga (grupo de cuidadores, ouvir queixas, pensar substituição).",
          "Usar o genograma para achar outros familiares.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt: "Proponha ações comunitárias.",
        expected: [
          "Ecomapa para mapear apoios.",
          "Parcerias com igreja, associação e voluntários (redes de solidariedade).",
          "ACS e equipe aproximando o casal de serviços como o Cras.",
        ],
      },
    ],
    provenance: [F.cadConsent, F.cadPacto, F.cadRedes, F.leiTipicas],
  },
];

export const iescgFamiliaObjetivas: ObjectiveQuestion[] = objetivas;
export const iescgFamiliaDiscursivas: DiscursiveQuestion[] = discursivas;
