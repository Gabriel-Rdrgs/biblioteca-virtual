"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  BookOpenText,
  BookX,
  CalendarDays,
  CalendarPlus,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Library,
  ListChecks,
  Pause,
  Pencil,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  SkipForward,
  Sparkles,
  Target,
  Timer,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { AmbientControls } from "@/components/home/ambient-controls";
import { PortalShowcase } from "@/components/home/portal-showcase";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { inputClass } from "@/components/ui/field";
import { dayKey } from "@/lib/domain/study-stats";
import { unlockAmbient } from "@/lib/ambient";
import { loadAllReviews } from "@/lib/flashcard-storage";
import {
  FOCUS_MODES,
  askToNotify,
  emptyFocus,
  focusSeconds,
  remaining,
  resetFocusToday,
  setFocus,
  startFocus,
  stopFocus,
  useFocus,
  useFocusClock,
  type FocusMode,
  type FocusState,
} from "@/lib/focus";
import {
  DEFAULT_NAME,
  GOAL_LIMITS,
  NAME_MAX,
  PLAN_KINDS,
  addToPlan,
  loadGoals,
  loadPlan,
  loadProfile,
  saveGoals,
  savePlan,
  saveProfile,
  shrinkImage,
  spacedReviews,
  type Goals,
  type PlanItem,
  type PlanKind,
  type Profile,
} from "@/lib/home-storage";
import { loadErrorQueue, loadStudyLog } from "@/lib/study-log";
import { matchTopics } from "@/lib/domain/topic-match";
import { sequenceDone } from "@/lib/topic-progress";
import { cn } from "@/lib/utils";

/**
 * O painel da home, no mosaico do Córtex.
 *
 * Em cima, o banner (a estrada à noite, a sua foto com o anel da meta de
 * horas, os dias seguidos) e o brasão da turma, que leva à jornada do
 * curso. No meio, o modo foco (lib/focus) e os
 * quatro números do dia: tempo, questões, flashcards, caderno de erros. Em
 * baixo, a semana — o que vence em cada dia — e o mês com as datas de
 * prova.
 *
 * Os números vêm do que os outros modos já guardam no aparelho (diário de
 * estudo, revisões dos cartões, fila de erros); as datas vêm do servidor.
 * Nada disso existe antes de montar, então até lá o painel mostra a forma
 * sem os números, para a página não pular.
 */

export interface HomeEvent {
  readonly id: string;
  /** AAAA-MM-DD */
  readonly date: string;
  readonly time?: string;
  /** "MAC I · N2" */
  readonly title: string;
  /** "Prova", "Entrega", "Devolutiva"… */
  readonly kindLabel: string;
  /** Prova de verdade (conta os dias em destaque). */
  readonly exam: boolean;
  readonly color?: string;
  readonly href: string;
}

export interface DeckRef {
  readonly title: string;
  readonly href: string;
}

/** Um tópico de estudo, para agendar e abrir revisões. */
export interface HomeTopic {
  readonly slug: string;
  readonly title: string;
  readonly area: string;
  readonly keywords?: readonly string[];
}

export interface HomeDiscipline {
  readonly id: string;
  readonly shortName: string;
}

/** A jornada da turma, já calculada no servidor (lib/domain/course). */
export interface HomeJourney {
  /** "1º período" */
  readonly periodLabel: string;
  readonly termPercent: number;
  /** Já formatado: "2.050". */
  readonly daysToGraduation: string;
  readonly graduationTerm: string;
}

/* ---------- datas e números ---------- */

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"] as const;
const MONTHS_SHORT = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
] as const;

/** Os modos que contam como "questões" no cartão do dia. */
const QUESTION_MODES = new Set(["rapido", "simulado", "imagem", "pratica"]);

function parseKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

