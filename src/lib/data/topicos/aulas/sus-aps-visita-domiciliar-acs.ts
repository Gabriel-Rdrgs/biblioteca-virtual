import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (território e família): a visita domiciliar e o trabalho do
 * agente comunitário de saúde. Quem é o ACS e o que a lei pede para sê-lo; o
 * que ele faz (atividade precípua, típicas, com curso técnico e compartilhadas,
 * na Lei 11.350 com a redação da Lei 13.595/2018); a visita como ciclo de
 * equipe; a diferença entre ações no domicílio e atenção domiciliar AD1; os
 * parâmetros de cobertura das PNAB; e o ACS na Constituição.
 *
 * Fontes lidas em 13/12/2026: Lei 11.350 compilada e CF (art. 198) no
 * Planalto; Caderno de Atenção Domiciliar v. 1 (Ministério, 2012) e páginas do
 * Melhor em Casa no gov.br; artigos já catalogados sobre o ACS e a PNAB. O
 * texto da PNAB 2017 fica na BVS, que recusa este ambiente: os parâmetros de
 * ACS vêm do artigo de Morosini e colaboradores. O caderno de 2012 se baseia na
 * Portaria 2.527/2011, depois substituída (2013, 2016 e consolidação de 2017,
 * alterada em 2024); o texto vigente das modalidades AD não foi conferido.
 * Divergência: a Lei 11.350 (art. 16) admite contratação temporária em
 * “surtos epidêmicos”; a CF, desde a EC 140/2026, fala em “emergência em saúde
 * pública” (art. 198, § 4º-A).
 */

const ref = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

const LEI = "lei-11350-2006";
const CAD = "ms-caderno-atencao-domiciliar-v1-2012";

export const ACS_SRC = {
  leiArt3: ref(LEI, "Atribuição do ACS", "art. 3º, caput e § 1º"),
  leiPrecipua: ref(LEI, "Atividade precípua", "art. 3º, § 2º"),
  leiTipicas: ref(LEI, "Atividades típicas", "art. 3º, § 3º, I a VI"),
  leiTecnico: ref(LEI, "Atividades com curso técnico", "art. 3º, § 4º"),
  leiCompart: ref(LEI, "Atividades compartilhadas", "art. 3º, § 5º"),
  leiAce: ref(LEI, "ACE e trabalho integrado", "arts. 4º e 4º-A"),
  leiReq: ref(LEI, "Requisitos do ACS", "art. 6º, I a III e §§ 1º a 4º"),
  leiProf: ref(LEI, "Profissionais de saúde", "art. 2º-A"),
  leiContrat: ref(LEI, "Contratação", "arts. 9º e 16"),
  cf198: ref(
    "constituicao-federal-1988",
    "ACS e ACE na Constituição",
    "art. 198, IV, e §§ 4º, 4º-A, 5º, 9º e 10",
  ),
  ec140: ref("emenda-constitucional-140-2026", "Atuação obrigatória dos agentes", "art. 198, IV"),
  filgPacs: ref("filgueiras-2011-acs", "PACS e PSF", "resumo e introdução"),
  filgLeis: ref("filgueiras-2011-acs", "Normas do ACS", "seções de método e de estratégia"),
  morAcs: ref("morosini-2018-pnab-2017", "Cobertura e ACS nas PNAB", "seção sobre a cobertura"),
  cadAd: ref(CAD, "Atenção domiciliar na atenção básica", "itens 2.2.2 e 2.5"),
  cadProcesso: ref(CAD, "Processo de trabalho e atribuições", "itens 2.6.1 a 2.6.4"),
  melhorEmCasa: ref(
    "ms-pagina-melhor-em-casa",
    "Melhor em Casa",
    "páginas do programa e da legislação",
  ),
} as const satisfies Record<string, Provenance>;

