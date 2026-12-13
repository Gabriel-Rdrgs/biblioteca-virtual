import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 5): saúde do trabalhador. O trabalho como
 * determinante social; o que a Constituição (art. 200, II e VIII) e a Lei
 * 8.080 (art. 6º, § 3º; art. 18, IV, e) dizem; a Renastt e os Cerest; quem é
 * trabalhador para o SUS; e a pergunta “em que você trabalha?” na consulta.
 *
 * Fontes lidas em 12/12/2026: CF e Lei 8.080 no Planalto; páginas do
 * Ministério da Saúde (Secretaria de Vigilância em Saúde e Ambiente) sobre
 * saúde do trabalhador, Renastt e Cerest. O texto da PNSTT (portaria de 2012)
 * fica na BVS, que recusa este ambiente; a aula cita a política pelo que as
 * páginas do Ministério descrevem. O plano de ensino cita a saúde do
 * trabalhador; os slides do tema 5 não tratam dela.
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const TRAB_SRC = {
  cf200: ref("constituicao-federal-1988", "Atribuições do SUS", "art. 200, II e VIII"),
  l8080Art6: ref("lei-8080-1990", "Saúde do trabalhador", "art. 6º, I, c, e § 3º, I a VIII"),
  l8080Art18: ref("lei-8080-1990", "Competência municipal", "art. 18, III e IV, e"),
  l8080Art3: ref("lei-8080-1990", "Determinantes e condicionantes", "art. 3º"),
  msTrab: ref(
    "ms-pagina-saude-trabalhador",
    "Saúde do Trabalhador",
    "página “Saúde do Trabalhador”",
  ),
  msRenastt: ref(
    "ms-pagina-saude-trabalhador",
    "Renastt e Cerest",
    "página “Renastt” (abrangência dos Cerest)",
  ),
  msCerest: ref(
    "ms-pagina-saude-trabalhador",
    "Centro de Referência em Saúde do Trabalhador",
    "página “Cerest”",
  ),
  bussModelo: ref(
    "buss-2007-determinantes-sociais",
    "Modelo de Dahlgren e Whitehead",
    "seção sobre modelos de determinação",
  ),
} as const satisfies Record<string, Provenance>;

