"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * Som para focar.
 *
 * Cinco gravações reais, de campo, em domínio público ou CC0 (os créditos
 * estão em AMBIENTS) — chuva, mar, floresta, avião e lareira — e o ruído
 * marrom, que é sintético por natureza. As gravações foram recortadas no
 * trecho mais estável, com os agudos e os picos amaciados e todas niveladas
 * num volume baixo (scripts/sons/preparar.py); ficam em public/sons.
 *
 * Tocam em loop com uma transição longa e de potência constante entre o fim
 * de uma volta e o começo da próxima, então a emenda não se ouve.
 *
 * O som mora num módulo, não num componente: continua tocando quando a
 * pessoa navega para os flashcards ou abre um livro. O navegador só deixa
 * tocar depois de um toque na página, então todo começo parte de um clique
 * (ou destrava o áudio nele, com `unlockAmbient`).
 */

export type AmbientKind = "chuva" | "mar" | "floresta" | "aviao" | "lareira" | "marrom";

export interface Ambient {
  readonly label: string;
  readonly hint: string;
  /** Gravação em public/sons; sem ela, o som é gerado (ruído marrom). */
  readonly file?: string;
  readonly credit?: { readonly text: string; readonly url: string; readonly license: string };
}

export const AMBIENTS: Record<AmbientKind, Ambient> = {
  chuva: {
    label: "Chuva",
    hint: "nas folhas, de manhã",
    file: "/sons/chuva.mp3",
    credit: {
      text: "Øivind Weingaarde (audiotraction), Langeland, Dinamarca",
      url: "https://archive.org/details/aporee_58350_66941",
      license: "domínio público",
    },
  },
  mar: {
    label: "Mar",
    hint: "praia vazia",
    file: "/sons/mar.mp3",
    credit: {
      text: "Sukanta Majumdar, praia de Cox's Bazar, Bangladesh",
      url: "https://archive.org/details/aporee_55131_63018",
      license: "domínio público",
    },
  },
  floresta: {
    label: "Floresta",
    hint: "vento e pássaros",
    file: "/sons/floresta.mp3",
    credit: {
      text: "pedrolotti, mata subtropical em São Sebastião da Grama (SP)",
      url: "https://archive.org/details/aporee_56410_64527",
      license: "domínio público",
    },
  },
  aviao: {
    label: "Avião",
    hint: "cabine em voo",
    file: "/sons/aviao.mp3",
    credit: {
      text: "Wilfredor, cabine de um voo da Copa Airlines",
      url: "https://commons.wikimedia.org/wiki/File:Sound_inside_the_Copa_Airlines_flight.flac",
      license: "CC0",
    },
  },
  lareira: {
    label: "Lareira",
    hint: "fogo crepitando",
    file: "/sons/lareira.mp3",
    credit: {
      text: "Hoerma, Neuffen, Alemanha",
      url: "https://archive.org/details/aporee_51595_58876",
      license: "domínio público",
    },
  },
  marrom: { label: "Ruído marrom", hint: "grave e contínuo" },
};

export interface AmbientPrefs {
  readonly kind: AmbientKind;
  /** 0 a 1. */
  readonly volume: number;
  /** Toca sozinho quando o foco liga e para na pausa. */
  readonly followFocus: boolean;
}

export interface AmbientSnapshot {
  readonly playing: AmbientKind | null;
  /** Baixando a gravação. */
  readonly loading: AmbientKind | null;
  readonly failed: AmbientKind | null;
  readonly prefs: AmbientPrefs;
}

const PREFS_KEY = "atlas:som:v1";
const defaultPrefs: AmbientPrefs = { kind: "chuva", volume: 0.5, followFocus: true };

function loadPrefs(): AmbientPrefs {
  if (typeof window === "undefined") return defaultPrefs;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    const data = raw ? (JSON.parse(raw) as Partial<AmbientPrefs>) : {};
    // Quem tinha escolhido um dos sons sintéticos que saíram volta ao padrão.
    const kind = data.kind && data.kind in AMBIENTS ? data.kind : defaultPrefs.kind;
    const volume =
      typeof data.volume === "number" ? Math.min(1, Math.max(0, data.volume)) : defaultPrefs.volume;
    return { kind, volume, followFocus: data.followFocus ?? defaultPrefs.followFocus };
  } catch {
    return defaultPrefs;
  }
}

