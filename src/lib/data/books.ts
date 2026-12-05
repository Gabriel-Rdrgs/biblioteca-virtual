import type {
  AccessType,
  Book,
  BookFile,
  CoverMotif,
  DisciplineId,
  MaterialKind,
  ReviewStatus,
  Visibility,
} from "@/lib/domain/types";

/** Date the first seven teaching plans were transcribed (AES 3 came on 20/11). */
const CATALOGUED_AT = "2026-09-18";

interface BookSeed {
  id: string;
  /** Quando entrou no catálogo; sem isto, a data da transcrição dos planos. */
  addedAt?: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publisher?: string;
  publicationYear?: number;
  edition?: string;
  isbn?: string;
  kind?: MaterialKind;
  accessType?: AccessType;
  visibility?: Visibility;
  externalUrl?: string;
  /** Set when the class posts a PDF; the record then becomes `class_only`. */
  file?: BookFile;
  motif: CoverMotif;
  topics: string[];
  source:
    | {
        kind?: "plano_de_ensino";
        plan: DisciplineId;
        section: string;
        page: number;
        raw: string;
        status?: ReviewStatus;
        note?: string;
      }
    | { kind: "acervo_da_turma"; raw: string; status?: ReviewStatus; note?: string };
}

/** Who supplied the class files and on what basis — edit in one place. */
export const CLASS_FILE_ORIGIN = "Enviado pela administração da turma (pasta Documentos/livros)";
export const CLASS_FILE_AUTHORIZATION =
  "Direito de uso para estudo declarado pela turma em 18/09/2026";

/**
 * O lote de 20/11/2026 (pasta "livros novos"), com declaração própria: a de
 * setembro era sobre outros livros e não se estende sozinha.
 */
export const NOVEMBER_FILE_ORIGIN = "Enviado pela administração da turma (pasta livros novos)";
export const NOVEMBER_FILE_AUTHORIZATION =
  "Direito de uso para estudo confirmado pela administração da turma em 20/11/2026";

function defineBook(seed: BookSeed): Book {
  return {
    id: seed.id,
    // The id doubles as the slug: two books share the title "Semiologia
    // Médica" (Rocco and Porto) and two share "Código de Ética Médica",
    // so a title-derived slug would collide.
    slug: seed.id,
    title: seed.title,
    ...(seed.subtitle ? { subtitle: seed.subtitle } : {}),
    authors: seed.authors,
    ...(seed.publisher ? { publisher: seed.publisher } : {}),
    ...(seed.publicationYear ? { publicationYear: seed.publicationYear } : {}),
    ...(seed.edition ? { edition: seed.edition } : {}),
    ...(seed.isbn ? { isbn: seed.isbn } : {}),
    kind: seed.kind ?? "livro",
    // A posted file makes the book readable by the class; otherwise it is a
    // catalogued reference until someone posts one.
    accessType: seed.accessType ?? (seed.file ? "class_only" : "reference_only"),
    // Hidden until there is something to open: a posted file or an open
    // link. Attaching a PDF later makes the book appear on its own.
    visibility: seed.visibility ?? (seed.file || seed.externalUrl ? "visivel" : "oculto"),
    ...(seed.externalUrl ? { externalUrl: seed.externalUrl } : {}),
    ...(seed.file ? { file: seed.file } : {}),
    coverSource: "placeholder",
    coverMotif: seed.motif,
    topics: seed.topics,
    provenance:
      seed.source.kind === "acervo_da_turma"
        ? {
            sourceKind: "acervo_da_turma",
            rawCitation: seed.source.raw,
            reviewStatus: seed.source.status ?? "ok",
            ...(seed.source.note ? { reviewNote: seed.source.note } : {}),
          }
        : {
            sourceKind: "plano_de_ensino",
            sourcePlanId: seed.source.plan,
            sourceSection: seed.source.section,
            sourcePage: seed.source.page,
            rawCitation: seed.source.raw,
            reviewStatus: seed.source.status ?? "ok",
            ...(seed.source.note ? { reviewNote: seed.source.note } : {}),
          },
    addedAt: seed.addedAt ?? CATALOGUED_AT,
  };
}

