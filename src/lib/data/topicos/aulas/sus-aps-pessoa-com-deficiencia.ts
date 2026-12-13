import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 5): saúde da pessoa com deficiência. O conceito da Lei
 * Brasileira de Inclusão (Lei 13.146/2015): impedimento em interação com
 * barreiras, avaliação biopsicossocial, os seis tipos de barreira, o direito à
 * saúde (art. 18); a Política Nacional de Atenção Integral à Saúde da Pessoa
 * com Deficiência (PNAISPD, atualizada pela Portaria GM/MS 1.526/2023); a Rede
 * de Cuidados à Pessoa com Deficiência, os CER e as oficinas ortopédicas.
 *
 * Fontes lidas em 12/12/2026: Lei 13.146/2015 no Planalto; página e perguntas
 * frequentes do Ministério da Saúde sobre a saúde da pessoa com deficiência. O
 * texto da Portaria 1.526/2023 fica na BVS, que recusa este ambiente. Roteiro
 * conferido com os slides do tema 5, que ainda usam a sigla antiga.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const PCD_SRC = {
  lbiArt2: ref("lei-13146-2015-lbi", "Conceito de pessoa com deficiência", "art. 2º, caput e § 1º"),
  lbiArt3: ref("lei-13146-2015-lbi", "Barreiras e comunicação", "art. 3º, IV e V"),
  lbiArt18: ref("lei-13146-2015-lbi", "Direito à saúde", "art. 18, caput e §§ 1º e 2º"),
  msPcd: ref(
    "ms-pagina-pessoa-deficiencia",
    "PNAISPD e reabilitação",
    "seções “Atenção Integral” e “Reabilitação”",
  ),
  msCer: ref("ms-pagina-pessoa-deficiencia", "CER e oficinas ortopédicas", "perguntas frequentes"),
  l8080Art7: ref("lei-8080-1990", "Princípios", "art. 7º, I, II e IV"),
} as const satisfies Record<string, Provenance>;

