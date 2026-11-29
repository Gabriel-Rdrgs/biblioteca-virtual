"use client";

import { useEffect, useRef } from "react";
import { FileDown } from "lucide-react";
import { markRead } from "@/lib/topic-progress";
import { TOPIC_READ_EVENT } from "./topic-trail";

/**
 * Peças pequenas da página do tópico que precisam do navegador.
 */

/** No fim do resumo: chegar aqui fecha o passo "resumo" da trilha. */
export function ReadSentinel({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        markRead(slug);
        window.dispatchEvent(new Event(TOPIC_READ_EVENT));
      },
      { threshold: 1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug]);
  return <div ref={ref} aria-hidden="true" className="h-px" />;
}

/**
 * Baixar em PDF: a impressão do navegador ("Salvar como PDF"), com uma folha
 * de estilo só para o papel. Antes, abre as perguntas recolhidas, para as
 * respostas saírem no PDF.
 */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => {
        document.querySelectorAll<HTMLDetailsElement>(".summary-print details").forEach((d) => {
          d.open = true;
        });
        window.print();
      }}
      className="bg-surface-sunken hover:bg-surface-sunken-2 inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium print:hidden"
    >
      <FileDown className="size-4" aria-hidden="true" />
      Baixar em PDF
    </button>
  );
}
