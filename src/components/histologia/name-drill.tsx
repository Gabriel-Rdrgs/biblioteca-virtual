"use client";

import Link from "next/link";
import { Microscope } from "@/components/histologia/microscope";
import { DrillPanel, useStructureDrill, type DrillItem } from "@/components/histologia/structure-drill";

/**
 * Apontar e nomear, com todas as lâminas: cada rodada sorteia as estruturas
 * de todas elas, e o microscópio troca de lâmina quando precisa.
 */
export function NameDrill({ items }: { items: readonly DrillItem[] }) {
  const drill = useStructureDrill(items);
  const slide = drill.current?.slide;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        {slide ? (
          <Microscope
            key={slide.slug}
            slug={slide.slug}
            width={slide.width}
            height={slide.height}
            mpp={slide.mpp}
            field={drill.field}
            markers={drill.markers}
            regions={drill.regions}
            className="h-[62vh] min-h-[420px] lg:h-[72vh]"
          />
        ) : (
          <div className="bg-night rounded-panel h-[62vh] min-h-[420px] lg:h-[72vh]" aria-hidden="true" />
        )}
        <p className="text-ink-faint mt-2 text-xs">
          A seta aponta a estrutura. Pode mover e dar zoom à vontade antes de responder.
        </p>
      </div>
      <aside className="space-y-4">
        <div className="glass rounded-panel p-5">
          <DrillPanel drill={drill} showSlide />
        </div>
        {drill.verdict && slide ? (
          <Link href={`/histologia/${slide.slug}`} className="text-ink-muted hover:text-ink text-sm">
            Estudar a lâmina de {slide.title.toLowerCase()} →
          </Link>
        ) : null}
      </aside>
    </div>
  );
}
