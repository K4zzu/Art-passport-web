import { brisa } from '@/motor/bosque.js';
import { aplicarCamara, redimensionar } from '@/motor/libro/camara.js';
import { mundo } from '@/motor/libro/mundo.js';
import { MENOS_MOVIMIENTO, clamp, curvas } from '@/nucleo/util.js';

export function animar(ms, fn, e = curvas.io, delay = 0) {
  if (MENOS_MOVIMIENTO) ms = Math.min(ms, 1);
  return new Promise((ok) => {
    const a = { t0: null, ms, fn, e, delay: MENOS_MOVIMIENTO ? 0 : delay, ok };
    mundo.anims.add(a);
  });
}

export const esperar = (ms) => animar(ms, () => {}, curvas.l);

/* ciclo */
export function cuadro(now) {
  let act = false;
  for (const a of [...mundo.anims]) {
    act = true;
    if (a.t0 === null) a.t0 = now + a.delay;
    const r = clamp((now - a.t0) / a.ms);
    if (now < a.t0) continue;
    a.fn(a.e(r), r);
    if (r >= 1) {
      mundo.anims.delete(a);
      a.ok();
    }
  }
  const som = act || mundo.dirty || mundo.shake,
    dx = mundo.tx - mundo.px,
    dy = mundo.ty - mundo.py;
  if (mundo.par > 0 && Math.abs(dx) + Math.abs(dy) > 0.002) {
    mundo.px += dx * 0.08;
    mundo.py += dy * 0.08;
    act = true;
  }
  const dt = now - (mundo.tp || now);
  mundo.tp = now;
  if (mundo.hide) return;
  const amb = !MENOS_MOVIMIENTO && !mundo.quieto && now - (mundo.tr || 0) > 30;
  if (act || mundo.dirty || mundo.shake || amb) {
    mundo.dirty = false;
    mundo.tr = now;
    if (!MENOS_MOVIMIENTO && !mundo.quieto) brisa.t.value += Math.min(0.08, (now - (mundo.tv || now)) / 1000);
    mundo.tv = now;
    aplicarCamara();
    if (som) mundo.R.shadowMap.needsUpdate = true;
    mundo.R.render(mundo.sc, mundo.cam);
    if (mundo.onFrame) mundo.onFrame();
    medir(dt);
  }
}

/* si el equipo va lento, primero baja la nitidez, luego el musgo y por último se detiene la brisa */
let muestras = 0;

let sumaMs = 0;

function medir(dt) {
  if (dt <= 0 || dt > 900) return;
  sumaMs += dt;
  if (++muestras < 36) return;
  const m = sumaMs / muestras;
  muestras = sumaMs = 0;
  if (m < 27 || mundo.quieto) return;
  const n = ++brisa.nivel;
  if (n === 1) mundo.R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.35));
  else if (n === 2) mundo.musgo.count = Math.floor(mundo.musgo.count * 0.6);
  else mundo.quieto = true;
  if (n === 1) redimensionar();
  mundo.dirty = true;
}
