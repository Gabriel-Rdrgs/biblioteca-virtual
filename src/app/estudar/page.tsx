import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Baby,
  BookX,
  ChevronRight,
  ClipboardCheck,
  HeartPulse,
  LineChart,
  Microscope,
  PersonStanding,
  Route,
  Stethoscope,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { MissionCockpit } from "@/components/estudar/mission-cockpit";
import { Reveal, SpotlightCard } from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import { SafeImage } from "@/components/ui/safe-image";
import { TodayCard } from "@/components/exam/today-card";
import { anatomyData, landmarkCount } from "@/lib/repository/anatomia";
import { EMBRYO_STAGES, GERM_DERIVATIVES } from "@/lib/repository/embriologia";
import { histologyCatalog as histologySlides } from "@/lib/repository/histologia";
import { practiceData } from "@/lib/repository/pratica";
import { bankQuestions } from "@/lib/repository/exams";
import {
  assessmentLabel,
  countdownLabel,
  formatAssessmentDate,
  isExam,
} from "@/lib/domain/assessment-types";
import { isImageExamCard } from "@/lib/domain/flashcard-types";
import { thumbnailUrl } from "@/lib/domain/histology";
import { getDisciplines } from "@/lib/repository";
import { getUpcomingAssessments } from "@/lib/repository/assessments";
import { getExams } from "@/lib/repository/exams";
import { getDeckSummaries, getImageDecks } from "@/lib/repository/flashcards";
import { getTopics } from "@/lib/repository/topics";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Estudar",
  description: "O que fazer hoje, as próximas provas e as ferramentas de estudo, em destaque.",
};
export const dynamic = "force-dynamic";

/**
 * Estudar — a visão geral.
 *
 * Em cima, o que está esperando (hoje e as próximas provas). Embaixo, as
 * ferramentas, num mosaico em que cada uma aparece pelo que tem de melhor:
 * o corpo 3D, as lâminas, o número que importa. O cartão inteiro leva à
 * ferramenta; os atalhos de baixo vão direto a um modo dela.
 */

interface Shortcut {
  readonly href: string;
  readonly label: string;
}

function Shortcuts({ items, dark = false }: { items: readonly Shortcut[]; dark?: boolean }) {
  return (
    <span className="relative z-10 mt-4 flex flex-wrap gap-1.5">
      {items.map((s) => (
        <Link
          key={s.href}
          href={s.href}
          className={cn(
            "inline-flex min-h-8 items-center rounded-full px-3 text-xs font-medium transition-colors",
            dark
              ? "bg-white/10 text-white/90 hover:bg-white/20"
              : "bg-surface-sunken text-ink-muted hover:bg-surface-sunken-2 hover:text-ink",
          )}
        >
          {s.label}
        </Link>
      ))}
    </span>
  );
}

/**
 * Um cartão do mosaico. O título é o link principal, esticado sobre o
 * cartão inteiro (::after); os atalhos ficam por cima dele.
 */
