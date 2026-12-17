import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { iescgDiscursivas } from "./iescg-1-discursivas";
import { iescgObjetivas } from "./iescg-1-objetivas";
import { iescgPrincipiosDiscursivas, iescgPrincipiosObjetivas } from "./iescg-1-principios";
import { iescgOrganizacaoDiscursivas, iescgOrganizacaoObjetivas } from "./iescg-1-organizacao";
import { iescgApsDiscursivas, iescgApsObjetivas } from "./iescg-1-aps";
import { iescgEsfDiscursivas, iescgEsfObjetivas } from "./iescg-1-esf";
import { iescgDssDiscursivas, iescgDssObjetivas } from "./iescg-1-dss";
import { iescgNegraDiscursivas, iescgNegraObjetivas } from "./iescg-1-negra";
import { iescgIndigenaDiscursivas, iescgIndigenaObjetivas } from "./iescg-1-indigena";
import { iescgCfaDiscursivas, iescgCfaObjetivas } from "./iescg-1-cfa";
import { iescgPcdDiscursivas, iescgPcdObjetivas } from "./iescg-1-pcd";
import { iescgTrabDiscursivas, iescgTrabObjetivas } from "./iescg-1-trab";
import { iescgPromocaoDiscursivas, iescgPromocaoObjetivas } from "./iescg-1-promocao";
import { iescgEducacaoDiscursivas, iescgEducacaoObjetivas } from "./iescg-1-educacao";
import { iescgAcsDiscursivas, iescgAcsObjetivas } from "./iescg-1-acs";
import { iescgFamiliaDiscursivas, iescgFamiliaObjetivas } from "./iescg-1-familia";
import { iescgPlanetariaDiscursivas, iescgPlanetariaObjetivas } from "./iescg-1-planetaria";
import { iescgReformaDiscursivas, iescgReformaObjetivas } from "./iescg-1-reforma";

/**
 * IESCG I — SUS e atenção primária, área única da unidade.
 *
 * Os eixos seguem os sete temas do plano de ensino 2026.2, na ordem de
 * aprendizado (do passado ao SUS, do SUS à APS, do território à equidade),
 * mais um eixo de apoio à N2 (PIC e portfólio). O id do eixo vira o slug do
 * tópico (`sus-aps-<eixo>`), que os módulos de modulos/iescg-1.ts já citam.
 *
 * As fontes são leis, portarias e documentos oficiais abertos, catalogados em
 * books.ts; a `provenance` cita o artigo ou o item (`locator`), porque o texto
 * oficial não tem página. As questões entram eixo a eixo.
 */
