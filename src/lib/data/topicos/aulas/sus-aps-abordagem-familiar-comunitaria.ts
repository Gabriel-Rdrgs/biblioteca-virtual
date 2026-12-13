import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (território e família): abordagem familiar e comunitária.
 * Por que cuidar da família e não só do indivíduo; o genograma e o ecomapa
 * (o que mostram, como se desenham, que pergunta cada um ajuda a responder);
 * o cuidador e a pactuação com a família na atenção domiciliar; e o trabalho
 * com a comunidade (mapear, mobilizar, fazer redes).
 *
 * Fontes lidas em 13/12/2026: Caderno de Atenção Domiciliar v. 1 (Ministério,
 * 2012, gov.br); artigo de Pereira e colaboradores (Rev Bras Enferm, 2009) na
 * SciELO, só citado e parafraseado; Lei 11.350 no Planalto. O volume 2 do
 * caderno, com genograma e ecomapa, fica na BVS, que recusa este ambiente.
 * Ficaram de fora, por falta de fonte lida: APGAR familiar, modelo de Calgary
 * e as fases do ciclo de vida familiar.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

const CAD = "ms-caderno-atencao-domiciliar-v1-2012";
const GEN = "pereira-2009-genograma-ecomapa";

export const FAM_SRC = {
  cadFamilia: ref(CAD, "Abordagem integral à família", "item 2.3.1"),
  cadConsent: ref(CAD, "Consentimento e cuidador", "itens 2.3.2 e 2.4"),
  cadPacto: ref(CAD, "Pactuação com a família e atribuições", "itens 2.6.2 e 2.6.4"),
  cadRedes: ref(CAD, "Redes de solidariedade", "item 2.3.4"),
  genDef: ref(GEN, "Definições", "seção de metodologia"),
  genSimbolos: ref(GEN, "Símbolos", "metodologia e resultados"),
  genUso: ref(GEN, "Uso e limites", "metodologia e considerações finais"),
  leiTipicas: ref("lei-11350-2006", "Atividades típicas do ACS", "art. 3º, § 3º, I, III, V e VI"),
  leiCompart: ref("lei-11350-2006", "Atividades compartilhadas", "art. 3º, § 5º, I, III e IV"),
} as const satisfies Record<string, Provenance>;