const seeds: BookSeed[] = [
  // ---------------------------------------------------------------- MAC I
  {
    id: "moore-anatomia-clinica",
    file: {
      path: "moore-anatomia-clinica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 73557053,
      addedAt: "2026-09-18",
    },
    title: "Moore Anatomia Orientada para a Clínica",
    authors: ["MOORE, Keith L.", "DALLEY, Arthur F. II", "AGUR, Anne M. R."],
    publisher: "Guanabara Koogan",
    publicationYear: 2024,
    edition: "9. ed.",
    isbn: "9788527740128",
    motif: "anatomia",
    topics: ["anatomia", "anatomia clínica", "musculoesquelético"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Básica",
      page: 11,
      // A CBL registra esta edição digital apenas como “Arthur F. Dalley II” e
      // “Anne M. R. Agur” — a mesma autoria incompleta que o plano copiou.
      // A ficha da obra (9ª ed.) traz Moore, Dalley e Agur; mantidos os três,
      // que é o que o leitor procura. Conferido em 05/12/2026.
      raw: "II, Arthur F D.; AGUR, Anne M R. Moore Anatomia Orientada Para a Clinica. 9. ed. Rio de Janeiro: Guanabara Koogan, 2024. E-book. p.409. ISBN 9788527740128.",
    },
  },
  {
    id: "gartner-tratado-de-histologia",
    file: {
      path: "gartner-tratado-de-histologia.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 112033736,
      addedAt: "2026-09-18",
      note: "O arquivo é a 2ª edição do “Tratado de Histologia em Cores” (Gartner & Hiatt); o plano de ensino cita a 5ª edição, de 2022.",
    },
    title: "Tratado de Histologia",
    authors: ["GARTNER, Leslie P."],
    publisher: "GEN Guanabara Koogan",
    publicationYear: 2022,
    edition: "5. ed.",
    isbn: "9788595159003",
    motif: "histologia",
    topics: ["histologia", "tecidos", "microscopia"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Básica",
      page: 11,
      raw: "GARTNER, Leslie P. Tratado de Histologia. 5. ed. Rio de Janeiro: GEN Guanabara Koogan, 2022. E-book. p.Capa. ISBN 9788595159003.",
    },
  },
  {
    id: "parasitologia-contemporanea",
    file: {
      path: "parasitologia-contemporanea.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 17974764,
      addedAt: "2026-09-18",
      note: "Mesma edição citada no plano; o ISBN do arquivo (978-85-277-3715-9) é o da versão impressa, o plano cita o do e-book.",
    },
    title: "Parasitologia Contemporânea",
    authors: ["FERREIRA, Marcelo U."],
    publisher: "Guanabara Koogan",
    publicationYear: 2020,
    edition: "2. ed.",
    isbn: "9788527737166",
    motif: "histologia",
    topics: ["parasitologia", "protozoários", "helmintos"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Básica",
      page: 11,
      // O plano grafava “FEREIRA”; a CBL devolve o sobrenome como “Urbano
      // Ferreira” para este ISBN (Guanabara Koogan, 2021 no e-book).
      // Mantidos FERREIRA e o ano de 2020 do plano. Conferido em 05/12/2026.
      raw: "FEREIRA, Marcelo U. Parasitologia Contemporânea. 2. ed. Rio de Janeiro: Guanabara Koogan, 2020. E-book. p.i. ISBN 9788527737166.",
    },
  },
  {
    id: "netter-anatomia-clinica",
    title: "Netter Anatomia Clínica",
    authors: ["HANSEN, John T."],
    publisher: "GEN Guanabara Koogan",
    publicationYear: 2019,
    edition: "4. ed.",
    isbn: "9788535292084",
    motif: "anatomia",
    topics: ["anatomia", "atlas", "anatomia clínica"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Complementar",
      page: 11,
      raw: "HANSEN, John T. Netter Anatomia Clínica. 4. ed. Rio de Janeiro: GEN Guanabara Koogan, 2019. E-book. p.155. ISBN 9788535292084.",
    },
  },
  {
    id: "cinesiologia-clinica-e-anatomia",
    file: {
      path: "cinesiologia-clinica-e-anatomia.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 185920768,
      addedAt: "2026-09-18",
      note: "O arquivo é a 5ª edição (digitalizada, sem ficha catalográfica legível); o plano de ensino cita a 7ª edição, de 2024.",
    },
    title: "Cinesiologia Clínica e Anatomia",
    authors: ["LIPPERT, Lynn S.", "MINOR, Mary Alice Duesterhaus", "TOWLER, Christopher D."],
    publisher: "Guanabara Koogan",
    publicationYear: 2024,
    edition: "7. ed.",
    isbn: "9788527740357",
    motif: "anatomia",
    topics: ["cinesiologia", "anatomia", "movimento"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Complementar",
      page: 11,
      // O “AL,” do plano é o resto de um “et al.”; a CBL confirma Lippert como
      // primeira autora desta 7ª edição (Guanabara Koogan, 2024). Os outros dois
      // vêm da ficha da obra. Conferido em 05/12/2026.
      raw: "AL, Lynn S. Lippert, Mary Alice Duesterhaus Minor, Christopher D. Towler, E. Cinesiologia Clínica e Anatomia. 7. ed. Rio de Janeiro: Guanabara Koogan, 2024. E-book. p.180. ISBN 9788527740357.",
    },
  },
  {
    id: "embriologia-basica",
    file: {
      path: "embriologia-basica.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 14110703,
      addedAt: "2026-11-20",
      note: "A ficha catalográfica do arquivo traz o ISBN 978-85-9515-901-3; o plano de ensino cita 978-85-9515-902-0 — mesma 10ª edição (2022), provavelmente versões impressa e digital.",
    },
    title: "Embriologia Básica",
    authors: ["MOORE, Keith L.", "PERSAUD, T. V. N.", "TORCHIA, Mark G."],
    publisher: "GEN Guanabara Koogan",
    publicationYear: 2022,
    edition: "10. ed.",
    isbn: "9788595159020",
    motif: "histologia",
    topics: ["embriologia", "desenvolvimento embrionário"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Complementar",
      page: 11,
      raw: "MOORE, Keith L.; PERSAUD, T.V.N; TORCHIA, Mark G. Embriologia Básica. 10. ed. Rio de Janeiro: GEN Guanabara Koogan, 2022. E-book. p.Capa. ISBN 9788595159020.",
    },
  },
  {
    id: "rey-parasitologia",
    title: "Parasitologia",
    authors: ["REY, Luís"],
    publisher: "Guanabara Koogan",
    publicationYear: 2008,
    edition: "4. ed.",
    isbn: "978-85-277-2027-4",
    motif: "histologia",
    topics: ["parasitologia"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Complementar",
      page: 11,
      raw: "REY, Luís. Parasitologia, 4ª edição. Rio de Janeiro: Guanabara Koogan, 2008. E-book. p.Capa 1. ISBN 978-85-277-2027-4.",
    },
  },
  {
    id: "abrahamsohn-histologia",
    title: "Histologia",
    authors: ["ABRAHAMSOHN, Paulo"],
    publisher: "Guanabara Koogan",
    publicationYear: 2016,
    isbn: "9788527730105",
    motif: "histologia",
    topics: ["histologia", "tecidos"],
    source: {
      plan: "mac-1",
      section: "Bibliografia Complementar",
      page: 11,
      raw: "ABRAHAMSOHN, Paulo. Histologia. Rio de Janeiro: Guanabara Koogan, 2016. E-book. ISBN 9788527730105.",
    },
  },

  // ---------------------------------------------------------------- AES 2
  {
    id: "biologia-molecular-da-celula",
    file: {
      path: "biologia-molecular-da-celula.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 62609176,
      addedAt: "2026-09-18",
    },
    title: "Biologia Molecular da Célula",
    authors: ["ALBERTS, Bruce"],
    publisher: "Artmed",
    publicationYear: 2017,
    isbn: "9788582714232",
    motif: "bioquimica",
    topics: ["biologia celular", "biologia molecular"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Básica",
      page: 10,
      raw: "ALBERTS, Bruce. Biologia Molecular da Célula. Porto Alegre: Artmed, 2017.",
    },
  },
  {
    id: "biologia-celular-e-molecular",
    file: {
      path: "biologia-celular-e-molecular.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 53770272,
      addedAt: "2026-09-18",
      note: "O arquivo é a 9ª edição (digitalizada, sem ficha catalográfica legível); o plano de ensino cita a edição de 2023.",
    },
    title: "Biologia Celular e Molecular",
    authors: ["JUNQUEIRA, L. C.", "CARNEIRO, José"],
    publisher: "Guanabara Koogan",
    publicationYear: 2023,
    isbn: "9788527739344",
    motif: "bioquimica",
    topics: ["biologia celular", "citologia"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Básica",
      page: 10,
      raw: "JUNQUEIRA, L C.; CARNEIRO, José. Biologia Celular e Molecular. Rio de Janeiro: Guanabara Koogan, 2023.",
    },
  },
  {
    id: "a-celula",
    title: "A célula",
    authors: ["CARVALHO, Hernandes F."],
    publisher: "Editora Manole",
    publicationYear: 2019,
    isbn: "9786555762396",
    motif: "bioquimica",
    topics: ["biologia celular", "citologia"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "CARVALHO, Hernandes F. A célula. São Paulo: Editora Manole, 2019.",
    },
  },
  {
    id: "biologia-do-desenvolvimento",
    title: "Biologia do Desenvolvimento",
    authors: ["GILBERT, Scott F.", "BARRESI, Michael J. F."],
    publisher: "Artmed",
    publicationYear: 2019,
    isbn: "9788582715147",
    motif: "histologia",
    topics: ["desenvolvimento", "diferenciação celular"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "GILBERT, Scott F.; BARRESI, Michael J F. Biologia do Desenvolvimento. Porto Alegre: Artmed, 2019",
    },
  },
  {
    id: "introducao-a-genetica",
    file: {
      path: "introducao-a-genetica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 74551820,
      addedAt: "2026-09-18",
      note: "O arquivo é a 11ª edição (Guanabara Koogan, 2016, ISBN 978-85-277-2995-6); o plano de ensino cita a edição de 2022.",
    },
    title: "Introdução à Genética",
    authors: ["GRIFFITHS, Anthony J. F."],
    publisher: "Guanabara Koogan",
    publicationYear: 2022,
    isbn: "9788527738682",
    motif: "bioquimica",
    topics: ["genética", "hereditariedade"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "GRIFFITHS, Anthony J F. Introdução à Genética. Rio de Janeiro: Guanabara Koogan, 2022.",
    },
  },
  {
    id: "guyton-hall-fisiologia-medica",
    file: {
      path: "guyton-hall-fisiologia-medica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 59545852,
      addedAt: "2026-09-18",
      note: "O arquivo é a 13ª edição (Elsevier, 2017, ISBN 978-85-352-6285-8); o plano de ensino cita a edição de 2021.",
    },
    title: "Guyton & Hall: Tratado de Fisiologia Médica",
    authors: ["HALL, John E.", "HALL, Michael E."],
    publisher: "Guanabara Koogan",
    publicationYear: 2021,
    isbn: "9788595158696",
    motif: "bioquimica",
    topics: ["fisiologia"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "HALL, John E.; HALL, Michael E. Guyton & Hall: Tratado de Fisiologia Médica. Rio de Janeiro: Guanabara Koogan, 2021.",
    },
  },
  {
    id: "biologia-de-campbell",
    title: "Biologia de Campbell",
    authors: ["URRY, Lisa A.", "CAIN, Michael L.", "WASSERMAN, Steven A.", "et al."],
    publisher: "Artmed",
    publicationYear: 2022,
    isbn: "9786558820680",
    motif: "bioquimica",
    topics: ["biologia geral", "biologia celular"],
    source: {
      plan: "aes-2",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "URRY, Lisa A.; CAIN, Michael L.; WASSERMAN, Steven A.; et al. Biologia de Campbell. Porto Alegre: Artmed, 2022.",
    },
  },

  // ----------------------------------------------------------------- HA I
  {
    id: "bates-propedeutica-medica-essencial",
    title: "Bates — Propedêutica Médica Essencial",
    subtitle: "Avaliação Clínica, Anamnese, Exame Físico",
    authors: ["BICKLEY, Lynn S.", "SZILAGYI, Peter G.", "HOFFMAN, Richard M."],
    publisher: "Guanabara Koogan",
    publicationYear: 2022,
    isbn: "9788527738446",
    motif: "semiologia",
    topics: ["semiologia", "anamnese", "exame físico", "propedêutica"],
    source: {
      plan: "ha-1",
      section: "9.1 Básicas",
      page: 6,
      raw: "BICKLEY, Lynn S.; SZILAGYI, Peter G.; HOFFMAN, Richard M. Bates - Propedêutica Médica Essencial: Avaliação Clínica, Anamnese, Exame Físico. Rio de Janeiro: Guanabara Koogan, 2022.",
    },
  },
  {
    id: "porto-exame-clinico",
    file: {
      path: "porto-exame-clinico.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 23192246,
      addedAt: "2026-09-18",
      note: "O arquivo é a 8ª edição (Guanabara Koogan, 2017, ISBN 978-85-277-3102-7); o plano de ensino cita a edição de 2021.",
    },
    title: "Exame Clínico",
    authors: ["PORTO, Celmo Celeno"],
    publisher: "Guanabara Koogan",
    publicationYear: 2021,
    isbn: "9788527731034",
    motif: "semiologia",
    topics: ["semiologia", "exame físico"],
    source: {
      plan: "ha-1",
      section: "9.1 Básicas",
      page: 6,
      raw: "PORTO, Celmo Celeno. Exame Clínico. Rio de Janeiro: Guanabara Koogan, 2021.",
    },
  },
  {
    id: "rocco-semiologia-medica",
    title: "Semiologia Médica",
    authors: ["ROCCO, José R."],
    publisher: "Guanabara Koogan",
    publicationYear: 2022,
    isbn: "9788595159136",
    motif: "semiologia",
    topics: ["semiologia"],
    source: {
      plan: "ha-1",
      section: "9.1 Básicas",
      page: 6,
      raw: "ROCCO, José R. Semiologia Médica. Rio de Janeiro: Guanabara Koogan, 2022.",
    },
  },
  {
    id: "biosseguranca-e-controle-de-infeccoes",
    title: "Biossegurança e Controle de Infecções",
    subtitle: "Risco Sanitário Hospitalar",
    authors: ["HINRICHSEN, Sylvia L."],
    publisher: "Guanabara Koogan",
    publicationYear: 2023,
    motif: "semiologia",
    topics: ["biossegurança", "controle de infecção", "segurança do paciente"],
    source: {
      plan: "ha-1",
      section: "9.2 Complementares",
      page: 6,
      raw: "HINRICHSEN, Sylvia L. Biossegurança e Controle de Infecções - Risco Sanitário Hospitalar. Rio de Janeiro: Guanabara Koogan, 2023.",
    },
  },
  {
    id: "martins-semiologia-clinica",
    title: "Semiologia clínica",
    authors: ["MARTINS, Mílton de A.", "et al."],
    publisher: "Editora Manole",
    publicationYear: 2021,
    motif: "semiologia",
    topics: ["semiologia"],
    source: {
      plan: "ha-1",
      section: "9.2 Complementares",
      page: 6,
      raw: "MARTINS, Mílton de A. et al. Semiologia clínica. Santana de Parnaíba: Editora Manole, 2021.",
    },
  },
  {
    id: "semiologia-do-adulto",
    title: "Semiologia do Adulto",
    subtitle: "Diagnóstico Clínico Baseado em Evidências",
    authors: ["MATTOS, Waldo"],
    publisher: "MedBook Editora",
    publicationYear: 2017,
    isbn: "9786557830253",
    motif: "semiologia",
    topics: ["semiologia", "diagnóstico", "medicina baseada em evidências"],
    source: {
      plan: "hm-1",
      section: "8.1 Básicas",
      page: 8,
      raw: "MATTOS, Waldo. Semiologia do Adulto - Diagnóstico Clínico Baseado em Evidências. Rio de Janeiro: MedBook Editora, 2017.",
    },
  },
  {
    id: "porto-semiologia-medica",
    file: {
      path: "porto-semiologia-medica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 185043411,
      addedAt: "2026-09-18",
    },
    title: "Semiologia Médica",
    authors: ["PORTO, Celmo Celeno"],
    publisher: "Guanabara Koogan",
    publicationYear: 2019,
    motif: "semiologia",
    topics: ["semiologia"],
    source: {
      plan: "ha-1",
      section: "9.2 Complementares",
      page: 6,
      raw: "PORTO, Celmo Celeno. Semiologia Médica. Rio de Janeiro: Guanabara Koogan, 2019.",
    },
  },
  {
    id: "suporte-basico-a-vida",
    title: "Suporte Básico a Vida",
    authors: ["SOUSA, Lucila Medeiros Minichello de"],
    publisher: "SRV Editora LTDA",
    publicationYear: 2014,
    motif: "semiologia",
    topics: ["emergência", "suporte básico de vida"],
    source: {
      plan: "ha-1",
      section: "9.2 Complementares",
      page: 6,
      raw: "SOUSA, Lucila Medeiros Minichello de. Suporte Básico a Vida. São Paulo: SRV Editora LTDA, 2014. E-book.",
    },
  },

  // ----------------------------------------------------------------- IC I
  {
    id: "etica-em-pesquisa",
    title: "Ética em pesquisa",
    subtitle: "em medicina, ciências humanas e da saúde",
    authors: ["FAINTUCH, Joel"],
    publisher: "Editora Manole",
    publicationYear: 2021,
    isbn: "9786555761900",
    motif: "metodologia",
    topics: ["ética em pesquisa", "bioética", "metodologia científica"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica",
      page: 3,
      raw: "FAINTUCH, Joel. Ética em pesquisa: em medicina, ciências humanas e da saúde. São Paulo: Editora Manole, 2021.",
    },
  },
  {
    id: "saude-baseada-em-evidencias",
    title: "Saúde Baseada em Evidências",
    authors: ["PEREIRA, Maurício G."],
    publisher: "Guanabara Koogan",
    publicationYear: 2021,
    isbn: "9788527728843",
    motif: "metodologia",
    topics: ["medicina baseada em evidências", "epidemiologia"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica",
      page: 3,
      raw: "PEREIRA, Maurício G. Saúde Baseada em Evidências. Rio de Janeiro: Guanabara Koogan, 2021.",
    },
  },
  {
    id: "metodologia-cientifica-area-da-saude",
    title: "Metodologia Científica para a Área de Saúde",
    authors: ["VIEIRA, Sonia", "HOSSNE, William S."],
    publisher: "Guanabara Koogan",
    publicationYear: 2021,
    isbn: "9788595158658",
    motif: "metodologia",
    topics: ["metodologia científica", "pesquisa em saúde"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica",
      page: 3,
      raw: "VIEIRA, Sonia; HOSSNE, William S. Metodologia Científica para a Área de Saúde. Rio de Janeiro: Guanabara Koogan, 2021.",
    },
  },
  {
    id: "bioetica-direito-e-medicina",
    title: "Bioética, direito e medicina",
    authors: ["COHEN, C.", "OLIVEIRA, R. A. D."],
    publisher: "Editora Manole",
    publicationYear: 2020,
    isbn: "9788520458587",
    motif: "metodologia",
    topics: ["bioética", "direito médico"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica Virtual",
      page: 3,
      raw: "COHEN, C.; OLIVEIRA, R.A.D. Bioética, direito e medicina. São Paulo: Editora Manole, 2020.",
    },
  },
  {
    id: "medicina-baseada-em-evidencias",
    title: "Medicina baseada em evidências",
    subtitle: "leitura e redação de textos clínicos",
    authors: ["KAURA, Amit"],
    publisher: "Elsevier",
    publicationYear: 2016,
    isbn: "9788595151338",
    motif: "metodologia",
    topics: ["medicina baseada em evidências", "leitura crítica"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica Virtual",
      page: 3,
      raw: "KAURA, Amit. Medicina baseada em evidências: leitura e redação de textos clínicos. Rio de Janeiro: Elsevier, 2016.",
    },
  },
  {
    id: "fundamentos-de-metodologia-cientifica",
    title: "Fundamentos de metodologia científica",
    authors: ["LAKATOS, Eva Maria"],
    publisher: "Atlas",
    publicationYear: 2021,
    isbn: "9788597026580",
    motif: "metodologia",
    topics: ["metodologia científica"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica Virtual",
      page: 3,
      raw: "LAKATOS, Eva Maria. Fundamentos de metodologia científica. São Paulo: Atlas, 2021.",
    },
  },
  {
    id: "tecnicas-de-pesquisa",
    title: "Técnicas de pesquisa",
    authors: ["MARCONI, Marina de Andrade"],
    publisher: "Atlas",
    publicationYear: 2021,
    isbn: "9788597026610",
    motif: "metodologia",
    topics: ["metodologia científica", "técnicas de pesquisa"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica Virtual",
      page: 3,
      raw: "MARCONI, Marina de Andrade. Técnicas de pesquisa. São Paulo: Atlas, 2021.",
    },
  },
  {
    id: "redacao-de-artigos-cientificos",
    title: "Redação de artigos científicos",
    subtitle: "métodos de realização, seleção de periódicos, publicação",
    authors: ["MEDEIROS, João Bosco"],
    publisher: "Atlas",
    publicationYear: 2021,
    isbn: "9788597026641",
    motif: "metodologia",
    topics: ["redação científica", "publicação"],
    source: {
      plan: "ic-1",
      section: "Bibliografia Básica Virtual",
      page: 3,
      raw: "MEDEIROS, João Bosco. Redação de artigos científicos: métodos de realização, seleção de periódicos, publicação. São Paulo: Atlas, 2021.",
    },
  },

  // -------------------------------------------------------------- IESCG I
  {
    id: "tratado-medicina-familia-comunidade",
    title: "Tratado de medicina de família e comunidade",
    subtitle: "2 volumes: princípios, formação e prática",
    authors: ["GUSSO, Gustavo", "LOPES, José M. C.", "DIAS, Lêda C."],
    publisher: "Artmed",
    publicationYear: 2019,
    isbn: "9788582715369",
    motif: "saude-coletiva",
    topics: ["medicina de família", "atenção primária", "APS"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica",
      page: 6,
      raw: "GUSSO, Gustavo; LOPES, José M C.; DIAS, Lêda C. Tratado de medicina de família e comunidade - 2 volumes: princípios, formação e prática. Porto Alegre: Artmed, 2019.",
    },
  },
  {
    id: "manual-acm-de-terapeutica",
    title: "Manual ACM de Terapêutica",
    subtitle: "Medicina de Família e Comunidade",
    authors: ["PAES JUNIOR, Ademar José de Oliveira"],
    publisher: "Elsevier",
    publicationYear: 2018,
    isbn: "9788595151956",
    motif: "saude-coletiva",
    topics: ["medicina de família", "terapêutica"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica",
      page: 6,
      raw: "PAES JUNIOR, Ademar José de Oliveira. Manual ACM de Terapêutica - Medicina de Família e Comunidade. Rio de Janeiro: Elsevier, 2018.",
    },
  },
  {
    id: "clinica-medica-na-pratica-diaria",
    title: "Clínica Médica na Prática Diária",
    authors: ["PORTO, Celmo Celeno"],
    publisher: "Guanabara Koogan",
    publicationYear: 2022,
    isbn: "9788527738903",
    motif: "semiologia",
    topics: ["clínica médica", "prática clínica"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Complementar",
      page: 7,
      raw: "PORTO, Celmo Celeno.; Clínica Médica na Prática Diária. Rio de Janeiro: Guanabara Koogan, 2022.",
    },
  },
  {
    id: "atencao-a-saude-de-populacoes-vulneraveis",
    title: "Atenção à saúde de populações vulneráveis",
    authors: ["BARROS, Sônia"],
    publisher: "Editora Manole",
    publicationYear: 2014,
    isbn: "9788520455265",
    motif: "saude-coletiva",
    topics: ["populações vulneráveis", "equidade", "saúde coletiva"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Complementar",
      page: 7,
      // O plano cita o título duas vezes — em “Bibliografia Complementar” e em
      // “Outras Referências”. Registrado uma única vez; a CBL confirma a
      // Editora Manole para este ISBN. Conferido em 05/12/2026.
      raw: "BARROS, Sônia. Atenção à saúde de populações vulneráveis. São Paulo: Editora Manole, 2014.",
    },
  },
  {
    id: "epidemiologia-basica",
    title: "Epidemiologia Básica",
    authors: ["BEAGLEHOLE, R.", "BONITA, R.", "KJELLSTRÖM, A."],
    publisher: "Santos",
    publicationYear: 2017,
    motif: "saude-coletiva",
    topics: ["epidemiologia", "saúde coletiva"],
    source: {
      plan: "iescg-1",
      section: "Outras Referências",
      page: 7,
      raw: "BEAGLEHOLE, R.; BONITA, R.; KJELLSTRÖM, A. Epidemiologia Básica. Curitiba: Santos, 2017.",
    },
  },
  {
    id: "sus-esquematizado",
    title: "SUS — Sistema Único de Saúde Esquematizado",
    authors: ["GAMA, A. S."],
    publisher: "Ferreira",
    publicationYear: 2017,
    motif: "saude-coletiva",
    topics: ["SUS", "políticas públicas de saúde"],
    source: {
      plan: "iescg-1",
      section: "Outras Referências",
      page: 7,
      raw: "GAMA, A. S. SUS - Sistema Único de Saúde Esquematizado. Rio de Janeiro: Ferreira, 2017.",
    },
  },
  {
    id: "sociologia-da-saude",
    title: "Sociologia da saúde",
    authors: ["ZUGNO, P. L."],
    publisher: "Educs",
    publicationYear: 2012,
    motif: "saude-coletiva",
    topics: ["sociologia", "saúde coletiva"],
    source: {
      plan: "iescg-1",
      section: "Outras Referências",
      page: 7,
      raw: "ZUGNO, P. L. Sociologia da saúde. Caxias do sul: Educs, 2012.",
    },
  },
  {
    id: "direito-a-diversidade",
    title: "Direito à Diversidade",
    authors: ["FERRAZ, C. V."],
    publisher: "Atlas",
    publicationYear: 2015,
    motif: "humanidades",
    topics: ["diversidade", "direitos humanos"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica Virtual",
      page: 7,
      raw: "FERRAZ, C. V. Direito à Diversidade. São Paulo: Atlas, 2015.",
    },
  },
  {
    id: "historia-e-cultura-afro-brasileira",
    title: "História e cultura afro-brasileira",
    authors: ["MATTOS, R."],
    publisher: "Contexto",
    publicationYear: 2007,
    motif: "humanidades",
    topics: ["história", "cultura afro-brasileira", "equidade"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica Virtual",
      page: 7,
      raw: "MATTOS, R. História e cultura afro-brasileira. São Paulo: Contexto, 2007.",
    },
  },
  {
    id: "processos-normativos-da-familia",
    title: "Processos normativos da família",
    subtitle: "diversidade e complexidade",
    authors: ["WALSH, F."],
    publisher: "Artmed",
    publicationYear: 2016,
    motif: "saude-coletiva",
    topics: ["família", "diversidade"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica Virtual",
      page: 7,
      raw: "WALSH, F. Processos normativos da família: diversidade e complexidade. Porto Alegre: Artmed, 2016.",
    },
  },
  {
    id: "manual-mcwhinney",
    title: "Manual de Medicina de Família e Comunidade de McWhinney",
    authors: ["McWHINNEY, Ian R.", "FREEMAN, Thomas R."],
    publisher: "Artmed",
    publicationYear: 2017,
    edition: "4. ed.",
    motif: "saude-coletiva",
    topics: ["medicina de família", "atenção primária"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica Virtual",
      page: 7,
      raw: "McWHINNEY, Ian R; FREEMAN, Thomas R. Manual de Medicina de Família e Comunidade de McWHINNEY. 4 ed. Porto Alegre: ARTMED, 2017, 536.",
    },
  },
  {
    id: "medicina-ambulatorial",
    title: "Medicina Ambulatorial",
    subtitle: "Condutas de Atenção Primária Baseadas em Evidências",
    authors: [
      "DUNCAN, B. B.",
      "SCHMIDT, M. I.",
      "GIUGLIANI, E. R. J.",
      "DUNCAN, M. S.",
      "GIUGLIANI, C.",
    ],
    publisher: "Artmed",
    publicationYear: 2013,
    edition: "4. ed.",
    motif: "saude-coletiva",
    topics: ["atenção primária", "medicina baseada em evidências"],
    source: {
      plan: "iescg-1",
      section: "Bibliografia Básica Virtual",
      page: 7,
      // No plano, os itens 5 e 6 da Bibliografia Básica Virtual são uma única
      // referência partida ao meio: o item 5 tem só os organizadores e o item 6
      // só o título. Unificados aqui, com a ordem de citação do plano
      // (organizadores antes do título).
      raw: "5. DUNCAN BB; SCHMIDT MI; GIUGLIANI ERJ; DUNCAN MS; GIUGLIANI C, organizadores. | 6. MedicinaAmbulatorial: Condutas de Atenção Primária Baseadas em Evidências. 4 ed. Porto Alegre: Artmed, 2013.",
    },
  },

  // ----------------------------------------------------------------- HM I
  {
    id: "codigo-de-etica-medica-2019",
    title: "Código de Ética Médica",
    subtitle:
      "Resolução CFM nº 2.217/2018, modificada pelas Resoluções CFM nº 2.222/2018 e 2.226/2019",
    authors: ["Conselho Federal de Medicina"],
    publisher: "Conselho Federal de Medicina",
    publicationYear: 2019,
    kind: "norma",
    accessType: "public",
    externalUrl: "https://portal.cfm.org.br/images/PDF/cem2019.pdf",
    motif: "humanidades",
    topics: ["ética médica", "deontologia", "norma"],
    source: {
      plan: "hm-1",
      section: "8.1 Básicas",
      page: 8,
      raw: "Código de Ética Médica: Resolução CFM nº 2.217, de 27 de setembro de 2018, modificada pelas Resoluções CFM nº 2.222/2018 e 2.226/2019 / Conselho Federal de Medicina – Brasília: Conselho Federal de Medicina, 2019.",
    },
  },
  {
    id: "por-tras-do-jaleco-branco",
    title: "Por trás do Jaleco Branco",
    subtitle: "Médicos, suas Mentes e Saúde Mental",
    authors: ["GERADA, Clare"],
    publisher: "Artmed",
    publicationYear: 2022,
    isbn: "9786558820727",
    motif: "humanidades",
    topics: ["saúde mental", "profissionalismo", "humanidades médicas"],
    source: {
      plan: "hm-1",
      section: "8.1 Básicas",
      page: 9,
      raw: "GERADA, Clare. Por trás do Jaleco Branco: Médicos, suas Mentes e Saúde Mental. Porto Alegre: Artmed, 2022.",
    },
  },
  {
    id: "lei-15378-2026-estatuto-direitos-do-paciente",
    file: {
      path: "lei-15378-2026.pdf",
      origin:
        "Enviado pela administração da turma; texto oficial publicado no Diário Oficial da União",
      authorization: "Domínio público — texto de lei federal",
      sizeBytes: 1545205,
      addedAt: "2026-09-18",
    },
    title: "Lei nº 15.378, de 12 de março de 2026",
    subtitle: "Institui o Estatuto dos Direitos do Paciente",
    authors: ["BRASIL"],
    publisher: "Diário Oficial da União",
    publicationYear: 2026,
    kind: "norma",
    motif: "humanidades",
    topics: ["direitos do paciente", "legislação"],
    source: {
      plan: "hm-1",
      section: "8.1 Básicas",
      page: 9,
      raw: "BRASIL. Lei nº 15.378, de 12 de março de 2026. Institui o Estatuto dos Direitos do Paciente e dá outras providências. Diário Oficial da União: seção 1, Brasília, DF, 13 mar. 2026.",
    },
  },
  {
    id: "resolucao-cne-ces-3-2025-dcn-medicina",
    title: "Resolução CNE/CES nº 3, de 2025",
    subtitle: "Diretrizes Curriculares Nacionais do Curso de Graduação em Medicina",
    authors: ["BRASIL. Ministério da Educação"],
    publicationYear: 2025,
    kind: "norma",
    motif: "humanidades",
    topics: ["diretrizes curriculares", "legislação", "formação médica"],
    source: {
      plan: "hm-1",
      section: "8.1 Básicas",
      page: 9,
      // O plano termina em “Disponível em:” sem nenhuma URL, e a busca em fontes
      // públicas de 05/12/2026 (portal do CNE/MEC, buscadores) não devolveu o
      // endereço oficial. Revisado pelo Gabriel em 05/12/2026: o registro fica
      // sem link de acesso, aprovado como está.
      raw: "BRASIL. Ministério da Educação. Resolução CNE/CES nº 3, de 2025. Institui as Diretrizes Curriculares Nacionais do Curso de Graduação em Medicina. Disponível em:",
    },
  },
  {
    id: "direito-a-diferenca-v2",
    title: "Direito à diferença, v.2",
    subtitle: "Aspectos de proteção específica às minorias e aos grupos vulneráveis",
    authors: ["JUBILUT, Liliana L."],
    publisher: "Editora Saraiva",
    publicationYear: 2013,
    isbn: "9788502208803",
    motif: "humanidades",
    topics: ["direitos humanos", "minorias", "grupos vulneráveis"],
    source: {
      plan: "hm-1",
      section: "8.2 Complementares",
      page: 9,
      raw: "JUBILUT, Liliana L. Direito à diferença, v.2: Aspectos de proteção específica às minorias e aos grupos vulneráveis. São Paulo: Editora Saraiva, 2013.",
    },
  },
  {
    id: "nem-so-de-ciencia-se-faz-a-cura",
    title: "Nem só de ciência se faz a cura",
    subtitle: "o que os pacientes me ensinaram",
    authors: ["LUZ, Protásio L. da"],
    publisher: "Editora Manole",
    publicationYear: 2019,
    isbn: "9788520463475",
    motif: "humanidades",
    topics: ["relação médico-paciente", "humanidades médicas"],
    source: {
      plan: "hm-1",
      section: "8.2 Complementares",
      page: 9,
      raw: "LUZ, Protásio L da. Nem só de ciência se faz a cura: o que os pacientes me ensinaram. Barueri: Editora Manole, 2019. E-book. ISBN 9788520463475.",
    },
  },
  {
    id: "medicina-centrada-na-pessoa",
    title: "Medicina Centrada na Pessoa",
    authors: ["STEWART, Moira", "et al."],
    publisher: "Artmed",
    publicationYear: 2017,
    isbn: "9788582714256",
    motif: "humanidades",
    topics: ["cuidado centrado na pessoa", "relação médico-paciente"],
    source: {
      plan: "hm-1",
      section: "8.2 Complementares",
      page: 9,
      raw: "STEWART, Moira.; et al. Medicina Centrada na Pessoa. Porto Alegre: Artmed, 2017.",
    },
  },

  // ---------------------------------------------------------------- AES 1
  {
    id: "historia-da-medicina-porter",
    title: "História da Medicina",
    authors: ["PORTER, R. C."],
    publisher: "Revinter",
    publicationYear: 2008,
    motif: "humanidades",
    topics: ["história da medicina"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Básica",
      page: 9,
      raw: "PORTER, R.C. História da Medicina. Rio de Janeiro: Revinter, 2008.",
    },
  },
  {
    id: "saude-publica-bases-conceituais",
    title: "Saúde Pública: Bases Conceituais",
    authors: ["ROCHA, A. A.", "GALVÃO, C. C. L."],
    publisher: "Atheneu",
    publicationYear: 2013,
    motif: "saude-coletiva",
    topics: ["saúde pública", "saúde coletiva"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Básica",
      page: 9,
      raw: "ROCHA, A.A.; GALVÃO, C.C.L. Saúde Pública: Bases Conceituais. Atheneu, 2013.",
    },
  },
  {
    id: "principios-de-anatomia-e-fisiologia",
    title: "Princípios de Anatomia e Fisiologia",
    authors: ["TORTORA, G. J.", "DERRICKSON, B."],
    publisher: "Guanabara Koogan",
    publicationYear: 2019,
    edition: "14. ed.",
    motif: "anatomia",
    topics: ["anatomia", "fisiologia"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Básica",
      page: 9,
      // O plano cita o título duas vezes — em “Bibliografia Básica” e, idêntica,
      // em “Bibliografia Básica Virtual”. Registrado uma única vez.
      raw: "TORTORA, G.J. e DERRICKSON B. Princípios de Anatomia e Fisiologia. Guanabara Koogan, 14ª. ed. 2019.",
    },
  },
  {
    id: "as-novas-faces-da-medicina",
    title: "As novas faces da medicina",
    authors: ["LUZ, P."],
    publisher: "Manole",
    publicationYear: 2014,
    motif: "humanidades",
    topics: ["prática médica", "humanidades médicas"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Básica Virtual",
      page: 9,
      raw: "LUZ, P. As novas faces da medicina. São Paulo: Manole, 2014.",
    },
  },
  {
    id: "uma-introducao-a-medicina-o-medico",
    title: "Uma Introdução à medicina: o médico",
    subtitle: "v. 1",
    authors: ["MIRANDA-SÁ JUNIOR, L. S."],
    publisher: "Conselho Federal de Medicina",
    publicationYear: 2013,
    motif: "humanidades",
    topics: ["introdução à medicina", "profissão médica"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Básica Virtual",
      page: 9,
      // A URL do plano está corrompida (“introduoporcentagem20e…”, de um escape
      // de “%20” mal convertido) e não abre; a busca de 05/12/2026 não localizou
      // o PDF no portal do CFM. Revisado pelo Gabriel em 05/12/2026: mantido sem
      // link, aprovado como está.
      raw: "MIRANDA-SÁ JUNIOR, L.S. Uma Introdução a medicina: o médico; v1.Brasília, CFM, 2013, disponível em: <http://portal.cfm.org.br/images/stories/biblioteca/introduoporcentagem20eporcentagem20medcina _livro.pdf",
    },
  },
  {
    id: "codigo-de-etica-medica-2010",
    title: "Código de Ética Médica",
    authors: ["Conselho Federal de Medicina"],
    publisher: "Conselho Federal de Medicina",
    publicationYear: 2010,
    kind: "norma",
    motif: "humanidades",
    topics: ["ética médica", "deontologia", "norma"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Complementar",
      page: 9,
      // Edição de 2010, anterior à vigente (Resolução CFM nº 2.217/2018, rev.
      // 2019), que está no registro “codigo-de-etica-medica-2019”, com o PDF
      // oficial. Registro separado mantido de propósito. Revisado pelo Gabriel
      // em 05/12/2026: aprovado como está.
      raw: "Conselho Federal de Medicina. CFM, 2010. Código de Ética Médica. Dispónível em:<http://portal.cfm.org.br/index.php?option=com_content&view=category&id=9&Itemid=122>",
    },
  },
  {
    id: "saude-global",
    title: "Saúde Global",
    authors: ["FORTES, P. A. C."],
    publisher: "Manole",
    publicationYear: 2014,
    motif: "saude-coletiva",
    topics: ["saúde global", "saúde coletiva"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Complementar",
      page: 9,
      raw: "FORTES, P.A.C. Saúde Global. São Paulo: Manole, 2014.",
    },
  },
  {
    id: "politica-nacional-de-saude",
    title: "Política nacional de saúde",
    subtitle: "contextualização, programas e estratégias públicas sociais",
    authors: ["FREIRE, C."],
    publisher: "Érica",
    publicationYear: 2015,
    motif: "saude-coletiva",
    topics: ["políticas públicas de saúde", "SUS"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Complementar",
      page: 9,
      raw: "FREIRE, C. Política nacional de saúde: contextualização, programas e estratégias públicas sociais. Érica, 2015.",
    },
  },
  {
    id: "medicina-antiga",
    title: "Medicina Antiga",
    authors: ["NUTTON, V. A."],
    publisher: "Forense",
    publicationYear: 2017,
    motif: "humanidades",
    topics: ["história da medicina", "medicina antiga"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Complementar",
      page: 9,
      raw: "NUTTON, V.A. Medicina Antiga. Rio de Janeiro: Forense, 2017.",
    },
  },
  {
    id: "cartas-aos-estudantes-de-medicina",
    title: "Cartas aos estudantes de Medicina",
    authors: ["PORTO, C. C."],
    publisher: "Guanabara Koogan",
    publicationYear: 2018,
    motif: "humanidades",
    topics: ["formação médica", "humanidades médicas"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Complementar",
      page: 9,
      raw: "PORTO, C.C. Cartas aos estudantes de Medicina. Guanabara Koogan, 2018.",
    },
  },
  {
    id: "latest-in-healthcare-management",
    title: "Latest in healthcare management",
    authors: ["BHARDWAJ, P."],
    publisher: "Jaypee",
    publicationYear: 2015,
    motif: "saude-coletiva",
    topics: ["gestão em saúde"],
    source: {
      plan: "aes-1",
      section: "Bibliografia Complementar",
      page: 9,
      raw: "BHARDWAJ, P. Latest in healthcare management. Londres: Jaypee, 2015.",
    },
  },
  // ------------------------------------------------- acervo da turma
  // Files the class posted that no teaching plan cites. Their bibliographic
  // data was read from each file's own front matter, not from a plan.
  {
    id: "netter-atlas-de-anatomia-humana",
    title: "Netter Atlas de Anatomia Humana",
    authors: ["NETTER, Frank H."],
    publisher: "Elsevier",
    edition: "6. ed.",
    file: {
      path: "netter-atlas-de-anatomia-humana.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 98237493,
      addedAt: "2026-09-18",
    },
    motif: "anatomia",
    topics: ["anatomia", "atlas"],
    source: {
      kind: "acervo_da_turma",
      // Ano e ISBN não constam na abertura do arquivo, e a busca de 05/12/2026
      // não confirmou nenhum dos dois para a 6ª edição brasileira (o único
      // registro de 6ª edição encontrado foi o da espanhola, de 2015). Obra
      // diferente do “Netter Anatomia Clínica” (Hansen) citado no plano de MAC I.
      // Revisado pelo Gabriel em 05/12/2026: fica sem ano e sem ISBN, aprovado
      // como está.
      raw: "NETTER, Frank H. Atlas de Anatomia Humana. 6. ed. Elsevier. (Dados lidos da folha de rosto do arquivo.)",
    },
  },
  {
    id: "netter-anatomia-para-colorir",
    title: "Netter Anatomia para Colorir",
    authors: ["HANSEN, John T."],
    publisher: "Elsevier",
    publicationYear: 2010,
    isbn: "978-85-352-3551-7",
    file: {
      path: "netter-anatomia-para-colorir.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 56970760,
      addedAt: "2026-09-18",
    },
    motif: "anatomia",
    topics: ["anatomia", "estudo ativo"],
    source: {
      kind: "acervo_da_turma",
      raw: "HANSEN, John T. Netter Anatomia para Colorir. Rio de Janeiro: Elsevier, 2010. ISBN 978-85-352-3551-7. (Dados lidos da página de créditos do arquivo.)",
    },
  },
  {
    id: "netter-flash-cards-de-anatomia",
    title: "Netter Flash Cards de Anatomia",
    authors: ["HANSEN, John T."],
    publisher: "Elsevier",
    publicationYear: 2011,
    edition: "3. ed.",
    isbn: "978-85-352-6230-8",
    file: {
      path: "netter-flash-cards-de-anatomia.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 104509488,
      addedAt: "2026-09-18",
    },
    motif: "anatomia",
    topics: ["anatomia", "estudo ativo", "revisão"],
    source: {
      kind: "acervo_da_turma",
      raw: "HANSEN, John T. Netter Flash Cards de Anatomia. 3. ed. Rio de Janeiro: Elsevier, 2011. ISBN 978-85-352-6230-8. (Dados lidos da página de créditos do arquivo.)",
    },
  },
  {
    id: "parasitologia-humana-neves",
    title: "Parasitologia Humana",
    authors: ["NEVES, David Pereira", "et al."],
    edition: "11. ed.",
    file: {
      path: "parasitologia-humana-neves.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 39516855,
      addedAt: "2026-09-18",
    },
    motif: "histologia",
    topics: ["parasitologia", "protozoários", "helmintos"],
    source: {
      kind: "acervo_da_turma",
      // Editora, ano e ISBN não aparecem na abertura do arquivo (o sumário é a
      // primeira página com texto) e a busca de 05/12/2026 só devolveu edições
      // antigas em catálogos internacionais, sem a 11ª. Revisado pelo Gabriel em
      // 05/12/2026: os três campos ficam de fora, aprovado como está.
      raw: "NEVES, David Pereira et al. Parasitologia Humana. 11. ed. (Autoria lida do sumário do arquivo; edição, do nome do arquivo.)",
    },
  },
  {
    id: "fundamentos-de-genetica",
    title: "Fundamentos de Genética",
    authors: ["SNUSTAD, D. Peter", "SIMMONS, Michael J."],
    publisher: "Guanabara Koogan",
    publicationYear: 2017,
    edition: "7. ed.",
    isbn: "978-85-277-3100-3",
    file: {
      path: "fundamentos-de-genetica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 62070169,
      addedAt: "2026-09-18",
    },
    motif: "bioquimica",
    topics: ["genética", "hereditariedade"],
    source: {
      kind: "acervo_da_turma",
      raw: "SNUSTAD, D. Peter; SIMMONS, Michael J. Fundamentos de Genética. 7. ed. Rio de Janeiro: Guanabara Koogan, 2017. ISBN 978-85-277-3100-3. (Dados lidos da página de créditos do arquivo.)",
    },
  },
  {
    id: "genetica-humana-borges-osorio",
    title: "Genética Humana",
    authors: ["BORGES-OSÓRIO, Maria Regina", "ROBINSON, Wanyce Miriam"],
    publisher: "Artmed",
    publicationYear: 2013,
    edition: "3. ed.",
    isbn: "978-85-65852-90-6",
    file: {
      path: "genetica-humana-borges-osorio.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 60382410,
      addedAt: "2026-09-18",
    },
    motif: "bioquimica",
    topics: ["genética", "genética humana"],
    source: {
      kind: "acervo_da_turma",
      raw: "BORGES-OSÓRIO, Maria Regina; ROBINSON, Wanyce Miriam. Genética Humana. 3. ed. Porto Alegre: Artmed, 2013. ISBN 978-85-65852-90-6. (Dados lidos da ficha catalográfica do arquivo.)",
    },
  },
  {
    id: "grays-anatomia",
    title: "Gray's Anatomia",
    authors: ["STANDRING, Susan (ed.)"],
    publisher: "Elsevier",
    publicationYear: 2011,
    edition: "40. ed.",
    isbn: "978-85-352-3439-8",
    file: {
      path: "grays-anatomia.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 740509464,
      addedAt: "2026-09-18",
      note: "Arquivo grande (740 MB, 1.583 páginas): o leitor baixa só as páginas abertas, mas o download completo é pesado no celular.",
    },
    motif: "anatomia",
    topics: ["anatomia", "tratado"],
    source: {
      kind: "acervo_da_turma",
      // O editor científico (Susan Standring) vem da obra original; a busca de
      // 05/12/2026 não trouxe a folha de rosto da edição brasileira. Revisado
      // pelo Gabriel em 05/12/2026: mantido como está.
      raw: "GRAY'S Anatomia. 40. ed. Rio de Janeiro: Elsevier, 2011. ISBN 978-85-352-3439-8. (Dados lidos da página de créditos do arquivo; edição original Elsevier Limited, 2008.)",
    },
  },
  {
    id: "bates-propedeutica-medica",
    title: "Bates Propedêutica Médica",
    authors: ["BICKLEY, Lynn S.", "SZILAGYI, Peter G.", "HOFFMAN, Richard M."],
    publisher: "Guanabara Koogan",
    publicationYear: 2021,
    edition: "13. ed.",
    isbn: "9788527738477",
    file: {
      path: "bates-propedeutica-medica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 24769349,
      addedAt: "2026-09-18",
      note: "Este é o tratado completo (13ª ed., 2021). O plano de Habilidades e Atitudes I cita a versão resumida, “Bates — Propedêutica Médica Essencial” (2022).",
    },
    motif: "semiologia",
    topics: ["semiologia", "anamnese", "exame físico", "propedêutica"],
    source: {
      kind: "acervo_da_turma",
      raw: "BICKLEY, Lynn S.; SZILAGYI, Peter G.; HOFFMAN, Richard M. Bates Propedêutica Médica. 13. ed. Rio de Janeiro: Guanabara Koogan, 2021. ISBN 9788527738477. (Dados lidos da página de créditos do arquivo.)",
    },
  },
  {
    id: "lehninger-principios-de-bioquimica",
    title: "Princípios de Bioquímica de Lehninger",
    authors: ["NELSON, David L.", "COX, Michael M."],
    publisher: "Artmed",
    publicationYear: 2014,
    edition: "6. ed.",
    isbn: "978-85-8271-073-9",
    file: {
      path: "lehninger-principios-de-bioquimica.pdf",
      origin: CLASS_FILE_ORIGIN,
      authorization: CLASS_FILE_AUTHORIZATION,
      sizeBytes: 96386140,
      addedAt: "2026-09-18",
    },
    motif: "bioquimica",
    topics: ["bioquímica", "metabolismo", "biologia molecular"],
    source: {
      kind: "acervo_da_turma",
      // A página de créditos legível traz só ISBN e ano; os autores vêm da obra.
      // A CBL confirma título e Artmed para este ISBN, mas registra o item sem
      // autoria. Revisado pelo Gabriel em 05/12/2026: Nelson e Cox mantidos,
      // aprovado como está.
      raw: "NELSON, David L.; COX, Michael M. Princípios de Bioquímica de Lehninger. 6. ed. Porto Alegre: Artmed, 2014. ISBN 978-85-8271-073-9. (Dados lidos da página de créditos do arquivo.)",
    },
  },
  // ------------------------------------- acervo da turma — lote de novembro
  // Dados lidos da ficha catalográfica de cada arquivo (CIP), como os de cima.
  {
    id: "embriologia-clinica",
    addedAt: "2026-11-20",
    title: "Embriologia Clínica",
    authors: ["MOORE, Keith L.", "PERSAUD, T. V. N.", "TORCHIA, Mark G."],
    publisher: "Elsevier",
    publicationYear: 2016,
    edition: "10. ed.",
    isbn: "978-85-352-8383-9",
    file: {
      path: "embriologia-clinica.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 46521419,
      addedAt: "2026-11-20",
    },
    motif: "histologia",
    topics: ["embriologia", "desenvolvimento embrionário", "defeitos congênitos"],
    source: {
      kind: "acervo_da_turma",
      raw: "MOORE, Keith L.; PERSAUD, T. V. N.; TORCHIA, Mark G. Embriologia Clínica. 10. ed. Rio de Janeiro: Elsevier, 2016. ISBN 978-85-352-8383-9. (Dados lidos da ficha catalográfica do arquivo.)",
    },
  },
  {
    id: "histologia-basica-junqueira",
    addedAt: "2026-11-20",
    title: "Histologia Básica",
    authors: ["JUNQUEIRA, L. C.", "CARNEIRO, José"],
    edition: "10. ed.",
    file: {
      path: "histologia-basica-junqueira.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 106069949,
      addedAt: "2026-11-20",
      note: "Arquivo digitalizado (só imagem): não dá para buscar texto dentro dele.",
    },
    motif: "histologia",
    topics: ["histologia", "tecidos", "microscopia"],
    source: {
      kind: "acervo_da_turma",
      // O arquivo é digitalizado e não tem texto extraível, então editora, ano e
      // ISBN não foram lidos da ficha catalográfica; a busca de 05/12/2026 não
      // confirmou a 10ª edição. Revisado pelo Gabriel em 05/12/2026: os três
      // campos ficam de fora, aprovado como está.
      raw: "JUNQUEIRA, L. C.; CARNEIRO, José. Histologia Básica. 10. ed. (Título, autores e edição lidos do nome e dos metadados do arquivo.)",
    },
  },
  {
    id: "imunologia-basica-abbas",
    addedAt: "2026-11-20",
    title: "Imunologia Básica",
    subtitle: "Funções e Distúrbios do Sistema Imunológico",
    authors: ["ABBAS, Abul K.", "LICHTMAN, Andrew H.", "PILLAI, Shiv"],
    publisher: "Guanabara Koogan",
    publicationYear: 2021,
    isbn: "9788595158672",
    file: {
      path: "imunologia-basica-abbas.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 23461107,
      addedAt: "2026-11-20",
      note: "O arquivo é a 4ª edição (Elsevier, © 2014, ISBN 978-85-352-7110-2); o plano de ensino cita a edição de 2021 da Guanabara Koogan.",
    },
    motif: "bioquimica",
    topics: ["imunologia", "imunidade inata", "imunidade adaptativa"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Complementar",
      page: 10,
      // O plano cita só o primeiro autor e a edição de 2021; Lichtman e Pillai
      // vêm da ficha catalográfica do arquivo. A CBL confirma os três para o
      // ISBN 9788595158672 (Grupo GEN, 2021). Conferido em 05/12/2026.
      raw: "ABBAS, Abul K. Imunologia Básica - Funções e Distúrbios do Sistema Imunológico. Rio de Janeiro, Guanabara Koogan, 2021. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9788595158672/. Acesso em: 01 jul. 2024.",
    },
  },
  {
    id: "imunologia-celular-e-molecular-abbas",
    addedAt: "2026-11-20",
    title: "Imunologia Celular e Molecular",
    authors: ["ABBAS, Abul K.", "LICHTMAN, Andrew H.", "PILLAI, Shiv"],
    publisher: "Guanabara Koogan",
    publicationYear: 2022,
    edition: "10. ed.",
    isbn: "9788595158924",
    file: {
      path: "imunologia-celular-e-molecular-abbas.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 104883909,
      addedAt: "2026-11-20",
      note: "A ficha catalográfica do arquivo traz 10. ed., 2023, ISBN 978-85-9515-891-7 — a mesma 10ª edição que o plano cita pelo e-book (2022, ISBN 9788595158924).",
    },
    motif: "bioquimica",
    topics: ["imunologia", "imunologia celular", "imunologia molecular"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Básica",
      page: 10,
      // O plano cita só o primeiro autor; Lichtman e Pillai vêm da ficha
      // catalográfica do arquivo. A CBL registra esta edição com Abbas,
      // Lichtman e um revisor (sem Pillai) e ano 2023. Conferido em 05/12/2026.
      raw: "ABBAS, Abul K. Imunologia Celular e Molecular. Rio de Janeiro, Guanabara Koogan, 2022. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9788595158924/. Acesso em: 01 jul. 2024.",
    },
  },
  {
    id: "microbiologia-medica-jawetz",
    addedAt: "2026-11-20",
    title: "Microbiologia Médica de Jawetz, Melnick & Adelberg",
    authors: ["RIEDEL, Stefan", "et al."],
    publisher: "AMGH",
    publicationYear: 2022,
    edition: "28. ed.",
    isbn: "978-65-5804-017-0",
    file: {
      path: "microbiologia-medica-jawetz.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 29137659,
      addedAt: "2026-11-20",
    },
    motif: "histologia",
    topics: ["microbiologia", "bacteriologia", "virologia", "micologia"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Básica",
      page: 10,
      raw: "RIEDEL, Stefan. Microbiologia Médica de Jawetz, Melnick & Adelberg. Porto Alegre: Artmed, 2022. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9786558040170/. Acesso em: 01 jul. 2024.",
      note: "O plano dá a editora como Artmed; a ficha do arquivo traz AMGH, outro selo do mesmo Grupo A. O ISBN é o mesmo.",
    },
  },
  {
    id: "microbiologia-tortora",
    addedAt: "2026-11-20",
    title: "Microbiologia",
    authors: ["TORTORA, Gerard J.", "FUNKE, Berdell R.", "CASE, Christine L."],
    publisher: "Artmed",
    publicationYear: 2017,
    edition: "12. ed.",
    isbn: "978-85-8271-354-9",
    file: {
      path: "microbiologia-tortora.pdf",
      origin: NOVEMBER_FILE_ORIGIN,
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 168543605,
      addedAt: "2026-11-20",
    },
    motif: "histologia",
    topics: ["microbiologia", "microrganismos", "doenças infecciosas"],
    source: {
      kind: "acervo_da_turma",
      raw: "TORTORA, Gerard J.; FUNKE, Berdell R.; CASE, Christine L. Microbiologia. 12. ed. Porto Alegre: Artmed, 2017. ISBN 978-85-8271-354-9. (Dados lidos da ficha catalográfica do arquivo.)",
    },
  },

  // ---------------------------------------------------------------- AES 3
  // Bibliografia do plano de AES 3 (p. 10) ainda sem arquivo: catalogada, e
  // oculta até alguém postar o PDF, como as outras referências.
  {
    id: "roitt-fundamentos-de-imunologia",
    addedAt: "2026-11-20",
    title: "Roitt — Fundamentos de Imunologia",
    authors: ["DELVES, Peter J."],
    publisher: "Guanabara Koogan",
    publicationYear: 2023,
    isbn: "9788527733885",
    motif: "bioquimica",
    topics: ["imunologia"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Básica",
      page: 10,
      raw: "DELVES, Peter J. ROITT - Fundamentos de Imunologia. Rio de Janeiro: Guanabara Koogan, 2023. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9788527733885/. Acesso em: 01 jul. 2024.",
    },
  },
  {
    id: "coura-doencas-infecciosas-e-parasitarias",
    addedAt: "2026-11-20",
    title: "Dinâmica das Doenças Infecciosas e Parasitárias",
    authors: ["COURA, José R."],
    publisher: "Guanabara Koogan",
    publicationYear: 2018,
    isbn: "978-85-277-2275-9",
    motif: "bioquimica",
    topics: ["doenças infecciosas", "parasitologia"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "COURA, José R. Dinâmica das Doenças Infecciosas e Parasitárias. Rio de Janeiro: Guanabara Koogan, 2018. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/978-85-277-2275-9/. Acesso em: 01 jul. 2024.",
    },
  },
  {
    id: "mims-microbiologia-medica-e-imunologia",
    addedAt: "2026-11-20",
    title: "Mims Microbiologia Médica e Imunologia",
    authors: ["GOERING, Richard V."],
    publisher: "Guanabara Koogan",
    publicationYear: 2020,
    isbn: "9788595157057",
    motif: "bioquimica",
    topics: ["microbiologia", "imunologia"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "GOERING, Richard V. Mims Microbiologia Médica e Imunologia. Rio de Janeiro: Guanabara Koogan, 2020. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9788595157057/. Acesso em: 01 jul. 2024.",
    },
  },
  {
    id: "goldman-cecil-medicina",
    addedAt: "2026-11-20",
    title: "Goldman-Cecil Medicina",
    authors: ["GOLDMAN, Lee", "SCHAFER, Andrew I."],
    publisher: "GEN",
    publicationYear: 2022,
    isbn: "9788595159297",
    motif: "semiologia",
    topics: ["clínica médica", "medicina interna"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Complementar",
      page: 10,
      // O plano dá a editora como Artmed, mas a CBL devolve “Grupo Gen” para
      // este ISBN (o prefixo 978-85-9515 é do GEN). Corrigida a editora e
      // mantida a citação do plano intacta. Conferido em 05/12/2026.
      raw: "GOLDMAN, Lee; SCHAFER, Andrew I. Goldman-Cecil Medicina. Porto Alegre: Artmed, 2022. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9788595159297/. Acesso em: 01 jul. 2024.",
    },
  },
  {
    id: "levinson-microbiologia-medica-e-imunologia",
    addedAt: "2026-11-20",
    title: "Microbiologia Médica e Imunologia",
    subtitle: "Um manual clínico para doenças infecciosas",
    authors: ["LEVINSON, Warren"],
    publisher: "Artmed",
    publicationYear: 2021,
    isbn: "9786558040156",
    motif: "bioquimica",
    topics: ["microbiologia", "imunologia", "doenças infecciosas"],
    source: {
      plan: "aes-3",
      section: "Bibliografia Complementar",
      page: 10,
      raw: "LEVINSON, Warren. Microbiologia Médica e Imunologia: um manual clínico para doenças infecciosas. Porto Alegre: Artmed, 2021. Disponível em: https://integrada.minhabiblioteca.com.br/#/books/9786558040156/. Acesso em: 01 jul. 2024.",
    },
  },

  // ---------------------------------------------------------------- IESCG I
  {
    id: "iescg-1-ubs-02-santa-maria-territorio",
    addedAt: "2026-11-20",
    title: "Quem vive no território?",
    subtitle:
      "Caracterização da população cadastrada na área de abrangência da UBS 02 de Santa Maria — Equipe Dourada",
    authors: ["Grupo IESCG I — Medicina Unieuro"],
    publicationYear: 2026,
    kind: "documento",
    file: {
      path: "iescg-1-ubs-02-santa-maria-territorio.pdf",
      origin: "Apresentação do grupo da UBS 02 de Santa Maria (Equipe Dourada), enviada pela administração da turma",
      authorization: NOVEMBER_FILE_AUTHORIZATION,
      sizeBytes: 295276,
      addedAt: "2026-11-20",
    },
    motif: "saude-coletiva",
    topics: ["territorialização", "atenção primária", "perfil da população"],
    source: {
      kind: "acervo_da_turma",
      raw: "Grupo IESCG I — Medicina Unieuro. Quem vive no território? Caracterização da população cadastrada na área de abrangência da UBS 02 de Santa Maria — Equipe Dourada. Apresentação, 16 slides, 2026. (Dados lidos da capa e dos metadados do arquivo.)",
    },
  },
];

export const books: readonly Book[] = seeds.map(defineBook);
