/**
 * Interface sound effects, synthesized with the Web Audio API: no audio files to download,
 * identical on every device, and tuned to sit quietly under speech. Learning audio (character
 * lines, word pronunciations) does not go through here.
 *
 * Sounds are designed to reward without punishing: "not yet" is a soft, low two-note fall,
 * never a buzzer.
 */
export type SfxName =
  | 'tap'
  | 'select'
  | 'correct'
  | 'notYet'
  | 'flip'
  | 'whoosh'
  | 'complete'
  | 'celebrate'
  | 'streak'
  | 'xp'
  | 'combo'
  | 'tick'
  | 'unlock'
  | 'reveal';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
let volume = 0.7;

export function configureSfx(options: { enabled: boolean; volume: number }) {
  enabled = options.enabled;
  volume = options.volume;
  if (master) master.gain.value = volume * 0.6;
}

function audio(): { ctx: AudioContext; out: GainNode } | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = volume * 0.6;
    // A gentle compressor keeps chords from clipping on phone speakers.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return { ctx, out: master! };
}

interface Note {
  freq: number;
  /** Seconds after the sound starts. */
  at?: number;
  dur?: number;
  type?: OscillatorType;
  gain?: number;
  /** Glide to this frequency over the note. */
  to?: number;
}

function tone({ ctx, out }: { ctx: AudioContext; out: GainNode }, n: Note) {
  const t0 = ctx.currentTime + (n.at ?? 0);
  const dur = n.dur ?? 0.18;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = n.type ?? 'sine';
  osc.frequency.setValueAtTime(n.freq, t0);
  if (n.to) osc.frequency.exponentialRampToValueAtTime(n.to, t0 + dur);
  const peak = n.gain ?? 0.3;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(out);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise({ ctx, out }: { ctx: AudioContext; out: GainNode }, opts: { at?: number; dur: number; from: number; to: number; gain: number; q?: number }) {
  const t0 = ctx.currentTime + (opts.at ?? 0);
  const length = Math.ceil(ctx.sampleRate * opts.dur);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = opts.q ?? 1.2;
  filter.frequency.setValueAtTime(opts.from, t0);
  filter.frequency.exponentialRampToValueAtTime(opts.to, t0 + opts.dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(opts.gain, t0 + opts.dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
  src.connect(filter).connect(g).connect(out);
  src.start(t0);
  src.stop(t0 + opts.dur + 0.02);
}

const semitone = (base: number, steps: number) => base * Math.pow(2, steps / 12);

const SOUNDS: Record<SfxName, (a: { ctx: AudioContext; out: GainNode }, level: number) => void> = {
  tap: (a) => tone(a, { freq: 720, dur: 0.05, gain: 0.12 }),
  select: (a) => tone(a, { freq: 540, to: 620, dur: 0.07, type: 'triangle', gain: 0.16 }),
  correct: (a) => {
    tone(a, { freq: 784, dur: 0.16, type: 'triangle', gain: 0.26 });
    tone(a, { freq: 1175, at: 0.085, dur: 0.3, type: 'triangle', gain: 0.28 });
    tone(a, { freq: 2349, at: 0.085, dur: 0.22, gain: 0.04 });
  },
  notYet: (a) => {
    tone(a, { freq: 392, dur: 0.16, gain: 0.16 });
    tone(a, { freq: 330, at: 0.11, dur: 0.24, gain: 0.14 });
  },
  flip: (a) => noise(a, { dur: 0.14, from: 900, to: 2600, gain: 0.18, q: 0.8 }),
  whoosh: (a) => noise(a, { dur: 0.22, from: 400, to: 1800, gain: 0.1, q: 0.6 }),
  reveal: (a) => {
    tone(a, { freq: 880, dur: 0.5, gain: 0.14 });
    tone(a, { freq: 1760, dur: 0.35, gain: 0.03 });
  },
  complete: (a) => {
    [523, 659, 784, 1047].forEach((freq, i) => tone(a, { freq, at: i * 0.075, dur: i === 3 ? 0.5 : 0.18, type: 'triangle', gain: 0.24 }));
    tone(a, { freq: 2093, at: 0.3, dur: 0.4, gain: 0.04 });
  },
  celebrate: (a) => {
    [523, 659, 784, 1047, 1319].forEach((freq, i) => tone(a, { freq, at: i * 0.07, dur: 0.2, type: 'triangle', gain: 0.22 }));
    [523, 659, 784].forEach((freq) => tone(a, { freq, at: 0.38, dur: 0.8, type: 'triangle', gain: 0.12 }));
    noise(a, { at: 0.35, dur: 0.6, from: 5000, to: 9000, gain: 0.05, q: 2 });
  },
  streak: (a) => {
    tone(a, { freq: 300, to: 900, dur: 0.32, type: 'sine', gain: 0.14 });
    tone(a, { freq: 1047, at: 0.26, dur: 0.18, type: 'triangle', gain: 0.22 });
    tone(a, { freq: 1568, at: 0.34, dur: 0.4, type: 'triangle', gain: 0.2 });
  },
  xp: (a) => {
    tone(a, { freq: 1319, dur: 0.07, type: 'square', gain: 0.07 });
    tone(a, { freq: 1760, at: 0.06, dur: 0.18, type: 'square', gain: 0.07 });
  },
  // Rises a semitone with each answer in a row, so a run of correct answers climbs.
  combo: (a, level) => {
    const f = semitone(659, Math.min(level, 12));
    tone(a, { freq: f, dur: 0.12, type: 'triangle', gain: 0.22 });
    tone(a, { freq: f * 1.5, at: 0.06, dur: 0.2, type: 'triangle', gain: 0.2 });
  },
  tick: (a) => tone(a, { freq: 1200, dur: 0.025, type: 'square', gain: 0.05 }),
  unlock: (a) => {
    [659, 880, 1319].forEach((freq, i) => tone(a, { freq, at: i * 0.09, dur: 0.3, type: 'triangle', gain: 0.2 }));
  },
};

/** Plays an interface sound if sound effects are on. `level` only affects `combo`. */
export function playSfx(name: SfxName, level = 0) {
  if (!enabled || volume <= 0) return;
  const a = audio();
  if (!a) return;
  try {
    SOUNDS[name](a, level);
  } catch {
    // Audio is decoration; never let it break the screen.
  }
}

let hapticsOn = true;
export function configureHaptics(on: boolean) {
  hapticsOn = on;
}

const PATTERNS = {
  light: 8,
  success: [12, 40, 18],
  notYet: [24],
  celebrate: [20, 50, 20, 50, 40],
} as const;

export function haptic(kind: keyof typeof PATTERNS) {
  if (!hapticsOn || typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    navigator.vibrate(PATTERNS[kind] as number | number[]);
  } catch {
    // Unsupported.
  }
}