function addDays(key: string, n: number): string {
  const d = parseKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

function daysBetween(from: string, to: string): number {
  return Math.round((parseKey(to).getTime() - parseKey(from).getTime()) / 86_400_000);
}

function shortDate(key: string): string {
  const d = parseKey(key);
  return `${String(d.getDate()).padStart(2, "0")} ${MONTHS_SHORT[d.getMonth()]}`;
}

function clock(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${h ? `${pad(h)}:` : ""}${pad(m)}:${pad(s)}`;
}

function hoursMinutes(total: number): string {
  return `${Math.floor(total / 3600)}h ${String(Math.floor((total % 3600) / 60)).padStart(2, "0")}m`;
}

function percent(value: number, goal: number): number {
  return goal > 0 ? Math.min(100, Math.round((value / goal) * 100)) : 0;
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/* ---------- o que vem do aparelho ---------- */

interface Study {
  /** Dias com alguma resposta registrada. */
  readonly days: ReadonlySet<string>;
  readonly questions: { readonly answered: number; readonly correct: number };
  readonly cardsToday: number;
  /** dia -> baralho -> cartões que vencem (os atrasados contam para hoje). */
  readonly due: Readonly<Record<string, Readonly<Record<string, number>>>>;
  readonly dueToday: number;
  readonly queue: number;
}

function readStudy(now: Date): Study {
  const today = dayKey(now);
  const days = new Set<string>();
  let answered = 0;
  let correct = 0;
  let cardsToday = 0;
  for (const event of loadStudyLog().events) {
    const key = dayKey(event.t);
    days.add(key);
    if (key !== today) continue;
    if (event.mode === "flashcards") cardsToday++;
    else if (QUESTION_MODES.has(event.mode)) {
      answered++;
      if (event.ok) correct++;
    }
  }

  const due: Record<string, Record<string, number>> = {};
  for (const [deckId, cards] of Object.entries(loadAllReviews())) {
    for (const state of Object.values(cards)) {
      const key = dayKey(new Date(state.due));
      const bucket = (due[key < today ? today : key] ??= {});
      bucket[deckId] = (bucket[deckId] ?? 0) + 1;
    }
  }
  const dueToday = Object.values(due[today] ?? {}).reduce((n, v) => n + v, 0);

  return {
    days,
    questions: { answered, correct },
    cardsToday,
    due,
    dueToday,
    queue: loadErrorQueue().length,
  };
}

/** Dias seguidos com estudo, terminando hoje — ou ontem, se hoje ainda não. */
function streakOf(days: ReadonlySet<string>, today: string): number {
  let cursor = days.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (days.has(cursor)) {
    n++;
    cursor = addDays(cursor, -1);
  }
  return n;
}

/* ---------- peças pequenas ---------- */

function Segments({ lit, total = 10 }: { lit: number; total?: number }) {
  return (
    <div className="mt-1 flex gap-1" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={cn("h-2 flex-1 rounded-full", i < lit ? "seg-on" : "bg-surface-sunken-2")} />
      ))}
    </div>
  );
}

const FLAME = (
  <svg width="34" height="40" viewBox="0 0 46 54" aria-hidden="true">
    <defs>
      <linearGradient id="home-flame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe7a3" />
        <stop offset="1" stopColor="#d0922a" />
      </linearGradient>
    </defs>
    <path
      d="M23 2c3 10 15 16 15 30a15 15 0 0 1-30 0c0-8 5-12 7-18 2 5 4 7 6 8 0-8 0-14 2-20z"
      fill="url(#home-flame)"
    />
    <path
      d="M23 26c2 6 8 8 8 15a8 8 0 0 1-16 0c0-5 4-7 5-11 1 2 2 3 3 3z"
      fill="#fff4d0"
      opacity=".8"
    />
  </svg>
);

/* ---------- o banner ---------- */

function Hero({
  ready,
  profile,
  seconds,
  goalHours,
  streak,
  week,
  onEdit,
  next,
}: {
  ready: boolean;
  profile: Profile | null;
  seconds: number;
  goalHours: number;
  streak: number;
  week: readonly { key: string; label: string; studied: boolean; today: boolean }[];
  onEdit: () => void;
  next: ContinueInfo | null;
}) {
  const goal = goalHours * 3600;
  const progress = ready && goal ? Math.min(1, seconds / goal) : 0;
  const left = Math.max(0, goal - seconds);
  // A hora é a do aparelho: no servidor (outro fuso) o cumprimento sairia errado.
  const hour = ready ? new Date().getHours() : null;
  const greeting =
    hour === null ? " " : hour < 12 ? "Bom dia," : hour < 18 ? "Boa tarde," : "Boa noite,";
  const name = profile?.name || DEFAULT_NAME;
  const initials = name
    .trim()
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const ring = 2 * Math.PI * 66;

  return (
    <section
      aria-label="Seu dia"
      className="rounded-hero relative col-span-12 flex min-h-[330px] flex-col overflow-hidden bg-black p-5 text-white sm:p-7 lg:col-span-8"
    >
      <Image
        src="/home/cortex-hero.jpg"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 66vw, 100vw"
        className="ken-burns object-cover object-[center_55%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(15deg, rgb(0 0 0 / 0.9) 10%, rgb(0 0 0 / 0.35) 55%, rgb(0 0 0 / 0.25)), rgb(0 0 0 / 0.1)",
        }}
      />

      <div className="relative mb-auto flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-[0.8125rem] backdrop-blur-md transition-colors hover:bg-[rgb(32_32_35/0.85)]"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Personalizar
          </button>
        </div>

        <div className="ml-auto flex flex-col items-end gap-2">
          <p className="flex items-center gap-2">
            {FLAME}
            <span className="text-on-photo text-[3.25rem] leading-[0.9] font-light tracking-[-0.03em] tabular-nums">
              {ready ? streak : "–"}
            </span>
            <span className="sr-only">{streak === 1 ? "dia seguido" : "dias seguidos"} de estudo</span>
          </p>
          <span aria-hidden="true" className="text-on-photo text-[0.9rem] text-white/75">
            {streak === 1 ? "dia seguido" : "dias seguidos"}
          </span>
          <ol className="flex gap-1.5" aria-label="Esta semana">
            {week.map((day) => (
              <li
                key={day.key}
                title={shortDate(day.key)}
                className={cn(
                  "grid size-7 place-items-center rounded-full border text-xs font-medium sm:size-8",
                  day.studied
                    ? "border-transparent bg-[linear-gradient(#f7d983,#d19a2e)] text-[#2a1d05]"
                    : "border-white/10 bg-black/55 text-[#c4c4c9]",
                  day.today && "shadow-[0_0_0_2px_#fff]",
                )}
              >
                <span aria-hidden="true">{day.label[0]}</span>
                <span className="sr-only">
                  {day.label}: {day.studied ? "estudou" : "sem estudo"}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative mt-8 flex items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={onEdit}
          aria-label="Trocar o nome e a foto"
          className="group relative size-[104px] shrink-0 rounded-full sm:size-[150px]"
        >
          <svg viewBox="0 0 150 150" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="home-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f7d983" />
                <stop offset="1" stopColor="#c88c25" />
              </linearGradient>
            </defs>
            <circle cx="75" cy="75" r="66" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="8" />
            <circle
              cx="75"
              cy="75"
              r="66"
              fill="none"
              stroke="url(#home-ring)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={ring}
              strokeDashoffset={ring * (1 - progress)}
              style={{ transition: "stroke-dashoffset 0.6s ease" }}
            />
          </svg>
          <span className="absolute inset-[10px] grid place-items-center overflow-hidden rounded-full bg-[#1c1c1f] text-3xl text-[#e6e6e6] shadow-[inset_0_0_0_2px_rgb(255_255_255/0.08)] sm:inset-[14px] sm:text-[2.5rem]">
            {profile?.avatar ? (
              // Data URL guardada no aparelho: o otimizador de imagens não tem o que fazer.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar} alt="" className="size-full object-cover" />
            ) : (
              <span aria-hidden="true">{ready ? initials : ""}</span>
            )}
          </span>
          <span
            aria-hidden="true"
            className="text-night absolute right-1 bottom-1 grid size-8 place-items-center rounded-full bg-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-2 sm:bottom-2"
          >
            <Camera className="size-4" />
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="font-sans">
            <span className="text-on-photo block text-base font-normal text-white/80 sm:text-lg">
              {greeting}
            </span>
            <span
              className="mt-1 block truncate text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.05] font-normal tracking-[-0.035em]"
              style={{ textShadow: "0 3px 0 rgb(0 0 0 / 0.35), 0 6px 20px rgb(0 0 0 / 0.45)" }}
            >
              {ready ? name : " "}
            </span>
          </h1>
          <div className="mt-4 flex max-w-[380px] gap-1" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                className={cn(
                  "h-2 flex-1 rounded-full",
                  i < Math.floor(progress * 18)
                    ? "bg-[linear-gradient(#f7d983,#d19a2e)] shadow-[0_0_8px_rgb(226_181_82/0.35)]"
                    : "bg-white/15",
                )}
              />
            ))}
          </div>
          <p className="text-on-photo mt-2 text-sm text-[#e4e4e8]">
            {ready
              ? `${hoursMinutes(seconds)} / ${goalHours}h de estudo hoje · ${left ? `faltam ${hoursMinutes(left)}` : "meta batida"}`
              : " "}
          </p>
        </div>
      </div>

      <ContinuePanel ready={ready} next={next} />
    </section>
  );
}

/** O que o "Continuar" sabe: a próxima prova e o que está pendente hoje. */
interface ContinueInfo {
  readonly exam: { readonly title: string; readonly days: number; readonly href: string } | null;
  readonly cards: number;
  readonly errors: number;
  readonly reviews: number;
}

/**
 * A primeira coisa da home: o próximo passo. Diz para qual prova se está
 * estudando e o que espera hoje, e um botão só monta a sessão (cartões
 * vencidos, erros, revisões e questões da prova, nessa ordem).
 */
function ContinuePanel({ ready, next }: { ready: boolean; next: ContinueInfo | null }) {
  const pending = next
    ? [
        next.cards ? plural(next.cards, "cartão", "cartões") : null,
        next.errors ? plural(next.errors, "erro", "erros") : null,
        next.reviews ? plural(next.reviews, "revisão", "revisões") : null,
      ].filter((x): x is string => Boolean(x))
    : [];
  const when = (days: number) => (days === 0 ? "hoje" : days === 1 ? "amanhã" : `em ${days} dias`);
  return (
    <div className="relative mt-6 flex flex-col gap-3 rounded-[20px] border border-white/12 bg-black/55 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:gap-5">
      <div className="min-w-0 flex-1">
        <p className="text-gold text-xs font-semibold tracking-[0.08em] uppercase">Seu próximo passo</p>
        <p className="mt-1 text-[0.95rem] leading-snug text-white">
          {!ready || !next ? (
            " "
          ) : next.exam ? (
            <>
              Estudando para{" "}
              <Link href={next.exam.href} className="font-medium underline-offset-2 hover:underline">
                {next.exam.title}
              </Link>
              , {when(next.exam.days)}.
            </>
          ) : (
            "Nenhuma prova à vista: bom momento para revisar."
          )}
        </p>
        <p className="mt-0.5 text-sm text-white/70">
          {ready && next
            ? pending.length
              ? `Hoje: ${pending.join(" · ")}.`
              : "Nada vencido hoje: a sessão segue pelas questões da prova."
            : " "}
        </p>
      </div>
      <Link
        href="/estudar/agora"
        className="btn-gold inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl px-6 text-base font-medium"
      >
        <Sparkles className="size-5" aria-hidden="true" />
        Continuar
      </Link>
    </div>
  );
}

/* ---------- o brasão ---------- */

/**
 * O brasão é a porta da jornada da turma: o anel dourado em volta dele
 * enche com o semestre, embaixo vêm o período e os dias até a formatura, e
 * o toque abre a página da turma.
 */
function CrestCard({ journey }: { journey: HomeJourney }) {
  const tilt = useRef<HTMLSpanElement>(null);
  const ring = 2 * Math.PI * 97;

  function onMove(e: ReactPointerEvent<HTMLAnchorElement>) {
    const el = tilt.current;
    if (!el || e.pointerType === "touch") return;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 32).toFixed(1)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 26).toFixed(1)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(0)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(0)}%`);
  }

  function onLeave() {
    tilt.current?.style.setProperty("--rx", "0deg");
    tilt.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <section
      aria-label="Turma XVI"
      className="rounded-hero col-span-12 flex min-h-[330px] flex-col items-center justify-center border border-[#26262a] p-6 text-white max-lg:order-last lg:col-span-4"
      style={{
        background:
          "radial-gradient(circle at 50% 42%, rgb(226 181 82 / 0.25), rgb(226 181 82 / 0) 62%), #0b0b0c",
      }}
    >
      <Link
        href="/turma"
        className="crest-btn flex flex-col items-center select-none [perspective:900px]"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label={`Jornada da Turma XVI: ${journey.periodLabel}, ${journey.termPercent}% do semestre`}
      >
        <span
          ref={tilt}
          className="crest-tilt relative block size-[176px] rounded-full bg-white/[0.07] shadow-[inset_0_0_0_7px_rgb(255_255_255/0.05),0_20px_40px_rgb(0_0_0/0.35)] backdrop-blur-sm sm:size-[200px]"
        >
          {/* O semestre, em volta do brasão. */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="100" cy="100" r="97" fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="2" />
            <circle
              cx="100"
              cy="100"
              r="97"
              fill="none"
              stroke="#e2b552"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={ring}
              strokeDashoffset={ring * (1 - journey.termPercent / 100)}
            />
          </svg>
          <span className="absolute inset-[20px] sm:inset-[22px]">
            <Image
              src="/brasao/brasao-detalhado-480.png"
              alt=""
              fill
              sizes="160px"
              draggable={false}
              className="crest-img object-contain"
            />
            <span className="crest-light crest-glare" aria-hidden="true" />
            <span className="crest-light crest-sweep" aria-hidden="true" />
          </span>
        </span>
        <span className="text-gold text-on-photo mt-3.5 text-[0.8125rem] font-medium tracking-[0.28em]">
          TURMA XVI
        </span>
      </Link>
      <p className="mt-2 text-sm text-white/80">
        {journey.periodLabel} · {journey.termPercent}% do semestre
      </p>
      <p className="mt-0.5 text-xs text-white/50">
        {journey.daysToGraduation} dias até a formatura · {journey.graduationTerm}
      </p>
      <p className="mt-2 text-sm tracking-[0.02em] text-white/45 italic">Primum non nocere</p>
    </section>
  );
}

