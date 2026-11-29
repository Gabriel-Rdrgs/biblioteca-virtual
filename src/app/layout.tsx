import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/app-shell/header";
import { MobileNav } from "@/components/app-shell/mobile-nav";
import { Footer } from "@/components/app-shell/footer";
import { gateConfigured } from "@/lib/auth";

// Os títulos em Cormorant Garamond, como no simulador de prova prática e
// nas letras do brasão; o texto corrido em Inter.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atlas — Estudo de Medicina",
    template: "%s · Atlas",
  },
  description:
    "O lugar onde a turma de Medicina do UNIEURO estuda: datas de prova, simulados, flashcards, resumos, notas e a bibliografia dos planos de ensino.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e6e5e2" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
};

/**
 * Applies the stored theme before first paint, so a reader who chose dark
 * never sees a flash of the ivory canvas.
 */
const themeScript = `
try {
  var t = localStorage.getItem('atlas-theme');
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gated = gateConfigured();

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${cormorant.variable} ${inter.variable}`}>
        <a
          href="#conteudo"
          className="focus:bg-primary focus:text-on-primary focus:rounded-control sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2"
        >
          Pular para o conteúdo
        </a>

        <div className="ambient" aria-hidden="true" />
        <div className="flex min-h-dvh flex-col">
          {!gated ? (
            <p
              role="status"
              className="bg-accent-soft text-accent border-line border-b px-4 py-1.5 text-center text-xs font-medium"
            >
              Acesso aberto: a senha da turma (ATLAS_SENHA_TURMA) ainda não foi configurada.
            </p>
          ) : null}
          <Header gated={gated} />
          <main id="conteudo" className="flex-1 pt-2 pb-24 md:pb-4">
            {children}
          </main>
          <Footer />
        </div>

        <MobileNav />
      </body>
    </html>
  );
}