function Tile({
  href,
  icon: Icon,
  eyebrow,
  title,
  children,
  stat,
  shortcuts,
  dark = false,
  narrow = false,
  className,
  visual,
}: {
  href: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  children?: ReactNode;
  stat?: { readonly value: string; readonly label: string };
  shortcuts?: readonly Shortcut[];
  dark?: boolean;
  /** Texto só na parte esquerda: a direita é da imagem. */
  narrow?: boolean;
  className?: string;
  visual?: ReactNode;
}) {
  return (
    <SpotlightCard
      glow={dark ? "gold" : "clinical"}
      className={cn(
        "rounded-panel flex flex-col p-5 sm:p-6",
        dark ? "bg-night border border-white/10 text-white shadow-[var(--shadow-float)]" : "bento-card",
        className,
      )}
    >
      {visual}
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase",
          dark ? "text-gold" : "text-accent",
        )}
      >
        <Icon className="size-3.5" aria-hidden="true" />
        {eyebrow}
      </span>
      <h3 className={cn("relative z-10 mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl", narrow && "sm:max-w-[60%]")}>
        <Link href={href} className="after:absolute after:inset-0 after:content-['']">
          {title}
        </Link>
      </h3>
      {children ? (
        <p
          className={cn(
            "relative z-10 mt-1 max-w-sm text-sm leading-relaxed",
            dark ? "text-white/75" : "text-ink-muted",
            narrow && "sm:max-w-[60%]",
          )}
        >
          {children}
        </p>
      ) : null}
      <span className="flex-1" />
      {stat ? (
        <span className="relative z-10 mt-4 flex items-baseline gap-2">
          <span className="font-mono text-3xl font-medium tracking-[-0.04em]">{stat.value}</span>
          <span className={cn("text-sm", dark ? "text-white/65" : "text-ink-faint")}>{stat.label}</span>
        </span>
      ) : null}
      {shortcuts?.length ? <Shortcuts items={shortcuts} dark={dark} /> : null}
      <ArrowRight
        aria-hidden="true"
        className={cn(
          "absolute top-5 right-5 z-10 size-5 transition-transform group-hover:translate-x-1 sm:top-6 sm:right-6",
          dark ? "text-white/60" : "text-ink-faint",
        )}
      />
    </SpotlightCard>
  );
}

const STEPS = ["Resumo", "Cartões", "Questões", "Revisão"];

