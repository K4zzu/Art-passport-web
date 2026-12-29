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

/* Si el equipo va lento, primero baja la nitidez, luego el musgo y por último se detiene la brisa.
   Se usa la mediana para que un tirón suelto (compilar un shader) no cuente, y el límite queda por debajo de
   30 cuadros por segundo: a esa velocidad deja iOS las páginas con ahorro de batería, y no es lentitud. */
const MUESTRAS = 45;
const LENTO = 45; // ms por cuadro
const MUY_LENTO = 60;
let tiempos = [];

export function nivelPara(mediana, nivel) {
  if (nivel >= 3 || mediana < (nivel === 2 ? MUY_LENTO : LENTO)) return nivel;
  return nivel + 1;
}

function medir(dt) {
  if (dt <= 0 || dt > 900) return;
  tiempos.push(dt);
  if (tiempos.length < MUESTRAS) return;
  const mediana = tiempos.sort((a, b) => a - b)[MUESTRAS >> 1];
  tiempos = [];
  const n = nivelPara(mediana, brisa.nivel);
  if (n === brisa.nivel) return;
  brisa.nivel = n;
  if (n === 1) {
    mundo.R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.35));
    redimensionar();
  } else if (n === 2) mundo.musgo.count = Math.floor(mundo.musgo.count * 0.6);
  else mundo.quieto = true;
  mundo.dirty = true;
}
