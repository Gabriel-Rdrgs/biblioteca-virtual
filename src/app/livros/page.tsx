import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { PageHeader } from "@/components/ui/primitives";
import { getCatalog, getDisciplines, getTopics, toCatalogEntries } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Livros",
  description:
    "Catálogo completo da bibliografia das unidades curriculares de Medicina do UNIEURO, com o acervo da turma.",
};

// The catalogue is edited at runtime by the admin area; render per request.
export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const entries = toCatalogEntries(await getCatalog());
  const disciplines = (await getDisciplines()).map((d) => ({
    id: d.id,
    slug: d.slug,
    name: d.name,
    shortName: d.shortName,
    color: d.color,
    colorSoft: d.colorSoft,
    period: d.period,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Livros"
        description={`${entries.length} títulos da bibliografia dos planos de ensino, com o que a turma acrescentou.`}
      />
      <CatalogBrowser entries={entries} disciplines={disciplines} topics={await getTopics()} />
    </div>
  );
}
