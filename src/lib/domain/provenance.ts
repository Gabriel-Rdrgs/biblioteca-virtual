/**
 * De onde vem um conteúdo de estudo: o livro da bibliografia, o capítulo, a
 * seção e a página — para a turma conferir, e para quem revisa saber onde
 * olhar.
 *
 * Todo conteúdo clínico novo (pontos-chave, questões, fichas de nervos)
 * traz pelo menos uma fonte e um estado de revisão. "pendente" marca o que
 * ainda não foi conferido — desde 05/12/2026 não há nenhum registro assim.
 *
 * `page` é a página do **PDF da biblioteca** — é ela que o leitor abre
 * (`/livros/<livro>/ler?pagina=N`). O Moore é um e-book sem numeração
 * impressa; quando o livro tem número impresso (o Lippert), ele vai em
 * `printedPage`, que é o que se cita.
 *
 * Este arquivo é leve (vai para o navegador, nas telas de correção); o
 * schema Zod que valida os dados mora em provenance-schema.ts.
 */

export interface Provenance {
  /** O id do livro no catálogo (lib/data/books.ts). */
  readonly book: string;
  readonly chapter?: string;
  readonly section: string;
  /** Figura, quadro ou tabela: "Quadro 3.9", "Figura B3.13". */
  readonly locator?: string;
  /** Página do PDF da biblioteca (1 = primeira). */
  readonly page?: number;
  /** A página impressa, quando o livro a tem. */
  readonly printedPage?: string;
}

/** O estado de revisão do conteúdo — o mesmo vocabulário do catálogo. */
export type ContentReview = "pendente" | "ok" | "corrigido";

/** Uma fonte pronta para a tela: o que escrever e para onde levar. */
export interface SourceRef {
  readonly label: string;
  readonly href: string;
}

/**
 * Como cada livro aparece numa citação curta. É a edição do **arquivo da
 * biblioteca**, que é o que a página aponta — o Lippert do acervo é a 5ª
 * edição (2013), embora o plano de ensino cite a 7ª.
 */