/* ---------- modo foco ---------- */

function FocusTimer({
  focus,
  now,
  disciplines,
  onSchedule,
}: {
  focus: FocusState | null;
  now: number | null;
  disciplines: readonly HomeDiscipline[];
  onSchedule: (items: PlanItem[]) => void;
}) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const id = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(id);
  }, [armed]);

  const ready = focus !== null && now !== null;
  const state = focus ?? emptyFocus;
  const t = now ?? 0;
  const today = ready ? dayKey(t) : "";
  const total = ready ? focusSeconds(state, t) : 0;
  const left = ready ? remaining(state, t) : null;
  const running = Boolean(state.run);
  const pausing = Boolean(state.pauseUntil);
  const sessions = ready ? (state.sessions[today] ?? 0) : 0;
  const blocks = ready ? (state.blocks[today] ?? 0) : 0;
  const mode = FOCUS_MODES[state.mode];
  const disciplineName = (id: string) => disciplines.find((d) => d.id === id)?.shortName ?? "";

  // No ritmo com fim, o número grande é o que falta; no livre, o total.
  const big = left !== null ? clock(left) : clock(total);
  const phase = pausing ? "Pausa" : running && mode.focus ? "Foco" : null;

  const last = state.last;
  const lastTopic = last
    ? [disciplineName(last.discipline), last.subject].filter(Boolean).join(" — ")
    : "";

  return (
    <section
      id="foco"
      aria-labelledby="foco-titulo"
      className="rounded-panel bg-night col-span-12 flex scroll-mt-24 flex-col border border-[#2a2a2e] p-6 text-white shadow-[var(--shadow-float)] lg:col-span-4 lg:row-span-2"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="foco-titulo" className="text-gold flex items-center gap-2 font-sans text-[0.95rem] font-medium">
          <Timer className="size-4" aria-hidden="true" />
          Modo foco
        </h2>
        {phase ? (
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium",
              pausing ? "bg-white/10 text-white" : "bg-gold text-[#241703]",
            )}
          >
            {phase}
          </span>
        ) : null}
      </div>

      <div role="radiogroup" aria-label="Ritmo" className="mt-4 flex gap-1 rounded-full bg-white/[0.06] p-1">
        {(Object.keys(FOCUS_MODES) as FocusMode[]).map((key) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={state.mode === key}
            disabled={!ready || running || pausing}
            onClick={() => setFocus({ ...state, mode: key })}
            className={cn(
              "flex-1 rounded-full px-2 py-1.5 text-xs whitespace-nowrap transition-colors disabled:cursor-not-allowed",
              state.mode === key ? "bg-white text-[#0b0b0c]" : "text-[#c4c4c9] hover:text-white",
            )}
          >
            {key === "livre" ? "Livre" : key === "pomodoro" ? "25/5" : "50/10"}
          </button>
        ))}
      </div>

      <p
        role="timer"
        aria-label={left !== null ? "Tempo que falta" : "Tempo estudado hoje"}
        className="mt-5 mb-1.5 text-[clamp(3.4rem,6.5vw,5.2rem)] leading-none font-light tracking-[-0.05em] tabular-nums"
      >
        {ready ? big : "00:00"}
      </p>
      <p className="text-sm text-[#a3a3a9]">
        {left !== null
          ? `${pausing ? "de pausa" : "para o fim do bloco"} · ${hoursMinutes(total)} hoje`
          : `Estudo líquido · ${plural(sessions, "sessão", "sessões")} hoje · pausas não contam`}
        {blocks ? ` · ${plural(blocks, "bloco completo", "blocos completos")}` : ""}
      </p>

      <div className="mt-auto flex gap-2.5 pt-5">
        {pausing ? (
          <button
            type="button"
            onClick={() => setFocus({ ...state, pauseUntil: null })}
            className="flex min-h-14 flex-1 items-center justify-center gap-2.5 rounded-[14px] border border-white/15 bg-white/[0.06] text-base font-medium hover:bg-white/[0.12]"
          >
            <SkipForward className="size-4" aria-hidden="true" />
            Pular a pausa
          </button>
        ) : (
          <button
            type="button"
            disabled={!ready}
            onClick={() => {
              const at = Date.now();
              if (running) setFocus(stopFocus(state, at));
              else {
                // O clique destrava o áudio: o som que acompanha o foco pode começar.
                unlockAmbient();
                if (state.mode !== "livre") askToNotify();
                setFocus(startFocus(state, at));
              }
            }}
            className="btn-gold flex min-h-14 flex-1 items-center justify-center gap-2.5 rounded-[14px] text-base font-medium disabled:opacity-60"
          >
            {running ? (
              <Pause className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4" aria-hidden="true" />
            )}
            {running ? "Pausar" : total ? "Retomar" : "Começar"}
          </button>
        )}
        <button
          type="button"
          disabled={!ready}
          onClick={() => {
            if (armed) {
              setFocus(resetFocusToday(state, Date.now()));
              setArmed(false);
            } else setArmed(true);
          }}
          aria-label={armed ? "Confirmar: zerar o tempo de hoje" : "Zerar o tempo de hoje"}
          title={armed ? "Toque de novo para zerar" : "Zerar o dia"}
          className="grid w-14 place-items-center rounded-[14px] border border-white/15 bg-white/[0.06] transition-colors hover:bg-white/[0.12]"
        >
          {armed ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <RotateCcw className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {armed ? (
        <p role="status" className="mt-2 text-sm text-[#a3a3a9]">
          Toque de novo para zerar o tempo de hoje.
        </p>
      ) : null}

      <div className="mt-3 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-2">
        <label htmlFor="foco-materia" className="sr-only">
          Matéria
        </label>
        <select
          id="foco-materia"
          value={state.discipline}
          disabled={!ready}
          onChange={(e) => setFocus({ ...state, discipline: e.target.value })}
          className="w-full rounded-xl border border-white/[0.12] bg-black/25 px-3 py-3 text-base text-white"
        >
          <option value="">Sem matéria</option>
          {disciplines.map((d) => (
            <option key={d.id} value={d.id}>
              {d.shortName}
            </option>
          ))}
        </select>
        <label htmlFor="foco-assunto" className="sr-only">
          O que você está estudando?
        </label>
        <input
          id="foco-assunto"
          value={state.subject}
          maxLength={80}
          disabled={!ready}
          onChange={(e) => setFocus({ ...state, subject: e.target.value })}
          placeholder="Assunto. Ex.: Roteiro P4"
          className="w-full rounded-xl border border-white/[0.12] bg-black/25 px-3.5 py-3 text-base text-white placeholder:text-[#8a8a90]"
        />
      </div>

      <AmbientControls />

      {last && !running ? (
        <div role="status" className="mt-3 rounded-xl border border-[#e2b552]/30 bg-[#e2b552]/10 p-3.5">
          <p className="text-sm text-white">
            Bloco de {Math.round(last.seconds / 60)} min
            {lastTopic ? ` em ${lastTopic}` : ""} registrado.
          </p>
          <p className="mt-0.5 text-xs text-[#c4c4c9]">
            Revisar amanhã, em uma semana e em um mês é o que fixa — a curva do esquecimento.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!lastTopic}
              title={lastTopic ? undefined : "Escolha a matéria ou escreva o assunto"}
              onClick={() => {
                onSchedule(spacedReviews(lastTopic, dayKey(last.at)));
                setFocus({ ...state, last: null });
              }}
              className="bg-gold inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8125rem] font-medium text-[#241703] disabled:opacity-50"
            >
              <CalendarPlus className="size-3.5" aria-hidden="true" />
              Agendar D+1, D+7, D+30
            </button>
            <button
              type="button"
              onClick={() => setFocus({ ...state, last: null })}
              className="rounded-full px-3 py-1.5 text-[0.8125rem] text-[#c4c4c9] hover:text-white"
            >
              Agora não
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/* ---------- os quatro números ---------- */

function Metric({
  icon: Icon,
  label,
  value,
  lit,
  note,
  children,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  lit?: number;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="glass rounded-panel col-span-12 flex min-h-[188px] flex-col gap-2 p-5 sm:col-span-6 lg:col-span-4">
      <h2 className="flex items-center gap-2 font-sans text-[0.95rem] font-medium">
        <Icon className="size-[18px]" aria-hidden="true" />
        {label}
      </h2>
      <p className="mt-1.5 text-[2.9rem] leading-none font-normal tracking-[-0.04em] tabular-nums">
        {value}
      </p>
      {lit !== undefined ? <Segments lit={lit} /> : null}
      {note ? <p className="text-ink-faint text-[0.8125rem]">{note}</p> : null}
      <div className="mt-auto flex items-center justify-between gap-2">{children}</div>
    </section>
  );
}

function GoalFoot({
  text,
  value,
  unit,
  max,
  onSave,
}: {
  text: string;
  value: number;
  unit: string;
  max: number;
  onSave: (value: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));

  if (editing) {
    return (
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          const n = Math.round(Number(draft));
          if (n >= 1) onSave(Math.min(max, n));
          setEditing(false);
        }}
      >
        <label className="sr-only" htmlFor={`meta-${unit}`}>
          Meta de {unit}
        </label>
        <input
          id={`meta-${unit}`}
          type="number"
          min={1}
          max={max}
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          className="bg-surface-sunken border-line w-[72px] rounded-lg border px-2 py-1 text-base"
        />
        <span className="text-ink-faint text-[0.8125rem]">{unit}</span>
        <button
          type="submit"
          className="bg-primary text-on-primary rounded-full px-3 py-1.5 text-[0.8125rem] font-medium"
        >
          Ok
        </button>
      </form>
    );
  }

  return (
    <>
      <span className="text-ink-muted text-[0.84rem]">{text}</span>
      <button
        type="button"
        onClick={() => {
          setDraft(String(value));
          setEditing(true);
        }}
        aria-label={`Editar a meta de ${unit}`}
        className="bg-surface-sunken hover:bg-surface-sunken-2 grid size-9 shrink-0 place-items-center rounded-full transition-colors"
      >
        <Pencil className="size-4" aria-hidden="true" />
      </button>
    </>
  );
}

