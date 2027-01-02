"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Flame,
  Layers,
  Microscope,
  PersonStanding,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { EASE_LUXURY, SPRING_SNAPPY } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

interface MissionStep {
  readonly order: string;
  readonly duration: string;
  readonly title: string;
  readonly subtitle: string;
  readonly href: string;
  readonly icon: LucideIcon;
}

interface MissionPreset {
  readonly id: string;
  readonly label: string;
  readonly duration: string;
  readonly headline: string;
  readonly summary: string;
  readonly primaryHref: string;
  readonly primaryLabel: string;
  readonly steps: readonly MissionStep[];
}

const MISSIONS: readonly MissionPreset[] = [
  {
    id: "sprint",
    label: "10 min · Sprint",
    duration: "10 min",
    headline: "Disparo rápido entre aulas",
    summary: "Limpe erros recentes e faça uma rajada de memória ativa antes da próxima aula.",
    primaryHref: "/estudar/rapido",
    primaryLabel: "Iniciar Sprint agora",
    steps: [
      {
        order: "01",
        duration: "3 min",
        title: "Zerar fila de erros",
        subtitle: "Questões que você errou antes",
        href: "/estudar/erros",
        icon: Target,
      },
      {
        order: "02",
        duration: "5 min",
        title: "Modo Rápido (10q)",
        subtitle: "Treino objetivo direto ao ponto",
        href: "/estudar/rapido",
        icon: Zap,
      },
      {
        order: "03",
        duration: "2 min",
        title: "Flashcards vencidos",
        subtitle: "Revisão espaçada do dia",
        href: "/flashcards",
        icon: Layers,
      },
    ],
  },
  {
    id: "foco",
    label: "25 min · Foco",
    duration: "25 min",
    headline: "Bloco Pomodoro de alta retenção",
    summary: "Combine teoria dirigida, prática imediata e laboratório visual em uma sessão redonda.",
    primaryHref: "/estudar/agora",
    primaryLabel: "Abrir Sessão Guiada",
    steps: [
      {
        order: "01",
        duration: "10 min",
        title: "Sessão Guiada",
        subtitle: "O Atlas escolhe o que mais pesa hoje",
        href: "/estudar/agora",
        icon: Sparkles,
      },
      {
        order: "02",
        duration: "10 min",
        title: "Atlas 3D ou Microscópio",
        subtitle: "Fixação visual espacial",
        href: "/anatomia/atlas",
        icon: PersonStanding,
      },
      {
        order: "03",
        duration: "5 min",
        title: "Consolidar em Flashcards",
        subtitle: "Sela a memória de longo prazo",
        href: "/flashcards",
        icon: Layers,
      },
    ],
  },
  {
    id: "imersao",
    label: "60 min · Imersão",
    duration: "60 min",
    headline: "Domínio profundo de uma matéria",
    summary: "Percorra uma trilha completa de tópicos, valide no laboratório e teste no simulado.",
    primaryHref: "/topicos",
    primaryLabel: "Escolher Trilha",
    steps: [
      {
        order: "01",
        duration: "20 min",
        title: "Trilha de Tópicos",
        subtitle: "Resumo nativo + pontos-chave",
        href: "/topicos",
        icon: Sparkles,
      },
      {
        order: "02",
        duration: "20 min",
        title: "Microscópio & Lâminas",
        subtitle: "Treino de reconhecimento visual",
        href: "/histologia/nomear",
        icon: Microscope,
      },
      {
        order: "03",
        duration: "20 min",
        title: "Simulado Direcionado",
        subtitle: "Questões comentadas do eixo",
        href: "/simulados",
        icon: Target,
      },
    ],
  },
  {
    id: "vespera",
    label: "Véspera de Prova",
    duration: "Alta pressão",
    headline: "Protocolo de véspera sem pânico",
    summary: "Foco cirúrgico no que mais cai: bancada cronometrada, simulado de imagem e erros críticos.",
    primaryHref: "/estudar/pratica",
    primaryLabel: "Entrar na Prova Prática",
    steps: [
      {
        order: "01",
        duration: "Bancada",
        title: "Prova Prática Cronometrada",
        subtitle: "Estações com tempo real de prova",
        href: "/estudar/pratica",
        icon: Flame,
      },
      {
        order: "02",
        duration: "Visual",
        title: "Simulado de Imagem",
        subtitle: "Identificação rápida sob pressão",
        href: "/estudar/imagem",
        icon: Microscope,
      },
      {
        order: "03",
        duration: "Revisão",
        title: "Caderno de Erros",
        subtitle: "Elimine as lacunas antes de dormir",
        href: "/estudar/erros",
        icon: Target,
      },
    ],
  },
];

/**
 * Cockpit Interativo de Missão Diária para /estudar:
 * o estudante escolhe quanto tempo tem agora (10m, 25m, 60m ou Véspera) e a
 * interface monta um plano de voo interativo em 3 passos com lançamento em 1 clique.
 */
export function MissionCockpit() {
  const [presetId, setPresetId] = useState<string>("foco");
  const current = MISSIONS.find((m) => m.id === presetId) ?? MISSIONS[0]!;

  return (
    <section
      aria-labelledby="cockpit-missao-titulo"
      className="rounded-hero relative overflow-hidden border border-white/10 bg-[#09090c] p-6 text-white shadow-[var(--shadow-float)] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgb(226 181 82 / 0.55) 0%, rgb(45 212 191 / 0.2) 55%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
      />

      <div className="relative z-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.12em] text-gold uppercase">
              <Clock className="size-3.5" aria-hidden="true" />
              Plano de voo imediato
            </p>
            <h2
              id="cockpit-missao-titulo"
              className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl"
            >
              Quanto tempo você tem para estudar agora?
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Duração da sessão"
            className="flex flex-wrap gap-1 rounded-full border border-white/12 bg-white/5 p-1"
          >
            {MISSIONS.map((preset) => {
              const on = preset.id === current.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setPresetId(preset.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                    on ? "text-[#1a1204] font-semibold" : "text-white/70 hover:text-white",
                  )}
                >
                  {on ? (
                    <m.span
                      layoutId="mission-preset-pill"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(#f5d47d,#d29b30)] shadow-sm"
                    />
                  ) : null}
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE_LUXURY }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{current.headline}</h3>
                <p className="mt-0.5 text-sm text-white/70">{current.summary}</p>
              </div>
              <Link
                href={current.primaryHref}
                className="btn-gold inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                {current.primaryLabel}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <ol className="grid gap-3 md:grid-cols-3">
              {current.steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.order}>
                    <Link
                      href={step.href}
                      className="group flex h-full items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/45 hover:bg-white/[0.08]"
                    >
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold transition-transform duration-200 group-hover:scale-110">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2 font-mono text-[0.68rem] text-white/55 uppercase">
                          <span>Etapa {step.order}</span>
                          <span className="text-gold">{step.duration}</span>
                        </span>
                        <span className="mt-1 block text-sm font-semibold text-white group-hover:text-gold transition-colors">
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-white/65">
                          {step.subtitle}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
