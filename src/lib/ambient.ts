"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * Som para focar: ruídos e ambientes gerados na hora pelo próprio
 * navegador (Web Audio), sem arquivo nenhum — nada para baixar, nada para
 * licenciar, e funciona offline.
 *
 * - Ruído marrom, rosa e branco: o mesmo chiado com mais ou menos grave.
 *   O marrom é o mais pedido para estudar; o branco é o mais áspero.
 * - Chuva: chiado filtrado e gotas soltas, cada uma num lado.
 * - Mar: ruído grave que sobe e desce como onda, a cada ~10 s.
 * - Cabine de avião: o ronco grave e constante de um voo de cruzeiro.
 * - Lareira: um fundo grave e estalos ao acaso.
 *
 * O som mora num módulo, não num componente: continua tocando quando a
 * pessoa navega para os flashcards ou abre um livro. O navegador só deixa
 * tocar depois de um toque na página, então todo começo parte de um clique
 * (ou destrava o áudio nele, com `unlockAmbient`).
 */

export type AmbientKind = "marrom" | "rosa" | "branco" | "chuva" | "mar" | "aviao" | "lareira";

export const AMBIENTS: Record<AmbientKind, { readonly label: string; readonly hint: string }> = {
  marrom: { label: "Ruído marrom", hint: "grave e macio" },
  rosa: { label: "Ruído rosa", hint: "equilibrado" },
  branco: { label: "Ruído branco", hint: "abafa conversa" },
  chuva: { label: "Chuva", hint: "chiado e gotas" },
  mar: { label: "Mar", hint: "ondas lentas" },
  aviao: { label: "Avião", hint: "cabine em voo" },
  lareira: { label: "Lareira", hint: "fogo estalando" },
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
  readonly prefs: AmbientPrefs;
}

const PREFS_KEY = "atlas:som:v1";
const defaultPrefs: AmbientPrefs = { kind: "marrom", volume: 0.5, followFocus: true };

function loadPrefs(): AmbientPrefs {
  if (typeof window === "undefined") return defaultPrefs;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    const data = raw ? (JSON.parse(raw) as Partial<AmbientPrefs>) : {};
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
  snap ??= { playing: null, prefs: loadPrefs() };
  return snap;
}

function publish(next: AmbientSnapshot): void {
  snap = next;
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
  publish({ ...current(), prefs });
}

/* ---------- o motor ---------- */

type Color = "white" | "pink" | "brown";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let scene: { kind: AmbientKind; fader: GainNode; stop: () => void } | null = null;
const buffers = new Map<Color, AudioBuffer>();

/** O volume do controle (0–1) em ganho: quadrático, como o ouvido percebe. */
function gainFor(volume: number): number {
  return volume * volume * 0.9;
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

/**
 * Dez segundos de ruído em estéreo, com o fim misturado ao começo para a
 * emenda do loop não estalar.
 */
function noise(c: AudioContext, color: Color): AudioBuffer {
  const cached = buffers.get(color);
  if (cached) return cached;
  const rate = c.sampleRate;
  const length = rate * 10;
  const fade = Math.floor(rate * 0.5);
  const buffer = c.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0,
      last = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      if (color === "white") data[i] = w * 0.5;
      else if (color === "pink") {
        // Filtro de Paul Kellet: 1/f, cai 3 dB por oitava.
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      } else {
        // Marrom: o branco integrado, cai 6 dB por oitava.
        last = (last + 0.02 * w) / 1.02;
        data[i] = last * 3.5;
      }
    }
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      data[i] = (data[i] ?? 0) * k + (data[length - fade + i] ?? 0) * (1 - k);
    }
  }
  buffers.set(color, buffer);
  return buffer;
}

function loop(c: AudioContext, color: Color, to: AudioNode): AudioBufferSourceNode {
  const src = c.createBufferSource();
  const buffer = noise(c, color);
  src.buffer = buffer;
  src.loop = true;
  src.loopEnd = buffer.duration - 0.5;
  src.connect(to);
  src.start(c.currentTime, Math.random() * 8);
  return src;
}

function filter(c: AudioContext, type: BiquadFilterType, frequency: number, q = 0.7) {
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = frequency;
  f.Q.value = q;
  return f;
}

function gain(c: AudioContext, value: number) {
  const g = c.createGain();
  g.gain.value = value;
  return g;
}

/** Um estalo ou uma gota: ruído curtinho, filtrado, num ponto do estéreo. */
function grain(
  c: AudioContext,
  out: AudioNode,
  { freq, q, peak, length, type }: { freq: number; q: number; peak: number; length: number; type: BiquadFilterType },
) {
  const t = c.currentTime + Math.random() * 0.05;
  const src = c.createBufferSource();
  src.buffer = noise(c, "white");
  const f = filter(c, type, freq, q);
  const env = c.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(peak, t + 0.003);
  env.gain.exponentialRampToValueAtTime(0.0001, t + length);
  const pan = c.createStereoPanner();
  pan.pan.value = Math.random() * 1.6 - 0.8;
  src.connect(f).connect(env).connect(pan).connect(out);
  src.start(t, Math.random() * 8, length + 0.02);
}

