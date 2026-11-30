import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Microscope as MicroscopeIcon, PenLine } from "lucide-react";
import { PageHeader } from "@/components/ui/primitives";
import { CATEGORY_LABELS, GTEX_CREDIT, histologySlides } from "@/lib/data/histologia";
import { thumbnailUrl, type SlideCategory } from "@/lib/domain/histology";

export const metadata: Metadata = {
  title: "Histologia",
  description:
    "Lâminas inteiras de tecidos humanos com zoom contínuo, objetivas, escala e o treino de reconhecer o tecido.",
};

/**
 * O acervo do microscópio: as lâminas por tipo de tecido, e o treino de
 * reconhecer um campo sorteado. Cada lâmina abre no microscópio.
 */
export default function HistologyPage() {
  const groups = (Object.keys(CATEGORY_LABELS) as SlideCategory[])
    .map((category) => ({
      category,
      slides: histologySlides.filter((s) => s.category === category),
    }))
    .filter((g) => g.slides.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Histologia"
        description="Lâminas inteiras de tecidos humanos: do aumento panorâmico à célula, com objetivas, escala e o que procurar em cada uma."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/histologia/nomear"
              className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium"
            >
              <PenLine className="size-4" aria-hidden="true" />
              Nomeie a estrutura
            </Link>
            <Link
              href="/histologia/quiz"
              className="border-line hover:bg-surface-sunken inline-flex min-h-11 items-center gap-2 rounded-xl border px-5 text-sm font-medium"
            >
              <MicroscopeIcon className="size-4" aria-hidden="true" />
              Que tecido é esse?
            </Link>
          </div>
        }
      />

      <div className="space-y-10">
        {groups.map(({ category, slides }) => (
          <section key={category} aria-labelledby={`cat-${category}`}>
            <h2 id={`cat-${category}`} className="mb-3 text-xl font-medium">
              {CATEGORY_LABELS[category]}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {slides.map((slide) => (
                <li key={slide.slug}>
                  <Link
                    href={`/histologia/${slide.slug}`}
                    className="glass hover:glass-strong group flex h-full flex-col overflow-hidden rounded-panel"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden bg-white">
                      {/* Miniatura atrás da senha, servida pela rota da turma. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumbnailUrl(slide.slug)}
                        alt=""
                        loading="lazy"
                        className="size-full object-contain p-3 transition-transform group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="flex flex-1 items-start gap-3 p-4">
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{slide.title}</span>
                        <span className="text-ink-faint block text-xs">
                          {slide.organ}
                          {slide.structures.length
                            ? ` · ${slide.structures.length} estruturas marcadas`
                            : ""}
                        </span>
                      </span>
                      <ArrowRight className="text-ink-faint mt-1 size-4 shrink-0" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="text-ink-faint mt-12 text-xs leading-relaxed">
        Lâminas de tecidos humanos normais do {GTEX_CREDIT}. Corte em HE, escaneado a 0,49 µm por
        pixel; cada lâmina mostra a maior peça do corte.
      </p>
    </div>
  );
}