const S = PCD_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "Para a lei brasileira, a deficiência **não está só no corpo**: é o resultado de um **impedimento** de longo prazo em **interação com barreiras** que podem impedir a participação plena da pessoa. Por isso o cuidado não é só reabilitação: é remover barreiras (inclusive na UBS) e garantir à pessoa com deficiência o **mesmo acesso integral** de todos, com serviços especializados quando precisa.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Modelo biopsicossocial",
    text: "A LBI troca a visão **só médica** da deficiência pela visão **biopsicossocial**: a avaliação considera o corpo, os fatores socioambientais, psicológicos e pessoais, a limitação nas atividades e a restrição da participação.",
  },

  { type: "secao", title: "1. Quem é pessoa com deficiência" },
  {
    type: "esquema",
    spec: { kind: "pcd-modelo" },
    caption:
      "O conceito do art. 2º da Lei 13.146/2015: impedimento, barreiras e participação, e a avaliação biopsicossocial.",
  },
  {
    type: "texto",
    text: "A **Lei 13.146/2015 (Lei Brasileira de Inclusão)** considera pessoa com deficiência quem tem **impedimento de longo prazo** de natureza **física, mental, intelectual ou sensorial** que, em **interação com uma ou mais barreiras**, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições. Quando necessária, a **avaliação** da deficiência é **biopsicossocial**, feita por **equipe multiprofissional e interdisciplinar** (art. 2º, § 1º).",
  },
  fontes(S.lbiArt2, S.msPcd),

  { type: "secao", title: "2. As barreiras" },
  {
    type: "esquema",
    spec: { kind: "pcd-barreiras" },
    caption: "Os seis tipos de barreira do art. 3º, IV, da LBI.",
  },
  {
    type: "texto",
    text: "Barreira é qualquer entrave, obstáculo, atitude ou comportamento que limite a participação da pessoa ou o exercício de seus direitos. A LBI separa seis tipos: **urbanísticas**, **arquitetônicas**, **nos transportes**, **nas comunicações e na informação**, **atitudinais** e **tecnológicas**. A comunicação, para a lei, inclui **Libras**, **Braille**, comunicação tátil, caracteres ampliados e linguagem simples.",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na UBS",
    text: "Rampa resolve a barreira **arquitetônica**, mas não a **atitudinal** (falar com o acompanhante em vez de falar com a pessoa) nem a **comunicacional** (consulta sem intérprete de Libras para uma pessoa surda). As três aparecem na mesma consulta.",
  },
  fontes(S.lbiArt3),

  { type: "secao", title: "3. O direito à saúde" },
  {
    type: "texto",
    text: "O art. 18 da LBI assegura **atenção integral à saúde** da pessoa com deficiência em **todos os níveis de complexidade**, pelo SUS, com acesso **universal e igualitário**; garante sua **participação** na elaboração das políticas de saúde destinadas a ela e atendimento segundo normas éticas e técnicas que respeitem sua **dignidade e autonomia**.",
  },
  {
    type: "texto",
    text: "A **Política Nacional de Atenção Integral à Saúde da Pessoa com Deficiência (PNAISPD)**, atualizada pela **Portaria GM/MS 1.526/2023**, quer ampliar o acesso ao cuidado integral, em articulação com outras políticas, para promover autonomia, qualidade de vida e inclusão social em todos os ciclos de vida.",
  },
  {
    type: "esquema",
    spec: { kind: "pcd-pnaispd" },
    caption: "Os oito eixos de atuação da PNAISPD, segundo a página do Ministério da Saúde.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Nome atualizado",
    text: "Material mais antigo fala em “Política Nacional de Saúde da Pessoa com Deficiência”. A política em vigor, segundo o Ministério, é a **PNAISPD**, atualizada em 2023.",
  },
  fontes(S.lbiArt18, S.msPcd, S.l8080Art7),

  { type: "secao", title: "4. A rede e a reabilitação" },
  {
    type: "esquema",
    spec: { kind: "pcd-rede" },
    caption:
      "Onde a pessoa com deficiência é cuidada: atenção primária, centros especializados e oficinas, com projeto terapêutico singular.",
  },
  {
    type: "texto",
    text: "Reabilitação é o conjunto de ações para desenvolver ou ampliar a **capacidade funcional** e a **autonomia**, com abordagem **interdisciplinar** e participação de profissionais, cuidadores e família. Pode ser ofertada em **qualquer ponto** da rede, mas se concentra nos **Centros Especializados em Reabilitação (CER)**, em geral de abrangência **regional**. No CER, a pessoa é acolhida por equipe multiprofissional e ganha um **projeto terapêutico singular (PTS)**; o centro também concede, adapta e mantém **tecnologia assistiva**. As **oficinas ortopédicas** fornecem, adaptam e consertam **órteses, próteses e meios auxiliares de locomoção**.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Tipos de CER",
    text: "Os CER são habilitados como **CER II, III ou IV**, com custeio mensal federal diferente para cada tipo; há oficinas ortopédicas **fixas** e **itinerantes**.",
  },
  fontes(S.msPcd, S.msCer),

  { type: "secao", title: "5. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A deficiência é definida só pelo laudo do impedimento físico.”** Errado: a LBI define pela **interação** do impedimento com **barreiras**, com avaliação **biopsicossocial**.",
      "**“Acessibilidade é rampa.”** Incompleto: há barreiras **urbanísticas, arquitetônicas, nos transportes, comunicacionais, atitudinais e tecnológicas**.",
      "**“A pessoa com deficiência só deve ser atendida em centro especializado.”** Errado: tem direito ao **cuidado integral em todos os níveis**, a começar pela atenção primária.",
      "**“A política de saúde da pessoa com deficiência nunca foi atualizada.”** Errado: foi **atualizada em 2023** (PNAISPD, Portaria 1.526/2023).",
      "**“A pessoa com deficiência não participa da formulação das políticas.”** Errado: a LBI **assegura** sua participação (art. 18, § 1º).",
    ],
  },
  fontes(S.lbiArt2, S.lbiArt3, S.lbiArt18, S.msPcd),

  {
    type: "caderno",
    title: "Pessoa com deficiência: para o caderno",
    lines: [
      "LBI = Lei 13.146/2015 · deficiência = impedimento de longo prazo",
      "  (físico, mental, intelectual, sensorial) + barreiras → participação obstruída",
      "Avaliação biopsicossocial, equipe multiprofissional (art. 2º, § 1º)",
      "Barreiras (art. 3º, IV): urbanísticas, arquitetônicas, transportes,",
      "  comunicação e informação, atitudinais, tecnológicas",
      "Art. 18: atenção integral em todos os níveis; participação nas políticas",
      "PNAISPD: Portaria 1.526/2023; oito eixos",
      "Reabilitação: CER II, III, IV; oficina ortopédica; PTS; tecnologia assistiva",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Como a LBI define pessoa com deficiência?",
        a: "Quem tem impedimento de longo prazo físico, mental, intelectual ou sensorial que, em interação com barreiras, pode obstruir sua participação plena e efetiva em igualdade de condições.",
        sources: toSourceRefs([S.lbiArt2]),
      },
      {
        q: "Como deve ser a avaliação da deficiência?",
        a: "Biopsicossocial, por equipe multiprofissional e interdisciplinar, considerando impedimentos do corpo, fatores socioambientais, psicológicos e pessoais, limitação de atividades e restrição de participação.",
        sources: toSourceRefs([S.lbiArt2]),
      },
      {
        q: "Quais são os seis tipos de barreira da LBI?",
        a: "Urbanísticas, arquitetônicas, nos transportes, nas comunicações e na informação, atitudinais e tecnológicas.",
        sources: toSourceRefs([S.lbiArt3]),
      },
      {
        q: "O que é uma barreira atitudinal?",
        a: "Atitude ou comportamento que impede ou prejudica a participação social da pessoa com deficiência em igualdade de condições.",
        sources: toSourceRefs([S.lbiArt3]),
      },
      {
        q: "O que o art. 18 da LBI garante na saúde?",
        a: "Atenção integral em todos os níveis de complexidade pelo SUS, com acesso universal e igualitário, participação na elaboração das políticas e atendimento que respeite dignidade e autonomia.",
        sources: toSourceRefs([S.lbiArt18]),
      },
      {
        q: "Qual a política nacional atual de saúde da pessoa com deficiência?",
        a: "A Política Nacional de Atenção Integral à Saúde da Pessoa com Deficiência (PNAISPD), atualizada pela Portaria GM/MS 1.526/2023.",
        sources: toSourceRefs([S.msPcd]),
      },
      {
        q: "O que faz um CER?",
        a: "Diagnóstico e reabilitação interdisciplinar de pessoas com deficiência, com projeto terapêutico singular, e concessão, adaptação e manutenção de tecnologia assistiva.",
        sources: toSourceRefs([S.msCer, S.msPcd]),
      },
      {
        q: "O que faz uma oficina ortopédica?",
        a: "Dispensa, confecciona, adapta e mantém órteses, próteses e meios auxiliares de locomoção.",
        sources: toSourceRefs([S.msCer]),
      },
    ],
  },
];

export const susApsPessoaComDeficiencia: Lesson = {
  areaId: "sus-aps",
  axisId: "pessoa-com-deficiencia",
  lead: "Deficiência como interação entre impedimento e barreiras: o conceito da LBI, os seis tipos de barreira, o direito à saúde e a rede de reabilitação.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "Equidade: por que existem políticas diferenciadas",
    },
  ],
  sources: PCD_SRC,
};