const S = FAM_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A pessoa adoece e se cuida **dentro de uma família** e de uma **comunidade**. Conflitos, apoios e histórias familiares mexem na saúde de cada membro. Por isso a atenção primária usa ferramentas para **ver a família** (genograma), **ver o que a cerca** (ecomapa) e **trabalhar com o território**.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Duas ferramentas, duas perguntas",
    text: "**Genograma**: quem é esta família, em pelo menos **três gerações**, e como se relaciona? **Ecomapa**: com que **apoios** de fora ela conta, e quais ligações são fortes, frágeis ou de conflito?",
  },

  { type: "secao", title: "1. Por que a família" },
  {
    type: "texto",
    text: "O Caderno de Atenção Domiciliar pede **abordagem integral** à pessoa em seu contexto socioeconômico e cultural e manda **respeitar o espaço e a complexidade** das relações familiares. Os conflitos, as interações e as desagregações fazem parte da família e **interferem diretamente na saúde** de seus membros; as próprias relações familiares têm **potencial terapêutico**. Entre as atribuições da equipe no domicílio está **fazer abordagem familiar**, considerando o contexto em que a família vive.",
  },
  fontes(S.cadFamilia, S.cadPacto),

  { type: "secao", title: "2. Genograma" },
  {
    type: "esquema",
    spec: { kind: "fam-genograma" },
    caption:
      "Símbolos básicos do genograma descritos por Pereira e colaboradores (2009), em palavras próprias.",
  },
  {
    type: "texto",
    text: "O genograma é a **representação gráfica da família**, com símbolos padronizados, em **pelo menos três gerações**. Mostra a estrutura (inclusive vínculos não consanguíneos), as relações entre os membros e a dinâmica familiar. Parte-se de um **usuário índice**; cada pessoa recebe nome, idade, ocupação e doenças atuais. Linhas paralelas indicam relações muito próximas, e linhas tortuosas, conflito. O artigo lembra que ele dá base para discutir as interações familiares e planejar o cuidado de forma rápida.",
  },
  fontes(S.genDef, S.genSimbolos),

  { type: "secao", title: "3. Ecomapa" },
  {
    type: "esquema",
    spec: { kind: "fam-ecomapa" },
    caption: "Como se desenha o ecomapa, segundo Pereira e colaboradores (2009).",
  },
  {
    type: "texto",
    text: "O ecomapa é o **diagrama das relações entre a família e a comunidade**. Ajuda a avaliar as **redes e os apoios sociais** disponíveis e como a família os usa: escola, UBS, trabalho, igreja, vizinhos, serviços. Representa um **momento** da vida da família, por isso muda com o tempo. Uma família com **poucas conexões** pede mais investimento da equipe.",
  },
  {
    type: "esquema",
    spec: { kind: "fam-geno-eco" },
    caption: "Que pergunta clínica cada ferramenta ajuda a responder.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Pouco usados na prática",
    text: "O artigo registra que genograma e ecomapa ainda são **pouco aplicados** pelas equipes, por exigirem tempo para construir, analisar e atualizar. Feitos **junto com a família**, retratam-na com mais detalhe.",
  },
  fontes(S.genDef, S.genUso),

  { type: "secao", title: "4. Cuidador e pacto com a família" },
  {
    type: "esquema",
    spec: { kind: "fam-cuidador" },
    caption:
      "Consentimento, cuidador e pactuação na atenção domiciliar, segundo o caderno do Ministério.",
  },
  {
    type: "texto",
    text: "A primeira condição da atenção domiciliar é o **consentimento da família** e a existência de um **cuidador**; o cuidado no domicílio **não pode ser imposto**, e recomenda-se termo de consentimento assinado. O **cuidador** presta cuidados contínuos, pode ser ou não da família, **não tem formação técnica** e é orientado pela equipe; é o **elo** entre usuário, família e equipe. As responsabilidades se **pactuam** em reuniões periódicas com a família, e o cuidador também precisa de **apoio**, como grupos de cuidadores, porque tende a se sobrecarregar.",
  },
  fontes(S.cadConsent, S.cadPacto),

  { type: "secao", title: "5. A comunidade" },
  {
    type: "esquema",
    spec: { kind: "fam-comunidade" },
    caption:
      "Ações comunitárias da equipe e do ACS previstas na Lei 11.350 e no Caderno de Atenção Domiciliar.",
  },
  {
    type: "texto",
    text: "Com a equipe, o ACS usa instrumentos de **diagnóstico demográfico e sociocultural**, participa do **mapeamento** do território, **mobiliza a comunidade**, devolve a ela as informações dos levantamentos e ajuda a planejar ações sobre os **determinantes** do processo saúde-doença. Identifica **situações de risco à família** e acompanha condicionalidades com o **Cras**. O caderno pede que a equipe identifique **parcerias na comunidade** (igrejas, associações, clubes, ONGs) e estimule **redes de solidariedade**.",
  },
  fontes(S.leiTipicas, S.leiCompart, S.cadRedes),

  { type: "secao", title: "6. Na UBS" },
  {
    type: "cartoes",
    items: [
      {
        title: "Família com idoso acamado",
        blocks: [
          {
            type: "texto",
            text: "O genograma mostra quem pode cuidar e onde há conflito; o ecomapa, que apoios existem fora de casa. A equipe pacta o cuidado e apoia o cuidador.",
          },
        ],
      },
      {
        title: "Doença que se repete",
        blocks: [
          {
            type: "texto",
            text: "Uma doença anotada em várias gerações salta aos olhos no genograma e entra na conversa com a família e no plano de cuidado.",
          },
        ],
      },
      {
        title: "Família isolada",
        blocks: [
          {
            type: "texto",
            text: "Poucas linhas no ecomapa: aproximar a família da escola, do Cras e de grupos da comunidade.",
          },
        ],
      },
    ],
  },
  fontes(S.genDef, S.genUso, S.cadConsent),

  { type: "secao", title: "7. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“Genograma e ecomapa são a mesma coisa.”** Errado: o genograma mostra a família por dentro, em gerações; o ecomapa, as ligações dela com a comunidade.",
      "**“O genograma mostra só os pais e os filhos.”** Errado: usa **pelo menos três gerações**.",
      "**“No ecomapa, a linha pontilhada é conflito.”** Errado: pontilhada é ligação **frágil**; conflito e estresse são linhas **tortuosas**.",
      "**“A atenção domiciliar pode ser imposta pela equipe.”** Errado: exige **consentimento** da família e um cuidador.",
      "**“O cuidador precisa ser profissional de saúde.”** Errado: pode ser familiar ou não e não tem formação técnica; é orientado pela equipe.",
    ],
  },
  fontes(S.genDef, S.genSimbolos, S.cadConsent),

  {
    type: "caderno",
    title: "Abordagem familiar e comunitária: para o caderno",
    lines: [
      "Família interfere na saúde: conflitos, apoios, histórias",
      "Genograma: ≥ 3 gerações; quadrado homem, círculo mulher,",
      "  X falecido, linha do casal, linha em volta do domicílio",
      "Ecomapa: família no centro, comunidade em volta;",
      "  contínua forte · pontilhada frágil · tortuosa conflito · seta recurso",
      "Atenção domiciliar: consentimento + cuidador + pacto",
      "Cuidador: familiar ou não, sem formação técnica, é elo",
      "Comunidade: mapear, mobilizar, fazer redes, devolver dados",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "O que é o genograma?",
        a: "A representação gráfica da família com símbolos padronizados, em pelo menos três gerações, mostrando estrutura, relações e dinâmica familiar.",
        sources: toSourceRefs([S.genDef]),
      },
      {
        q: "O que é o ecomapa?",
        a: "O diagrama das relações entre a família e a comunidade, que ajuda a avaliar as redes e os apoios sociais disponíveis e o uso que a família faz deles.",
        sources: toSourceRefs([S.genDef]),
      },
      {
        q: "No genograma, como se representam homem, mulher e falecido?",
        a: "Homem por quadrado, mulher por círculo e falecido com um X, anotando idade e causa da morte.",
        sources: toSourceRefs([S.genSimbolos]),
      },
      {
        q: "No ecomapa, o que significam a linha contínua, a pontilhada, a tortuosa e a seta?",
        a: "Ligação forte, ligação frágil, estresse ou conflito, e fluxo de energia e de recursos.",
        sources: toSourceRefs([S.genDef]),
      },
      {
        q: "Por que o ecomapa é chamado de retrato de um momento?",
        a: "Porque as ligações da família com a comunidade mudam ao longo da vida familiar; o desenho precisa ser atualizado.",
        sources: toSourceRefs([S.genDef, S.genUso]),
      },
      {
        q: "Qual a primeira condição para a atenção domiciliar?",
        a: "O consentimento da família e a existência de um cuidador; o cuidado no domicílio não pode ser imposto.",
        sources: toSourceRefs([S.cadConsent]),
      },
      {
        q: "Quem pode ser o cuidador?",
        a: "Qualquer pessoa, da família ou não, que preste cuidados contínuos; não precisa de formação técnica e é orientada pela equipe.",
        sources: toSourceRefs([S.cadConsent]),
      },
      {
        q: "Cite duas ações comunitárias previstas para o ACS e a equipe.",
        a: "Por exemplo: diagnóstico demográfico e sociocultural, mapeamento do território, mobilização da comunidade, devolução de dados à comunidade e planos sobre os determinantes.",
        sources: toSourceRefs([S.leiTipicas, S.leiCompart]),
      },
    ],
  },
];

export const susApsAbordagemFamiliarComunitaria: Lesson = {
  areaId: "sus-aps",
  axisId: "abordagem-familiar-comunitaria",
  lead: "Por que cuidar da família, como fazer e ler o genograma e o ecomapa, o cuidador e o pacto com a família, e o trabalho com a comunidade.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-visita-domiciliar-acs",
      why: "A visita domiciliar e o agente comunitário de saúde",
    },
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "Os determinantes sociais que aparecem no ecomapa",
    },
  ],
  sources: FAM_SRC,
};