/* ---------- o estado, compartilhado pela página ---------- */

let snap: AmbientSnapshot | null = null;
const listeners = new Set<() => void>();

function current(): AmbientSnapshot {
  snap ??= { playing: null, loading: null, failed: null, prefs: loadPrefs() };
  return snap;
}

function publish(patch: Partial<AmbientSnapshot>): void {
  snap = { ...current(), ...patch };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** null no servidor e no primeiro desenho. */
export function useAmbient(): AmbientSnapshot | null {
  return useSyncExternalStore<AmbientSnapshot | null>(subscribe, current, () => null);
}

export function setAmbientPrefs(patch: Partial<AmbientPrefs>): void {
  const prefs = { ...current().prefs, ...patch };
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Sem armazenamento, a escolha vale até fechar a aba.
  }
  if (patch.volume !== undefined && ctx && master) {
    master.gain.setTargetAtTime(gainFor(prefs.volume), ctx.currentTime, 0.05);
  }
  publish({ prefs });
}

/* ---------- o motor ---------- */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let scene: { kind: AmbientKind; fader: GainNode; stop: () => void } | null = null;
/** Cada pedido de tocar ganha um número; um download que chega atrasado é ignorado. */
let request = 0;
const decoded = new Map<AmbientKind, Promise<AudioBuffer>>();

/** O volume do controle (0–1) em ganho: quadrático, como o ouvido percebe. */
function gainFor(volume: number): number {
  return volume * volume * 1.6;
}

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = gainFor(current().prefs.volume);
    master.connect(ctx.destination);
  }
  return ctx;
}

/** Chame dentro de um clique: depois dele o som pode começar sozinho. */
export function unlockAmbient(): void {
  const c = context();
  if (c && c.state === "suspended") void c.resume().catch(() => undefined);
}

/** A gravação, baixada e decodificada uma vez por página. */
function recording(c: AudioContext, kind: AmbientKind, file: string): Promise<AudioBuffer> {
  let pending = decoded.get(kind);
  if (!pending) {
    pending = fetch(file)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((data) => c.decodeAudioData(data));
    // Uma falha (rede caiu) não fica guardada: o próximo toque tenta de novo.
    pending.catch(() => decoded.delete(kind));
    decoded.set(kind, pending);
  }
  return pending;
}

/** Curvas de potência constante: as duas voltas somadas não afundam no meio. */
function curve(up: boolean): Float32Array {
  const n = 64;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    out[i] = up ? Math.sin((t * Math.PI) / 2) : Math.cos((t * Math.PI) / 2);
  }
  return out;
}

/**
 * Toca o áudio sem fim: cada volta começa `fade` segundos antes de a
 * anterior acabar, uma subindo e a outra descendo. O agendamento é feito
 * no relógio do áudio, com folga, para aguentar a aba em segundo plano.
 */
function loopBuffer(c: AudioContext, buffer: AudioBuffer, out: AudioNode): () => void {
  const fade = Math.min(4, buffer.duration / 4);
  const nodes = new Set<AudioBufferSourceNode>();
  let timer = 0;
  let stopped = false;

  const play = (when: number, offset: number, fadeIn: boolean) => {
    const length = buffer.duration - offset;
    const src = c.createBufferSource();
    src.buffer = buffer;
    const g = c.createGain();
    src.connect(g).connect(out);
    if (fadeIn) g.gain.setValueCurveAtTime(curve(true), when, fade);
    else g.gain.setValueAtTime(1, when);
    g.gain.setValueCurveAtTime(curve(false), when + length - fade, fade);
    src.start(when, offset);
    src.stop(when + length + 0.05);
    nodes.add(src);
    src.onended = () => {
      nodes.delete(src);
      g.disconnect();
    };
    const next = when + length - fade;
    // Pula os primeiros 100 ms nas voltas seguintes: o MP3 tem um respiro no começo.
    timer = window.setTimeout(
      () => {
        if (!stopped) play(next, 0.1, true);
      },
      Math.max(0, (next - c.currentTime - 8) * 1000),
    );
  };

  // A primeira volta começa num ponto qualquer, para não ser sempre igual.
  play(c.currentTime + 0.05, Math.random() * buffer.duration * 0.5, false);

  return () => {
    stopped = true;
    window.clearTimeout(timer);
    for (const src of nodes) {
      try {
        src.stop();
      } catch {
        // Já parado.
      }
    }
    nodes.clear();
  };
}