/* ---------- a semana ---------- */

interface DayItem {
  readonly key: string;
  readonly time: string;
  readonly title: string;
  readonly sub: string;
  readonly icon: LucideIcon;
  readonly href?: string;
  readonly plan?: PlanItem;
}

const PLAN_ICONS: Record<PlanKind, LucideIcon> = {
  revisao: Repeat,
  roteiro: BookOpenText,
  flashcards: Layers,
  questoes: ListChecks,
  erros: BookX,
  leitura: Library,
};

function dayLabel(key: string, today: string): string {
  if (key === today) return "hoje";
  if (key === addDays(today, 1)) return "amanhã";
  if (key === addDays(today, -1)) return "ontem";
  return shortDate(key);
}

function PlanCard({
  today,
  selected,
  onSelect,
  events,
  decks,
  study,
  plan,
  onPlan,
  topics,
}: {
  today: string;
  selected: string;
  onSelect: (key: string) => void;
  events: readonly HomeEvent[];
  decks: Readonly<Record<string, DeckRef>>;
  study: Study;
  plan: readonly PlanItem[];
  onPlan: (items: PlanItem[]) => void;
  topics: readonly HomeTopic[];
}) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [time, setTime] = useState("09:00");
  const [kind, setKind] = useState<PlanKind>("roteiro");

  const topicBySlug = new Map(topics.map((t) => [t.slug, t]));

  /**
   * Os tópicos de uma tarefa: os que ela guarda, ou os que o texto dela cita
   * (as tarefas antigas do plano até a prova não guardavam nenhum).
   */
  const topicsOf = (p: PlanItem): readonly string[] =>
    p.topics?.length ? p.topics : p.topic ? [p.topic] : matchTopics(p.title, topics);

  /** A trilha da tarefa, a partir do primeiro tópico que ainda falta. */
  const trailOf = (p: PlanItem): string | null => {
    const slugs = topicsOf(p).filter((slug) => topicBySlug.has(slug));
    const param = `${p.kind === "revisao" ? "revisao" : "tarefa"}=${encodeURIComponent(p.id)}`;
    if (slugs.length) {
      const done = new Set(sequenceDone(p.id));
      const first = slugs.find((slug) => !done.has(slug)) ?? slugs[0];
      const seq = slugs.length > 1 ? `seq=${slugs.join(",")}&` : "";
      return `/topicos/${first}?${seq}${param}`;
    }
    // Sem tópico (a véspera, um texto livre): a página da prova, quando é do plano dela.
    const exam = /^prova-(.+?)-(?:\d+-(?:estudo|revisao)|vespera)$/.exec(p.id)?.[1];
    return exam ? `/provas/${exam}` : null;
  };
  const base = parseKey(selected);
  const start = addDays(selected, -base.getDay());
  const week = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const hasSomething = (key: string) =>
    events.some((e) => e.date === key) ||
    plan.some((p) => p.date === key) ||
    (key >= today && Boolean(study.due[key]));

  // O que vence no dia escolhido: cartões e erros primeiro, depois o que
  // tem hora (provas e o que a pessoa agendou), na ordem do relógio.
  const derived: DayItem[] = [];
  if (selected >= today) {
    const due = Object.entries(study.due[selected] ?? {}).sort((a, b) => b[1] - a[1]);
    for (const [deckId, n] of due.slice(0, 4)) {
      const deck = decks[deckId];
      derived.push({
        key: `due-${deckId}`,
        time: "—",
        title: deck?.title ?? "Seus flashcards",
        sub: `${plural(n, "cartão", "cartões")} ${selected === today ? "para revisar" : "voltam neste dia"}`,
        icon: Layers,
        href: deck?.href ?? "/flashcards",
      });
    }
    if (due.length > 4) {
      const rest = due.slice(4).reduce((n, [, v]) => n + v, 0);
      derived.push({
        key: "due-rest",
        time: "—",
        title: `Mais ${plural(due.length - 4, "baralho", "baralhos")}`,
        sub: `${plural(rest, "cartão", "cartões")}`,
        icon: Layers,
        href: "/flashcards",
      });
    }
  }
  if (selected === today && study.queue > 0) {
    derived.push({
      key: "erros",
      time: "—",
      title: "Caderno de erros",
      sub: `${plural(study.queue, "questão", "questões")} na fila · saem com dois acertos seguidos`,
      icon: BookX,
      href: "/estudar/erros",
    });
  }
  const timed: DayItem[] = [
    ...events
      .filter((e) => e.date === selected)
      .map((e) => ({
        key: `ev-${e.id}`,
        time: e.time ?? "—",
        title: e.title,
        sub: e.kindLabel,
        icon: CalendarDays,
        href: e.href,
      })),
    ...plan
      .filter((p) => p.date === selected)
      .map((p) => ({
        key: p.id,
        time: p.time,
        title: p.title,
        sub: (() => {
          const slugs = topicsOf(p).filter((slug) => topicBySlug.has(slug));
          if (slugs.length > 1) {
            const done = sequenceDone(p.id).filter((slug) => slugs.includes(slug)).length;
            return `Trilha · ${done} de ${slugs.length} tópicos`;
          }
          if (slugs[0]) return `Trilha · ${topicBySlug.get(slugs[0])?.area ?? ""}`;
          return PLAN_KINDS[p.kind];
        })(),
        icon: PLAN_ICONS[p.kind],
        plan: p,
        ...(trailOf(p) ? { href: trailOf(p) ?? undefined } : {}),
      })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  const items = [...derived, ...timed];
  const mine = plan.filter((p) => p.date === selected);
  const done = mine.filter((p) => p.done).length;
  const label = dayLabel(selected, today);

  function add(e: FormEvent) {
    e.preventDefault();
    const chosen = topicBySlug.get(topic);
    const text = title.trim() || (chosen ? `Revisar: ${chosen.title}` : "");
    if (!text) return;
    onPlan([
      ...plan,
      {
        id: `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        date: selected,
        time: time || "09:00",
        title: text.slice(0, 120),
        kind: chosen ? "revisao" : kind,
        done: false,
        ...(chosen ? { topic: chosen.slug } : {}),
      },
    ]);
    setTitle("");
    setTopic("");
    setAdding(false);
  }

  return (
    <section
      aria-labelledby="semana-titulo"
      className="glass rounded-panel col-span-12 p-5 lg:col-span-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <h2 id="semana-titulo" className="font-sans text-lg font-medium tracking-[-0.02em]">
          Revisões programadas
        </h2>
        <span className="text-ink-faint text-[0.8125rem]">
          {mine.length
            ? `${done} de ${mine.length} feitas ${label}`
            : `${plural(items.length, "item", "itens")} ${label}`}
        </span>
      </div>

      <div className="mt-3.5 mb-1.5 flex items-center gap-1">
        <button
          type="button"
          onClick={() => onSelect(addDays(selected, -7))}
          aria-label="Semana anterior"
          className="text-ink-faint hover:bg-surface-sunken hidden size-8 shrink-0 place-items-center rounded-full sm:grid"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="grid flex-1 grid-cols-7">
          {week.map((key, i) => {
            const on = key === selected;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelect(key)}
                aria-pressed={on}
                aria-label={`${WEEKDAYS[i]}, ${shortDate(key)}`}
                className="group text-ink-faint flex flex-col items-center gap-1 py-1 text-[0.8125rem]"
              >
                <span aria-hidden="true">{WEEKDAYS[i]}</span>
                <b
                  aria-hidden="true"
                  className={cn(
                    "grid size-[38px] place-items-center rounded-full text-[0.95rem] font-medium",
                    on
                      ? "bg-night text-white shadow-[0_0_0_2px_var(--gold)]"
                      : "text-ink group-hover:bg-surface-sunken",
                    !on && key === today && "shadow-[inset_0_0_0_1.5px_var(--gold-deep)]",
                  )}
                >
                  {parseKey(key).getDate()}
                </b>
                <i
                  aria-hidden="true"
                  className={cn("bg-gold-deep size-[5px] rounded-full", !hasSomething(key) && "opacity-0")}
                />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => onSelect(addDays(selected, 7))}
          aria-label="Próxima semana"
          className="text-ink-faint hover:bg-surface-sunken hidden size-8 shrink-0 place-items-center rounded-full sm:grid"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <ul className="mt-2 grid grid-cols-[48px_minmax(0,1fr)] gap-x-3 gap-y-2 sm:grid-cols-[56px_minmax(0,1fr)]">
        {items.map((item) => {
          const Icon = item.plan?.done ? Check : item.icon;
          const body = (
            <>
              <span
                className={cn(
                  "grid size-[30px] shrink-0 place-items-center rounded-full border",
                  item.plan?.done
                    ? "bg-night text-gold border-transparent"
                    : "bg-surface border-line",
                )}
                aria-hidden="true"
              >
                <Icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate text-sm font-medium",
                    item.plan?.done && "line-through",
                  )}
                >
                  {item.title}
                </span>
                <span className="text-ink-faint block truncate text-[0.8125rem]">{item.sub}</span>
              </span>
            </>
          );
          const row =
            "bg-surface-sunken hover:bg-surface-sunken-2 flex w-full min-w-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors";
          return (
            <li key={item.key} className="contents">
              <span className="text-ink-faint pt-3.5 text-right font-mono text-[0.8125rem]">
                {item.time}
              </span>
              {item.plan ? (
                <div
                  className={cn(
                    "group/item bg-surface-sunken flex min-w-0 items-center rounded-xl pl-1.5 transition-colors",
                    item.href && "hover:bg-surface-sunken-2",
                    item.plan.done && "opacity-60",
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={item.plan.done}
                    onClick={() =>
                      onPlan(plan.map((p) => (p.id === item.plan?.id ? { ...p, done: !p.done } : p)))
                    }
                    aria-label={item.plan.done ? "Desmarcar: ainda não fiz" : "Marcar como feita"}
                    title={item.plan.done ? "Feita" : "Marcar como feita"}
                    className="grid size-10 shrink-0 place-items-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-[26px] place-items-center rounded-full border-2 transition-colors",
                        item.plan.done
                          ? "bg-sage border-sage text-white"
                          : "border-line-strong group-hover/item:border-ink-faint",
                      )}
                    >
                      {item.plan.done ? <Check className="size-3.5" strokeWidth={3} /> : null}
                    </span>
                  </button>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="flex min-w-0 flex-1 items-center gap-3 py-2.5 pr-3"
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block truncate text-sm font-medium",
                            item.plan.done && "line-through",
                          )}
                        >
                          {item.title}
                        </span>
                        <span className="text-ink-faint block truncate text-[0.8125rem]">
                          {item.sub}
                        </span>
                      </span>
                      <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="min-w-0 flex-1 py-2.5 pr-3">
                      <span
                        className={cn(
                          "block truncate text-sm font-medium",
                          item.plan.done && "line-through",
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="text-ink-faint block truncate text-[0.8125rem]">
                        {item.sub}
                      </span>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onPlan(plan.filter((p) => p.id !== item.plan?.id))}
                    aria-label={`Remover “${item.title}”`}
                    title="Remover"
                    className="text-ink-faint hover:text-ink mr-1 hidden size-8 shrink-0 place-items-center rounded-lg opacity-0 group-hover/item:opacity-100 focus-visible:opacity-100 sm:grid"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <Link href={item.href ?? "/"} className={row}>
                  {body}
                  <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </li>
          );
        })}
        {items.length === 0 ? (
          <li className="contents">
            <span />
            <span className="text-ink-faint py-3 text-[0.8125rem]">
              Nada marcado para {label === "hoje" || label === "amanhã" || label === "ontem" ? label : `o dia ${label}`}.
            </span>
          </li>
        ) : null}
        <li className="contents">
          <span />
          {adding ? (
            <form onSubmit={add} className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="rev-titulo">
                O que revisar
              </label>
              {topics.length > 0 ? (
                <>
                  <label className="sr-only" htmlFor="rev-topico">
                    Tópico
                  </label>
                  <select
                    id="rev-topico"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={cn(inputClass, "bg-surface-sunken w-full text-base")}
                  >
                    <option value="">Sem tópico (texto livre)</option>
                    {[...new Set(topics.map((t) => t.area))].map((area) => (
                      <optgroup key={area} label={area}>
                        {topics
                          .filter((t) => t.area === area)
                          .map((t) => (
                            <option key={t.slug} value={t.slug}>
                              {t.title}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </>
              ) : null}
              <input
                id="rev-titulo"
                required={!topic}
                autoFocus
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  topic
                    ? `Revisar: ${topicBySlug.get(topic)?.title ?? ""}`
                    : "O que revisar? Ex.: Roteiro P2 — D+3"
                }
                className={cn(inputClass, "bg-surface-sunken min-w-40 flex-1 text-base")}
              />
              <label className="sr-only" htmlFor="rev-hora">
                Hora
              </label>
              <input
                id="rev-hora"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={cn(inputClass, "bg-surface-sunken w-auto text-base")}
              />
              <label className="sr-only" htmlFor="rev-tipo">
                Tipo
              </label>
              <select
                id="rev-tipo"
                value={kind}
                onChange={(e) => setKind(e.target.value as PlanKind)}
                className={cn(inputClass, "bg-surface-sunken w-auto text-base")}
              >
                {Object.entries(PLAN_KINDS).map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
              <Button type="submit" size="sm">
                Salvar
              </Button>
              <Button type="button" size="sm" variant="fantasma" onClick={() => setAdding(false)}>
                Cancelar
              </Button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="border-surface-sunken-2 text-ink-muted hover:bg-surface-sunken flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed p-2.5 text-[0.8125rem] transition-colors"
            >
              <Plus className="size-4" aria-hidden="true" />
              Adicionar revisão {label === "hoje" ? "hoje" : `em ${label}`}
            </button>
          )}
        </li>
      </ul>
    </section>
  );
}

/* ---------- o mês e as datas ---------- */

function CalendarCard({
  today,
  selected,
  month,
  onSelect,
  onMonth,
  events,
}: {
  today: string;
  selected: string;
  month: { readonly y: number; readonly m: number };
  onSelect: (key: string) => void;
  onMonth: (delta: number) => void;
  events: readonly HomeEvent[];
}) {
  const first = new Date(month.y, month.m, 1);
  const start = new Date(month.y, month.m, 1 - first.getDay());
  const marked = new Set(events.map((e) => e.date));
  const days = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return { key: dayKey(d), day: d.getDate(), inMonth: d.getMonth() === month.m };
  });
  const title = first.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  const prefix = `${month.y}-${String(month.m + 1).padStart(2, "0")}`;
  const future = events.filter((e) => e.date >= today);
  const nextExam = future.find((e) => e.exam) ?? future[0];
  let rows = events.filter((e) => e.date.startsWith(prefix) || e.date >= today).slice(0, 6);
  if (rows.length === 0) rows = future.slice(0, 6);
  const left = (date: string) => {
    const n = daysBetween(today, date);
    return n < 0 ? "passou" : n === 0 ? "hoje" : n === 1 ? "amanhã" : `${n} dias`;
  };

  return (
    <section className="glass rounded-panel col-span-12 overflow-hidden lg:col-span-5">
      <div className="border-line border-b p-5">
        <div className="flex items-center justify-between gap-2.5">
          <h2 className="font-sans text-lg font-medium tracking-[-0.02em] first-letter:uppercase">
            {title}
          </h2>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => onMonth(-1)}
              aria-label="Mês anterior"
              className="bg-surface-sunken hover:bg-surface-sunken-2 grid size-9 place-items-center rounded-full"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onMonth(1)}
              aria-label="Próximo mês"
              className="bg-surface-sunken hover:bg-surface-sunken-2 grid size-9 place-items-center rounded-full"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-0.5 text-center">
          {WEEKDAYS.map((w) => (
            <span key={w} aria-hidden="true" className="text-ink-faint py-1 text-[0.78rem]">
              {w}
            </span>
          ))}
          {days.map(({ key, day, inMonth }) => (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              aria-pressed={key === selected}
              aria-label={`${shortDate(key)}${marked.has(key) ? ", tem data marcada" : ""}`}
              className={cn(
                "relative h-9 rounded-full text-sm transition-colors",
                key === selected ? "bg-night text-white" : "hover:bg-surface-sunken",
                !inMonth && key !== selected && "text-ink-faint opacity-45",
                key === today && key !== selected && "shadow-[inset_0_0_0_1.5px_var(--gold-deep)]",
              )}
            >
              {day}
              {marked.has(key) ? (
                <i
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-[3px] left-1/2 size-1 -translate-x-1/2 rounded-full",
                    key === selected ? "bg-gold" : "bg-gold-deep",
                  )}
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <h2 className="font-sans text-lg font-medium tracking-[-0.02em]">Datas importantes</h2>
          <Link
            href="/calendario"
            className="bg-primary text-on-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium"
          >
            Agenda completa
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        {rows.length === 0 ? (
          <p className="text-ink-faint pt-3 text-[0.8125rem]">Nenhuma data no calendário da turma.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="mt-2.5 w-full border-collapse text-[0.84rem]">
              <thead>
                <tr className="text-ink-faint text-left">
                  <th className="border-line border-b p-2 font-medium whitespace-nowrap">Data</th>
                  <th className="border-line border-b p-2 font-medium">Evento</th>
                  <th className="border-line hidden border-b p-2 font-medium sm:table-cell">Tipo</th>
                  <th className="border-line border-b p-2 font-medium whitespace-nowrap">Faltam</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => {
                  const next = nextExam?.id === e.id;
                  const past = e.date < today;
                  const cell = cn(
                    "border-line border-b px-2 py-2.5 [tr:last-child_&]:border-b-0",
                    next && "bg-primary-soft",
                    past && "text-ink-faint",
                  );
                  return (
                    <tr key={e.id}>
                      <td className={cn(cell, "font-mono whitespace-nowrap", next && "rounded-l-[10px]")}>
                        {shortDate(e.date)}
                      </td>
                      <td className={cell}>
                        <Link href={e.href} className="inline-flex items-center gap-2 hover:underline">
                          {e.color ? (
                            <span
                              aria-hidden="true"
                              className="size-2 shrink-0 rounded-full"
                              style={{ background: e.color }}
                            />
                          ) : null}
                          {e.title}
                        </Link>
                      </td>
                      <td className={cn(cell, "hidden sm:table-cell")}>
                        <span
                          className={cn(
                            "inline-block rounded-full px-2.5 py-0.5 text-[0.78rem] whitespace-nowrap",
                            e.exam ? "bg-night text-white" : "bg-surface-sunken-2",
                          )}
                        >
                          {e.kindLabel}
                        </span>
                      </td>
                      <td className={cn(cell, "font-mono whitespace-nowrap", next && "rounded-r-[10px]")}>
                        {left(e.date)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- personalizar ---------- */

function ProfileDialog({
  open,
  profile,
  onClose,
  onSave,
}: {
  open: boolean;
  profile: Profile;
  onClose: () => void;
  onSave: (profile: Profile) => boolean;
}) {
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [error, setError] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setName(profile.name);
    setAvatar(profile.avatar);
    setError(null);
  }, [open, profile]);

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const chosen = e.target.files?.[0];
    e.target.value = "";
    if (!chosen) return;
    try {
      setAvatar(await shrinkImage(chosen));
      setError(null);
    } catch {
      setError("Não deu para abrir essa imagem. Tente outra.");
    }
  }

  function save() {
    const next: Profile = {
      name: name.trim().slice(0, NAME_MAX) || DEFAULT_NAME,
      ...(avatar ? { avatar } : {}),
    };
    if (onSave(next)) onClose();
    else setError("O aparelho não deixou guardar. Tente uma foto menor.");
  }

  return (
    <Dialog
      aberto={open}
      onFechar={onClose}
      titulo="Personalizar"
      descricao="O nome e a foto do banner. Ficam só neste aparelho."
      rodape={
        <>
          <Button variant="fantasma" onClick={onClose} className="ml-auto">
            Cancelar
          </Button>
          <Button onClick={save}>Salvar</Button>
        </>
      }
    >
      <div className="grid gap-5">
        <label className="grid gap-1.5 text-sm">
          <span className="text-ink-muted">Nome no banner</span>
          <input
            value={name}
            maxLength={NAME_MAX}
            onChange={(e) => setName(e.target.value)}
            className={cn(inputClass, "text-base")}
          />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-surface-sunken grid size-16 place-items-center overflow-hidden rounded-full">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt="Sua foto" className="size-full object-cover" />
            ) : (
              <Camera className="text-ink-faint size-5" aria-hidden="true" />
            )}
          </span>
          <input ref={file} type="file" accept="image/*" hidden onChange={pick} />
          <Button variant="secundario" size="sm" onClick={() => file.current?.click()}>
            <Camera className="size-4" aria-hidden="true" />
            {avatar ? "Trocar foto" : "Escolher foto"}
          </Button>
          {avatar ? (
            <Button variant="fantasma" size="sm" onClick={() => setAvatar(undefined)}>
              <X className="size-4" aria-hidden="true" />
              Tirar foto
            </Button>
          ) : null}
        </div>
        {error ? (
          <p role="alert" className="text-danger text-sm">
            {error}
          </p>
        ) : null}
      </div>
    </Dialog>
  );
}

/* ---------- o painel ---------- */

export function HomeDashboard({
  events,
  decks,
  disciplines,
  journey,
  topics = [],
}: {
  events: readonly HomeEvent[];
  decks: Readonly<Record<string, DeckRef>>;
  disciplines: readonly HomeDiscipline[];
  journey: HomeJourney;
  /** Os tópicos de estudo, para agendar revisões que abrem a trilha. */
  topics?: readonly HomeTopic[];
}) {
  const focus = useFocus();
  const now = useFocusClock(focus);
  const [study, setStudy] = useState<Study | null>(null);
  const [goals, setGoals] = useState<Goals | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [plan, setPlan] = useState<PlanItem[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [month, setMonth] = useState<{ y: number; m: number } | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const d = new Date();
    setStudy(readStudy(d));
    setGoals(loadGoals());
    setProfile(loadProfile());
    setPlan(loadPlan());
    setSelected(dayKey(d));
    setMonth({ y: d.getFullYear(), m: d.getMonth() });
  }, []);

  const ready = now !== null && study !== null && focus !== null && goals !== null;
  const today = now !== null ? dayKey(now) : "";
  const seconds = focus && now !== null ? focusSeconds(focus, now) : 0;
  const hours = goals?.hours ?? 4;

  const active = new Set(study?.days ?? []);
  if (focus) {
    for (const [key, s] of Object.entries(focus.days)) if (s > 0) active.add(key);
    if (focus.run || seconds > 0) active.add(today);
  }
  const streak = ready ? streakOf(active, today) : 0;
  const weekStart = ready ? addDays(today, -parseKey(today).getDay()) : "";
  const week = ready
    ? WEEKDAYS.map((label, i) => {
        const key = addDays(weekStart, i);
        return { key, label, studied: active.has(key), today: key === today };
      })
    : [];

  function updateGoals(patch: Partial<Goals>) {
    if (!goals) return;
    const next = { ...goals, ...patch };
    setGoals(next);
    saveGoals(next);
  }

  function updatePlan(next: PlanItem[]) {
    setPlan(next);
    savePlan(next);
  }

  function select(key: string) {
    setSelected(key);
    const d = parseKey(key);
    setMonth({ y: d.getFullYear(), m: d.getMonth() });
  }

  // O "Continuar": a próxima prova de verdade e o que vence hoje.
  const nextExam = ready
    ? [...events].filter((e) => e.exam && e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0]
    : undefined;
  const continueInfo: ContinueInfo | null = ready
    ? {
        exam: nextExam
          ? { title: nextExam.title, days: daysBetween(today, nextExam.date), href: nextExam.href }
          : null,
        cards: study?.dueToday ?? 0,
        errors: study?.queue ?? 0,
        reviews: plan.filter((p) => p.date <= today && !p.done).length,
      }
    : null;

  const q = study?.questions ?? { answered: 0, correct: 0 };
  const cards = study?.cardsToday ?? 0;
  const dash = ready ? undefined : "–";

  return (
    <div className="grid grid-cols-12 gap-3.5">
      <Hero
        ready={ready}
        profile={profile}
        seconds={seconds}
        goalHours={hours}
        streak={streak}
        week={week}
        onEdit={() => setEditing(true)}
        next={continueInfo}
      />
      <CrestCard journey={journey} />

      <PortalShowcase />

      <FocusTimer
        focus={focus}
        now={now}
        disciplines={disciplines}
        onSchedule={(items) => updatePlan(addToPlan(items))}
      />

      <Metric
        icon={Clock}
        label="Tempo"
        value={dash ?? hoursMinutes(seconds)}
        lit={Math.floor(percent(seconds, hours * 3600) / 10)}
      >
        <GoalFoot
          text={`Meta ${hours}h · ${percent(seconds, hours * 3600)}%`}
          value={hours}
          unit="horas"
          max={GOAL_LIMITS.hours}
          onSave={(v) => updateGoals({ hours: v })}
        />
      </Metric>
      <Metric
        icon={Target}
        label="Questões"
        value={dash ?? String(q.answered)}
        lit={Math.floor(percent(q.answered, goals?.questions ?? 30) / 10)}
        note={
          q.answered
            ? `${q.correct} certas · ${percent(q.correct, q.answered)}% de acerto`
            : "Rápido, simulado, imagem e prova prática"
        }
      >
        <GoalFoot
          text={`Meta ${goals?.questions ?? 30} · ${percent(q.answered, goals?.questions ?? 30)}%`}
          value={goals?.questions ?? 30}
          unit="questões"
          max={GOAL_LIMITS.questions}
          onSave={(v) => updateGoals({ questions: v })}
        />
      </Metric>
      <Metric
        icon={Layers}
        label="Flashcards"
        value={dash ?? String(cards)}
        lit={Math.floor(percent(cards, goals?.cards ?? 50) / 10)}
        note={
          study
            ? study.dueToday
              ? `${plural(study.dueToday, "pendente", "pendentes")} para hoje`
              : "Nada vencido para hoje"
            : undefined
        }
      >
        <GoalFoot
          text={`Meta ${goals?.cards ?? 50} · ${percent(cards, goals?.cards ?? 50)}%`}
          value={goals?.cards ?? 50}
          unit="cartões"
          max={GOAL_LIMITS.cards}
          onSave={(v) => updateGoals({ cards: v })}
        />
      </Metric>
      <Metric
        icon={BookX}
        label="Caderno de erros"
        value={dash ?? String(study?.queue ?? 0)}
        note={
          study?.queue
            ? "na fila · saem com dois acertos seguidos"
            : "Fila vazia. O que você errar aparece aqui."
        }
      >
        <span />
        <Link
          href="/estudar/erros"
          className="bg-primary text-on-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium"
        >
          Revisar
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </Metric>

      {ready && selected && month && study ? (
        <>
          <PlanCard
            today={today}
            selected={selected}
            onSelect={select}
            events={events}
            decks={decks}
            study={study}
            plan={plan}
            onPlan={updatePlan}
            topics={topics}
          />
          <CalendarCard
            today={today}
            selected={selected}
            month={month}
            onSelect={select}
            onMonth={(delta) => {
              const d = new Date(month.y, month.m + delta, 1);
              setMonth({ y: d.getFullYear(), m: d.getMonth() });
            }}
            events={events}
          />
        </>
      ) : (
        <>
          <div aria-hidden="true" className="glass rounded-panel col-span-12 min-h-[420px] lg:col-span-7" />
          <div aria-hidden="true" className="glass rounded-panel col-span-12 min-h-[420px] lg:col-span-5" />
        </>
      )}

      {profile ? (
        <ProfileDialog
          open={editing}
          profile={profile}
          onClose={() => setEditing(false)}
          onSave={(next) => {
            if (!saveProfile(next)) return false;
            setProfile(next);
            return true;
          }}
        />
      ) : null}
    </div>
  );
}