export const BOOK_SHORT: Readonly<Record<string, string>> = {
  "moore-anatomia-clinica": "Moore, 9ª ed.",
  "cinesiologia-clinica-e-anatomia": "Lippert, 5ª ed.",
  // AES 1: os livros de célula e bioquímica (a edição do arquivo da biblioteca).
  "principios-de-anatomia-e-fisiologia": "Tortora, Princípios de Anatomia e Fisiologia, 14ª ed.",
  "lehninger-principios-de-bioquimica": "Lehninger, 6ª ed.",
  "biologia-celular-e-molecular": "Junqueira & Carneiro, Biologia Celular e Molecular",
  "biologia-molecular-da-celula": "Alberts, Biologia Molecular da Célula",
  "a-celula": "A Célula",
  "guyton-hall-fisiologia-medica": "Guyton & Hall",
  "gartner-tratado-de-histologia": "Gartner, 5ª ed.",
  "histologia-basica-junqueira": "Junqueira, Histologia Básica, 10ª ed.",
  "biologia-de-campbell": "Campbell, Biologia",
  "microbiologia-tortora": "Tortora, Funke & Case, Microbiologia, 12ª ed.",
  // IESCG I: normas e documentos abertos (sem página: a citação é o artigo).
  "constituicao-federal-1988": "CF/1988",
  "decreto-4682-1923-eloy-chaves": "Decreto nº 4.682/1923 (Lei Eloy Chaves)",
  "lei-159-1935": "Lei nº 159/1935",
  "lei-378-1937": "Lei nº 378/1937",
  "lei-1920-1953": "Lei nº 1.920/1953",
  "lei-3807-1960-lops": "Lei nº 3.807/1960 (LOPS)",
  "decreto-lei-72-1966": "Decreto-Lei nº 72/1966",
  "lei-6229-1975": "Lei nº 6.229/1975",
  "lei-6439-1977-sinpas": "Lei nº 6.439/1977 (SINPAS)",
  "decreto-94657-1987-suds": "Decreto nº 94.657/1987 (SUDS)",
  "lei-8080-1990": "Lei nº 8.080/1990",
  "lei-8142-1990": "Lei nº 8.142/1990",
  "decreto-99060-1990": "Decreto nº 99.060/1990",
  "lei-8689-1993": "Lei nº 8.689/1993",
  "emenda-constitucional-140-2026": "EC nº 140/2026",
  "carvalho-2013-saude-publica-no-brasil": "Carvalho, Estud. av., 2013",
  "decreto-7508-2011": "Decreto nº 7.508/2011",
  "lei-complementar-141-2012": "LC nº 141/2012",
  "lei-12401-2011": "Lei nº 12.401/2011",
  "lei-12466-2011": "Lei nº 12.466/2011",
  "ms-pagina-sus-estrutura-principios": "Ministério da Saúde, página “SUS” (gov.br)",
  "paiva-teixeira-2014-reforma-sanitaria": "Paiva e Teixeira, Hist. ciênc. saúde-Manguinhos, 2014",
  "decreto-lei-3832-1941": "Decreto-Lei nº 3.832/1941",
  "oliveira-1999-iapb-sindicato": "Oliveira, Rev. Sociol. Polít., 1999",
  "hochman-2011-vacinacao-variola": "Hochman, Ciênc. saúde coletiva, 2011",
  "oms-declaracao-alma-ata-1978": "Declaração de Alma-Ata (OMS, 1978)",
  "ms-pagina-esf": "Ministério da Saúde, página “ESF”",
  "ms-pagina-esf-equipe": "Ministério da Saúde, página “Equipe de Saúde da Família”",
  "ms-pagina-eap": "Ministério da Saúde, página “eAP”",
  "ms-pagina-emulti": "Ministério da Saúde, páginas “eMulti”",
  "ms-faq-cofinanciamento-aps": "Ministério da Saúde, FAQ do cofinanciamento da APS",
  "ms-pagina-esf-legislacao": "Ministério da Saúde, legislação da ESF",
  "melo-2018-mudancas-pnab": "Melo et al., Saúde Debate, 2018",
  "morosini-2018-pnab-2017": "Morosini et al., Saúde Debate, 2018",
  "filgueiras-2011-acs": "Filgueiras e Silva, Physis, 2011",
  "lei-9836-1999": "Lei nº 9.836/1999",
  "lei-12288-2010-estatuto-igualdade-racial": "Lei nº 12.288/2010 (Estatuto da Igualdade Racial)",
  "lei-13146-2015-lbi": "Lei nº 13.146/2015 (LBI)",
  "decreto-7053-2009-populacao-rua": "Decreto nº 7.053/2009",
  "ms-pnsipn-2017": "Ministério da Saúde, PNSIPN, 3ª ed., 2017",
  "ms-pagina-equidade": "Ministério da Saúde, páginas de equidade",
  "ms-pagina-povos-tradicionais": "Ministério da Saúde, página “Povos e Comunidades Tradicionais”",
  "ms-noticia-sesai-16-anos": "Ministério da Saúde, notícia “Sesai 16 anos” (2026)",
  "ms-pagina-saude-trabalhador": "Ministério da Saúde, páginas de saúde do trabalhador",
  "ms-pagina-pessoa-deficiencia": "Ministério da Saúde, página “Saúde da Pessoa com Deficiência”",
  "buss-2007-determinantes-sociais": "Buss e Pellegrini Filho, Physis, 2007",
  "ms-promocao-saude-caderno-1-2021":
    "Ministério da Saúde, Promoção da Saúde: aproximações ao tema, 2021",
  "oms-carta-ottawa-1986": "OMS, Carta de Ottawa (1986)",
  "ms-pneps-2009": "Ministério da Saúde, PNEPS (2009)",
  "ms-pnep-sus-2013": "Ministério da Saúde, PNEP-SUS (2013)",
  "ms-pagina-pneps": "Ministério da Saúde, página da PNEPS",
  "lei-11350-2006": "Lei nº 11.350/2006 (ACS e ACE)",
  "ms-caderno-atencao-domiciliar-v1-2012":
    "Ministério da Saúde, Caderno de Atenção Domiciliar v. 1, 2012",
  "ms-pagina-melhor-em-casa": "Ministério da Saúde, página “Melhor em Casa”",
  "pereira-2009-genograma-ecomapa": "Pereira et al., Rev Bras Enferm, 2009",
  "ms-pagina-saude-ambiental": "Ministério da Saúde, páginas de saúde ambiental",
  "oms-clima-saude-2023": "OMS, Climate change and health (2023)",
  "oms-uma-so-saude-2026": "OMS, One Health (2026)",
  "veiga-2020-saude-sustentabilidade": "Veiga, Estudos Avançados, 2020",
  "moraes-filho-2024-enfermagem-saude-planetaria":
    "Moraes Filho e Tavares, Texto Contexto Enferm, 2024",
  "dias-2009-saude-ambiental-aps": "Dias et al., Ciênc Saúde Coletiva, 2009",
};

/** "Moore, 9ª ed., cap. 3 — Plexo braquial · Quadro 3.8 · PDF p. 291". */
export function sourceLabel(p: Provenance): string {
  const book = BOOK_SHORT[p.book] ?? p.book;
  const head = p.chapter ? `${book}, cap. ${p.chapter}` : book;
  const page = p.printedPage ? `p. ${p.printedPage}` : p.page ? `PDF p. ${p.page}` : null;
  return [`${head} — ${p.section}`, p.locator, page].filter(Boolean).join(" · ");
}

/** O leitor do livro na página da fonte (ou a ficha do livro, sem página). */
export function sourceHref(p: Provenance): string {
  const slug = encodeURIComponent(p.book);
  return p.page ? `/livros/${slug}/ler?pagina=${p.page}` : `/livros/${slug}`;
}

export function toSourceRefs(list: readonly Provenance[] | undefined): SourceRef[] {
  return (list ?? []).map((p) => ({ label: sourceLabel(p), href: sourceHref(p) }));
}
