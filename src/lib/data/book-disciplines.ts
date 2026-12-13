import type { BookDisciplineLink } from "@/lib/domain/types";

/**
 * Book-to-discipline links, one row per appearance in a teaching plan.
 *
 * Four titles appear in two plans each — Gartner, Mattos, Faintuch and
 * Gusso. They have a single Book record and two links, which is what lets
 * the catalogue say "bibliografia básica aqui, complementar ali" instead
 * of showing the same book twice.
 */
export const bookDisciplines: readonly BookDisciplineLink[] = [
  // ---------------------------------------------------------------- MAC I
  {
    bookId: "moore-anatomia-clinica",
    disciplineId: "mac-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "gartner-tratado-de-histologia",
    disciplineId: "mac-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "parasitologia-contemporanea",
    disciplineId: "mac-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "netter-anatomia-clinica",
    disciplineId: "mac-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "cinesiologia-clinica-e-anatomia",
    disciplineId: "mac-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "embriologia-basica",
    disciplineId: "mac-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "rey-parasitologia",
    disciplineId: "mac-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "abrahamsohn-histologia",
    disciplineId: "mac-1",
    bibliographyType: "complementar",
    priority: 2,
  },

  // ---------------------------------------------------------------- AES 2
  {
    bookId: "biologia-molecular-da-celula",
    disciplineId: "aes-2",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "biologia-celular-e-molecular",
    disciplineId: "aes-2",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "gartner-tratado-de-histologia",
    disciplineId: "aes-2",
    bibliographyType: "basica",
    priority: 1,
    notes: "Também é bibliografia básica em Morfofuncional Aplicado à Clínica I.",
  },
  { bookId: "a-celula", disciplineId: "aes-2", bibliographyType: "complementar", priority: 2 },
  {
    bookId: "biologia-do-desenvolvimento",
    disciplineId: "aes-2",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "introducao-a-genetica",
    disciplineId: "aes-2",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "guyton-hall-fisiologia-medica",
    disciplineId: "aes-2",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "biologia-de-campbell",
    disciplineId: "aes-2",
    bibliographyType: "complementar",
    priority: 2,
  },

  // ----------------------------------------------------------------- HA I
  {
    bookId: "bates-propedeutica-medica-essencial",
    disciplineId: "ha-1",
    bibliographyType: "basica",
    priority: 1,
  },
  { bookId: "porto-exame-clinico", disciplineId: "ha-1", bibliographyType: "basica", priority: 1 },
  {
    bookId: "rocco-semiologia-medica",
    disciplineId: "ha-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "biosseguranca-e-controle-de-infeccoes",
    disciplineId: "ha-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "martins-semiologia-clinica",
    disciplineId: "ha-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "semiologia-do-adulto",
    disciplineId: "ha-1",
    bibliographyType: "complementar",
    priority: 2,
    notes: "É bibliografia básica em Humanidades Médicas I.",
  },
  {
    bookId: "porto-semiologia-medica",
    disciplineId: "ha-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "suporte-basico-a-vida",
    disciplineId: "ha-1",
    bibliographyType: "complementar",
    priority: 2,
  },

  // ----------------------------------------------------------------- IC I
  {
    bookId: "etica-em-pesquisa",
    disciplineId: "ic-1",
    bibliographyType: "basica",
    priority: 1,
    notes: "Também aparece como complementar em Humanidades Médicas I.",
  },
  {
    bookId: "saude-baseada-em-evidencias",
    disciplineId: "ic-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "metodologia-cientifica-area-da-saude",
    disciplineId: "ic-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "bioetica-direito-e-medicina",
    disciplineId: "ic-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "medicina-baseada-em-evidencias",
    disciplineId: "ic-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "fundamentos-de-metodologia-cientifica",
    disciplineId: "ic-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "tecnicas-de-pesquisa",
    disciplineId: "ic-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "redacao-de-artigos-cientificos",
    disciplineId: "ic-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },

  // -------------------------------------------------------------- IESCG I
  {
    bookId: "tratado-medicina-familia-comunidade",
    disciplineId: "iescg-1",
    bibliographyType: "basica",
    priority: 1,
    notes: "Também aparece como complementar em Humanidades Médicas I.",
  },
  {
    bookId: "manual-acm-de-terapeutica",
    disciplineId: "iescg-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "clinica-medica-na-pratica-diaria",
    disciplineId: "iescg-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "atencao-a-saude-de-populacoes-vulneraveis",
    disciplineId: "iescg-1",
    bibliographyType: "complementar",
    priority: 2,
    notes: "Repetida no plano, também sob “Outras Referências”.",
  },
  {
    bookId: "epidemiologia-basica",
    disciplineId: "iescg-1",
    bibliographyType: "outras_referencias",
    priority: 3,
  },
  {
    bookId: "sus-esquematizado",
    disciplineId: "iescg-1",
    bibliographyType: "outras_referencias",
    priority: 3,
  },
  {
    bookId: "sociologia-da-saude",
    disciplineId: "iescg-1",
    bibliographyType: "outras_referencias",
    priority: 3,
  },
  {
    bookId: "direito-a-diversidade",
    disciplineId: "iescg-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "historia-e-cultura-afro-brasileira",
    disciplineId: "iescg-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "processos-normativos-da-familia",
    disciplineId: "iescg-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "manual-mcwhinney",
    disciplineId: "iescg-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "medicina-ambulatorial",
    disciplineId: "iescg-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },

  // Normas e documentos abertos de IESCG I (fonte das aulas de SUS e APS).
  {
    bookId: "constituicao-federal-1988",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "decreto-4682-1923-eloy-chaves",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-159-1935",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-378-1937",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-1920-1953",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-3807-1960-lops",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "decreto-lei-72-1966",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-6229-1975",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-6439-1977-sinpas",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "decreto-94657-1987-suds",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-8080-1990",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-8142-1990",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "decreto-99060-1990",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-8689-1993",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "emenda-constitucional-140-2026",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "carvalho-2013-saude-publica-no-brasil",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },

  {
    bookId: "decreto-7508-2011",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-complementar-141-2012",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-12401-2011",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-12466-2011",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-sus-estrutura-principios",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "paiva-teixeira-2014-reforma-sanitaria",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "decreto-lei-3832-1941",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "oliveira-1999-iapb-sindicato",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "hochman-2011-vacinacao-variola",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "oms-declaracao-alma-ata-1978",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-esf",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-esf-equipe",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-eap",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-emulti",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-faq-cofinanciamento-aps",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-esf-legislacao",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "melo-2018-mudancas-pnab",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "morosini-2018-pnab-2017",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "filgueiras-2011-acs",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-9836-1999",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-12288-2010-estatuto-igualdade-racial",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "lei-13146-2015-lbi",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "decreto-7053-2009-populacao-rua",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pnsipn-2017",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-equidade",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-povos-tradicionais",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-noticia-sesai-16-anos",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-saude-trabalhador",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "ms-pagina-pessoa-deficiencia",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  {
    bookId: "buss-2007-determinantes-sociais",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 3,
  },
  // ----------------------------------------------------------------- HM I
  {
    bookId: "codigo-de-etica-medica-2019",
    disciplineId: "hm-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "semiologia-do-adulto",
    disciplineId: "hm-1",
    bibliographyType: "basica",
    priority: 1,
    notes: "É bibliografia complementar em Habilidades e Atitudes I.",
  },
  {
    bookId: "por-tras-do-jaleco-branco",
    disciplineId: "hm-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "lei-15378-2026-estatuto-direitos-do-paciente",
    disciplineId: "hm-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "resolucao-cne-ces-3-2025-dcn-medicina",
    disciplineId: "hm-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "etica-em-pesquisa",
    disciplineId: "hm-1",
    bibliographyType: "complementar",
    priority: 2,
    notes: "É bibliografia básica em Iniciação Científica I.",
  },
  {
    bookId: "tratado-medicina-familia-comunidade",
    disciplineId: "hm-1",
    bibliographyType: "complementar",
    priority: 2,
    notes: "É bibliografia básica em IESCG I.",
  },
  {
    bookId: "direito-a-diferenca-v2",
    disciplineId: "hm-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "nem-so-de-ciencia-se-faz-a-cura",
    disciplineId: "hm-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "medicina-centrada-na-pessoa",
    disciplineId: "hm-1",
    bibliographyType: "complementar",
    priority: 2,
  },

  // ---------------------------------------------------------------- AES 1
  {
    bookId: "historia-da-medicina-porter",
    disciplineId: "aes-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "saude-publica-bases-conceituais",
    disciplineId: "aes-1",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "principios-de-anatomia-e-fisiologia",
    disciplineId: "aes-1",
    bibliographyType: "basica",
    priority: 1,
    notes: "Repetida no plano, idêntica, sob “Bibliografia Básica Virtual”.",
  },
  {
    bookId: "as-novas-faces-da-medicina",
    disciplineId: "aes-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "uma-introducao-a-medicina-o-medico",
    disciplineId: "aes-1",
    bibliographyType: "basica_virtual",
    priority: 2,
  },
  {
    bookId: "codigo-de-etica-medica-2010",
    disciplineId: "aes-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  { bookId: "saude-global", disciplineId: "aes-1", bibliographyType: "complementar", priority: 2 },
  {
    bookId: "politica-nacional-de-saude",
    disciplineId: "aes-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "medicina-antiga",
    disciplineId: "aes-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "cartas-aos-estudantes-de-medicina",
    disciplineId: "aes-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "latest-in-healthcare-management",
    disciplineId: "aes-1",
    bibliographyType: "complementar",
    priority: 2,
  },
  // ------------------------------------------------- acervo da turma
  // Posted by the class; linked to the discipline they support, not cited by its plan.
  {
    bookId: "netter-atlas-de-anatomia-humana",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "netter-anatomia-para-colorir",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "netter-flash-cards-de-anatomia",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "parasitologia-humana-neves",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "fundamentos-de-genetica",
    disciplineId: "aes-2",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "genetica-humana-borges-osorio",
    disciplineId: "aes-2",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "grays-anatomia",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "bates-propedeutica-medica",
    disciplineId: "ha-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "lehninger-principios-de-bioquimica",
    disciplineId: "aes-2",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  // Lote de novembro: embriologia e histologia ficam com MAC I.
  {
    bookId: "embriologia-clinica",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
  {
    bookId: "histologia-basica-junqueira",
    disciplineId: "mac-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },

  // ---------------------------------------------------------------- AES 3
  {
    bookId: "imunologia-celular-e-molecular-abbas",
    disciplineId: "aes-3",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "roitt-fundamentos-de-imunologia",
    disciplineId: "aes-3",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "microbiologia-medica-jawetz",
    disciplineId: "aes-3",
    bibliographyType: "basica",
    priority: 1,
  },
  {
    bookId: "imunologia-basica-abbas",
    disciplineId: "aes-3",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "coura-doencas-infecciosas-e-parasitarias",
    disciplineId: "aes-3",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "mims-microbiologia-medica-e-imunologia",
    disciplineId: "aes-3",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "goldman-cecil-medicina",
    disciplineId: "aes-3",
    bibliographyType: "complementar",
    priority: 2,
  },
  {
    bookId: "levinson-microbiologia-medica-e-imunologia",
    disciplineId: "aes-3",
    bibliographyType: "complementar",
    priority: 2,
  },
  // Postado pela turma; o plano não o cita, mas é o assunto da matéria.
  {
    bookId: "microbiologia-tortora",
    disciplineId: "aes-3",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },

  // ---------------------------------------------------------------- IESCG I
  {
    bookId: "iescg-1-ubs-02-santa-maria-territorio",
    disciplineId: "iescg-1",
    bibliographyType: "acervo_da_turma",
    priority: 4,
  },
];
