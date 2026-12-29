import MUSICA_URL from '@/assets/lofi.mp3?url';
import { partida } from '@/nucleo/partida.js';

/* Pista lofi original (lofi.mp3). El archivo trae medio segundo de más a cada lado para que la vuelta empalme sin corte */
export const musica = (() => {
  const A = 0.5,
    D = 77.83784375;
  let ctx = null,
    gan = null,
    src = null,
    dat = null,
    pz = 0,
    ya = false;
  const preparar = () =>
    (dat =
      dat ||
      fetch(MUSICA_URL)
        .then((r) => {
          if (!r.ok) throw 0;
          return r.arrayBuffer();
        })
        .catch(() => {
          dat = null;
          return null;
        }));
  const nivel = () => (partida.mus ? (partida.vol ?? 0.6) ** 1.6 * 0.8 : 0);
  function poner(s = 0.35) {
    if (!gan) return;
    const t = ctx.currentTime,
      g = gan.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.setTargetAtTime(nivel(), t, s);
    clearTimeout(pz);
    if (!partida.mus) pz = setTimeout(() => partida.mus || ctx.suspend(), 1800);
  }
  /* se llama desde un toque: los navegadores no dejan sonar nada antes */
  async function iniciar() {
    if (!partida.mus) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        gan = ctx.createGain();
        gan.gain.value = 0;
        gan.connect(ctx.destination);
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    } catch {
      return;
    }
    if (src) {
      poner();
      return;
    }
    if (ya) return;
    ya = true;
    try {
      const d = await preparar();
      if (d) {
        const b = await new Promise((ok, no) => {
          const p = ctx.decodeAudioData(d.slice(0), ok, no);
          p && p.catch && p.catch(no);
        });
        dat = null;
        src = ctx.createBufferSource();
        src.buffer = b;
        src.loop = true;
        src.loopStart = A;
        src.loopEnd = A + D;
        src.connect(gan);
        src.start(0, A);
        poner(1.3);
      }
    } catch {}
    ya = false;
  }
  document.addEventListener('visibilitychange', () => {
    if (ctx && src) document.hidden ? ctx.suspend() : partida.mus && ctx.resume();
  });
  /* Si la música está encendida, arranca con el primer toque en cualquier parte. Se queda escuchando porque
     iOS puede cortar el audio (una llamada, otra app) y solo deja retomarlo con otro toque. Se usan los eventos
     que los navegadores aceptan como gesto: `pointerdown` no cuenta en pantallas táctiles. */
  function escucharToques() {
    const despertar = () => {
      if (partida.mus && (!src || ctx.state !== 'running')) iniciar();
    };
    for (const e of ['pointerup', 'click', 'keydown'])
      addEventListener(e, despertar, { capture: true, passive: true });
  }
  return {
    iniciar,
    escucharToques,
    preparar,
    poner,
    estado: () => ({ ctx: ctx?.state, suena: !!src, g: gan?.gain.value }),
  };
})();
