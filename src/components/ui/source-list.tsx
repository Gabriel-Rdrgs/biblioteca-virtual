import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { SourceRef } from "@/lib/domain/provenance";
import { cn } from "@/lib/utils";

/**
 * As fontes de um conteúdo: livro, capítulo, seção e página, cada uma com
 * link para o leitor aberto na página. Serve ao resumo do tópico e à
 * correção das questões — é como a turma confere o que está escrito.
 */
export function SourceList({
  sources,
  className,
}: {
  sources: readonly SourceRef[];
  className?: string;
}) {
  if (!sources.length) return null;
  return (
    <ul className={cn("text-ink-faint space-y-1 text-xs leading-relaxed", className)}>
      {sources.map((s) => (
        <li key={`${s.href}|${s.label}`} className="flex items-start gap-1.5">
          <BookOpen className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
          <Link href={s.href} className="hover:text-ink underline-offset-2 hover:underline">
            {s.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
