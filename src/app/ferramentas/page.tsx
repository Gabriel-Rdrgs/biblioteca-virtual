import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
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
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Laboratórios Interativos",
  description:
    "Ecossistema completo de laboratórios interativos para toda a graduação de Medicina: Atlas 3D, Microscópio Virtual, Embriologia 2D/3D, Ausculta, ECG, Fisiologia, Bioquímica, Farmacologia e Radiologia.",
};

interface LabItem {
  readonly id: string;
  readonly title: string;
  readonly subject: string;
  readonly description: string;
  readonly href: string | null;
  readonly status: "ativo" | "em_construcao";
  readonly badge: string;
  readonly icon: LucideIcon;
  readonly fgClass: string;
  readonly bgClass: string;
  readonly highlight?: boolean;
}

const LIVE_LABS: readonly LabItem[] = [
  {
    id: "anatomia-3d",
    title: "Atlas de Anatomia 3D",
    subject: "Anatomia · Locomotor & Nervos",
    description:
      "205 estruturas, 120 acidentes ósseos com shader na superfície, 44 nervos, raio-X, 67 lições em 3 rodadas e modo desafio.",
    href: "/anatomia",
    status: "ativo",
    badge: "Disponível",
    icon: PersonStanding,
    fgClass: "text-domain-anatomy",
    bgClass: "bg-domain-anatomy-soft",
    highlight: true,
  },
  {
    id: "microscopio",
    title: "Microscópio Virtual Deep Zoom",
    subject: "Histologia",
    description:
      "26 lâminas inteiras com objetivas 4× a 100×, barra de escala em µm, 105 estruturas destacadas, modo Prova e Nomear.",
    href: "/histologia",
    status: "ativo",
    badge: "Disponível",
    icon: Microscope,
    fgClass: "text-domain-histology",
    bgClass: "bg-domain-histology-soft",
    highlight: true,
  },
  {
    id: "embriologia",
    title: "Embriologia Interativa 2D/3D",
    subject: "Embriologia · Dia 0 ao Dia 28",
    description:
      "Jornada contínua da ovulação à neurulação com mini-mapa anatômico, simulador clínico ('E se der errado?') e derivados dos folhetos.",
    href: "/embriologia",
    status: "ativo",
    badge: "Novo · 100% próprio",
    icon: Baby,
    fgClass: "text-domain-embryology",
    bgClass: "bg-domain-embryology-soft",
    highlight: true,
  },
  {
    id: "prova-pratica",
    title: "Gincana · Prova Prática",
    subject: "MAC I · Estações Cronometradas",
    description:
      "Simulador de bancada prática com tempo de leitura, tempo de resposta, gabarito comentado e relatório por tema.",
    href: "/estudar/pratica",
    status: "ativo",
    badge: "Disponível",
    icon: ClipboardCheck,
    fgClass: "text-domain-clinical",
    bgClass: "bg-domain-clinical-soft",
  },
];

