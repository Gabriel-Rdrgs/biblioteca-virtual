/**
 * A ordem em que os baralhos se estudam, matéria por matéria.
 *
 * Os baralhos chegaram de lugares diferentes (roteiros da turma, banco de
 * questões, colegas) e, empilhados pela origem, pareciam jogados. Aqui cada
 * matéria ganha unidades na ordem do plano de ensino — em HA I, sinais
 * vitais antes da ectoscopia, a ectoscopia antes de cabeça e pescoço — e,
 * dentro de cada unidade, a ordem em que o assunto se constrói.
 *
 * Baralho que não estiver listado ainda aparece, no fim da matéria: esquecer
 * de cadastrar aqui nunca esconde nada.
 */

export interface DeckUnit {
  readonly title: string;
  /** Uma linha: o que a unidade cobre, ou de onde vem. */
  readonly note?: string;
  readonly slugs: readonly string[];
}

export const deckUnits: Readonly<Record<string, readonly DeckUnit[]>> = {
  "ha-1": [
    {
      title: "Sinais vitais",
      note: "Unidade II do plano — a estação de PA do OSCE.",
      slugs: ["semio-pressao-arterial"],
    },
    {
      title: "Ectoscopia",
      note: "Unidade II — fácies e lesões elementares da pele.",
      slugs: ["semio-facies", "pele-lesoes-primarias", "pele-lesoes-secundarias"],
    },
    {
      title: "Cabeça e pescoço",
      note: "Unidade III — crânio e linfonodos.",
      slugs: ["semio-cranio", "semio-linfonodos"],
    },
  ],
  "mac-1": [
    {
      title: "Anatomia · Referenciais",
      note: "Planos, eixos e movimentos, com imagens do atlas 3D (Z-Anatomy).",
      slugs: ["anatomia-referenciais"],
    },
    {
      title: "Anatomia · Osteologia",
      note: "Tipos de osso e acidentes no esqueleto 3D (Z-Anatomy), crescimento, remodelação e clínica.",
      slugs: ["anatomia-osteologia"],
    },
    {
      title: "Netter · Cabeça e pescoço",
      note: "Fichas 1-1 a 1-84 do Netter Flash Cards — crânio, músculos, nervos, vasos e órgãos.",
      slugs: [
        "netter-cabeca-pescoco-cranio",
        "netter-cabeca-pescoco-face-mastigacao",
        "netter-cabeca-pescoco-cavidade-oral",
        "netter-cabeca-pescoco-faringe-laringe-pescoco",
        "netter-cabeca-pescoco-nervos",
        "netter-cabeca-pescoco-vasos-meninges",
        "netter-cabeca-pescoco-sentidos-glandulas",
      ],
    },
    {
      title: "Netter · Dorso e medula espinal",
      note: "Fichas 2-1 a 2-24.",
      slugs: ["netter-dorso-coluna", "netter-dorso-musculos", "netter-dorso-medula"],
    },
    {
      title: "Netter · Tórax",
      note: "Fichas 3-1 a 3-27.",
      slugs: ["netter-torax-paredes", "netter-torax-nervos-vasos", "netter-torax-coracao-pulmoes"],
    },
    {
      title: "Netter · Abdome",
      note: "Fichas 4-1 a 4-31.",
      slugs: ["netter-abdome-paredes", "netter-abdome-nervos-vasos", "netter-abdome-visceras"],
    },
    {
      title: "Netter · Pelve e períneo",
      note: "Fichas 5-1 a 5-22.",
      slugs: ["netter-pelve-ossos-perineo", "netter-pelve-nervos-vasos", "netter-pelve-visceras"],
    },
    {
      title: "Netter · Membro superior",
      note: "Fichas 6-1 a 6-65 — do osso à mão, depois nervos e vasos.",
      slugs: [
        "netter-membro-superior-ossos",
        "netter-membro-superior-ombro-braco",
        "netter-membro-superior-antebraco",
        "netter-membro-superior-mao",
        "netter-membro-superior-nervos-vasos",
      ],
    },
    {
      title: "Netter · Membro inferior",
      note: "Fichas 7-1 a 7-71.",
      slugs: [
        "netter-membro-inferior-ossos",
        "netter-membro-inferior-quadril-coxa",
        "netter-membro-inferior-perna",
        "netter-membro-inferior-pe",
        "netter-membro-inferior-nervos-vasos",
      ],
    },
    {
      title: "Histologia · tecidos básicos",
      note: "Gartner, Tratado de Histologia em Cores — um baralho por lâmina do microscópio.",
      slugs: [
        "histo-nervo-periferico",
        "histo-musculo-esqueletico",
        "histo-musculo-cardiaco",
        "histo-musculo-liso",
        "histo-esofago",
        "histo-pele",
        "histo-bexiga",
        "histo-aorta",
        "histo-tecido-adiposo",
        "histo-pulmao",
        "histo-cortex-cerebral",
        "histo-cerebelo",
        "histo-arteria-muscular",
        "histo-glandula-salivar",
        "histo-tireoide",
        "histo-colon",
        "histo-esfregaco-sangue",
        "histo-cartilagem",
        "histo-medula-espinal",
      ],
    },
    {
      title: "Parasitologia · protozoários",
      note: "Da introdução às espécies que caem em prova.",
      slugs: [
        "paras-introducao",
        "paras-giardia-amebiase",
        "paras-malaria-chagas",
        "paras-leishmania-toxo",
        "paras-tricomoniase",
      ],
    },
    {
      title: "Parasitologia · helmintos",
      note: "Cestódeos, trematódeos e nematódeos.",
      slugs: [
        "paras-tenia",
        "paras-esquistossomose",
        "paras-larva-migrans",
        "paras-ascaris-enterobius",
        "paras-ancilostoma-strongyloides",
      ],
    },
  ],
  "aes-3": [
    {
      title: "Vírus",
      note: "Tortora, capítulo 13 — da estrutura aos antivirais.",
      slugs: [
        "virus-estrutura-e-genetica",
        "virus-infeccao-replicacao-e-evolucao",
        "virus-elisa-e-western-blot",
        "virus-farmacos-antivirais",
        "virus-agentes-acelulares",
      ],
    },
  ],
  "iescg-1": [
    {
      title: "Do passado ao SUS",
      note: "Tema 1 do plano: história das políticas de saúde e Reforma Sanitária.",
      slugs: ["iescg-historia-politicas-saude", "iescg-reforma-sanitaria"],
    },
    {
      title: "O SUS por dentro",
      note: "Tema 2 do plano: princípios, diretrizes, gestão, financiamento e controle social.",
      slugs: ["iescg-principios-diretrizes-sus", "iescg-organizacao-gestao-controle-social"],
    },
    {
      title: "Atenção primária",
      note: "Tema 3 do plano: história da APS, PNAB e Estratégia Saúde da Família.",
      slugs: ["iescg-aps-historia-pnab", "iescg-estrategia-saude-familia"],
    },
    {
      title: "Equidade e populações",
      note: "Tema 5 do plano: determinantes sociais, populações vulneráveis e saúde do trabalhador.",
      slugs: [
        "iescg-desigualdades-determinantes",
        "iescg-saude-populacao-negra",
        "iescg-saude-indigena",
        "iescg-populacoes-campo-floresta-aguas",
        "iescg-pessoa-com-deficiencia",
        "iescg-saude-trabalhador",
      ],
    },
    {
      title: "Promoção e educação em saúde",
      slugs: ["iescg-promocao-da-saude", "iescg-educacao-em-saude"],
    },
    {
      title: "Território e família",
      slugs: ["iescg-visita-domiciliar-acs", "iescg-abordagem-familiar-comunitaria"],
    },
    {
      title: "Saúde planetária",
      slugs: ["iescg-saude-planetaria"],
    },
  ],
  "aes-1": [
    {
      title: "Citologia I: a célula e a membrana",
      note: "Visão geral da célula, membrana plasmática, transporte e homeostase.",
      slugs: [
        "aes1-celula-organelas-membrana",
        "aes1-membrana-plasmatica",
        "aes1-homeostase-transporte",
        "aes1-endomembranas",
        "aes1-lisossomos-peroxissomos",
        "aes1-mitocondria",
        "aes1-citoesqueleto",
        "aes1-nucleo",
      ],
    },
  ],
  "aes-2": [
    {
      title: "Do DNA à proteína",
      note: "Genoma, replicação, transcrição, tradução e regulação.",
      slugs: [
        "bio-genoma",
        "bio-replicacao",
        "bio-transcricao-traducao",
        "bio-regulacao-epigenetica",
      ],
    },
    {
      title: "A célula ao longo da vida",
      note: "Células-tronco, ciclo celular, neoplasia, senescência e apoptose.",
      slugs: ["bio-celulas-tronco", "bio-ciclo-neoplasia", "bio-senescencia-apoptose"],
    },
  ],
  "ic-1": [
    {
      title: "Ciência e evidência",
      note: "Do conhecimento científico à leitura crítica de um estudo.",
      slugs: ["ic-ciencia-conhecimento", "ic-mbe", "ic-tipos-pesquisa", "ic-busca-ia", "ic-vieses"],
    },
    {
      title: "Ética e integridade",
      note: "Pesquisa com seres humanos e com animais, e as regras do jogo.",
      slugs: ["ic-etica-humanos", "ic-animais", "ic-integridade"],
    },
  ],
};

