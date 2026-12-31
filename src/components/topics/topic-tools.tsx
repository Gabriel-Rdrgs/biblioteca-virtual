"use client";

import { useEffect, useRef } from "react";
import { Printer } from "lucide-react";
import { markRead } from "@/lib/topic-progress";
import { cn } from "@/lib/utils";
import { PRINT_EVENT, TRAIL_EVENT } from "./topic-trail";

/**
 * Peças pequenas da página do tópico e dos resumos nativos que precisam do navegador.
 */

/** Abre todas as perguntas recolhidas (<details>) para saírem expandidas no PDF. */
export function expandSummaryDetailsForPrint() {
  document.querySelectorAll<HTMLDetailsElement>(".summary-print details").forEach((d) => {
    d.open = true;
  });
}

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
        window.dispatchEvent(new Event(TRAIL_EVENT));
      },
      { threshold: 1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug]);
  return <div ref={ref} aria-hidden="true" className="h-px" />;
}

/**
 * Imprimir / Salvar PDF: usa a folha de estilo editorial (@media print).
 * - No modo "trail" (/topicos/[slug]), avisa a trilha para mostrar o resumo,
 *   expandir as perguntas e disparar window.print().
 * - No modo "direct" (/resumos/[slug]), expande as perguntas e imprime na hora.
 * Também escuta `beforeprint` para garantir perguntas expandidas mesmo via Ctrl+P.
 */
export function PrintButton({
  mode = "trail",
  variant = "default",
  label = "Imprimir / Salvar PDF",
}: {
  mode?: "trail" | "direct";
  variant?: "default" | "hero";
  label?: string;
}) {
  useEffect(() => {
    const onBeforePrint = () => expandSummaryDetailsForPrint();
    window.addEventListener("beforeprint", onBeforePrint);
    return () => window.removeEventListener("beforeprint", onBeforePrint);
  }, []);

  function handlePrint() {
    if (mode === "direct") {
      expandSummaryDetailsForPrint();
      window.print();
      return;
    }
    window.dispatchEvent(new Event(PRINT_EVENT));
  }

  return (
    <button
      type="button"
      onClick={handlePrint}
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-medium transition-colors print:hidden",
        variant === "hero"
          ? "bg-white/15 px-3 py-1.5 text-xs text-white hover:bg-white/25"
          : "bg-surface-sunken hover:bg-surface-sunken-2 min-h-10 px-4 text-sm",
      )}
    >
      <Printer className={variant === "hero" ? "size-3.5" : "size-4"} aria-hidden="true" />
      {label}
    </button>
  );
}