const S = ACS_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "O **agente comunitário de saúde** é um morador da comunidade que trabalha no SUS fazendo **prevenção e promoção**, a partir da **educação popular**, sobretudo por **visitas domiciliares**. A visita é dele, mas o trabalho é da **equipe**: o que ele vê na casa vira planejamento, encaminhamento e cuidado.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "A frase da lei",
    text: "É **atividade precípua** do ACS a visita domiciliar **rotineira, casa a casa**, para encontrar pessoas com sinais ou sintomas de doença ou agravo e **encaminhá-las à unidade de saúde** (Lei 11.350, art. 3º, § 2º).",
  },

  { type: "secao", title: "1. Linha do tempo" },
  {
    type: "esquema",
    spec: { kind: "acs-linha-tempo" },
    caption: "Do programa de agentes de 1991 à inclusão do ACS no art. 198 da Constituição.",
  },
  {
    type: "texto",
    text: "O **PACS** surgiu em **1991** e precedeu o PSF (1994). A profissão de ACS foi criada em **2002** (Lei 10.507). Em **2006**, a EC 51 permitiu admitir agentes por **processo seletivo público**, e a **Lei 11.350** passou a reger o ACS e o **agente de combate às endemias (ACE)**, revogando a lei de 2002. Em **2018**, a Lei 13.595 detalhou as atribuições do ACS. Em **2023**, a Lei 14.536 reconheceu ACS e ACE como **profissionais de saúde**. Em **2026**, a EC 140 incluiu no art. 198 da Constituição a **atuação obrigatória e permanente** dos dois agentes, atividade essencial ao SUS e **exclusiva de Estado** (inciso IV).",
  },
  fontes(S.filgPacs, S.filgLeis, S.leiProf, S.cf198, S.ec140),

  { type: "secao", title: "2. Quem é o ACS" },
  {
    type: "texto",
    text: "A lei diz que o ACS faz **prevenção de doenças e promoção da saúde**, a partir dos referenciais da **educação popular em saúde**, por ações **domiciliares ou comunitárias**, individuais ou coletivas, para ampliar o acesso da comunidade a informação, saúde, promoção social e proteção da cidadania, **sob supervisão** do gestor (art. 3º). Educação popular, para essa lei, é a prática que estimula autocuidado, prevenção e promoção a partir do **diálogo entre saberes** culturais, sociais e científicos (§ 1º).",
  },
  {
    type: "esquema",
    spec: { kind: "acs-requisitos" },
    caption: "Requisitos do art. 6º da Lei 11.350, com a redação de 2018.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "ACS × ACE",
    text: "O **ACE** faz vigilância, prevenção e controle de doenças e promoção da saúde (art. 4º). Os dois atuam **de forma integrada**, por exemplo orientando a comunidade sobre manejo ambiental para controle de vetores e planejando a vigilância com a equipe de saúde da família (art. 4º-A).",
  },
  fontes(S.leiArt3, S.leiReq, S.leiAce),

  { type: "secao", title: "3. O que o ACS faz" },
  {
    type: "esquema",
    spec: { kind: "acs-atividades" },
    caption: "Os quatro grupos de atividades do ACS nos §§ 2º a 5º do art. 3º da Lei 11.350.",
  },
  {
    type: "texto",
    text: "As **atividades típicas** (§ 3º) incluem instrumentos de diagnóstico demográfico e sociocultural; o registro dos dados das visitas, **só para controle e planejamento**; a mobilização da comunidade; visitas **regulares e periódicas** para acompanhar gestante (pré-natal, parto e puerpério), lactante nos seis meses após o parto, criança (vacinas, peso e altura), adolescente, pessoa idosa (quedas e acidentes domésticos), pessoa em sofrimento psíquico ou com dependência química, alterações na boca, mulher e homem; a identificação de **situações de risco à família** e de grupos vulneráveis; o estado vacinal de gestantes, idosos e grupos de risco; e o acompanhamento das **condicionalidades de programas sociais** com o **Cras**.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "PA e glicemia: só em exceção",
    text: "Aferir **pressão**, **glicemia capilar** e **temperatura** na visita só é atividade do ACS se ele tiver **curso técnico** e equipamento, **em caráter excepcional**, assistido por profissional de nível superior da equipe e **encaminhando** a pessoa à unidade (§ 4º). Não é rotina nem substitui a consulta.",
  },
  fontes(S.leiPrecipua, S.leiTipicas, S.leiTecnico, S.leiCompart),

  { type: "secao", title: "4. A visita como trabalho de equipe" },
  {
    type: "esquema",
    spec: { kind: "acs-ciclo-visita" },
    caption:
      "O ciclo da visita, montado a partir da Lei 11.350 (registro e análise dos dados) e do Caderno de Atenção Domiciliar (planejamento e reuniões de equipe).",
  },
  {
    type: "texto",
    text: "A lei liga a visita ao planejamento: os dados coletados servem ao **controle e planejamento** das ações (§ 3º, II), e consolidá-los e analisá-los é tarefa **compartilhada** com a equipe, assim como orientar a comunidade sobre fluxos e rotinas da unidade (§ 5º). O Caderno de Atenção Domiciliar pede que **cada caso seja discutido e planejado pela equipe**, com reuniões periódicas para rever condutas.",
  },
  {
    type: "esquema",
    spec: { kind: "acs-ad1" },
    caption:
      "Ações no domicílio e atenção domiciliar na atenção básica (AD1), segundo o Caderno de Atenção Domiciliar (2012).",
  },
  {
    type: "texto",
    text: "Na atenção básica, muitas ações acontecem na casa: **cadastramento, busca ativa, vigilância e educação em saúde**. Outra coisa é a **atenção domiciliar**: o cuidado regular a quem **não consegue ir à UBS** e precisa de acompanhamento. Na modalidade **AD1**, de responsabilidade da atenção básica, o problema está controlado e as visitas podem ser mais espaçadas; casos mais complexos (AD2 e AD3) contam com o **Serviço de Atenção Domiciliar** do programa **Melhor em Casa** (equipes EMAD e EMAP). O caderno propõe três passos: identificar os elegíveis na **territorialização**, classificar a complexidade e fazer o **plano de cuidados** com a periodicidade das visitas e o **profissional de referência**.",
  },
  fontes(S.leiTipicas, S.leiCompart, S.cadAd, S.cadProcesso, S.melhorEmCasa),

  { type: "secao", title: "5. Quantos ACS por equipe" },
  {
    type: "texto",
    text: "As PNAB de **2006 e 2011** pediam ACS suficientes para cobrir **100%** da população cadastrada, com até **750 pessoas por ACS** e até **12 ACS por equipe**. A PNAB de **2017** manteve os 100% e as 750 pessoas só em **áreas de risco e vulnerabilidade**, e passou a definir o número de ACS pela base populacional; os autores apontam que isso permite equipes com **um só ACS**. A Lei 11.350 manda o ente que define a área do ACS **flexibilizar** o número de famílias conforme o acesso e a vulnerabilidade (art. 6º, § 3º).",
  },
  fontes(S.morAcs, S.leiReq),

  { type: "secao", title: "6. O ACS na Constituição" },
  {
    type: "lista",
    items: [
      "**Admissão por processo seletivo público** (art. 198, § 4º; Lei 11.350, art. 9º).",
      "**Vedada a contratação temporária ou terceirizada**, salvo emergência em saúde pública (§ 4º-A, EC 140/2026).",
      "Lei federal dispõe sobre regime, **piso salarial** e carreira (§ 5º); o vencimento **não é inferior a dois salários mínimos**, repassados pela União (§ 9º).",
      "Direito a aposentadoria com requisitos diferenciados e a adicional de insalubridade (§ 10).",
    ],
  },
  fontes(S.cf198, S.leiContrat),

  { type: "secao", title: "7. Na UBS" },
  {
    type: "cartoes",
    items: [
      {
        title: "Antes",
        blocks: [
          {
            type: "texto",
            text: "Na reunião de equipe, decidir as visitas prioritárias: gestantes, recém-nascidos, acamados, faltosos e famílias em situação de risco.",
          },
        ],
      },
      {
        title: "Durante",
        blocks: [
          {
            type: "texto",
            text: "Acolher, observar a casa e a família, orientar e identificar sinais de alerta. Encaminhar à unidade quando preciso.",
          },
        ],
      },
      {
        title: "Depois",
        blocks: [
          {
            type: "texto",
            text: "Registrar, levar o caso à equipe, combinar quem faz o quê e marcar o retorno.",
          },
        ],
      },
    ],
  },
  fontes(S.leiPrecipua, S.leiCompart, S.cadProcesso),

  { type: "secao", title: "8. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“O ACS pode morar em qualquer bairro.”** Errado: precisa **residir na área** em que atua desde o edital (art. 6º, I), e não pode atuar fora dela.",
      "**“Aferir pressão é atividade rotineira de todo ACS.”** Errado: só com **curso técnico**, em **caráter excepcional**, assistido e encaminhando (art. 3º, § 4º).",
      "**“Toda visita em casa é atenção domiciliar.”** Errado: cadastramento, busca ativa e vigilância são ações no domicílio; atenção domiciliar é o cuidado a quem não consegue ir à UBS.",
      "**“ACS e ACE fazem a mesma coisa e não se encontram.”** Errado: têm atribuições próprias, mas a lei manda que atuem **de forma integrada** (art. 4º-A).",
      "**“A PNAB 2017 manteve o máximo de 12 ACS e a cobertura de 100% em todas as áreas.”** Errado: os 100% ficaram só para áreas de risco e o número de ACS passou a depender da base populacional.",
    ],
  },
  fontes(S.leiReq, S.leiTecnico, S.cadAd, S.leiAce, S.morAcs),

  {
    type: "caderno",
    title: "Visita domiciliar e ACS: para o caderno",
    lines: [
      "1991 PACS · 2002 Lei 10.507 · 2006 EC 51 e Lei 11.350 ·",
      "  2018 Lei 13.595 · 2023 profissional de saúde · 2026 EC 140",
      "ACS: prevenção e promoção, com educação popular (art. 3º)",
      "Precípua: visita casa a casa, achar sinais e encaminhar",
      "Requisitos: morar na área, curso de 40 h, ensino médio",
      "PA, glicemia, temperatura: só técnico, excepcional, assistido",
      "Visita: planejar → visitar → registrar → levar à equipe",
      "AD1 = atenção básica; AD2 e AD3 com o SAD (Melhor em Casa)",
      "PNAB 2006 e 2011: até 750 pessoas por ACS e 12 ACS por equipe",
      "CF 198: processo seletivo; sem temporário, salvo emergência",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Qual é a atividade precípua do ACS segundo a Lei 11.350?",
        a: "A visita domiciliar rotineira, casa a casa, para buscar pessoas com sinais ou sintomas de doença ou agravo e encaminhá-las à unidade de saúde de referência.",
        sources: toSourceRefs([S.leiPrecipua]),
      },
      {
        q: "Quais são os requisitos para ser ACS?",
        a: "Morar na área da comunidade desde o edital, ter concluído curso de formação inicial de no mínimo 40 horas e ter ensino médio (com exceção temporária para o fundamental).",
        sources: toSourceRefs([S.leiReq]),
      },
      {
        q: "Em que condições o ACS pode aferir pressão arterial na visita?",
        a: "Se tiver concluído curso técnico e tiver o equipamento, em caráter excepcional, assistido por profissional de nível superior da equipe e encaminhando a pessoa à unidade.",
        sources: toSourceRefs([S.leiTecnico]),
      },
      {
        q: "Para que servem os dados que o ACS registra nas visitas?",
        a: "Exclusivamente para controle e planejamento das ações de saúde; sua consolidação e análise são feitas com a equipe.",
        sources: toSourceRefs([S.leiTipicas, S.leiCompart]),
      },
      {
        q: "Com que serviço o ACS acompanha as condicionalidades de programas sociais?",
        a: "Com o Centro de Referência de Assistência Social (Cras).",
        sources: toSourceRefs([S.leiTipicas]),
      },
      {
        q: "O que diferencia a atenção domiciliar AD1 das outras ações no domicílio?",
        a: "A AD1 é o cuidado regular a quem não consegue ir à UBS, com problema controlado, feito pela atenção básica; cadastramento, busca ativa e vigilância são ações no domicílio, não atenção domiciliar.",
        sources: toSourceRefs([S.cadAd]),
      },
      {
        q: "Que parâmetros de ACS as PNAB de 2006 e 2011 traziam?",
        a: "ACS suficientes para 100% da população cadastrada, até 750 pessoas por ACS e até 12 ACS por equipe de saúde da família.",
        sources: toSourceRefs([S.morAcs]),
      },
      {
        q: "O que a EC 140/2026 acrescentou ao art. 198 sobre os agentes?",
        a: "O inciso IV: atuação obrigatória e permanente de ACS e ACE, atividade essencial ao SUS e exclusiva de Estado; e a vedação de contratação temporária ou terceirizada, salvo emergência em saúde pública.",
        sources: toSourceRefs([S.cf198, S.ec140]),
      },
      {
        q: "Como ACS e ACE devem trabalhar juntos?",
        a: "De forma integrada, com mobilização social pela educação popular, por exemplo no manejo ambiental para controle de vetores e no planejamento da vigilância com as equipes de saúde da família.",
        sources: toSourceRefs([S.leiAce]),
      },
    ],
  },
];

export const susApsVisitaDomiciliarAcs: Lesson = {
  areaId: "sus-aps",
  axisId: "visita-domiciliar-acs",
  lead: "Quem é o agente comunitário de saúde, o que a Lei 11.350 diz que ele faz, a visita como trabalho de equipe, a atenção domiciliar AD1 e o ACS na Constituição.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-abordagem-familiar-comunitaria",
      why: "Genograma, ecomapa e o trabalho com a comunidade",
    },
    {
      kind: "topico",
      slug: "sus-aps-estrategia-saude-familia",
      why: "A equipe de saúde da família em que o ACS trabalha",
    },
  ],
  sources: ACS_SRC,
};
