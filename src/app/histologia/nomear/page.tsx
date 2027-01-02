import type { Metadata } from "next";
import { NameDrill } from "@/components/histologia/name-drill";
import { Breadcrumbs } from "@/components/ui/primitives";
import { SLIDES_CREDIT, histologySlides } from "@/lib/repository/histologia";

export const metadata: Metadata = {
  title: "Nomeie a estrutura · Histologia",
  description: "A seta aponta uma estrutura numa lâmina inteira; escreva o nome.",
};

export default function NameDrillPage() {
  const items = histologySlides.flatMap((s) =>
    s.structures.map((structure) => ({
      slide: { slug: s.slug, title: s.title, width: s.width, height: s.height, mpp: s.mpp },
      structure,
    })),
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs trail={[{ label: "Histologia", href: "/histologia" }, { label: "Nomeie a estrutura" }]} />
      <header className="mb-4">
        <h1 className="text-3xl font-medium tracking-[-0.03em]">Nomeie a estrutura</h1>
        <p className="text-ink-muted mt-1 max-w-3xl leading-relaxed">
          {items.length} estruturas em {histologySlides.length} lâminas, em ordem sorteada. Acento e
          pequenos erros de digitação não contam contra você.
        </p>
      </header>
      <NameDrill items={items} />
      <p className="text-ink-faint mt-6 text-xs">Lâminas: {SLIDES_CREDIT}.</p>
    </div>
  );
}
