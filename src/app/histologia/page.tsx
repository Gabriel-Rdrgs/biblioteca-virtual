import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Microscope as MicroscopeIcon, PenLine } from "lucide-react";
import { SlideLibrary } from "@/components/histologia/slide-library";
import { PageHeader } from "@/components/ui/primitives";
import {
  CATEGORY_LABELS,
  GTEX_CREDIT,
  SYSTEM_LABELS,
  histologyCatalog as histologySlides,
} from "@/lib/data/histologia/catalog";
import { thumbnailUrl } from "@/lib/domain/histology";

export const metadata: Metadata = {
  title: "Histologia",
  description:
    "Lâminas inteiras de tecidos humanos com zoom contínuo, estruturas destacadas e os treinos de nomear e reconhecer.",
};

/**
 * Histologia: os dois treinos em destaque, em cima, e o acervo embaixo —
 * com busca e dois jeitos de agrupar, para continuar fácil de achar quando
 * forem dezenas de lâminas.
 */
export default function HistologyPage() {
  const structures = histologySlides.reduce((n, s) => n + s.structures.length, 0);
  const preview = histologySlides.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <PageHeader
        title="Histologia"
        description="Lâminas inteiras de tecidos humanos, do aumento panorâmico à célula, com cada estrutura destacada no lugar."
      />

      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <Link
          href="/histologia/nomear"
          className="bg-night group relative flex min-h-48 flex-col justify-between overflow-hidden rounded-panel p-6 text-white"
        >
          {/* As lâminas ao fundo, esmaecidas: é o treino com elas. */}
          <span aria-hidden="true" className="absolute inset-y-0 right-0 flex w-1/2 gap-2 p-4 opacity-35">
            {preview.map((s) => (
              <span key={s.slug} className="flex-1 overflow-hidden rounded-xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumbnailUrl(s.slug)} alt="" className="size-full object-cover" />
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="from-night via-night/90 absolute inset-0 bg-gradient-to-r to-transparent" />
          <span className="relative">
            <span className="text-gold inline-flex items-center gap-2 text-sm font-semibold">
              <PenLine className="size-4" aria-hidden="true" />
              Treino da prova prática
            </span>
            <span className="mt-2 block text-2xl font-medium tracking-[-0.02em]">Nomeie a estrutura</span>
            <span className="mt-1 block max-w-sm text-sm text-white/75">
              A seta aponta, você escreve o nome. {structures} estruturas em{" "}
              {histologySlides.length} lâminas, sorteadas.
            </span>
          </span>
          <span className="btn-gold relative mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-xl px-4 text-sm font-medium">
            Começar
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>

        <Link
          href="/histologia/quiz"
          className="glass hover:glass-strong group flex min-h-48 flex-col justify-between rounded-panel p-6"
        >
          <span>
            <span className="text-gold-deep inline-flex items-center gap-2 text-sm font-semibold">
              <MicroscopeIcon className="size-4" aria-hidden="true" />
              Reconhecer
            </span>
            <span className="mt-2 block text-2xl font-medium tracking-[-0.02em]">Que tecido é esse?</span>
            <span className="text-ink-muted mt-1 block text-sm">
              Um campo sorteado, sem nome e sem mexer: diga de que lâmina é.
            </span>
          </span>
          <span className="text-ink mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
            Treinar
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      </div>

      <h2 className="mt-10 mb-4 text-xl font-medium">Acervo</h2>
      <SlideLibrary
        slides={histologySlides.map((s) => ({
          slug: s.slug,
          title: s.title,
          organ: s.organ,
          category: s.category,
          system: s.system,
          structures: s.structures.map((x) => ({ id: x.id, name: x.name })),
        }))}
        categoryLabels={CATEGORY_LABELS}
        systemLabels={SYSTEM_LABELS}
      />

      <p className="text-ink-faint mt-12 text-xs leading-relaxed">
        Lâminas de tecidos humanos normais do {GTEX_CREDIT}. Corte em HE, escaneado a 0,49 µm por
        pixel; cada lâmina mostra a maior peça do corte. O esfregaço de sangue é do Cancer Moonshot
        Biobank (NCI), pelo mesmo acervo, CC BY 4.0: Giemsa/Wright a 0,25 µm por pixel, recortado
        na faixa em que as células ficam numa camada só. Cartilagem, mucosa oral e bronquíolo são
        tecido normal do TCGA (CC BY 3.0). As lâminas na prata são fotos do Wikimedia Commons
        (CC BY-SA 4.0), sem escala; os blocos e os contornos seguem a mesma licença.
      </p>
    </div>
  );
}
