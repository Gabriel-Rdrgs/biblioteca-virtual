import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, PersonStanding, Route, TriangleAlert } from "lucide-react";
import { RichText } from "@/components/flashcards/rich-text";
import { SlideExplorer } from "@/components/histologia/slide-explorer";
import { Breadcrumbs } from "@/components/ui/primitives";
import { CATEGORY_LABELS, getSlideMeta, histologyCatalog, loadSlide } from "@/lib/repository/histologia";
import { getTopic } from "@/lib/repository/topics";

export function generateStaticParams() {
  return histologyCatalog.map((slide) => ({ slug: slide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const slide = getSlideMeta(slug);
  if (!slide) return { title: "Lâmina não encontrada" };
  return { title: `${slide.title} · Histologia`, description: slide.lead };
}

/**
 * Uma lâmina no microscópio, com o roteiro do que procurar ao lado — como
 * o professor faria no laboratório: o que é, onde está cada coisa, como
 * reconhecer e com o que não confundir.
 */
export default async function SlidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const slide = await loadSlide(slug);
  if (!slide) notFound();
  const topic = slide.topic ? getTopic(slide.topic) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs
        trail={[
          { label: "Histologia", href: "/histologia" },
          { label: CATEGORY_LABELS[slide.category] },
          { label: slide.title },
        ]}
      />
      <header className="mb-4">
        <p className="text-ink-faint text-sm">{slide.organ}</p>
        <h1 className="text-3xl font-medium tracking-[-0.03em]">{slide.title}</h1>
        <p className="text-ink-muted mt-1 max-w-3xl leading-relaxed text-pretty">{slide.lead}</p>
      </header>

      <SlideExplorer
        slide={{
          slug: slide.slug,
          title: slide.title,
          width: slide.width,
          height: slide.height,
          mpp: slide.mpp,
        }}
        structures={slide.structures}
        caption={
          <p className="text-ink-faint mt-2 text-xs">
            Arraste para mover · role ou pince para o zoom · duplo clique aproxima. Lâmina:{" "}
            {slide.source.credit} · {slide.source.license}.
          </p>
        }
      >
          <section className="glass rounded-panel p-5" aria-labelledby="procurar">
            <h2 id="procurar" className="text-lg font-medium">
              O que procurar
            </h2>
            <ul className="mt-3 space-y-2.5">
              {slide.lookFor.map((item) => (
                <li key={item} className="text-ink-muted flex gap-2.5 text-sm leading-relaxed">
                  <span aria-hidden="true" className="bg-gold-deep mt-2 size-1.5 shrink-0 rounded-full" />
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-night rounded-panel p-5 text-white" aria-labelledby="reconhecer">
            <h2 id="reconhecer" className="text-gold text-sm font-semibold">
              Como reconhecer
            </h2>
            <p className="mt-1.5 leading-relaxed">{slide.recognize}</p>
          </section>

          <section className="bg-danger-soft rounded-panel p-5" aria-labelledby="confundir">
            <h2 id="confundir" className="text-danger flex items-center gap-2 text-sm font-semibold">
              <TriangleAlert className="size-4" aria-hidden="true" />
              Não confundir com
            </h2>
            <ul className="mt-2 space-y-2">
              {slide.confuseWith.map((item) => (
                <li key={item} className="text-sm leading-relaxed">
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          </section>

          {slide.body3d || topic ? (
            <section className="glass rounded-panel p-2" aria-label="Ligações">
              {slide.body3d ? (
                <Link
                  href={slide.body3d.href}
                  className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-2.5"
                >
                  <PersonStanding className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-sm font-medium">{slide.body3d.label}</span>
                  <ArrowRight className="text-ink-faint size-4" aria-hidden="true" />
                </Link>
              ) : null}
              {topic ? (
                <Link
                  href={`/topicos/${topic.slug}`}
                  className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-2.5"
                >
                  <Route className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-sm font-medium">
                    Trilha: {topic.title}
                  </span>
                  <ArrowRight className="text-ink-faint size-4" aria-hidden="true" />
                </Link>
              ) : null}
            </section>
          ) : null}

          <Link
            href="/histologia/quiz"
            className="hover:bg-surface-sunken border-line flex min-h-12 items-center justify-center gap-2 rounded-xl border text-sm font-medium"
          >
            Treinar: que tecido é esse?
          </Link>
      </SlideExplorer>
    </div>
  );
}