/** Ruído marrom: branco integrado, grave, filtrado em 500 Hz e baixo. */
let brownBuffer: AudioBuffer | null = null;

function brownNoise(c: AudioContext, out: AudioNode): () => void {
  if (!brownBuffer) {
    const rate = c.sampleRate;
    const length = rate * 12;
    brownBuffer = c.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = brownBuffer.getChannelData(ch);
      let last = 0;
      let sum = 0;
      for (let i = 0; i < length; i++) {
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        data[i] = last;
        sum += last * last;
      }
      // Nivelado no mesmo volume das gravações (cerca de −30 dBFS).
      const scale = 0.032 / Math.sqrt(sum / length);
      for (let i = 0; i < length; i++) data[i] = (data[i] ?? 0) * scale;
    }
  }
  const lowpass = c.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 500;
  lowpass.connect(out);
  // Duas voltas cruzadas, como as gravações: sem emenda.
  const stop = loopBuffer(c, brownBuffer, lowpass);
  return () => {
    stop();
    lowpass.disconnect();
  };
}

/** Toca um ambiente (trocando o que estiver tocando), entrando em 2 s. */
export function playAmbient(kind: AmbientKind): void {
  const c = context();
  if (!c || !master) return;
  if (c.state === "suspended") void c.resume().catch(() => undefined);
  if (scene?.kind === kind) {
    publish({ playing: kind, loading: null, failed: null });
    return;
  }
  stopScene(1.2);
  const id = ++request;
  const out = master;

  const start = (build: (fader: GainNode) => () => void) => {
    if (id !== request) return;
    const fader = c.createGain();
    fader.gain.setValueAtTime(0.0001, c.currentTime);
    fader.gain.exponentialRampToValueAtTime(1, c.currentTime + 2);
    fader.connect(out);
    const stop = build(fader);
    scene = {
      kind,
      fader,
      stop: () => {
        stop();
        fader.disconnect();
      },
    };
    publish({ playing: kind, loading: null, failed: null });
  };

  const { file } = AMBIENTS[kind];
  if (!file) {
    start((fader) => brownNoise(c, fader));
    return;
  }
  publish({ loading: kind, failed: null, playing: null });
  recording(c, kind, file).then(
    (buffer) => start((fader) => loopBuffer(c, buffer, fader)),
    () => {
      if (id === request) publish({ loading: null, failed: kind });
    },
  );
}

/** Abaixa a cena atual até sumir e só então a desmonta: corte sem estalo. */
function stopScene(seconds: number): void {
  const old = scene;
  scene = null;
  if (!old || !ctx) return;
  old.fader.gain.cancelScheduledValues(ctx.currentTime);
  old.fader.gain.setTargetAtTime(0.0001, ctx.currentTime, seconds / 4);
  window.setTimeout(old.stop, seconds * 1000 + 100);
}

export function stopAmbient(): void {
  request++;
  stopScene(1.2);
  publish({ playing: null, loading: null });
}

/**
 * "Tocar só durante o foco": liga o som quando o bloco começa e desliga
 * quando ele para (pausa, fim do pomodoro). Reage só à virada do
 * cronômetro — escolher outro som com o foco parado é para ouvir, não
 * para calar. Montado uma vez, no cabeçalho.
 */
export function useAmbientFollowsFocus(running: boolean, ambient: AmbientSnapshot | null): void {
  const previous = useRef<boolean | null>(null);
  const ready = ambient !== null;
  const follow = ambient?.prefs.followFocus ?? false;
  const kind = ambient?.prefs.kind ?? defaultPrefs.kind;

  useEffect(() => {
    if (!ready) return;
    const was = previous.current;
    previous.current = running;
    if (was === null || was === running || !follow) return;
    if (running) playAmbient(kind);
    else stopAmbient();
  }, [ready, running, follow, kind]);
}