const S = TRAB_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "O **trabalho é determinante social da saúde**. Por isso, desde 1988, cuidar da saúde de quem trabalha é atribuição do **SUS**, e não só da previdência ou do Ministério do Trabalho. Vale para **todo trabalhador**, com ou sem carteira, empregado ou desempregado, urbano ou rural.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "A pergunta que falta na anamnese",
    text: "“**Em que você trabalha?**” A ocupação liga a queixa ao agravo, à notificação e à vigilância. Sem ela, a doença do trabalho vira doença “sem causa”.",
  },

  { type: "secao", title: "1. O que a lei diz" },
  {
    type: "esquema",
    spec: { kind: "trab-lei" },
    caption:
      "A saúde do trabalhador no art. 6º, § 3º, da Lei 8.080, com alguns de seus incisos, em palavras próprias.",
  },
  {
    type: "texto",
    text: "A Constituição dá ao SUS a tarefa de executar as **ações de saúde do trabalhador**, ao lado das vigilâncias sanitária e epidemiológica (art. 200, II), e de colaborar na proteção do meio ambiente, **inclusive o do trabalho** (VIII). A Lei 8.080 inclui a saúde do trabalhador no campo de atuação do SUS (art. 6º, I, c) e a define como um conjunto de atividades que, por meio das **vigilâncias epidemiológica e sanitária**, promove e protege a saúde dos trabalhadores e busca recuperar e reabilitar quem adoece pelas condições de trabalho (art. 6º, § 3º).",
  },
  {
    type: "lista",
    items: [
      "**Assistência** a quem sofre acidente de trabalho ou doença profissional e do trabalho (I).",
      "**Estudos, avaliação e controle** dos riscos do processo de trabalho; normas e fiscalização de máquinas, equipamentos e substâncias perigosas (II, III, VI).",
      "**Informação** ao trabalhador, ao sindicato e às empresas sobre riscos e resultados de exames e fiscalizações (V).",
      "**Revisão periódica** da lista oficial de doenças do trabalho, com colaboração dos sindicatos (VII).",
      "**Direito do sindicato** de pedir a **interdição** de máquina, setor ou ambiente diante de **risco iminente** (VIII).",
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Quem executa",
    text: "Executar os serviços de **saúde do trabalhador** é competência da **direção municipal** do SUS (Lei 8.080, art. 18, IV, e), que também participa do controle das condições e dos ambientes de trabalho (III).",
  },
  fontes(S.cf200, S.l8080Art6, S.l8080Art18),

  { type: "secao", title: "2. Trabalho como determinante" },
  {
    type: "texto",
    text: "Para o Ministério da Saúde, o processo saúde-doença dos trabalhadores tem relação direta com o trabalho e **não se reduz** a uma relação de causa única (doença × agente) nem a uma lista de fatores de risco físicos, químicos ou biológicos: depende das **condições de vida** e do modo como cada um vive o trabalho. É a mesma ideia do modelo de Dahlgren e Whitehead, em que as **condições de trabalho** são uma camada dos determinantes.",
  },
  {
    type: "esquema",
    spec: { kind: "trab-quem" },
    caption: "Quem a saúde do trabalhador do SUS protege, segundo o Ministério da Saúde.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "SUS × Previdência",
    text: "A saúde do trabalhador no SUS vale para **qualquer vínculo**: formal, informal, autônomo, avulso, temporário, cooperativado, aprendiz, estagiário, doméstico, aposentado ou desempregado. O Ministério contrapõe isso ao público do Trabalho e da Previdência, que se ocupam sobretudo dos **formais**.",
  },
  fontes(S.msTrab, S.bussModelo, S.l8080Art3),

  { type: "secao", title: "3. Renastt e Cerest" },
  {
    type: "esquema",
    spec: { kind: "trab-renastt" },
    caption:
      "A Renastt articula atenção primária, Cerest e vigilâncias. Números da página do Ministério consultada em 12/12/2026.",
  },
  {
    type: "texto",
    text: "Uma das estratégias da **Política Nacional de Saúde do Trabalhador e da Trabalhadora (PNSTT)** é a **Renastt**, a rede nacional de atenção integral à saúde do trabalhador e da trabalhadora: serviços de assistência e vigilância que ampliam o acesso e se integram às demais redes do SUS. Seu principal componente é o **Cerest**, serviço especializado de assistência e vigilância em saúde do trabalhador. Segundo o Ministério, há **215 Cerest** habilitados (26 estaduais, 1 distrital e 185 regionais ou municipais), cobrindo **3.981 municípios** e **70,7%** das regiões de saúde.",
  },
  {
    type: "esquema",
    spec: { kind: "trab-cerest" },
    caption: "O que o Cerest faz e o que não faz, segundo a página do Ministério da Saúde.",
  },
  {
    type: "texto",
    text: "O Cerest recebe o trabalhador encaminhado pela **rede básica**, formal ou informal, autônomo ou desempregado. Uma equipe avalia se há **relação entre a doença e o trabalho**: se houver, ele segue no ambulatório de saúde do trabalhador; se não, volta à rede. O Cerest **não** faz emergência nem exames admissionais, demissionais, periódicos ou de mudança de função.",
  },
  fontes(S.msRenastt, S.msCerest),

  { type: "secao", title: "4. Na UBS" },
  {
    type: "cartoes",
    items: [
      {
        title: "Na consulta",
        blocks: [
          {
            type: "texto",
            text: "Perguntar a ocupação atual e as anteriores, a jornada, a exposição e se outros colegas têm a mesma queixa.",
          },
        ],
      },
      {
        title: "No território",
        blocks: [
          {
            type: "texto",
            text: "Mapear onde as pessoas trabalham: lavouras com agrotóxicos, oficinas, comércio, trabalho em casa. É parte do diagnóstico do território.",
          },
        ],
      },
      {
        title: "Na rede",
        blocks: [
          {
            type: "texto",
            text: "Suspeita de doença do trabalho: registrar, notificar quando for o caso e encaminhar ao Cerest de referência.",
          },
        ],
      },
    ],
  },
  fontes(S.msCerest, S.l8080Art6),

  { type: "secao", title: "5. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“Saúde do trabalhador é só para quem tem carteira assinada.”** Errado: o SUS protege **todos os trabalhadores**, qualquer que seja o vínculo.",
      "**“O Cerest faz exames admissionais e periódicos das empresas.”** Errado: o Cerest **não** faz esses exames nem atendimento de emergência.",
      "**“Saúde do trabalhador é assunto só do Ministério do Trabalho.”** Errado: é atribuição constitucional do **SUS** (CF, art. 200, II).",
      "**“O sindicato não pode pedir interdição de máquina.”** Errado: a Lei 8.080 garante esse direito diante de **risco iminente** (art. 6º, § 3º, VIII).",
      "**“O adoecimento do trabalhador tem sempre uma causa única.”** Errado: o Ministério rejeita a visão monocausal; as condições de vida e de trabalho determinam o processo.",
    ],
  },
  fontes(S.msTrab, S.msCerest, S.cf200, S.l8080Art6),

  {
    type: "caderno",
    title: "Saúde do trabalhador: para o caderno",
    lines: [
      "CF 200, II: SUS executa saúde do trabalhador; VIII: ambiente do trabalho",
      "Lei 8.080, art. 6º, § 3º: vigilâncias para promover, proteger,",
      "  recuperar e reabilitar quem adoece pelo trabalho",
      "  I assistência · V informação · VII lista de doenças · VIII interdição",
      "Art. 18, IV, e: município executa saúde do trabalhador",
      "Todo vínculo: formal, informal, autônomo, doméstico, desempregado...",
      "PNSTT → Renastt → Cerest (215: 26 estaduais, 1 distrital, 185)",
      "Cerest não faz: emergência, admissional, demissional, periódico",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Que dispositivos da Constituição tratam da saúde do trabalhador no SUS?",
        a: "O art. 200, II (executar ações de saúde do trabalhador) e VIII (colaborar na proteção do meio ambiente, inclusive o do trabalho).",
        sources: toSourceRefs([S.cf200]),
      },
      {
        q: "Como a Lei 8.080 define saúde do trabalhador?",
        a: "Conjunto de atividades que, pelas vigilâncias epidemiológica e sanitária, promove e protege a saúde dos trabalhadores e busca recuperar e reabilitar quem adoece pelas condições de trabalho.",
        sources: toSourceRefs([S.l8080Art6]),
      },
      {
        q: "Que direito a Lei 8.080 dá ao sindicato diante de risco iminente?",
        a: "O de pedir ao órgão competente a interdição de máquina, setor ou de todo o ambiente de trabalho.",
        sources: toSourceRefs([S.l8080Art6]),
      },
      {
        q: "Qual esfera executa os serviços de saúde do trabalhador?",
        a: "A direção municipal do SUS (art. 18, IV, e).",
        sources: toSourceRefs([S.l8080Art18]),
      },
      {
        q: "Quem é trabalhador para a saúde do trabalhador do SUS?",
        a: "Todos: formal ou informal, urbano ou rural, autônomo, avulso, temporário, cooperativado, aprendiz, estagiário, doméstico, aposentado ou desempregado.",
        sources: toSourceRefs([S.msTrab]),
      },
      {
        q: "O que é a Renastt e qual seu principal componente?",
        a: "A Rede Nacional de Atenção Integral à Saúde do Trabalhador e da Trabalhadora, de assistência e vigilância; seu principal componente é o Cerest.",
        sources: toSourceRefs([S.msRenastt]),
      },
      {
        q: "O que o Cerest não faz?",
        a: "Atendimento de emergência e exames admissionais, demissionais, periódicos e de mudança de função.",
        sources: toSourceRefs([S.msCerest]),
      },
      {
        q: "Por que o Ministério rejeita a visão monocausal do adoecimento do trabalhador?",
        a: "Porque a saúde e a doença dos trabalhadores são condicionadas pelas condições de vida e pelo modo como vivem o trabalho, não por um agente isolado.",
        sources: toSourceRefs([S.msTrab]),
      },
    ],
  },
];

export const susApsSaudeTrabalhador: Lesson = {
  areaId: "sus-aps",
  axisId: "saude-trabalhador",
  lead: "O trabalho como determinante da saúde: o que a Constituição e a Lei 8.080 dizem, a Renastt, o Cerest e a pergunta “em que você trabalha?”.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-desigualdades-determinantes",
      why: "O trabalho no modelo de determinantes sociais",
    },
  ],
  sources: TRAB_SRC,
};