/** Monta o ambiente e devolve como desligar. */
function build(c: AudioContext, kind: AmbientKind, out: AudioNode): () => void {
  const sources: AudioScheduledSourceNode[] = [];
  const timers: number[] = [];
  const every = (min: number, max: number, fn: () => void) => {
    const tick = () => {
      fn();
      timers[0] = window.setTimeout(tick, min + Math.random() * (max - min));
    };
    timers[0] = window.setTimeout(tick, min);
  };

  switch (kind) {
    case "marrom": {
      const lp = filter(c, "lowpass", 1200);
      lp.connect(out);
      sources.push(loop(c, "brown", lp));
      break;
    }
    case "rosa": {
      const level = gain(c, 0.9);
      level.connect(out);
      sources.push(loop(c, "pink", level));
      break;
    }
    case "branco": {
      const lp = filter(c, "lowpass", 9000);
      lp.connect(gain(c, 0.55)).connect(out);
      sources.push(loop(c, "white", lp));
      break;
    }
    case "chuva": {
      const hp = filter(c, "highpass", 450);
      const lp = filter(c, "lowpass", 6500);
      hp.connect(lp).connect(gain(c, 0.85)).connect(out);
      sources.push(loop(c, "pink", hp));
      const bed = filter(c, "lowpass", 300);
      bed.connect(gain(c, 0.35)).connect(out);
      sources.push(loop(c, "brown", bed));
      every(25, 120, () => {
        const drops = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < drops; i++) {
          grain(c, out, {
            type: "bandpass",
            freq: 1800 + Math.random() * 5000,
            q: 2 + Math.random() * 5,
            peak: 0.04 + Math.random() * 0.12,
            length: 0.02 + Math.random() * 0.05,
          });
        }
      });
      break;
    }
    case "mar": {
      // Uma onda a cada ~11 s: o mesmo oscilador lento abre o filtro e o volume.
      const lp = filter(c, "lowpass", 650);
      const swell = gain(c, 0.55);
      lp.connect(swell).connect(out);
      sources.push(loop(c, "brown", lp));
      const foamHp = filter(c, "highpass", 1400);
      const foam = gain(c, 0.08);
      foamHp.connect(foam).connect(out);
      sources.push(loop(c, "pink", foamHp));
      const lfo = c.createOscillator();
      lfo.frequency.value = 0.09;
      lfo.connect(gain(c, 0.42)).connect(swell.gain);
      lfo.connect(gain(c, 450)).connect(lp.frequency);
      lfo.connect(gain(c, 0.07)).connect(foam.gain);
      lfo.start();
      sources.push(lfo);
      break;
    }
    case "aviao": {
      const lp = filter(c, "lowpass", 380);
      lp.connect(gain(c, 1)).connect(out);
      sources.push(loop(c, "brown", lp));
      const air = filter(c, "bandpass", 950, 0.5);
      air.connect(gain(c, 0.14)).connect(out);
      sources.push(loop(c, "pink", air));
      for (const [freq, level] of [
        [98, 0.012],
        [196, 0.005],
      ] as const) {
        const hum = c.createOscillator();
        hum.frequency.value = freq;
        hum.connect(gain(c, level)).connect(out);
        hum.start();
        sources.push(hum);
      }
      break;
    }
    case "lareira": {
      const lp = filter(c, "lowpass", 480);
      lp.connect(gain(c, 0.7)).connect(out);
      sources.push(loop(c, "brown", lp));
      every(40, 520, () => {
        const pops = Math.random() < 0.15 ? 3 + Math.floor(Math.random() * 4) : 1;
        for (let i = 0; i < pops; i++) {
          grain(c, out, {
            type: "highpass",
            freq: 1200 + Math.random() * 2500,
            q: 0.8,
            peak: 0.05 + Math.random() * 0.25,
            length: 0.004 + Math.random() * 0.012,
          });
        }
      });
      break;
    }
  }

  return () => {
    for (const id of timers) window.clearTimeout(id);
    timers.length = 0;
    for (const src of sources) {
      try {
        src.stop();
      } catch {
        // Já parado.
      }
      src.disconnect();
    }
  };
}

/** Toca um ambiente (trocando o que estiver tocando), com fade de 1 s. */
export function playAmbient(kind: AmbientKind): void {
  const c = context();
  if (!c || !master) return;
  if (scene?.kind === kind && c.state === "running") return;
  if (c.state === "suspended") void c.resume().catch(() => undefined);
  stopScene(0.6);

  const fader = c.createGain();
  fader.gain.setValueAtTime(0.0001, c.currentTime);
  fader.gain.exponentialRampToValueAtTime(1, c.currentTime + 1);
  fader.connect(master);
  const stop = build(c, kind, fader);
  scene = {
    kind,
    fader,
    stop: () => {
      stop();
      fader.disconnect();
    },
  };
  // Se o navegador ainda não deixou tocar, a tela não deve dizer que toca.
  publish({ ...current(), playing: c.state === "suspended" ? null : kind });
  if (c.state === "suspended") {
    void c.resume().then(
      () => {
        if (scene?.kind === kind) publish({ ...current(), playing: kind });
      },
      () => undefined,
    );
  }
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
  stopScene(0.8);
  publish({ ...current(), playing: null });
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
