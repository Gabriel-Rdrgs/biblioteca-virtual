import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Baby,
  Bone,
  Bug,
  ClipboardCheck,
  Dna,
  FlaskConical,
  HeartPulse,
  Microscope,
  PersonStanding,
  Pill,
  ScanLine,
  Stethoscope,
  TestTube2,
  type LucideIcon,
} from "lucide-react";
import {
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Laboratórios Interativos",
  description:
    "Ecossistema completo de laboratórios interativos para toda a graduação de Medicina: Atlas 3D, Microscópio Virtual, Embriologia 2D/3D, Ausculta, ECG, Fisiologia, Bioquímica, Farmacologia e Radiologia.",
};

interface ActiveLabItem {
  readonly id: string;
  readonly title: string;
  readonly subject: string;
  readonly description: string;
  readonly href: string;
  readonly image: string;
  readonly badge: string;
  readonly icon: LucideIcon;
  readonly glow: "anatomy" | "histology" | "embryology" | "clinical";
  readonly shortcuts: readonly { readonly label: string; readonly href: string }[];
}

interface UpcomingLabItem {
  readonly id: string;
  readonly title: string;
  readonly subject: string;
  readonly description: string;
  readonly badge: string;
  readonly icon: LucideIcon;
  readonly fgClass: string;
  readonly bgClass: string;
  readonly glow: "gold" | "anatomy" | "histology" | "embryology" | "physiology" | "clinical";
}

const LIVE_LABS: readonly ActiveLabItem[] = [
  {
    id: "anatomia-3d",
    title: "Atlas de Anatomia 3D",
    subject: "Anatomia · 205 estruturas · 44 nervos",
    description:
      "Acidentes ósseos com shader na superfície, raio-X, 67 lições em 3 rodadas e modo desafio cronometrado.",
    href: "/anatomia/atlas",
    image: "/visuals/portal-anatomia.jpg",
    badge: "Disponível",
    icon: PersonStanding,
    glow: "anatomy",
    shortcuts: [
      { label: "Abrir Atlas 3D", href: "/anatomia/atlas" },
      { label: "Lições", href: "/anatomia/licoes" },
      { label: "Nervos", href: "/anatomia/nervos" },
      { label: "Quiz", href: "/anatomia/quiz" },
    ],
  },
  {
    id: "microscopio",
    title: "Microscópio Virtual Deep Zoom",
    subject: "Histologia · 26 lâminas · 4× a 100×",
    description:
      "Lâminas inteiras com barra de escala em µm, 105 estruturas destacadas e treino direto da prova prática.",
    href: "/histologia",
    image: "/visuals/portal-histologia.jpg",
    badge: "Disponível",
    icon: Microscope,
    glow: "histology",
    shortcuts: [
      { label: "Abrir Lâminas", href: "/histologia" },
      { label: "Nomear", href: "/histologia/nomear" },
      { label: "Quiz", href: "/histologia/quiz" },
    ],
  },
  {
    id: "embriologia",
    title: "Embriologia Interativa 2D/3D",
    subject: "Embriologia · Dia 0 ao Dia 28",
    description:
      "Jornada contínua da ovulação à neurulação com mini-mapa anatômico, simulador clínico ('E se der errado?') e derivados.",
    href: "/embriologia",
    image: "/visuals/portal-embriologia.jpg",
    badge: "100% próprio",
    icon: Baby,
    glow: "embryology",
    shortcuts: [
      { label: "Explorar 3D", href: "/embriologia" },
    ],
  },
  {
    id: "prova-pratica",
    title: "Gincana · Prova Prática & Arena",
    subject: "MAC I · Estações Cronometradas",
    description:
      "Simulador de bancada prática com tempo de leitura, gabarito comentado, modo rápido e caderno de erros.",
    href: "/estudar/pratica",
    image: "/visuals/portal-treino.jpg",
    badge: "Disponível",
    icon: ClipboardCheck,
    glow: "clinical",
    shortcuts: [
      { label: "Abrir Gincana", href: "/estudar/pratica" },
      { label: "Modo Rápido", href: "/estudar/rapido" },
      { label: "Erros", href: "/estudar/erros" },
      { label: "Simulados", href: "/simulados" },
    ],
  },
];

