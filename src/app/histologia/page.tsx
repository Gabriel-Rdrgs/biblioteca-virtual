import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Microscope as MicroscopeIcon, PenLine } from "lucide-react";
import { SlideLibrary } from "@/components/histologia/slide-library";
import {
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { SafeImage } from "@/components/ui/safe-image";
import {
  CATEGORY_LABELS,
  GTEX_CREDIT,
  SYSTEM_LABELS,
  histologyCatalog as histologySlides,
} from "@/lib/repository/histologia";
import { thumbnailUrl } from "@/lib/domain/histology";

export const metadata: Metadata = {
  title: "Histologia",
  description:
    "Lâminas inteiras de tecidos humanos com zoom contínuo, estruturas destacadas e os treinos de nomear e reconhecer.",
};

export default function HistologyPage() {
  const structures = histologySlides.reduce((n, s) => n + s.structures.length, 0);
  const preview = histologySlides.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-histologia.jpg"
        eyebrow="Microscópio Virtual Deep Zoom"
        title="Laboratório de Histologia"
        description="Lâminas inteiras de tecidos humanos em alta resolução — do aumento panorâmico (4×) ao detalhe celular (100×), com contornos interativos."
        metrics={[
          { value: String(histologySlides.length), label: "Lâminas" },
          { value: String(structures), label: "Estruturas" },
          { value: "4×–100×", label: "Zoom contínuo" },
          { value: "0,49 µm", label: "Resolução" },
        ]}
        actions={[
          { label: "Treino: Nomeie a estrutura", href: "/histologia/nomear", primary: true },
          { label: "Quiz: Que tecido é esse?", href: "/histologia/quiz" },
        ]}
      />

      <StaggerGroup className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <StaggerItem>
          <SpotlightCard
            glow="histology"
            className="bg-night rounded-panel relative flex min-h-48 flex-col justify-between border border-white/10 p-6 text-white shadow-[var(--shadow-float)]"
          >
            <Link href="/histologia/nomear" className="flex h-full flex-col justify-between">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 right-0 flex w-1/2 gap-2 p-4 opacity-30"
              >
                {preview.map((s) => (
                  <span key={s.slug} className="flex-1 overflow-hidden rounded-xl bg-white/10">
                    <SafeImage
                      src={thumbnailUrl(s.slug)}
                      alt=""
                      className="size-full object-cover"
                    />
                  </span>
                ))}
              </span>
              <span
                aria-hidden="true"
                className="from-night via-night/90 absolute inset-0 bg-gradient-to-r to-transparent"
              />
              <span className="relative z-10">
                <span className="text-gold inline-flex items-center gap-2 text-sm font-semibold">
                  <PenLine className="size-4" aria-hidden="true" />
                  Treino da prova prática
                </span>
                <span className="mt-2 block text-2xl font-semibold tracking-[-0.02em]">
                  Nomeie a estrutura
                </span>
                <span className="mt-1 block max-w-sm text-sm text-white/75">
                  A seta aponta, você escreve o nome. {structures} estruturas em{" "}
                  {histologySlides.length} lâminas, sorteadas.
                </span>
              </span>
              <span className="btn-gold relative z-10 mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-5 text-sm font-semibold">
                Começar agora
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </SpotlightCard>
        </StaggerItem>

        <StaggerItem>
          <SpotlightCard glow="histology" className="bento-card rounded-panel h-full">
            <Link
              href="/histologia/quiz"
              className="flex h-full min-h-48 flex-col justify-between p-6"
            >
              <span>
                <span className="text-domain-histology inline-flex items-center gap-2 text-sm font-semibold">
                  <MicroscopeIcon className="size-4" aria-hidden="true" />
                  Reconhecimento rápido
                </span>
                <span className="text-ink mt-2 block text-2xl font-semibold tracking-[-0.02em]">
                  Que tecido é esse?
                </span>
                <span className="text-ink-muted mt-1 block text-sm">
                  Um campo microscópico sorteado, sem nome e sem mexer: identifique a lâmina.
                </span>
              </span>
              <span className="text-ink mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                Treinar
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </SpotlightCard>
        </StaggerItem>
      </StaggerGroup>

      <Reveal>
        <h2 className="text-ink mb-4 text-xl font-semibold tracking-tight">Acervo de lâminas</h2>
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
      </Reveal>

      <p className="text-ink-faint text-xs leading-relaxed">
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
