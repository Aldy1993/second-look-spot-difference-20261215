// Tiny WebAudio synth: find chime, mistake thud, hint shimmer, fanfare.
// Created lazily on first user gesture; silent when muted or unavailable.
let ctx = null;
function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type, gain) {
  const ac = ensure(); if (!ac) return;
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type || 'sine'; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain || 0.12, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur + 0.02);
}
export const sounds = {
  find(combo) { const base = 660 + Math.min(combo, 8) * 55; tone(base, 0, 0.16, 'sine', 0.14); tone(base * 1.5, 0.07, 0.22, 'sine', 0.12); },
  mistake() { tone(160, 0, 0.2, 'triangle', 0.14); tone(120, 0.05, 0.24, 'triangle', 0.1); },
  hint() { tone(1180, 0, 0.3, 'sine', 0.07); tone(1560, 0.1, 0.34, 'sine', 0.06); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'sine', 0.13)); },
  click() { tone(440, 0, 0.06, 'sine', 0.05); },
};
export function playSound(game, name, arg) {
  if (game.muted) return;
  sounds[name] && sounds[name](arg);
}
