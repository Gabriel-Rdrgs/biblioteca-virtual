import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { Reveal } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { getCatalog, getDisciplines, getTopics, toCatalogEntries } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Livros",
  description:
    "Catálogo completo da bibliografia das unidades curriculares de Medicina do UNIEURO, com o acervo da turma.",
};

// The catalogue is edited at runtime by the admin area; render per request.
export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const [catalog, rawDisciplines, topics] = await Promise.all([
    getCatalog(),
    getDisciplines(),
    getTopics(),
  ]);
  const entries = toCatalogEntries(catalog);
  const disciplines = rawDisciplines.map((d) => ({
    id: d.id,
    slug: d.slug,
    name: d.name,
    shortName: d.shortName,
    color: d.color,
    colorSoft: d.colorSoft,
    period: d.period,
  }));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-biblioteca.jpg"
        eyebrow="Acervo Bibliográfico"
        title="Biblioteca Médica"
        description="Catálogo completo da bibliografia dos planos de ensino, cruzado por matéria, período e tópicos de estudo."
        metrics={[
          { value: String(entries.length), label: "Títulos" },
          { value: String(disciplines.length), label: "Matérias" },
          { value: String(topics.length), label: "Tópicos ligados" },
        ]}
        actions={[
          { label: "Resumos autorais", href: "/resumos", primary: true },
          { label: "Trilhas de tópicos", href: "/topicos" },
          { label: "Planos de ensino", href: "/planos-de-ensino" },
        ]}
      />
      <Reveal>
        <CatalogBrowser entries={entries} disciplines={disciplines} topics={topics} />
      </Reveal>
    </div>
  );
}
