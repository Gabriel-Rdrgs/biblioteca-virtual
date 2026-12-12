import type { DiscursiveQuestion } from "@/lib/domain/exam-types";
import { HISTORIA_SRC as H } from "@/lib/data/topicos/aulas/sus-aps-historia-politicas-saude";

/**
 * Discursivas de IESCG I, contextualizadas como na N1: um caso de UBS, de
 * território ou de gestão, itens com pontos e o esperado ideia por ideia
 * (é o que o corretor procura). Duas por eixo; três nos eixos centrais (SUS,
 * PNAB, ESF e ACS). Tudo pendente de revisão.
 */

const disc = (axisId: string) =>
  ({
    kind: "discursiva",
    areaId: "sus-aps",
    axisId,
    points: 1,
    reviewStatus: "pendente",
  }) as const;

// --------------------------------------------- História das políticas (T1)
const hist = disc("historia-politicas-saude");

const historia: DiscursiveQuestion[] = [
  {
    ...hist,
    id: "iescg-hist-d01",
    topic: "Antes e depois de 1988",
    difficulty: 2,
    stem: "Numa roda de conversa na UBS, uma usuária de 68 anos diz: “Antigamente, quem não tinha carteira assinada não tinha médico. Hoje eu sou atendida aqui sem pagar nada”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Explique o modelo de assistência que a usuária descreve como “antigamente”: quem tinha direito, quem pagava e quem prestava o serviço.",
        expected: [
          "Modelo previdenciário: a assistência médica individual era benefício de quem contribuía (segurado) e dos dependentes.",
          "Custeio por contribuições (desde as caixas de 1923 e os institutos, com empregado, empregador e União).",
          "A partir de 1977, o INAMPS (SINPAS) prestava a assistência, em serviços próprios e contratados.",
          "Quem não contribuía dependia da filantropia; o Ministério da Saúde cuidava das ações coletivas.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique o que mudou com a Constituição de 1988 e com as leis de 1990, citando os dispositivos.",
        expected: [
          "Art. 196: saúde é direito de todos e dever do Estado, com acesso universal e igualitário.",
          "Art. 198: sistema único, em rede regionalizada e hierarquizada, com descentralização, atendimento integral e participação da comunidade.",
          "Financiamento por recursos públicos da seguridade e dos três entes (art. 198, § 1º), não pela contribuição do usuário.",
          "Lei 8.080 (direito fundamental, SUS público, privado complementar) e Lei 8.142 (conferências e conselhos).",
        ],
      },
    ],
    provenance: [
      H.eloyArt9,
      H.l159Art1,
      H.l6439Inamps,
      H.carvFilantropia,
      H.cf196,
      H.cf198,
      H.cf198p1,
      H.l8080Art2,
      H.l8142,
    ],
  },
  {
    ...hist,
    id: "iescg-hist-d02",
    topic: "Do INAMPS ao SUS",
    difficulty: 3,
    stem: "Um gestor afirma, num debate, que “o SUS foi criado de uma vez, em 1988, e no dia seguinte o INAMPS acabou”.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Corrija a afirmação, contando a trajetória do INAMPS da criação à extinção, com as normas e as datas.",
        expected: [
          "Criado pela Lei 6.439/1977, no SINPAS, para a assistência médica previdenciária.",
          "Anos 1980: AIS e, em 1987, o SUDS (Decreto 94.657) aproximam INAMPS e serviços de estados e municípios.",
          "Março de 1990: o Decreto 99.060 vincula o INAMPS ao Ministério da Saúde.",
          "Julho de 1993: a Lei 8.689 extingue o INAMPS.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique para onde foram as funções do INAMPS e por que isso combina com as diretrizes do SUS.",
        expected: [
          "As funções passaram às instâncias federal, estadual e municipal gestoras do SUS (Lei 8.689, art. 1º, parágrafo único).",
          "Combina com a descentralização com direção única em cada esfera (CF, art. 198, I; Lei 8.080, art. 9º).",
          "Acaba a separação entre saúde coletiva (Ministério da Saúde) e assistência individual (Previdência) da Lei 6.229/1975.",
        ],
      },
    ],
    provenance: [
      H.l6439Sinpas,
      H.carvAis,
      H.suds,
      H.d99060,
      H.l8689,
      H.cf198,
      H.l8080Art9,
      H.l6229,
    ],
  },
];

export const iescgDiscursivas: DiscursiveQuestion[] = [...historia];
