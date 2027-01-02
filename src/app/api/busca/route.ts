import { NextResponse, type NextRequest } from "next/server";
import { searchGlobalItems, type GlobalSearchItem } from "@/lib/domain/global-search";
import { getCatalog, getDisciplines } from "@/lib/repository";
import { anatomyData, nerves } from "@/lib/repository/anatomia";
import { EMBRYO_STAGES } from "@/lib/repository/embriologia";
import { deckHref, getBankDecks, getOfficialDecks } from "@/lib/repository/flashcards";
import { histologyCatalog } from "@/lib/repository/histologia";
import { getTopics, topicHref } from "@/lib/repository/topics";

async function buildIndex(): Promise<GlobalSearchItem[]> {
  const [books, disciplines] = await Promise.all([getCatalog(), getDisciplines()]);
  const items: GlobalSearchItem[] = [];

  for (const s of anatomyData.structures) {
    const card = s.ficha ?? s.bone;
    items.push({
      id: `anat:${s.id}`,
      kind: "anatomia",
      title: s.namePt,
      subtitle: `Atlas 3D · ${s.kind === "bone" ? "Osso" : "Músculo"}`,
      href: `/anatomia/atlas?estrutura=${encodeURIComponent(s.id)}`,
      keywords: [card?.nameLatin ?? "", card?.nameEn ?? "", ...(card?.synonyms ?? [])],
    });
  }

  for (const n of nerves) {
    items.push({
      id: `nervo:${n.id}`,
      kind: "nervo",
      title: n.name,
      subtitle: "Anatomia 3D · Nervo",
      href: `/anatomia/nervo/${encodeURIComponent(n.id)}`,
      keywords: [...(n.aliases ?? [])],
    });
  }

  for (const slide of histologyCatalog) {
    items.push({
      id: `histo:${slide.slug}`,
      kind: "histologia",
      title: slide.title,
      subtitle: `Microscópio · ${slide.organ}`,
      href: `/histologia/${encodeURIComponent(slide.slug)}`,
      keywords: [slide.organ, slide.category, slide.lead],
    });
  }

  for (const stage of EMBRYO_STAGES) {
    items.push({
      id: `embrio:${stage.id}`,
      kind: "embriologia",
      title: stage.title,
      subtitle: `Embriologia 2D/3D · ${stage.embryonicAge}`,
      href: `/embriologia?etapa=${encodeURIComponent(stage.id)}`,
      keywords: [stage.lead, ...stage.structures.map((st) => st.name)],
    });
  }

  for (const topic of getTopics()) {
    items.push({
      id: `topico:${topic.slug}`,
      kind: "topico",
      title: topic.title,
      subtitle: topic.draft ? "Tópico · Rascunho" : "Tópico · Resumo + Trilha",
      href: topicHref(topic.slug),
      keywords: [topic.lead],
    });
  }

  for (const deck of [...getOfficialDecks(), ...getBankDecks()]) {
    items.push({
      id: `deck:${deck.id}`,
      kind: "flashcard",
      title: deck.title,
      subtitle: `Flashcards · ${deck.cards.length} cartões`,
      href: deckHref(deck),
      keywords: [deck.description],
    });
  }

  for (const d of disciplines) {
    items.push({
      id: `disc:${d.id}`,
      kind: "disciplina",
      title: d.name,
      subtitle: `Matéria · ${d.shortName}`,
      href: `/disciplinas/${encodeURIComponent(d.slug)}`,
      keywords: [d.shortName, d.id],
    });
  }

  for (const entry of books) {
    const b = entry.book;
    items.push({
      id: `book:${b.id}`,
      kind: "livro",
      title: b.title,
      subtitle: `Biblioteca · ${b.authors.slice(0, 2).join(", ")}`,
      href: `/livros/${encodeURIComponent(b.slug)}`,
      keywords: [...b.authors, b.publisher ?? ""],
    });
  }

  return items;
}

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 100);
  if (q.length < 2) {
    return NextResponse.json({ query: q, results: [] });
  }
  const index = await buildIndex();
  const results = searchGlobalItems(index, q, 20);
  return NextResponse.json(
    { query: q, results },
    { headers: { "Cache-Control": "private, max-age=30" } },
  );
}

export const dynamic = "force-dynamic";