export const iescgArea: QuestionArea = {
  id: "sus-aps",
  disciplineId: "iescg-1",
  label: "SUS e atenção primária",
  shortLabel: "IESCG",
  sourceNote:
    "Questões autorais de treino, a partir de leis e diretrizes do SUS e de documentos oficiais. Não é avaliação institucional.",
  axes: [
    {
      id: "historia-politicas-saude",
      label: "História das políticas públicas de saúde",
      group: "do passado ao SUS",
      remedy:
        "Para cada período, responda três perguntas: quem tinha direito à assistência, quem pagava e quem prestava o serviço.",
    },
    {
      id: "reforma-sanitaria",
      label: "Reforma Sanitária Brasileira",
      group: "do passado ao SUS",
      remedy:
        "Ligue o movimento, a conferência e a Constituição numa linha só: o que se pediu, onde se pediu e o que virou texto legal.",
    },
    {
      id: "principios-diretrizes-sus",
      label: "Princípios e diretrizes do SUS",
      group: "SUS por dentro",
      remedy:
        "Separe o que está escrito na lei do que é classificação de manual (doutrinários × organizativos) e dê um exemplo de UBS para cada um.",
    },
    {
      id: "organizacao-gestao-controle-social",
      label: "Organização, gestão, financiamento e controle social",
      group: "SUS por dentro",
      remedy:
        "Monte a tabela União × estado × município (quem planeja, quem executa, quem financia) e situe conselhos e conferências nela.",
    },
    {
      id: "aps-historia-pnab",
      label: "História da APS e Política Nacional de Atenção Básica",
      group: "atenção primária",
      remedy:
        "Compare as versões da PNAB lado a lado: o que cada uma manteve, o que acrescentou e o que flexibilizou.",
    },
    {
      id: "estrategia-saude-familia",
      label: "Estratégia Saúde da Família e equipes multiprofissionais",
      group: "atenção primária",
      remedy:
        "Saiba de cor a composição de cada tipo de equipe e o que a diferencia; depois, o que a eMulti faz que a eSF sozinha não faz.",
    },
    {
      id: "visita-domiciliar-acs",
      label: "Visita domiciliar e o trabalho do ACS",
      group: "território e família",
      remedy:
        "Siga a visita do começo ao fim (planejar, executar, registrar, dar retorno à equipe) e diga o que é atribuição do ACS e o que não é.",
    },
    {
      id: "abordagem-familiar-comunitaria",
      label: "Abordagem familiar e comunitária",
      group: "território e família",
      remedy:
        "Desenhe o genograma e o ecomapa de uma família inventada e diga que pergunta clínica cada um ajuda a responder.",
    },
    {
      id: "populacoes-campo-floresta-aguas",
      label: "Populações do campo, da floresta e das águas",
      group: "equidade",
      remedy:
        "Para cada população, ligue a barreira de acesso concreta à resposta que a política prevê.",
    },
    {
      id: "saude-indigena",
      label: "Saúde indígena",
      group: "equidade",
      remedy:
        "Entenda por que existe um subsistema próprio e como ele se liga ao SUS: quem gerencia, como se organiza no território.",
    },
    {
      id: "saude-populacao-negra",
      label: "Saúde da população negra",
      group: "equidade",
      remedy:
        "Diferencie o que é desigualdade de acesso e tratamento (racismo institucional) do que é condição de saúde mais frequente na população.",
    },
    {
      id: "pessoa-com-deficiencia",
      label: "Saúde da pessoa com deficiência",
      group: "equidade",
      remedy:
        "Domine o conceito de deficiência que a lei adota e aplique-o a um caso de acessibilidade na UBS.",
    },
    {
      id: "saude-trabalhador",
      label: "Saúde do trabalhador",
      group: "equidade",
      remedy:
        "Ligue a ocupação ao agravo, à notificação e à vigilância: a pergunta “em que você trabalha?” é parte da anamnese.",
    },
    {
      id: "desigualdades-determinantes",
      label: "Desigualdades e determinantes sociais da saúde",
      group: "equidade",
      remedy:
        "Distinga diferença de desigualdade e de iniquidade, e leia um indicador sempre com a data e a fonte do dado.",
    },
    {
      id: "promocao-da-saude",
      label: "Promoção da saúde",
      group: "promoção e educação",
      remedy:
        "Não confunda promoção com prevenção: uma age sobre as condições de vida, a outra sobre uma doença específica.",
    },
    {
      id: "educacao-em-saude",
      label: "Educação em saúde: continuada, permanente e popular",
      group: "promoção e educação",
      remedy:
        "Para cada modalidade, diga quem aprende, a partir de quê e com que objetivo; é isso que as separa.",
    },
    {
      id: "saude-planetaria",
      label: "Saúde planetária e meio ambiente",
      group: "ambiente",
      remedy:
        "Trace o caminho de uma mudança ambiental até um agravo atendido na UBS, e o que a equipe pode fazer em cada elo.",
    },
    {
      id: "apoio-pic-portfolio",
      label: "Diagnóstico comunitário, PIC e portfólio",
      group: "N2",
      remedy:
        "Do diagnóstico ao projeto: problema priorizado, objetivo, metas, passos e como avaliar. O portfólio reflete sobre o caminho.",
    },
  ],
  figures: [],
};

export const iescgQuestions: BankQuestion[] = [
  ...iescgDiscursivas,
  ...iescgObjetivas,
  ...iescgReformaDiscursivas,
  ...iescgReformaObjetivas,
  ...iescgPrincipiosDiscursivas,
  ...iescgPrincipiosObjetivas,
  ...iescgOrganizacaoDiscursivas,
  ...iescgOrganizacaoObjetivas,
  ...iescgApsDiscursivas,
  ...iescgApsObjetivas,
  ...iescgEsfDiscursivas,
  ...iescgEsfObjetivas,
  ...iescgDssDiscursivas,
  ...iescgDssObjetivas,
  ...iescgNegraDiscursivas,
  ...iescgNegraObjetivas,
  ...iescgIndigenaDiscursivas,
  ...iescgIndigenaObjetivas,
  ...iescgCfaDiscursivas,
  ...iescgCfaObjetivas,
  ...iescgPcdDiscursivas,
  ...iescgPcdObjetivas,
  ...iescgTrabDiscursivas,
  ...iescgTrabObjetivas,
  ...iescgPromocaoDiscursivas,
  ...iescgPromocaoObjetivas,
  ...iescgEducacaoDiscursivas,
  ...iescgEducacaoObjetivas,
  ...iescgAcsDiscursivas,
  ...iescgAcsObjetivas,
  ...iescgFamiliaDiscursivas,
  ...iescgFamiliaObjetivas,
  ...iescgPlanetariaDiscursivas,
  ...iescgPlanetariaObjetivas,
];
