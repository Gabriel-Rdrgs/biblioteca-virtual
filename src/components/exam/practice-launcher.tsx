"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookX,
  Images,
  ListChecks,
  Microscope,
  PersonStanding,
  Stethoscope,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { DIFFICULTY_LEVELS, type DifficultyLevel } from "@/lib/domain/difficulty";
import { cn } from "@/lib/utils";

/**
 * O lançador do Praticar: um lugar só para começar qualquer treino. Escolhe-se
 * a matéria, o jeito (questões, cartões, os erros, figuras, o corpo 3D, as
 * lâminas, as estações) e, nas questões, o assunto e quantas. O botão abre o
 * treino que já existe, com tudo no endereço.
 */

export interface LauncherSubject {
  readonly id: string;
  readonly name: string;
  readonly areas: readonly {
    readonly id: string;
    readonly label: string;
    readonly axes: readonly { readonly id: string; readonly label: string; readonly count: number }[];
  }[];
  readonly images: boolean;
  readonly atlas: boolean;
  readonly slides: boolean;
  readonly stations: boolean;
}

type Mode = "questoes" | "cartoes" | "erros" | "figuras" | "corpo" | "laminas" | "estacoes";

const MODES: readonly { id: Mode; label: string; hint: string; icon: LucideIcon }[] = [
  { id: "questoes", label: "Questões", hint: "Uma objetiva por vez, corrigida na hora", icon: ListChecks },
  { id: "cartoes", label: "Cartões", hint: "Repetição espaçada, o vencido primeiro", icon: WalletCards },
  { id: "erros", label: "Meus erros", hint: "O que você errou, até acertar duas vezes", icon: BookX },
  { id: "figuras", label: "Figuras", hint: "Simulado de imagem, sem legenda", icon: Images },
  { id: "corpo", label: "No corpo 3D", hint: "Identificar e localizar no modelo", icon: PersonStanding },
  { id: "laminas", label: "Lâminas", hint: "Nomear a estrutura no microscópio", icon: Microscope },
  { id: "estacoes", label: "Estações", hint: "Prova prática cronometrada", icon: Stethoscope },
];

const COUNTS = [10, 20, 40] as const;

function available(subject: LauncherSubject | undefined, mode: Mode): boolean {
  if (!subject) return mode === "erros";
  switch (mode) {
    case "questoes":
      return subject.areas.some((a) => a.axes.some((x) => x.count > 0));
    case "figuras":
      return subject.images;
    case "corpo":
      return subject.atlas;
    case "laminas":
      return subject.slides;
    case "estacoes":
      return subject.stations;
    default:
      return true;
  }
}

export function PracticeLauncher({ subjects }: { subjects: readonly LauncherSubject[] }) {
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [mode, setMode] = useState<Mode>("questoes");
  const [axis, setAxis] = useState("");
  const [difficulties, setDifficulties] = useState<DifficultyLevel[]>([]);
  const [count, setCount] = useState<(typeof COUNTS)[number]>(10);
  const subject = subjects.find((s) => s.id === subjectId);
  const current = available(subject, mode) ? mode : "cartoes";

  const toggleDifficulty = (level: DifficultyLevel) => {
    setDifficulties((list) =>
      list.includes(level)
        ? list.filter((x) => x !== level)
        : [...list, level].sort((a, b) => a - b),
    );
  };

  const href = useMemo(() => {
    const areaOf = subject?.areas.find((a) => a.axes.some((x) => x.id === axis));
    switch (current) {
      case "questoes": {
        const areas = areaOf ? [areaOf.id] : (subject?.areas.map((a) => a.id) ?? []);
        const diff = difficulties.length ? `&dificuldade=${difficulties.join(",")}` : "";
        return `/estudar/rapido?areas=${areas.join(",")}${axis ? `&eixos=${axis}` : ""}${diff}&n=${count}`;
      }
      case "cartoes":
        return `/flashcards?materia=${subjectId}`;
      case "erros":
        return "/estudar/erros";
      case "figuras":
        return `/estudar/imagem?materia=${subjectId}`;
      case "corpo":
        return "/anatomia/quiz";
      case "laminas":
        return "/histologia/nomear";
      case "estacoes":
        return "/estudar/pratica";
    }
  }, [current, subject, subjectId, axis, difficulties, count]);

  const chip = (on: boolean) =>
    cn(
      "inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors",
      on ? "bg-primary text-on-primary" : "bg-surface-sunken text-ink hover:bg-surface-sunken-2",
    );

  return (
    <section aria-labelledby="praticar-agora" className="glass rounded-hero p-5 sm:p-6">
      <h2 id="praticar-agora" className="text-lg font-semibold">
        Praticar agora
      </h2>

      <fieldset className="mt-4">
        <legend className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
          Matéria
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === subjectId}
              onClick={() => {
                setSubjectId(s.id);
                setAxis("");
              }}
              className={chip(s.id === subjectId)}
            >
              {s.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
          Como
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {MODES.filter((m) => available(subject, m.id)).map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={current === m.id}
              onClick={() => setMode(m.id)}
              title={m.hint}
              className={cn(
                "flex min-h-16 flex-col items-start justify-center gap-1 rounded-panel border px-3 py-2 text-left transition-colors",
                current === m.id ? "border-ink bg-surface" : "border-line hover:bg-surface-sunken",
              )}
            >
              <m.icon className="size-4" aria-hidden="true" />
              <span className="text-sm font-medium">{m.label}</span>
            </button>
          ))}
        </div>
        <p className="text-ink-muted mt-2 text-sm">{MODES.find((m) => m.id === current)?.hint}</p>
      </fieldset>

      {current === "questoes" && subject ? (
        <>
          <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label className="block">
            <span className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">Assunto</span>
            <select
              value={axis}
              onChange={(e) => setAxis(e.target.value)}
              className="bg-surface border-line mt-2 block min-h-10 w-full rounded-xl border px-3 text-sm"
            >
              <option value="">Todos de {subject.name}</option>
              {subject.areas.map((area) => (
                <optgroup key={area.id} label={area.label}>
                  {area.axes
                    .filter((x) => x.count > 0)
                    .map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.label} ({x.count})
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
              Quantas
            </legend>
            <div className="mt-2 flex gap-2">
              {COUNTS.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={count === n}
                  onClick={() => setCount(n)}
                  className={chip(count === n)}
                >
                  {n}
                </button>
              ))}
            </div>
            </fieldset>
          </div>
          <fieldset className="mt-4">
            <legend className="text-ink-faint text-micro font-semibold tracking-[0.14em] uppercase">
              Dificuldade <span className="font-normal tracking-normal normal-case">— opcional</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {DIFFICULTY_LEVELS.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  aria-label={level.label}
                  aria-pressed={difficulties.includes(level.id)}
                  title={level.description}
                  onClick={() => toggleDifficulty(level.id)}
                  className={chip(difficulties.includes(level.id))}
                >
                  <span aria-hidden="true" className="sm:hidden">
                    {level.short}
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    {level.label}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        </>
      ) : null}

      <Link
        href={href}
        className="btn-gold mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
      >
        Começar
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
