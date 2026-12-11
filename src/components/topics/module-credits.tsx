import type { FigureCredit } from "@/lib/domain/topic-types";

/**
 * O rodapé com o crédito das capas dos módulos. Licenças como CC BY e
 * CC BY-SA exigem a atribuição visível; a arte gerada por código também
 * aparece, para ninguém achar que é imagem de terceiros.
 */
export function ModuleCredits({ credits }: { credits: readonly FigureCredit[] }) {
  if (!credits.length) return null;
  return (
    <footer className="text-ink-faint mt-10 text-xs leading-relaxed">
      <p>
        Capas dos módulos:{" "}
        {credits.map((c, i) => (
          <span key={`${c.author}-${c.license}`}>
            {i > 0 ? " · " : null}
            {c.url ? (
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {c.author}
              </a>
            ) : (
              c.author
            )}{" "}
            (
            {c.licenseUrl ? (
              <a
                href={c.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {c.license}
              </a>
            ) : (
              c.license
            )}
            )
          </span>
        ))}
        .
      </p>
    </footer>
  );
}
