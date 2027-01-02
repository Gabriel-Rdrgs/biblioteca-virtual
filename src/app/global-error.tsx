"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#0a0a0b] text-[#f1f1f3] antialiased">
        <main className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-xs tracking-widest text-[#e2b552] uppercase">Atlas</p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">
            Não foi possível carregar o aplicativo
          </h1>
          <p className="mt-2 text-sm text-[#b6b6bd]">
            Ocorreu uma falha inesperada. Tente recarregar a página.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#e2b552] px-6 text-sm font-semibold text-[#111113] transition-opacity hover:opacity-90"
          >
            Tentar novamente
          </button>
        </main>
      </body>
    </html>
  );
}