export interface OrderedUnit<T> {
  readonly title: string;
  readonly note?: string;
  readonly decks: readonly T[];
}

/**
 * Arruma os baralhos de uma matéria nas unidades acima. O que sobrar vai
 * para "Outros baralhos" (oficiais) e "Da turma" (publicados por colegas),
 * nessa ordem.
 */
export function orderDecks<T extends { slug: string; origin: string }>(
  disciplineId: string,
  decks: readonly T[],
): OrderedUnit<T>[] {
  const units = deckUnits[disciplineId] ?? [];
  const bySlug = new Map(decks.map((deck) => [deck.slug, deck]));
  const used = new Set<string>();
  const out: OrderedUnit<T>[] = [];

  for (const unit of units) {
    const found = unit.slugs.flatMap((slug) => {
      const deck = bySlug.get(slug);
      if (!deck) return [];
      used.add(slug);
      return [deck];
    });
    if (found.length > 0) {
      out.push({ title: unit.title, ...(unit.note ? { note: unit.note } : {}), decks: found });
    }
  }

  const rest = decks.filter((deck) => !used.has(deck.slug));
  const official = rest.filter((deck) => deck.origin !== "turma" && deck.origin !== "meu");
  const shared = rest.filter((deck) => deck.origin === "turma");
  if (official.length > 0) out.push({ title: "Outros baralhos", decks: official });
  if (shared.length > 0) {
    out.push({ title: "Da turma", note: "Publicados por colegas.", decks: shared });
  }
  return out;
}
