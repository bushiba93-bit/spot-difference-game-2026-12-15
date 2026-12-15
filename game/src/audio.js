// audio.js — tiny WebAudio synth: no audio files, every sound is oscillators.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gain, slideTo) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function sfxFound(combo) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.08);
}

export function sfxMiss() {
  tone(180, 0, 0.2, 'square', 0.05, 120);
  tone(90, 0, 0.24, 'sine', 0.12, 64);
}

export function sfxHint() {
  tone(1180, 0, 0.3, 'sine', 0.07, 1560);
}

export function sfxTick() {
  tone(980, 0, 0.06, 'sine', 0.05);
}

export function sfxLevelClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.13));
  tone(1318, 0.46, 0.5, 'sine', 0.1);
}

export function sfxGameOver() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.11));
}

export function sfxClick() {
  tone(740, 0, 0.07, 'triangle', 0.07);
}