export default async function EstudarPage() {
  const [disciplines, upcoming, decks] = await Promise.all([
    getDisciplines(),
    getUpcomingAssessments(),
    getDeckSummaries(),
  ]);
  const cards = [...decks.oficiais, ...decks.turma].reduce((n, d) => n + d.cardIds.length, 0);
  const objetivas = bankQuestions.filter((q) => q.kind === "objetiva").length;
  const figures = getImageDecks().reduce((n, d) => n + d.cards.filter(isImageExamCard).length, 0);
  const simulados = getExams().length;
  const topics = getTopics().length;
  const muscles = anatomyData.structures.filter((s) => s.kind === "muscle").length;
  const bones = anatomyData.structures.filter((s) => s.kind === "bone").length;
  const landmarks = landmarkCount();
  const structures = histologySlides.reduce((n, s) => n + s.structures.length, 0);
  const disciplineById = new Map(disciplines.map((d) => [d.id, d]));
  const nextExams = upcoming.filter((u) => isExam(u.assessment)).slice(0, 4);
  const fmt = (n: number) => n.toLocaleString("pt-BR");

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-treino.jpg"
        eyebrow="Central de Comando"
        title="Estudar com Precisão"
        description="Tudo o que espera por você hoje, as próximas provas e acesso direto a cada modo de treino e laboratório."
        metrics={[
          { value: fmt(objetivas), label: "Questões" },
          { value: fmt(cards), label: "Flashcards" },
          { value: String(simulados), label: "Simulados" },
          { value: String(topics), label: "Tópicos" },
        ]}
        actions={[
          { label: "Estudar Agora", href: "/estudar/agora", primary: true },
          { label: "Modo Rápido", href: "/estudar/rapido" },
          { label: "Caderno de Erros", href: "/estudar/erros" },
          { label: "Prova Prática", href: "/estudar/pratica" },
          { label: "Laboratórios", href: "/ferramentas" },
        ]}
      />

      <MissionCockpit />

      <Reveal className="grid gap-4 lg:grid-cols-2">
        <TodayCard />

        <section aria-labelledby="provas" className="bento-card rounded-panel p-2">
          <div className="flex items-baseline justify-between px-3 pt-3 pb-1">
            <h2 id="provas" className="text-lg font-medium">
              Próximas provas
            </h2>
            <Link href="/calendario" className="text-ink-muted hover:text-ink text-sm">
              Agenda
            </Link>
          </div>
          {nextExams.length === 0 ? (
            <p className="text-ink-muted px-3 py-6 text-sm">Nenhuma prova pela frente.</p>
          ) : (
            <ul>
              {nextExams.map(({ assessment, daysLeft }) => {
                const discipline = disciplineById.get(assessment.disciplineId);
                return (
                  <li key={assessment.id}>
                    <Link
                      href={`/provas/${assessment.id}`}
                      className="hover:bg-surface-sunken flex items-center gap-3 rounded-xl px-3 py-3"
                    >
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ background: discipline?.color ?? "var(--ink-faint)" }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.95rem] font-medium">
                          {discipline ? `${discipline.shortName} · ` : ""}
                          {assessmentLabel(assessment)}
                        </span>
                        <span className="text-ink-faint block text-xs">
                          {formatAssessmentDate(assessment.date)} · prontidão e plano de estudo
                        </span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
                          daysLeft <= 3 ? "bg-danger-soft text-danger" : "bg-surface-sunken-2",
                        )}
                      >
                        {countdownLabel(daysLeft)}
                      </span>
                      <ChevronRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </Reveal>

      <h2 className="mt-12 mb-4 text-xl font-semibold tracking-tight">Laboratórios & Ferramentas</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(14rem,auto)] lg:grid-cols-4">
        <Tile
          href="/anatomia"
          icon={PersonStanding}
          eyebrow="Anatomia 3D"
          title="O corpo inteiro, em 3D"
          dark
          className="min-h-[26rem] md:col-span-2 lg:row-span-2"
          stat={{
            value: fmt(muscles),
            label: `músculos · ${fmt(bones)} ossos · ${fmt(landmarks)} acidentes`,
          }}
          shortcuts={[
            { href: "/anatomia/atlas", label: "Atlas" },
            { href: "/anatomia/licoes", label: "Lições" },
            { href: "/anatomia/nervos", label: "Nervos" },
            { href: "/anatomia/quiz", label: "Desafio" },
          ]}
          visual={
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/visuals/portal-anatomia.jpg"
                alt=""
                className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(8 8 10 / 0.45) 0%, rgb(8 8 10 / 0.58) 50%, rgb(6 6 8 / 0.94) 100%)",
                }}
              />
            </span>
          }
        >
          Gire, aproxime e escreva o nome: músculos, ossos e acidentes, por sistema e por região.
        </Tile>

        <Tile
          href="/histologia"
          icon={Microscope}
          eyebrow="Histologia"
          title="Microscópio virtual"
          className="md:col-span-2"
          narrow
          stat={{
            value: String(histologySlides.length),
            label: `lâminas · ${structures} estruturas destacadas`,
          }}
          shortcuts={[
            { href: "/histologia/nomear", label: "Nomeie a estrutura" },
            { href: "/histologia/quiz", label: "Que tecido é esse?" },
          ]}
          visual={
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[38%] gap-2 p-3 sm:flex"
            >
              {histologySlides.slice(0, 3).map((s) => (
                <span
                  key={s.slug}
                  className="border-line/70 bg-surface-sunken flex-1 overflow-hidden rounded-xl border shadow-sm"
                >
                  <SafeImage
                    src={thumbnailUrl(s.slug)}
                    alt=""
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
              ))}
            </span>
          }
        >
          Lâminas inteiras com zoom contínuo e cada estrutura acesa no lugar.
        </Tile>

        <Tile
          href="/embriologia"
          icon={Baby}
          eyebrow="Embriologia 2D/3D"
          title="Desenvolvimento humano"
          dark
          stat={{
            value: String(EMBRYO_STAGES.length),
            label: `etapas · ${GERM_DERIVATIVES.length} derivados`,
          }}
          visual={
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/visuals/portal-embriologia.jpg"
                alt=""
                className="size-full object-cover object-center opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(8 8 10 / 0.5) 0%, rgb(6 6 8 / 0.92) 100%)",
                }}
              />
            </span>
          }
        >
          Da foliculogênese à 4ª semana, com modelo 3D e simulador clínico.
        </Tile>

        <Tile
          href="/ferramentas"
          icon={HeartPulse}
          eyebrow="Próximo Lab · HA"
          title="Ausculta & ECG"
          dark
          shortcuts={[{ href: "/ferramentas", label: "Ver 14 laboratórios" }]}
          visual={
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/visuals/portal-ausculta.jpg"
                alt=""
                className="size-full object-cover object-center opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(8 8 10 / 0.45) 0%, rgb(6 6 8 / 0.92) 100%)",
                }}
              />
            </span>
          }
        >
          Focos cardíacos e pulmonares, fonocardiograma e ECG 12 derivações.
        </Tile>
      </div>

      <h2 className="mt-12 mb-4 text-xl font-semibold tracking-tight">Estudar e praticar</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(14rem,auto)] lg:grid-cols-4">
        <Tile
          href="/topicos"
          icon={Route}
          eyebrow="Tópicos"
          title="Trilhas de estudo"
          className="md:col-span-2"
          stat={{ value: String(topics), label: "tópicos com resumo, cartões e questões" }}
          visual={
            <ol
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-14 z-0 hidden items-center gap-1.5 text-xs font-medium sm:flex"
            >
              {STEPS.map((step, i) => (
                <li key={step} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "grid size-6 place-items-center rounded-full font-mono",
                      i === 0 ? "bg-gold text-[#241703]" : "bg-surface-sunken-2 text-ink-muted",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="text-ink-muted">{step}</span>
                  {i < STEPS.length - 1 ? <span className="bg-line h-px w-3" /> : null}
                </li>
              ))}
            </ol>
          }
        >
          Um assunto do começo ao fim: lê o resumo, faz os cartões e as questões, e a revisão entra na
          agenda sozinha.
        </Tile>

        <Tile
          href="/flashcards"
          icon={WalletCards}
          eyebrow="Flashcards"
          title="Repetição espaçada"
          dark
          stat={{ value: fmt(cards), label: "cartões" }}
          visual={
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/visuals/portal-flashcards.jpg"
                alt=""
                className="size-full object-cover object-center opacity-65 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgb(8 8 10 / 0.45) 0%, rgb(6 6 8 / 0.92) 100%)",
                }}
              />
            </span>
          }
        >
          Cada cartão volta no dia certo, antes de você esquecer.
        </Tile>

        <Tile
          href="/simulados"
          icon={ClipboardCheck}
          eyebrow="Questões"
          title="Como na prova"
          stat={{ value: fmt(objetivas), label: "objetivas" }}
          shortcuts={[
            { href: "/estudar/rapido", label: "Modo rápido" },
            { href: "/simulados", label: `${simulados} simulados` },
            { href: "/simulados#treino", label: "Montar treino" },
          ]}
        />

        <Tile
          href="/estudar/pratica"
          icon={Stethoscope}
          eyebrow="Prova prática"
          title="Estações"
          stat={{ value: String(practiceData.stations.length), label: "estações cronometradas" }}
          shortcuts={[{ href: "/estudar/imagem", label: `Simulado de imagem · ${figures}` }]}
        />

        <Tile
          href="/estudar/erros"
          icon={BookX}
          eyebrow="Meus erros"
          title="O que você errou"
        >
          Cada questão errada volta até você acertar duas vezes seguidas.
        </Tile>

        <Tile
          href="/progresso"
          icon={LineChart}
          eyebrow="Desempenho"
          title="Evolução & Telemetria"
          dark
          className="md:col-span-2"
          visual={
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/visuals/portal-progresso.jpg"
                alt=""
                className="size-full object-cover object-center opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(95deg, rgb(6 6 8 / 0.94) 0%, rgb(6 6 8 / 0.65) 55%, rgb(6 6 8 / 0.35) 100%)",
                }}
              />
            </span>
          }
        >
          A semana, a taxa de acerto por assunto e o tempo de foco em tempo real.
        </Tile>
      </div>

      <p className="text-ink-faint mt-10 text-xs">
        Corpo 3D: Z-Anatomy, CC BY-SA 4.0 (sobre a BodyParts3D). Lâminas: GTEx e
        Cancer Moonshot Biobank, CC BY 4.0.
      </p>
    </div>
  );
}
