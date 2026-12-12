import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula de IESCG I (tema 2): princípios e diretrizes do SUS. O que a
 * Constituição chama de diretrizes (art. 198), o que a Lei 8.080 chama de
 * princípios (art. 7º, hoje com 16 incisos) e como os manuais os reclassificam.
 *
 * A aula separa três coisas que a prova costuma misturar:
 * - o texto da lei, lido no Planalto em 12/12/2026;
 * - a classificação didática do Ministério da Saúde (princípios doutrinários e
 *   organizativos), lida na página do SUS no gov.br na mesma data;
 * - a classificação de um autor (Carvalho, 2013: tecnoassistenciais e
 *   tecnogerenciais).
 * Nenhuma das classificações está na lei; “equidade” não aparece no art. 7º
 * da Lei 8.080 e aparece no Decreto 7.508 (art. 13, I).
 */

const norma = (book: string, section: string, locator: string): Provenance => ({
  book,
  section,
  locator,
});

export const PRINCIPIOS_SRC = {
  cf196: norma("constituicao-federal-1988", "Direito à saúde", "art. 196"),
  cf198: norma(
    "constituicao-federal-1988",
    "Sistema único e diretrizes",
    "art. 198, caput e I a III",
  ),
  ec140: norma(
    "emenda-constitucional-140-2026",
    "Agentes comunitários e de endemias",
    "art. 1º (art. 198, IV, da CF)",
  ),
  cf199: norma("constituicao-federal-1988", "Iniciativa privada", "art. 199, § 1º"),
  cf199Vedacoes: norma(
    "constituicao-federal-1988",
    "Vedações à iniciativa privada",
    "art. 199, §§ 2º a 4º",
  ),
  cf200: norma("constituicao-federal-1988", "Atribuições do SUS", "art. 200, I a VIII"),
  l8080Art1e4: norma("lei-8080-1990", "Abrangência e composição do SUS", "arts. 1º e 4º"),
  l8080Art6: norma(
    "lei-8080-1990",
    "Campo de atuação",
    "art. 6º, I a XIII e §§ 1º a 3º (alterações de 2023 e 2026)",
  ),
  l8080Art2: norma("lei-8080-1990", "A saúde como direito", "art. 2º"),
  l8080Art3: norma(
    "lei-8080-1990",
    "Determinantes e condicionantes",
    "art. 3º (redação da Lei 12.864/2013)",
  ),
  l8080Art5: norma(
    "lei-8080-1990",
    "Objetivos do SUS",
    "art. 5º (III com redação da Lei 15.571/2026)",
  ),
  l8080Art7: norma("lei-8080-1990", "Princípios", "art. 7º, caput e I a XVI"),
  l8080Art7II: norma("lei-8080-1990", "Integralidade", "art. 7º, II"),
  l8080Art7IX: norma("lei-8080-1990", "Descentralização", "art. 7º, IX"),
  l8080Art8: norma("lei-8080-1990", "Organização regionalizada e hierarquizada", "art. 8º"),
  l8080Art9: norma("lei-8080-1990", "Direção única", "art. 9º"),
  l8080Art24: norma("lei-8080-1990", "Participação complementar", "arts. 24 e 25"),
  l8142: norma("lei-8142-1990", "Conferências e conselhos", "art. 1º"),
  d7508Art11: norma("decreto-7508-2011", "Acesso ordenado", "arts. 11 e 13, I"),
  msPrincipios: norma(
    "ms-pagina-sus-estrutura-principios",
    "Princípios do SUS",
    "seção “Princípios do SUS”",
  ),
  msOrganizativos: norma(
    "ms-pagina-sus-estrutura-principios",
    "Princípios organizativos",
    "seção “Princípios Organizativos”",
  ),
  carvClassificacao: norma(
    "carvalho-2013-saude-publica-no-brasil",
    "Diretrizes e princípios do SUS",
    "seção “Diretrizes e princípios fundamentais do SUS”",
  ),
} as const satisfies Record<string, Provenance>;

