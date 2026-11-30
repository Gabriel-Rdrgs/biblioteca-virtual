"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, PersonStanding } from "lucide-react";
import { AnatomyViewer } from "@/components/anatomia/anatomy-viewer";
import { cn } from "@/lib/utils";

/**
 * O corpo 3D dentro do resumo: as estruturas do tópico em chips, uma acesa
 * de cada vez, com a câmera indo até ela. O modelo é pesado, então só
 * carrega quando o bloco chega perto da tela — quem só lê o começo do
 * resumo não baixa nada. "Abrir no atlas" leva à ficha completa.
 */
export function Topic3D({
  structures,
}: {
  structures: readonly { id: string; label: string; keys: readonly string[] }[];
}) {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = structures[active] ?? structures[0];

  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNear(true);
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [near]);

  if (!current) return null;

  return (
    <section className="glass rounded-panel overflow-hidden print:hidden" aria-label="Corpo 3D">
      <div ref={box} className="bg-night relative h-[340px] sm:h-[420px]">
        {near ? (
          <AnatomyViewer
            selectedKeys={current.keys}
            emphasis="dim"
            focus={{ keys: current.keys, padding: 2.8, nonce: current.id }}
            pin={{ keys: current.keys, text: current.label }}
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-white/60">
            <PersonStanding className="size-8" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 p-3">
        {structures.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm transition-colors",
              i === active
                ? "bg-primary text-on-primary"
                : "bg-surface-sunken text-ink-muted hover:text-ink",
            )}
          >
            {s.label}
          </button>
        ))}
        <Link
          href={`/anatomia/atlas?estrutura=${current.id}`}
          className="text-ink-muted hover:text-ink ml-auto inline-flex items-center gap-1 text-sm"
        >
          Abrir no atlas
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
