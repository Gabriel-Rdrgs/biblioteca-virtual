import type { EntityKind } from "@/lib/domain/entity-text";
import { entityRefs } from "@/lib/domain/entity-text";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";
import {
  histologiaMusculoCardiaco,
  histologiaMusculoEsqueletico,
  histologiaMusculoLiso,
} from "./histologia-musculos";
import { histologiaNervoPeriferico } from "./histologia-nervo-periferico";
import {
  histologiaArteriaMuscular,
  histologiaCerebelo,
  histologiaColon,
  histologiaCortexCerebral,
  histologiaGlandulaSalivar,
  histologiaTireoide,
} from "./histologia-orgaos";
import { histologiaEsfregacoSangue } from "./histologia-sangue";
import { histologiaCartilagem } from "./histologia-cartilagem";
import { histologiaConjuntivoGeral } from "./histologia-conjuntivo-geral";
import { histologiaMedulaEspinal } from "./histologia-medula";
import { histologiaOsso } from "./histologia-osso";
import { histologiaTcpd } from "./histologia-tcpd";
import {
  histologiaAorta,
  histologiaBexiga,
  histologiaEsofago,
  histologiaPele,
  histologiaPulmao,
  histologiaTecidoAdiposo,
} from "./histologia-tecidos";
import { anatomiaReferenciais } from "./anatomia-referenciais";
import { anatomiaOsteologiaGeral } from "./anatomia-osteologia-geral";
import { celulaOrganelasMembrana } from "./celula-organelas-membrana";
import { membranaPlasmatica } from "./membrana-plasmatica";
import { transporteHomeostase } from "./transporte-homeostase";
import { endomembranas } from "./endomembranas";
import { lisossomosPeroxissomos } from "./lisossomos-peroxissomos";
import { mitocondria } from "./mitocondria";
import { citoesqueleto } from "./citoesqueleto";
import { nucleo } from "./nucleo";
import { irrigacaoMs } from "./irrigacao-ms";
import { susApsPrincipiosDiretrizes } from "./sus-aps-principios-diretrizes-sus";
import { susApsOrganizacaoGestao } from "./sus-aps-organizacao-gestao-controle-social";
import { susApsApsHistoriaPnab } from "./sus-aps-aps-historia-pnab";
import { susApsEstrategiaSaudeFamilia } from "./sus-aps-estrategia-saude-familia";
import { susApsDesigualdadesDeterminantes } from "./sus-aps-desigualdades-determinantes";
import { susApsSaudePopulacaoNegra } from "./sus-aps-saude-populacao-negra";
import { susApsSaudeIndigena } from "./sus-aps-saude-indigena";
import { susApsPopulacoesCampoFlorestaAguas } from "./sus-aps-populacoes-campo-floresta-aguas";
import { susApsPessoaComDeficiencia } from "./sus-aps-pessoa-com-deficiencia";
import { susApsSaudeTrabalhador } from "./sus-aps-saude-trabalhador";
import { susApsPromocaoDaSaude } from "./sus-aps-promocao-da-saude";
import { susApsEducacaoEmSaude } from "./sus-aps-educacao-em-saude";
import { susApsVisitaDomiciliarAcs } from "./sus-aps-visita-domiciliar-acs";
import { susApsAbordagemFamiliarComunitaria } from "./sus-aps-abordagem-familiar-comunitaria";
import { susApsSaudePlanetaria } from "./sus-aps-saude-planetaria";
import { susApsHistoriaPoliticas } from "./sus-aps-historia-politicas-saude";
import { susApsReformaSanitaria } from "./sus-aps-reforma-sanitaria";

/**
 * As aulas escritas. Cada uma é o resumo de um eixo do banco
 * (`areaId/axisId`): o tópico daquele eixo passa a abrir com a aula.
 */
export const lessons: readonly Lesson[] = [
  anatomiaReferenciais,
  anatomiaOsteologiaGeral,
  irrigacaoMs,
  histologiaNervoPeriferico,
  histologiaMusculoEsqueletico,
  histologiaMusculoCardiaco,
  histologiaMusculoLiso,
  histologiaEsofago,
  histologiaPele,
  histologiaBexiga,
  histologiaAorta,
  histologiaConjuntivoGeral,
  histologiaTcpd,
  histologiaTecidoAdiposo,
  histologiaOsso,
  histologiaPulmao,
  histologiaCortexCerebral,
  histologiaCerebelo,
  histologiaArteriaMuscular,
  histologiaGlandulaSalivar,
  histologiaTireoide,
  histologiaColon,
  histologiaEsfregacoSangue,
  histologiaCartilagem,
  histologiaMedulaEspinal,
  celulaOrganelasMembrana,
  membranaPlasmatica,
  transporteHomeostase,
  endomembranas,
  lisossomosPeroxissomos,
  mitocondria,
  citoesqueleto,
  nucleo,
  susApsHistoriaPoliticas,
  susApsReformaSanitaria,
  susApsPrincipiosDiretrizes,
  susApsOrganizacaoGestao,
  susApsApsHistoriaPnab,
  susApsEstrategiaSaudeFamilia,
  susApsDesigualdadesDeterminantes,
  susApsSaudePopulacaoNegra,
  susApsSaudeIndigena,
  susApsPopulacoesCampoFlorestaAguas,
  susApsPessoaComDeficiencia,
  susApsSaudeTrabalhador,
  susApsPromocaoDaSaude,
  susApsEducacaoEmSaude,
  susApsVisitaDomiciliarAcs,
  susApsAbordagemFamiliarComunitaria,
  susApsSaudePlanetaria,
];

const BY_AXIS = new Map(lessons.map((l) => [`${l.areaId}/${l.axisId}`, l]));

export function getLesson(areaId: string, axisId: string): Lesson | undefined {
  return BY_AXIS.get(`${areaId}/${axisId}`);
}

/** Todo o texto de um bloco, para achar as ligações. */
export function blockTexts(block: SummaryBlock): string[] {
  switch (block.type) {
    case "texto":
      return [block.text];
    case "lista":
      return [...block.items];
    case "ficha":
      return block.rows.map((r) => r.text);
    case "destaque":
      return [block.text];
    case "fluxo":
      return [...block.steps];
    case "perguntas":
      return block.items.flatMap((i) => [i.q, i.a]);
    case "tabela":
      return block.rows.flat();
    default:
      return [];
  }
}

/** As aulas que citam uma estrutura — a volta da ligação, para a ficha dela. */
export function lessonsMentioning(kind: EntityKind, id: string): Lesson[] {
  return lessons.filter((lesson) =>
    lesson.blocks.some((block) =>
      blockTexts(block).some((text) =>
        entityRefs(text).some((r) => r.kind === kind && r.id === id),
      ),
    ),
  );
}
