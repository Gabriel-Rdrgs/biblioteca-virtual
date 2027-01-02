"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Stethoscope, X } from "lucide-react";
import { ModuleCover } from "@/components/topics/module-cover";
import { TopicList } from "@/components/topics/topic-list";
import { moduleProgress, nextTopic, type TopicProgressLike } from "@/lib/domain/module-progress";
import type { CoverMotif } from "@/lib/domain/types";
import type { ModuleTrack, ModuleView } from "@/lib/repository/modules";
import { loadAllTopicProgress } from "@/lib/topic-progress";
import { cn } from "@/lib/utils";

/**
 * Os módulos de estudo de uma ou mais matérias: a matéria e a área por
 * chips (nada de rolar uma página com todas), a grade de módulos e, ao
 * tocar num, o painel com os tópicos numerados ali mesmo — sem página nova.
 *
 * O endereço guarda o que está aberto (`?materia=mac-1#m-<módulo>`), e o
 * antigo `/topicos#mac-1` continua abrindo a matéria. O progresso vem do que
 * o aparelho já guarda por tópico; nada novo é gravado.
 */

export interface BrowserDiscipline {
  readonly id: string;
  readonly shortName: string;
  readonly name: string;
  readonly motif: CoverMotif;
  readonly tracks: readonly ModuleTrack[];
}

type Store = Readonly<Record<string, TopicProgressLike>>;

function setAddress(search: string, hash: string) {
  try {
    window.history.replaceState(null, "", `${window.location.pathname}${search}${hash}`);
  } catch {
    // Sem history (iframe restrito): a tela muda, só não fica no endereço.
  }
}