const UPCOMING_LABS: readonly LabItem[] = [
  {
    id: "ausculta",
    title: "Ausculta Cardíaca & Pulmonar",
    subject: "Semiologia · HA",
    description:
      "Tórax interativo com focos reais, fonocardiograma sincronizado ao vivo, velocidade 0,5× e quiz de sopros e ruídos adventícios.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: HeartPulse,
    fgClass: "text-domain-clinical",
    bgClass: "bg-domain-clinical-soft",
  },
  {
    id: "ecg",
    title: "Laboratório de ECG (12 Derivações)",
    subject: "Cardiologia · Semiologia",
    description:
      "Papel milimetrado real (PTB-XL CC BY 4.0) com paquímetro digital (RR, PR, QRS, QTc), eixo elétrico e treino de 30+ arritmias e IAM.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: Activity,
    fgClass: "text-domain-anatomy",
    bgClass: "bg-domain-anatomy-soft",
  },
  {
    id: "fisiologia",
    title: "Simuladores de Fisiologia Dinâmica",
    subject: "Fisiologia · 4 Bancadas",
    description:
      "Curva Pressão-Volume (Wiggers), Espirometria + Efeito Bohr, Potencial de Ação e Néfron interativo variando parâmetros em tempo real.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: Bone,
    fgClass: "text-domain-physiology",
    bgClass: "bg-domain-physiology-soft",
  },
  {
    id: "bioquimica",
    title: "Mapa Metabólico Interativo",
    subject: "Bioquímica",
    description:
      "Glicólise, Krebs, Cadeia Respiratória, Beta-oxidação e Ureia com simulador de Jejum, Pós-prandial, Exercício e bloqueio enzimático.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: Dna,
    fgClass: "text-domain-embryology",
    bgClass: "bg-domain-embryology-soft",
  },
  {
    id: "parasitologia",
    title: "Atlas & Ciclos de Parasitologia",
    subject: "Parasitologia Médica",
    description:
      "Comparador lado a lado de ovos, cistos e trofozoítos (CDC PHIL DP) + ciclos biológicos interativos com ponto de bloqueio terapêutico.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: Bug,
    fgClass: "text-domain-pharma",
    bgClass: "bg-domain-pharma-soft",
  },
  {
    id: "microbiologia",
    title: "Bancada de Microbiologia & Imuno",
    subject: "Microbiologia · Imunologia",
    description:
      "Fluxograma virtual (Gram → Catalase → Coagulase), vírus em SVG próprio e interpretador de sorologia (Hepatite B, HIV, Sífilis).",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: FlaskConical,
    fgClass: "text-domain-histology",
    bgClass: "bg-domain-histology-soft",
  },
  {
    id: "farmacologia",
    title: "Simulador PK/PD & SNA",
    subject: "Farmacologia",
    description:
      "Curvas de meia-vida, steady-state e dose de ataque + simulador do Sistema Nervoso Autônomo e matriz de espectro antimicrobiano.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: Pill,
    fgClass: "text-domain-pharma",
    bgClass: "bg-domain-pharma-soft",
  },
  {
    id: "patologia",
    title: "Patologia Split-Screen (Normal × Doente)",
    subject: "Patologia Geral & Especial",
    description:
      "Microscópio em tela dividida comparando tecido normal (GTEx) e patológico (TCGA) com anotações de inflamação, necrose e neoplasias.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: Microscope,
    fgClass: "text-domain-histology",
    bgClass: "bg-domain-histology-soft",
  },
  {
    id: "radiologia",
    title: "PACS Leve · Radiologia (RX & TC)",
    subject: "Diagnóstico por Imagem",
    description:
      "Controle de janela/contraste (Window/Level), fatias de TC e modo 'Aponte o achado' (NIH ChestX-ray14 CC0 / IDC CC BY).",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: ScanLine,
    fgClass: "text-domain-physiology",
    bgClass: "bg-domain-physiology-soft",
  },
  {
    id: "exames-casos",
    title: "Gasometria, Hemograma & Casos Clínicos",
    subject: "Clínica Médica · Internato",
    description:
      "Gerador infinito de gasometria arterial (Ânion Gap, Winter, Delta-Delta), interpretação de hemograma/líquor e casos passo a passo.",
    href: null,
    status: "em_construcao",
    badge: "Fase 2",
    icon: TestTube2,
    fgClass: "text-domain-clinical",
    bgClass: "bg-domain-clinical-soft",
  },
];

export default function FerramentasPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
      <PageHeader
        kicker="Ecossistema de Estudo Ativo"
        title="Laboratórios da Graduação"
        description="Ferramentas visuais e simuladores interativos construídos para você ver, ouvir, testar e dominar cada disciplina de Medicina — do ciclo básico ao internato."
      />

      <section aria-labelledby="labs-ativos" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 id="labs-ativos" className="text-ink text-lg font-semibold tracking-tight">
            Ativos agora ({LIVE_LABS.length})
          </h2>
          <Badge tom="sucesso">Prontos para treinar</Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {LIVE_LABS.map((lab) => {
            const Icon = lab.icon;
            return (
              <Link
                key={lab.id}
                href={lab.href!}
                className="bento-card group rounded-panel hover:border-line-strong flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`${lab.bgClass} ${lab.fgClass} inline-flex size-11 items-center justify-center rounded-2xl`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <Badge tom={lab.highlight ? "acento" : "neutro"}>{lab.badge}</Badge>
                  </div>
                  <p className="text-ink-faint mt-4 font-mono text-xs uppercase">{lab.subject}</p>
                  <h3 className="text-ink mt-1 text-xl font-semibold tracking-[-0.02em]">
                    {lab.title}
                  </h3>
                  <p className="text-ink-muted mt-2 text-sm leading-relaxed">{lab.description}</p>
                </div>

                <span className="text-ink mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                  Abrir laboratório
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="labs-proximos" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="labs-proximos" className="text-ink text-lg font-semibold tracking-tight">
              Próximos Laboratórios da Graduação ({UPCOMING_LABS.length})
            </h2>
            <p className="text-ink-muted mt-0.5 text-sm">
              Em construção pela trilha da Fase 2 — todos 100% próprios ou em bases científicas
              abertas (CC0 / CC BY).
            </p>
          </div>
          <span className="text-ink-faint inline-flex items-center gap-1.5 font-mono text-xs">
            <Stethoscope className="size-3.5" aria-hidden="true" />
            Ciclo Básico → Clínico → Internato
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_LABS.map((lab) => {
            const Icon = lab.icon;
            return (
              <article
                key={lab.id}
                className="bento-card rounded-card flex flex-col justify-between p-5 opacity-95"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`${lab.bgClass} ${lab.fgClass} inline-flex size-10 items-center justify-center rounded-xl`}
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
                  <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">{lab.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