const UPCOMING_LABS: readonly UpcomingLabItem[] = [
  {
    id: "ausculta",
    title: "Ausculta Cardíaca & Pulmonar",
    subject: "Semiologia · HA",
    description:
      "Tórax interativo com focos reais, fonocardiograma sincronizado ao vivo, velocidade 0,5× e quiz de sopros e ruídos adventícios.",
    badge: "Onda 3",
    icon: HeartPulse,
    fgClass: "text-domain-clinical",
    bgClass: "bg-domain-clinical-soft",
    glow: "clinical",
  },
  {
    id: "ecg",
    title: "Laboratório de ECG (12 Derivações)",
    subject: "Cardiologia · Semiologia",
    description:
      "Papel milimetrado real (PTB-XL CC BY 4.0) com paquímetro digital (RR, PR, QRS, QTc), eixo elétrico e treino de 30+ arritmias e IAM.",
    badge: "Onda 3",
    icon: Activity,
    fgClass: "text-domain-anatomy",
    bgClass: "bg-domain-anatomy-soft",
    glow: "anatomy",
  },
  {
    id: "fisiologia",
    title: "Simuladores de Fisiologia Dinâmica",
    subject: "Fisiologia · 4 Bancadas",
    description:
      "Curva Pressão-Volume (Wiggers), Espirometria + Efeito Bohr, Potencial de Ação e Néfron interativo variando parâmetros em tempo real.",
    badge: "Onda 3",
    icon: Bone,
    fgClass: "text-domain-physiology",
    bgClass: "bg-domain-physiology-soft",
    glow: "physiology",
  },
  {
    id: "bioquimica",
    title: "Mapa Metabólico Interativo",
    subject: "Bioquímica",
    description:
      "Glicólise, Krebs, Cadeia Respiratória, Beta-oxidação e Ureia com simulador de Jejum, Pós-prandial, Exercício e bloqueio enzimático.",
    badge: "Onda 3",
    icon: Dna,
    fgClass: "text-domain-embryology",
    bgClass: "bg-domain-embryology-soft",
    glow: "embryology",
  },
  {
    id: "parasitologia",
    title: "Atlas & Ciclos de Parasitologia",
    subject: "Parasitologia Médica",
    description:
      "Comparador lado a lado de ovos, cistos e trofozoítos (CDC PHIL DP) + ciclos biológicos interativos com ponto de bloqueio terapêutico.",
    badge: "Fase 2",
    icon: Bug,
    fgClass: "text-domain-pharma",
    bgClass: "bg-domain-pharma-soft",
    glow: "embryology",
  },
  {
    id: "microbiologia",
    title: "Bancada de Microbiologia & Imuno",
    subject: "Microbiologia · Imunologia",
    description:
      "Fluxograma virtual (Gram → Catalase → Coagulase), vírus em SVG próprio e interpretador de sorologia (Hepatite B, HIV, Sífilis).",
    badge: "Fase 2",
    icon: FlaskConical,
    fgClass: "text-domain-histology",
    bgClass: "bg-domain-histology-soft",
    glow: "histology",
  },
  {
    id: "farmacologia",
    title: "Simulador PK/PD & SNA",
    subject: "Farmacologia",
    description:
      "Curvas de meia-vida, steady-state e dose de ataque + simulador do Sistema Nervoso Autônomo e matriz de espectro antimicrobiano.",
    badge: "Fase 2",
    icon: Pill,
    fgClass: "text-domain-pharma",
    bgClass: "bg-domain-pharma-soft",
    glow: "embryology",
  },
  {
    id: "patologia",
    title: "Patologia Split-Screen (Normal × Doente)",
    subject: "Patologia Geral & Especial",
    description:
      "Microscópio em tela dividida comparando tecido normal (GTEx) e patológico (TCGA) com anotações de inflamação, necrose e neoplasias.",
    badge: "Fase 2",
    icon: Microscope,
    fgClass: "text-domain-histology",
    bgClass: "bg-domain-histology-soft",
    glow: "histology",
  },
  {
    id: "radiologia",
    title: "PACS Leve · Radiologia (RX & TC)",
    subject: "Diagnóstico por Imagem",
    description:
      "Controle de janela/contraste (Window/Level), fatias de TC e modo 'Aponte o achado' (NIH ChestX-ray14 CC0 / IDC CC BY).",
    badge: "Fase 2",
    icon: ScanLine,
    fgClass: "text-domain-physiology",
    bgClass: "bg-domain-physiology-soft",
    glow: "physiology",
  },
  {
    id: "exames-casos",
    title: "Gasometria, Hemograma & Casos Clínicos",
    subject: "Clínica Médica · Internato",
    description:
      "Gerador infinito de gasometria arterial (Ânion Gap, Winter, Delta-Delta), interpretação de hemograma/líquor e casos passo a passo.",
    badge: "Fase 2",
    icon: TestTube2,
    fgClass: "text-domain-clinical",
    bgClass: "bg-domain-clinical-soft",
    glow: "clinical",
  },
];