export function ModuleBrowser({
  disciplines,
  initialDiscipline,
  chooseDiscipline = true,
}: {
  disciplines: readonly BrowserDiscipline[];
  initialDiscipline?: string;
  /** Na página da matéria, a matéria já está escolhida: sem chips de matéria. */
  chooseDiscipline?: boolean;
}) {
  const first = disciplines[0]?.id ?? "";
  const [disciplineId, setDisciplineId] = useState(
    initialDiscipline && disciplines.some((d) => d.id === initialDiscipline)
      ? initialDiscipline
      : first,
  );
  const discipline = disciplines.find((d) => d.id === disciplineId) ?? disciplines[0];
  const [areaBy, setAreaBy] = useState<Record<string, string>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [progress, setProgress] = useState<Store | null>(null);

  // A chegada: o endereço diz o módulo aberto (#m-…) ou a matéria (#mac-1).
  useEffect(() => {
    setProgress(loadAllTopicProgress());
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash.startsWith("m-")) {
      const id = hash.slice(2);
      for (const d of disciplines) {
        const track = d.tracks.find((t) => t.modules.some((m) => m.id === id));
        if (!track) continue;
        setDisciplineId(d.id);
        setAreaBy((prev) => ({ ...prev, [d.id]: track.area }));
        setOpenId(id);
        window.requestAnimationFrame(() =>
          document.getElementById(`modulo-${id}`)?.scrollIntoView({ block: "start" }),
        );
        return;
      }
    } else if (hash && disciplines.some((d) => d.id === hash)) {
      setDisciplineId(hash);
    }
    // Só na chegada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!discipline) return null;
  const tracks = discipline.tracks;
  const track = tracks.find((t) => t.area === areaBy[discipline.id]) ?? tracks[0];

  function pickDiscipline(id: string) {
    setDisciplineId(id);
    setOpenId(null);
    setAddress(`?materia=${id}`, "");
  }

  function pickArea(area: string) {
    setAreaBy((prev) => ({ ...prev, [discipline!.id]: area }));
    setOpenId(null);
  }

  function toggle(id: string) {
    const next = openId === id ? null : id;
    setOpenId(next);
    setAddress(
      chooseDiscipline ? `?materia=${discipline!.id}` : window.location.search,
      next ? `#m-${next}` : "",
    );
  }

  return (
    <div>
      {chooseDiscipline && disciplines.length > 1 ? (
        <Chips
          label="Matéria"
          items={disciplines.map((d) => ({ id: d.id, label: d.shortName, title: d.name }))}
          active={discipline.id}
          onPick={pickDiscipline}
        />
      ) : null}
      {tracks.length > 1 ? (
        <Chips
          label="Área"
          small
          items={tracks.map((t) => ({ id: t.area, label: t.name }))}
          active={track?.area ?? ""}
          onPick={pickArea}
        />
      ) : null}

      {track ? (
        <>
          <p className="text-ink-faint mb-3 text-sm">
            {track.name === discipline.shortName || tracks.length === 1
              ? discipline.name
              : `${discipline.shortName} · ${track.name}`}{" "}
            · {track.modules.length} {track.modules.length === 1 ? "módulo" : "módulos"}
          </p>
          <ul className="grid grid-flow-row-dense gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {track.modules.map((m) => (
              <ModuleItem
                key={m.id}
                module={m}
                areaName={track.name}
                motif={discipline.motif}
                open={openId === m.id}
                progress={progress}
                onToggle={() => toggle(m.id)}
              />
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

function Chips({
  label,
  items,
  active,
  onPick,
  small = false,
}: {
  label: string;
  items: readonly { id: string; label: string; title?: string }[];
  active: string;
  onPick: (id: string) => void;
  small?: boolean;
}) {
  const row = useRef<HTMLDivElement>(null);
  // No celular a fila rola de lado: a escolhida tem de aparecer, mesmo que a
  // ordem (a da próxima prova) a deixe no fim.
  useEffect(() => {
    const el = row.current;
    const chip = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!el || !chip) return;
    const left = chip.offsetLeft - el.offsetLeft;
    if (left < el.scrollLeft || left + chip.offsetWidth > el.scrollLeft + el.clientWidth) {
      el.scrollLeft = Math.max(0, left - 16);
    }
  }, [active]);
  return (
    <div
      ref={row}
      role="group"
      aria-label={label}
      className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          title={item.title}
          aria-pressed={item.id === active}
          onClick={() => onPick(item.id)}
          className={cn(
            "shrink-0 rounded-full font-medium transition-colors",
            small ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-[0.95rem]",
            item.id === active
              ? "bg-primary text-on-primary"
              : "bg-surface-sunken text-ink-muted hover:text-ink",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function ModuleItem({
  module: mod,
  areaName,
  motif,
  open,
  progress,
  onToggle,
}: {
  module: ModuleView;
  areaName: string;
  motif: CoverMotif;
  open: boolean;
  progress: Store | null;
  onToggle: () => void;
}) {
  const panelId = useId();
  const available = mod.topics.filter((t) => !t.planned);
  const planned = mod.topics.length - available.length;
  const slugs = available.map((t) => t.slug);
  const stats = moduleProgress(slugs, progress ?? {});
  const next = progress ? nextTopic(slugs, progress) : (slugs[0] ?? null);
  const started = stats.done + stats.inProgress > 0;
  const action = !slugs.length
    ? null
    : next
      ? { href: `/topicos/${next}`, label: started ? "Continuar" : "Começar" }
      : { href: `/topicos/${slugs[0]}`, label: "Revisar" };

  return (
    <>
      <li
        id={`modulo-${mod.id}`}
        className={cn(
          "bg-night rounded-panel relative isolate flex min-h-36 scroll-mt-24 flex-col overflow-hidden text-white ring-1 ring-white/10",
          open && "ring-gold ring-2",
        )}
      >
        <ModuleCover cover={mod.cover} motif={motif} />
        <div className="relative flex flex-1 flex-col p-4">
          <p className="text-gold text-xs font-semibold tracking-[0.12em] uppercase">
            Módulo {mod.order}
            {mod.station ? <span className="text-white/75"> · com estação prática</span> : null}
          </p>
          <h3 className="mt-1 text-lg leading-snug font-medium text-balance">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={onToggle}
              className="rounded-sm text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              {mod.title}
            </button>
          </h3>
          <p className="mt-1 text-sm leading-snug text-white/75">{mod.goal}</p>
          <div className="mt-auto flex items-center gap-3 pt-3">
            <span className="shrink-0 text-xs text-white/75">
              {available.length
                ? `${progress ? `${stats.done}/` : ""}${available.length} ${available.length === 1 ? "tópico" : "tópicos"}`
                : "Em breve"}
              {planned && available.length ? ` · +${planned} em breve` : ""}
            </span>
            <span
              className="h-1.5 min-w-8 flex-1 overflow-hidden rounded-full bg-white/15"
              role="progressbar"
              aria-label={`Progresso do módulo ${mod.order}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stats.percent}
            >
              <span
                className="bg-gold block h-full rounded-full"
                style={{ width: `${stats.percent}%` }}
              />
            </span>
            {action ? (
              <Link
                href={action.href}
                className="bg-gold text-night relative z-10 inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium"
              >
                {action.label}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
            <ChevronDown
              className={cn(
                "size-4 shrink-0 text-white/60 transition-transform",
                open && "rotate-180",
              )}
              aria-hidden="true"
            />
          </div>
        </div>
      </li>
      {open ? (
        <li
          id={panelId}
          role="region"
          aria-label={`Módulo ${mod.order}: ${mod.title}`}
          className="glass rounded-panel col-span-full p-2"
        >
          <div className="flex items-start justify-between gap-3 px-3 pt-2 pb-1">
            <div className="min-w-0">
              <p className="text-ink-faint text-xs">
                {areaName} · Módulo {mod.order}
              </p>
              <h3 className="text-lg font-medium">{mod.title}</h3>
              <p className="text-ink-muted text-sm">{mod.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className="text-ink-faint hover:text-ink hover:bg-surface-sunken grid size-9 shrink-0 place-items-center rounded-full"
              aria-label="Fechar o módulo"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <TopicList
            topics={mod.topics.map((t) => ({
              slug: t.slug,
              title: t.title,
              area: t.area || areaName,
              draft: t.draft,
              number: t.number,
              planned: t.planned,
            }))}
          />
          {mod.station ? (
            <Link
              href={`/topicos/modulo/${mod.id}/estacao`}
              className="bg-night mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-white"
            >
              <span className="bg-gold text-night grid size-8 shrink-0 place-items-center rounded-full">
                <Stethoscope className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.95rem] font-medium">Estação prática do módulo</span>
                <span className="block text-xs text-white/70">
                  No formato da prova prática de MAC I, com o que o módulo cobre
                </span>
              </span>
              <ArrowRight className="size-4 text-white/60" aria-hidden="true" />
            </Link>
          ) : null}
        </li>
      ) : null}
    </>
  );
}
