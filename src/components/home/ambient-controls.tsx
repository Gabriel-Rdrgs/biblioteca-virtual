"use client";

import { useState } from "react";
import { ChevronDown, Headphones, Square, Volume1, Volume2 } from "lucide-react";
import {
  AMBIENTS,
  playAmbient,
  setAmbientPrefs,
  stopAmbient,
  useAmbient,
  type AmbientKind,
} from "@/lib/ambient";
import { cn } from "@/lib/utils";

/**
 * O som do modo foco, dentro do cartão escuro: uma linha fechada (o que
 * está tocando e o botão de parar) que abre a escolha do ambiente, o
 * volume e o "só durante o foco".
 */
export function AmbientControls() {
  const ambient = useAmbient();
  const [open, setOpen] = useState(false);

  if (!ambient) return <div className="mt-3 h-11" aria-hidden="true" />;
  const { playing, loading, failed, prefs } = ambient;

  function choose(kind: AmbientKind) {
    setAmbientPrefs({ kind });
    if (playing === kind) stopAmbient();
    else playAmbient(kind);
  }

  return (
    <div className="mt-3 rounded-xl border border-white/[0.12] bg-black/25">
      <div className="flex items-center gap-2 p-1.5 pl-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="foco-som"
          className="flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left text-sm"
        >
          <Headphones className="text-gold size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {playing
              ? AMBIENTS[playing].label
              : loading
                ? AMBIENTS[loading].label
                : "Som para focar"}
            <span className="text-[#8a8a90]">
              {playing
                ? " · tocando"
                : loading
                  ? " · carregando…"
                  : failed
                    ? " · não carregou, tente de novo"
                    : prefs.followFocus
                      ? " · toca com o foco"
                      : ""}
            </span>
          </span>
          <ChevronDown
            className={cn(
              "ml-auto size-4 shrink-0 text-[#8a8a90] transition-transform",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          onClick={() => (playing || loading ? stopAmbient() : playAmbient(prefs.kind))}
          aria-label={playing || loading ? "Parar o som" : `Tocar ${AMBIENTS[prefs.kind].label}`}
          className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.08] hover:bg-white/[0.16]"
        >
          {playing || loading ? (
            <Square className="size-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Volume2 className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <div id="foco-som" className="border-t border-white/[0.08] p-3">
          <div
            role="group"
            aria-label="Ambiente"
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
          >
            {(Object.keys(AMBIENTS) as AmbientKind[]).map((kind) => {
              const on = playing === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(kind)}
                  className={cn(
                    "rounded-lg px-2.5 py-2 text-left transition-colors",
                    on
                      ? "bg-gold text-[#241703]"
                      : prefs.kind === kind
                        ? "bg-white/[0.12] text-white"
                        : "bg-white/[0.05] text-[#c4c4c9] hover:bg-white/[0.1]",
                  )}
                >
                  <span className="block text-[0.8125rem] font-medium">{AMBIENTS[kind].label}</span>
                  <span
                    className={cn("block text-[0.7rem]", on ? "text-[#241703]/70" : "text-[#8a8a90]")}
                  >
                    {loading === kind ? "carregando…" : AMBIENTS[kind].hint}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="mt-3 flex items-center gap-2.5 text-sm">
            <Volume1 className="size-4 shrink-0 text-[#8a8a90]" aria-hidden="true" />
            <span className="sr-only">Volume</span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(prefs.volume * 100)}
              onChange={(e) => setAmbientPrefs({ volume: Number(e.target.value) / 100 })}
              className="w-full accent-[#e2b552]"
            />
            <Volume2 className="size-4 shrink-0 text-[#8a8a90]" aria-hidden="true" />
          </label>

          <label className="mt-3 flex items-start gap-2.5 text-sm text-[#c4c4c9]">
            <input
              type="checkbox"
              checked={prefs.followFocus}
              onChange={(e) => setAmbientPrefs({ followFocus: e.target.checked })}
              className="mt-0.5 size-4 accent-[#e2b552]"
            />
            <span>
              Tocar só durante o foco
              <span className="block text-xs text-[#8a8a90]">
                Liga quando o bloco começa e para na pausa.
              </span>
            </span>
          </label>
          <p className="mt-3 text-xs leading-relaxed text-[#8a8a90]">
            Gravações reais, baixadas na primeira vez que tocam. Use fone e volume baixo: o som
            deve sumir no fundo, não competir com a leitura.
          </p>
          <details className="mt-2 text-xs text-[#8a8a90]">
            <summary className="cursor-pointer hover:text-white">Créditos das gravações</summary>
            <ul className="mt-2 space-y-1">
              {(Object.keys(AMBIENTS) as AmbientKind[]).map((kind) => {
                const credit = AMBIENTS[kind].credit;
                return credit ? (
                  <li key={kind}>
                    {AMBIENTS[kind].label}:{" "}
                    <a
                      href={credit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-white"
                    >
                      {credit.text}
                    </a>{" "}
                    ({credit.license})
                  </li>
                ) : null;
              })}
              <li>Ruído marrom: gerado no navegador.</li>
            </ul>
          </details>
        </div>
      ) : null}
    </div>
  );
}
