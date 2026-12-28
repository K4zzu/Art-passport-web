import { partida } from '@/nucleo/partida.js';

/* sonidos sintetizados */
export const efectos = (() => {
  let A = null;
  const on = () => {
    if (!partida.snd) return null;
    try {
      A = A || new (window.AudioContext || window.webkitAudioContext)();
      if (A.state === 'suspended') A.resume();
    } catch {
      return null;
    }
    return A;
  };
  const noise = (a, d, f0, f1, v, q = 0.8) => {
    const n = a.sampleRate * d,
      b = a.createBuffer(1, n, a.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / n) ** 1.4;
    const s = a.createBufferSource(),
      f = a.createBiquadFilter(),
      g = a.createGain();
    s.buffer = b;
    f.type = 'bandpass';
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, a.currentTime);
    f.frequency.exponentialRampToValueAtTime(f1, a.currentTime + d);
    g.gain.value = v;
    s.connect(f).connect(g).connect(a.destination);
    s.start();
  };
  const tone = (a, f, d, v, ty = 'sine', at = 0, f2) => {
    const o = a.createOscillator(),
      g = a.createGain(),
      t = a.currentTime + at;
    o.type = ty;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  };
  const N = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33, 36, 38, 40, 43];
  return {
    flip(c) {
      const a = on();
      a && noise(a, c ? 0.34 : 0.42, c ? 500 : 900, c ? 260 : 3200, c ? 0.22 : 0.16);
    },
    pop(i) {
      const a = on();
      a && tone(a, 262 * 2 ** (N[i % N.length] / 12), 0.16, 0.09, 'triangle');
    },
    no() {
      const a = on();
      a && tone(a, 190, 0.12, 0.07, 'square', 0, 140);
    },
    done() {
      const a = on();
      a && [0, 4, 7, 12].forEach((n, i) => tone(a, 523 * 2 ** (n / 12), 0.35, 0.08, 'triangle', i * 0.07));
    },
    stamp() {
      const a = on();
      if (a) {
        tone(a, 150, 0.22, 0.6, 'sine', 0, 48);
        noise(a, 0.09, 1400, 500, 0.5, 0.5);
      }
    },
    pen() {
      const a = on();
      a && noise(a, 0.25, 2600, 1500, 0.07, 1.5);
    },
  };
})();