export default function FerramentasPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      <Reveal>
        <PageHeader
          kicker="Ecossistema de Estudo Ativo"
          title="Laboratórios da Graduação"
          description="Ferramentas visuais e simuladores interativos construídos para você ver, ouvir, testar e dominar cada disciplina de Medicina — do ciclo básico ao internato."
        />
      </Reveal>

      <section aria-labelledby="labs-ativos" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 id="labs-ativos" className="text-ink text-lg font-semibold tracking-tight">
            Ativos agora ({LIVE_LABS.length})
          </h2>
          <Badge tom="sucesso">Prontos para treinar</Badge>
        </div>

        <StaggerGroup className="grid gap-5 md:grid-cols-2">
          {LIVE_LABS.map((lab) => {
            const Icon = lab.icon;
            return (
              <StaggerItem key={lab.id}>
                <SpotlightCard
                  glow={lab.glow}
                  className="rounded-hero relative flex min-h-[280px] flex-col justify-between border border-white/10 bg-[#0b0b0d] p-6 text-white shadow-[var(--shadow-float)]"
                >
                  <Image
                    src={lab.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgb(8 8 10 / 0.32) 0%, rgb(8 8 10 / 0.65) 48%, rgb(6 6 8 / 0.95) 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[0.7rem] text-white/90 backdrop-blur-md">
                      <Icon className="text-gold size-3.5" aria-hidden="true" />
                      {lab.subject}
                    </span>
                    <Link
                      href={lab.href}
                      aria-label={`Abrir ${lab.title}`}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-gold/60 hover:bg-gold hover:text-[#1a1204]"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="relative z-10 mt-12 space-y-3">
                    <Link href={lab.href} className="block">
                      <h3 className="text-on-photo text-2xl font-semibold tracking-[-0.025em] text-white transition-colors group-hover:text-gold">
                        {lab.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                        {lab.description}
                      </p>
                    </Link>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {lab.shortcuts.map((sc, idx) => (
                        <Link
                          key={sc.href}
                          href={sc.href}
                          className={
                            idx === 0
                              ? "rounded-full bg-[linear-gradient(#f5d47d,#d29b30)] px-3.5 py-1.5 text-xs font-semibold text-[#241703] shadow-sm transition-transform hover:-translate-y-0.5"
                              : "rounded-full border border-white/18 bg-black/50 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md transition-all hover:border-gold/50 hover:bg-white/15"
                          }
                        >
                          {sc.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      <section aria-labelledby="labs-proximos" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="labs-proximos" className="text-ink text-lg font-semibold tracking-tight">
              Próximos Laboratórios da Graduação ({UPCOMING_LABS.length})
            </h2>
            <p className="text-ink-muted mt-0.5 text-sm">
              Em construção nas próximas ondas — todos 100% próprios ou em bases científicas
              abertas (CC0 / CC BY).
            </p>
          </div>
          <span className="text-ink-faint inline-flex items-center gap-1.5 font-mono text-xs">
            <Stethoscope className="size-3.5" aria-hidden="true" />
            Ciclo Básico → Clínico → Internato
          </span>
        </div>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
          {UPCOMING_LABS.map((lab) => {
            const Icon = lab.icon;
            return (
              <StaggerItem key={lab.id}>
                <SpotlightCard
                  glow={lab.glow}
                  className="bento-card rounded-card flex h-full flex-col justify-between p-5"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`${lab.bgClass} ${lab.fgClass} inline-flex size-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <Badge tom="contorno">{lab.badge}</Badge>
                    </div>
                    <p className="text-ink-faint mt-3.5 font-mono text-[0.7rem] uppercase">
                      {lab.subject}
                    </p>
                    <h3 className="text-ink mt-1 text-base font-semibold tracking-tight">
                      {lab.title}
                    </h3>
                    <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">
                      {lab.description}
                    </p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>
    </div>
  );
}
