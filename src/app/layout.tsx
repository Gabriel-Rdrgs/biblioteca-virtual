import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/app-shell/header";
import { StudyNav } from "@/components/app-shell/study-nav";
import { MobileNav } from "@/components/app-shell/mobile-nav";
import { Footer } from "@/components/app-shell/footer";
import { AmbientBackdrop } from "@/components/motion/ambient-backdrop";
import { MotionProvider } from "@/components/motion/primitives";
import { EntityDrawerProvider } from "@/components/topics/entity-drawer";
import { gateConfigured } from "@/lib/auth";

// A tipografia do Córtex: Inter Tight em tudo, dos números grandes e finos
// do cronômetro ao texto corrido; Geist Mono nas horas e datas alinhadas.
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-inter-tight",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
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
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

/**
 * Applies the stored theme before first paint, so a reader who chose dark
 * never sees a flash of the light canvas.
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
      <body className={`${interTight.variable} ${geistMono.variable}`}>
        <a
          href="#conteudo"
          className="focus:bg-primary focus:text-on-primary focus:rounded-control sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2"
        >
          Pular para o conteúdo
        </a>

        <AmbientBackdrop />
        <MotionProvider>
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
            <StudyNav />
            <main id="conteudo" className="flex-1 pb-8 md:pb-4">
              {/* O painel das estruturas: um nome numa aula abre a ficha ao lado. */}
              <EntityDrawerProvider>{children}</EntityDrawerProvider>
            </main>
            <div className="pb-24 md:pb-0">
              <Footer />
            </div>
          </div>

          <MobileNav />
        </MotionProvider>
      </body>
    </html>
  );
}