const S = PRINCIPIOS_SRC;
const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const blocks: SummaryBlock[] = [
  {
    type: "destaque",
    tone: "conceito",
    title: "A ideia central",
    text: "A **Constituição** dá ao SUS **diretrizes** (art. 198): descentralização, atendimento integral, participação da comunidade e, desde 2026, a atuação obrigatória dos agentes comunitários e de endemias. A **Lei 8.080** acrescenta **princípios** (art. 7º), hoje em **16 incisos**, começando pela universalidade e pela integralidade. A divisão em “doutrinários” e “organizativos” é **didática**: ajuda a estudar, mas não está escrita na lei.",
  },
  {
    type: "destaque",
    tone: "memorize",
    title: "Equidade não está na Lei 8.080",
    text: "O art. 7º fala em **igualdade** da assistência (inciso IV), não em equidade. A equidade aparece no **Decreto 7.508** (art. 13, I) e é ensinada pelo Ministério da Saúde como princípio do SUS. Se a questão pedir “o que diz a Lei 8.080”, não marque equidade.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-lei-x-classificacao" },
    caption:
      "À esquerda, o que a Constituição e a Lei 8.080 escrevem; à direita, como a página do SUS no gov.br ensina. A mesma ideia pode ter nomes diferentes nos dois lados.",
  },

  { type: "secao", title: "1. O fundamento: saúde como direito" },
  {
    type: "texto",
    text: "Tudo começa no art. 196 da Constituição: saúde é **direito de todos e dever do Estado**, garantida por **políticas sociais e econômicas** que reduzam o risco de doença e pelo **acesso universal e igualitário**. A Lei 8.080 repete a ideia em outras palavras: a saúde é **direito fundamental** do ser humano, e o dever do Estado **não exclui** o das pessoas, da família, das empresas e da sociedade (art. 2º).",
  },
  {
    type: "texto",
    text: "O art. 3º da lei lista fatores que determinam e condicionam a saúde: alimentação, moradia, saneamento básico, meio ambiente, trabalho, renda, educação, **atividade física** (incluída em 2013), transporte, lazer e acesso a bens e serviços essenciais. Os níveis de saúde **expressam a organização social e econômica** do país.",
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "Texto atualizado em 2026",
    text: "O art. 5º, III, que define como objetivo do SUS a assistência por ações de promoção, proteção e recuperação, ganhou em 2026 (Lei 15.571) o trecho “com o estímulo ao **autocuidado responsável**”. Material anterior traz a redação antiga.",
  },
  fontes(S.cf196, S.l8080Art2, S.l8080Art3, S.l8080Art5),

  { type: "secao", title: "2. O que é o SUS e o que ele faz" },
  {
    type: "texto",
    text: "A Lei 8.080 vale para **todas** as ações e serviços de saúde do país, executados por pessoas físicas ou jurídicas, públicas ou privadas (art. 1º). O **SUS**, porém, é o conjunto de ações e serviços prestados por órgãos e instituições **públicas** federais, estaduais e municipais, da administração direta e indireta e das fundações públicas; a iniciativa privada pode participar em caráter **complementar** (art. 4º).",
  },
  {
    type: "esquema",
    spec: { kind: "sus-campo-atuacao" },
    caption:
      "As atribuições do SUS na Constituição (art. 200) e o que a Lei 8.080 (art. 6º) acrescenta. O SUS vai muito além da assistência médica individual.",
  },
  {
    type: "lista",
    items: [
      "**Vigilância sanitária (art. 6º, § 1º):** ações para eliminar, diminuir ou prevenir riscos à saúde e intervir em problemas sanitários do ambiente, da produção e circulação de bens e da prestação de serviços.",
      "**Vigilância epidemiológica (§ 2º):** ações que permitem conhecer, detectar ou prevenir mudanças nos determinantes da saúde, para recomendar e adotar medidas de prevenção e controle.",
      "**Saúde do trabalhador (§ 3º):** ações, por meio das vigilâncias, de promoção, proteção, recuperação e reabilitação da saúde de quem está exposto a riscos do trabalho.",
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "O art. 6º também mudou",
    text: "A **saúde bucal** entrou no campo de atuação em 2023, junto com a política de informação e assistência toxicológica; em 2026, a Lei 15.471 incluiu o **Complexo Econômico-Industrial da Saúde** (alínea f do inciso I e inciso XIII). Listas antigas não trazem esses itens.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Limites ao privado (art. 199)",
    text: "Além de complementar, o privado tem limites: é **vedado** destinar recursos públicos a auxílios ou subvenções para instituições **com fins lucrativos** (§ 2º); é vedada a participação de **empresas ou capital estrangeiro** na assistência, salvo nos casos da lei (§ 3º); e é vedada **toda comercialização** de órgãos, tecidos, substâncias humanas, sangue e derivados (§ 4º).",
  },
  fontes(S.l8080Art1e4, S.cf200, S.l8080Art6, S.cf199Vedacoes),

  { type: "secao", title: "3. As diretrizes da Constituição (art. 198)" },
  {
    type: "texto",
    text: "O art. 198 diz que as ações e serviços públicos de saúde integram uma **rede regionalizada e hierarquizada** e formam um **sistema único**, organizado por diretrizes:",
  },
  {
    type: "lista",
    items: [
      "**I · descentralização**, com **direção única** em cada esfera de governo;",
      "**II · atendimento integral**, com **prioridade** para as atividades **preventivas**, sem prejuízo dos serviços assistenciais;",
      "**III · participação da comunidade**;",
      "**IV · atuação obrigatória e permanente** de agentes comunitários de saúde e de agentes de combate às endemias, atividade essencial ao SUS e exclusiva de Estado (EC 140/2026).",
    ],
  },
  {
    type: "esquema",
    spec: { kind: "sus-diretrizes-cf" },
    caption: "Cada diretriz do art. 198 e a norma que a detalha. O inciso IV é de outubro de 2026.",
  },
  fontes(S.cf198, S.ec140, S.l8080Art7IX, S.l8080Art7II, S.l8142),

  { type: "secao", title: "4. Os princípios da Lei 8.080 (art. 7º)" },
  {
    type: "texto",
    text: "O art. 7º manda que os serviços públicos **e os privados contratados ou conveniados** que integram o SUS sigam as diretrizes do art. 198 e, além delas, os princípios dos incisos. Repare: o hospital filantrópico conveniado também está sujeito a eles.",
  },
  {
    type: "esquema",
    spec: { kind: "sus-art7-mapa" },
    caption:
      "Os 16 incisos do art. 7º em seis grupos. Os grupos são do Atlas, para estudar; a lei só numera.",
  },
  {
    type: "tabela",
    caption: "Os incisos que mais caem, em palavras próprias",
    head: ["Inciso", "O que diz"],
    rows: [
      ["I · universalidade", "acesso aos serviços em **todos os níveis** de assistência"],
      [
        "II · integralidade",
        "conjunto **articulado e contínuo** de ações preventivas e curativas, individuais e coletivas, para cada caso, em todos os níveis",
      ],
      [
        "III · autonomia",
        "preservar a autonomia das pessoas na defesa de sua integridade física e moral",
      ],
      ["IV · igualdade", "assistência **sem preconceitos ou privilégios** de qualquer espécie"],
      [
        "V e VI · informação",
        "a pessoa atendida tem direito à informação sobre sua saúde; divulgar o que os serviços oferecem",
      ],
      [
        "VII · epidemiologia",
        "usar a epidemiologia para definir **prioridades**, alocar recursos e orientar programas",
      ],
      ["VIII · participação", "participação da comunidade"],
      [
        "IX · descentralização",
        "direção única em cada esfera; **ênfase nos municípios**; regionalização e hierarquização da rede",
      ],
      ["XII · resolutividade", "capacidade de resolução dos serviços em todos os níveis"],
      ["XVI · humanização", "atenção humanizada (incluída em 2025)"],
    ],
  },
  {
    type: "destaque",
    tone: "atencao",
    title: "O art. 7º cresceu",
    text: "Hoje o art. 7º tem o **XIV** (atendimento especializado a mulheres e vítimas de violência doméstica, com redação de 2017), o **XV** (proteção dos direitos humanos e atenção a maus-tratos e violência sexual contra crianças e adolescentes, 2023) e o **XVI** (atenção humanizada, 2025). Material antigo pode trazer uma lista menor.",
  },
  fontes(S.l8080Art7),

  { type: "secao", title: "5. Universalidade, igualdade e equidade" },
  {
    type: "esquema",
    spec: { kind: "sus-universal-igual-equidade" },
    caption:
      "As três palavras que a prova mistura, cada uma com um exemplo de UBS. A equidade vem do Decreto 7.508 e da classificação do Ministério, não da Lei 8.080.",
  },
  {
    type: "texto",
    text: "**Universalidade** responde a “quem tem direito?”: todos, em todos os níveis. **Igualdade** responde a “como tratar?”: sem preconceito nem privilégio. **Equidade**, como o Ministério da Saúde a ensina, é reconhecer que as necessidades são diferentes e **investir mais onde a carência é maior**. O Decreto 7.508 traduz isso no acesso: ele é **ordenado pela atenção primária**, pela **gravidade do risco** individual e coletivo e pela ordem de chegada (art. 11), e os entes devem garantir transparência, integralidade e **equidade** no acesso (art. 13, I).",
  },
  {
    type: "destaque",
    tone: "aprofundar",
    title: "Equidade pelo quê?",
    text: "Carvalho (2013) defende que, no SUS, tratar diferente só se justifica por **necessidade de saúde**, não pela renda: priorizar alguém só porque é pobre, sem necessidade de saúde maior, não seria equidade. É uma leitura do autor, útil para discutir casos.",
  },
  fontes(S.msPrincipios, S.d7508Art11, S.l8080Art7, S.carvClassificacao),

  { type: "secao", title: "6. Integralidade" },
  {
    type: "esquema",
    spec: { kind: "sus-integralidade" },
    caption:
      "Integralidade na lei: preventivo e curativo, individual e coletivo, em todos os níveis; na Constituição, prioridade à prevenção sem abandonar a assistência.",
  },
  {
    type: "texto",
    text: "A integralidade junta o que costuma andar separado: **prevenir e tratar**, a **consulta e a ação coletiva**, a **UBS e o hospital**, sem que o cuidado se perca na passagem. A página do SUS acrescenta que a integralidade olha a pessoa **como um todo** e pede a articulação da saúde com outras políticas públicas (atuação **intersetorial**).",
  },
  {
    type: "destaque",
    tone: "clinica",
    title: "Na UBS",
    text: "A equipe que acompanha a hipertensão de um usuário também faz a visita domiciliar, a ação educativa no grupo e o encaminhamento para a especialidade quando ele precisa, e recebe de volta a informação. Se o cuidado para em qualquer ponto, a integralidade falhou.",
  },
  fontes(S.l8080Art7II, S.cf198, S.msPrincipios),

  { type: "secao", title: "7. Os princípios que organizam o sistema" },
  {
    type: "lista",
    items: [
      "**Descentralização com direção única:** cada esfera tem um gestor (Ministério da Saúde, secretaria estadual, secretaria municipal), com ênfase nos **municípios** (Lei 8.080, arts. 7º, IX, e 9º).",
      "**Regionalização e hierarquização:** os serviços se organizam por **região** e em **níveis de complexidade crescente** (art. 8º).",
      "**Participação da comunidade:** conferências e conselhos de saúde em cada esfera (Lei 8.142, art. 1º).",
      "**Recursos conjugados e sem duplicidade:** as três esferas somam meios e evitam fazer duas vezes a mesma coisa (art. 7º, XI e XIII).",
      "**Complementaridade do privado:** quando o público não basta para cobrir uma área, o SUS pode contratar o privado, por contrato ou convênio, com preferência às filantrópicas e sem fins lucrativos (arts. 24 e 25; CF, art. 199, § 1º).",
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Descentralização × regionalização",
    text: "**Descentralizar** é redistribuir poder e responsabilidade **entre as esferas** de governo (quem decide). **Regionalizar** é organizar os serviços **no espaço**, numa região com população e limites definidos (onde se atende). Um município tem direção própria e, ainda assim, pode depender da região para o hospital.",
  },
  fontes(
    S.l8080Art7IX,
    S.l8080Art9,
    S.l8080Art8,
    S.l8142,
    S.l8080Art24,
    S.cf199,
    S.msOrganizativos,
  ),

  { type: "secao", title: "8. Três classificações, uma lei" },
  {
    type: "tabela",
    caption: "A mesma matéria em três arrumações",
    head: ["Quem classifica", "Grupo 1", "Grupo 2"],
    rows: [
      [
        "Constituição e Lei 8.080",
        "**diretrizes** (CF, art. 198)",
        "**princípios** (Lei 8.080, art. 7º)",
      ],
      [
        "Ministério da Saúde (página do SUS)",
        "**princípios**: universalização, equidade, integralidade",
        "**organizativos**: regionalização e hierarquização; descentralização e comando único; participação popular",
      ],
      [
        "Carvalho (2013)",
        "**tecnoassistenciais**: universalidade, igualdade, equidade, integralidade, intersetorialidade, informação, autonomia, resolutividade, epidemiologia",
        "**tecnogerenciais**: descentralização, regionalização, hierarquização, gestor único, recursos conjugados, sem duplicidade, privado complementar, financiamento tripartite, participação",
      ],
    ],
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Há mais de uma lista de organizativos",
    text: "A página atual do Ministério traz **três** princípios organizativos. Publicações mais antigas do Ministério, como o **ABC do SUS** usado nos slides da disciplina, listam **cinco**: regionalização e hierarquização, **resolubilidade**, descentralização, participação dos cidadãos e **complementaridade do setor privado**. Nenhuma das duas está na lei; na prova, siga a lista que a professora adotou e saiba que a outra existe.",
  },
  {
    type: "destaque",
    tone: "prova",
    title: "Como responder",
    text: "Se a questão citar a **lei**, use o vocabulário da lei (diretriz no art. 198; princípio no art. 7º). Se pedir a classificação **doutrinária e organizativa**, use a do Ministério e saiba que ela é didática. Descentralização e participação aparecem **nas duas listas da lei**: na CF como diretriz e na Lei 8.080 como princípio.",
  },
  fontes(S.cf198, S.l8080Art7, S.msPrincipios, S.msOrganizativos, S.carvClassificacao),

  { type: "secao", title: "9. Na UBS e nas outras matérias" },
  {
    type: "cartoes",
    items: [
      {
        title: "Autonomia e informação",
        blocks: [
          {
            type: "texto",
            text: "Explicar ao usuário o que ele tem e as opções de cuidado, e respeitar a decisão dele, é cumprir os incisos III e V do art. 7º. É a mesma conversa da ética médica em HM I.",
          },
        ],
      },
      {
        title: "Epidemiologia",
        blocks: [
          {
            type: "texto",
            text: "Quando a equipe prioriza o grupo de hipertensos porque o território tem muitos, aplica o inciso VII: epidemiologia para escolher prioridades.",
          },
        ],
      },
      {
        title: "Participação",
        blocks: [
          {
            type: "texto",
            text: "O conselho municipal e as conferências são a participação da comunidade (CF, art. 198, III; Lei 8.142). No PIC, ouvir a comunidade no diagnóstico é a mesma diretriz em escala pequena.",
          },
        ],
      },
    ],
  },
  fontes(S.l8080Art7, S.cf198, S.l8142),

  { type: "secao", title: "10. Armadilhas de prova" },
  {
    type: "lista",
    ordered: true,
    items: [
      "**“A equidade é princípio expresso no art. 7º da Lei 8.080.”** Errado: o inciso IV fala em **igualdade**; a equidade aparece no Decreto 7.508 (art. 13, I) e na classificação do Ministério.",
      "**“Universalidade e igualdade são a mesma coisa.”** Errado: universalidade diz **quem** tem acesso (todos, em todos os níveis); igualdade diz **como** é a assistência (sem preconceito nem privilégio).",
      "**“A Constituição divide os princípios em doutrinários e organizativos.”** Errado: a Constituição fala em **diretrizes**; doutrinários e organizativos é classificação **didática**.",
      "**“Integralidade é garantir acesso ao hospital.”** Incompleto: é o conjunto **articulado e contínuo** de ações preventivas e curativas, individuais e coletivas, em **todos** os níveis.",
      "**“Descentralizar é o mesmo que regionalizar.”** Errado: descentralizar redistribui responsabilidade entre esferas; regionalizar organiza serviços num espaço geográfico.",
    ],
  },
  fontes(S.l8080Art7, S.d7508Art11, S.cf198, S.l8080Art7II, S.msOrganizativos),

  {
    type: "caderno",
    title: "Princípios e diretrizes: para o caderno",
    lines: [
      "CF 196: direito de todos, dever do Estado; políticas sociais e econômicas;",
      "  acesso universal e igualitário",
      "Lei 8.080, art. 2º: direito fundamental; dever do Estado não exclui pessoas,",
      "  família, empresas e sociedade · art. 3º: determinantes (+ atividade física)",
      "CF 198 = DIRETRIZES: rede regionalizada e hierarquizada, sistema único",
      "  I descentralização + direção única · II integral, prioridade preventiva",
      "  III participação · IV ACS e ACE obrigatórios (EC 140/2026)",
      "Lei 8.080, art. 7º = PRINCÍPIOS (16 incisos; vale para o privado conveniado)",
      "  I universalidade · II integralidade · IV igualdade · VII epidemiologia",
      "  IX descentralização (municípios; região) · XVI atenção humanizada (2025)",
      "Equidade: NÃO está no art. 7º; Decreto 7.508, art. 13, I; Ministério",
      "Doutrinários (MS): universalização, equidade, integralidade",
      "Organizativos (MS): regionalização/hierarquização, descentralização/comando",
      "  único, participação popular",
      "Descentralizar = entre esferas · Regionalizar = no espaço",
      "CF 200: vigilâncias, insumos, formação, saneamento, ciência, alimentos, ambiente",
      "Lei 8.080, art. 4º: SUS = público; privado complementar",
      "CF 199: sem subvenção a lucrativo; sem capital estrangeiro; sem venda de órgão",
    ],
  },

  { type: "secao", title: "Perguntas para fixar" },
  {
    type: "perguntas",
    items: [
      {
        q: "Como a Constituição chama os itens do art. 198, e como a Lei 8.080 chama os do art. 7º?",
        a: "A Constituição chama de diretrizes; a Lei 8.080, de princípios.",
        sources: toSourceRefs([S.cf198, S.l8080Art7]),
      },
      {
        q: "Quais são as diretrizes do art. 198 da Constituição hoje?",
        a: "Descentralização com direção única em cada esfera; atendimento integral com prioridade preventiva; participação da comunidade; e, desde a EC 140/2026, atuação obrigatória e permanente de ACS e ACE.",
        sources: toSourceRefs([S.cf198, S.ec140]),
      },
      {
        q: "Quantos incisos tem hoje o art. 7º da Lei 8.080, e qual foi o último incluído?",
        a: "Dezesseis; o XVI, atenção humanizada, incluído em 2025.",
        sources: toSourceRefs([S.l8080Art7]),
      },
      {
        q: "A equidade está escrita no art. 7º da Lei 8.080?",
        a: "Não. O art. 7º fala em igualdade (IV); a equidade aparece no Decreto 7.508 (art. 13, I) e na classificação do Ministério da Saúde.",
        sources: toSourceRefs([S.l8080Art7, S.d7508Art11, S.msPrincipios]),
      },
      {
        q: "Diferencie universalidade de igualdade.",
        a: "Universalidade: acesso de todos, em todos os níveis de assistência. Igualdade: assistência sem preconceitos ou privilégios de qualquer espécie.",
        sources: toSourceRefs([S.l8080Art7]),
      },
      {
        q: "Como a lei define integralidade?",
        a: "Conjunto articulado e contínuo de ações e serviços preventivos e curativos, individuais e coletivos, exigidos para cada caso em todos os níveis de complexidade.",
        sources: toSourceRefs([S.l8080Art7II]),
      },
      {
        q: "Quais são os princípios organizativos na classificação do Ministério da Saúde?",
        a: "Regionalização e hierarquização; descentralização e comando único; participação popular.",
        sources: toSourceRefs([S.msOrganizativos]),
      },
      {
        q: "Os princípios do art. 7º valem para um hospital privado conveniado ao SUS?",
        a: "Sim: o caput inclui os serviços privados contratados ou conveniados que integram o SUS.",
        sources: toSourceRefs([S.l8080Art7]),
      },
      {
        q: "Qual a diferença entre descentralização e regionalização?",
        a: "Descentralização redistribui poder e responsabilidade entre as esferas de governo, com direção única em cada uma; regionalização organiza os serviços num espaço geográfico, em rede hierarquizada.",
        sources: toSourceRefs([S.l8080Art7IX, S.l8080Art8, S.msOrganizativos]),
      },
      {
        q: "Cite três atribuições do SUS no art. 200 da Constituição que vão além da assistência individual.",
        a: "Executar as vigilâncias sanitária e epidemiológica e a saúde do trabalhador; ordenar a formação de recursos humanos; participar do saneamento básico; fiscalizar alimentos e água; colaborar na proteção do meio ambiente.",
        sources: toSourceRefs([S.cf200]),
      },
      {
        q: "Como a Lei 8.080 define vigilância epidemiológica?",
        a: "Conjunto de ações que proporcionam conhecer, detectar ou prevenir mudanças nos determinantes e condicionantes da saúde, para recomendar e adotar medidas de prevenção e controle.",
        sources: toSourceRefs([S.l8080Art6]),
      },
      {
        q: "Como o Decreto 7.508 ordena o acesso?",
        a: "Pela atenção primária, com base na gravidade do risco individual e coletivo e no critério cronológico.",
        sources: toSourceRefs([S.d7508Art11]),
      },
    ],
  },
];

export const susApsPrincipiosDiretrizes: Lesson = {
  areaId: "sus-aps",
  axisId: "principios-diretrizes-sus",
  lead: "Diretrizes da Constituição, princípios da Lei 8.080 e as classificações de manual: o que está escrito, o que é didático e como aparece na UBS.",
  reviewStatus: "pendente",
  blocks,
  next: [
    {
      kind: "topico",
      slug: "sus-aps-reforma-sanitaria",
      why: "De onde vieram essas ideias",
    },
  ],
  sources: PRINCIPIOS_SRC,
};
