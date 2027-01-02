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

/** Uma ferramenta que ainda não existe: o lugar dela, sem link. */
function ComingTile({
  icon: Icon,
  eyebrow,
  title,
  children,
}: {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={`${eyebrow}: em breve`}
      className="border-line relative flex flex-col rounded-panel border border-dashed p-5 sm:p-6"
    >
      <span className="text-ink-faint inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase">
        <Icon className="size-3.5" aria-hidden="true" />
        {eyebrow}
      </span>
      <h3 className="text-ink-muted mt-2 text-xl font-medium tracking-[-0.02em]">{title}</h3>
      <p className="text-ink-faint mt-1 text-sm leading-relaxed">{children}</p>
      <span className="flex-1" />
      <span className="bg-surface-sunken text-ink-muted mt-4 w-fit rounded-full px-3 py-1 text-xs font-medium">
        Em breve
      </span>
    </section>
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

      <h2 className="mt-12 mb-4 text-xl font-medium">Ferramentas</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(13.5rem,auto)] lg:grid-cols-4">
        <Tile
          href="/anatomia"
          icon={PersonStanding}
          eyebrow="Anatomia 3D"
          title="O corpo inteiro, em 3D"
          dark
          className="min-h-[26rem] md:col-span-2 lg:row-span-2"
          stat={{ value: fmt(muscles), label: `músculos · ${fmt(bones)} ossos · ${fmt(landmarks)} acidentes` }}
          shortcuts={[
            { href: "/anatomia/atlas", label: "Atlas" },
            { href: "/anatomia/licoes", label: "Lições" },
            { href: "/anatomia/quiz", label: "Desafio" },
            { href: "/anatomia/revisar", label: "Revisar" },
          ]}
          visual={
            <span aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-[62%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/estudar/corpo-3d.jpg"
                alt=""
                className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="from-night absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r to-transparent" />
              <span className="from-night absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t to-transparent" />
              {/* No celular o texto passa por cima do tronco: escurece o topo. */}
              <span className="from-night/90 absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b to-transparent sm:hidden" />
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
          stat={{ value: String(histologySlides.length), label: `lâminas · ${structures} estruturas destacadas` }}
          shortcuts={[
            { href: "/histologia/nomear", label: "Nomeie a estrutura" },
            { href: "/histologia/quiz", label: "Que tecido é esse?" },
          ]}
          visual={
            <span aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[36%] gap-2 p-3 sm:flex">
              {histologySlides.slice(0, 3).map((s) => (
                <span key={s.slug} className="bg-surface-sunken flex-1 overflow-hidden rounded-xl opacity-80">
                  <SafeImage src={thumbnailUrl(s.slug)} alt="" className="size-full object-cover" />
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
          eyebrow="Embriologia"
          title="Linha do tempo do desenvolvimento"
          stat={{
            value: String(EMBRYO_STAGES.length),
            label: `etapas · ${GERM_DERIVATIVES.length} derivados dos folhetos`,
          }}
        >
          Da foliculogênese à 4ª semana, com esquemas que acendem, folhetos e treino rápido.
        </Tile>
        <ComingTile icon={HeartPulse} eyebrow="HA" title="Sons de ausculta">
          Ausculta cardíaca e pulmonar, com o treino de reconhecer cada som.
        </ComingTile>
      </div>

      <h2 className="mt-12 mb-4 text-xl font-medium">Estudar e praticar</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(13.5rem,auto)] lg:grid-cols-4">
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
              className="absolute top-6 right-14 hidden items-center gap-1.5 text-xs font-medium sm:flex"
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
          stat={{ value: fmt(cards), label: "cartões" }}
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
          title="Como você está"
          className="md:col-span-2"
        >
          A semana, o acerto por assunto e o tempo de foco.
        </Tile>
      </div>

      <p className="text-ink-faint mt-10 text-xs">
        Corpo 3D: Z-Anatomy, CC BY-SA 4.0 (sobre a BodyParts3D). Lâminas: GTEx e
        Cancer Moonshot Biobank, CC BY 4.0.
      </p>
    </div>
  );
}
