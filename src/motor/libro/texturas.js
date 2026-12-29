import * as THREE from 'three';
import { pintarLamina, pintarSellos } from '@/motor/laminas/hojas.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { pintarDatos, pintarPortada } from '@/motor/laminas/pasaporte.js';
import { mundo } from '@/motor/libro/mundo.js';
import { avanceDe, partida } from '@/nucleo/partida.js';
import { HOJA, PANTALLA_CHICA, ULTIMA, crearLienzo } from '@/nucleo/util.js';

/* texturas de hojas: se pintan al acercarse y se sueltan al alejarse */
export const texturas = {};

export function texturaDe(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, mundo.R.capabilities.getMaxAnisotropy());
  return t;
}

/* La hoja de datos va más nítida: su QR tiene que poder leerse con la cámara. */
const anchoTextura = (pg) => (pg === 1 ? 1500 : PANTALLA_CHICA ? 820 : 1100);

export function pintarHoja(pg) {
  const m = mundo.pm[pg];
  if (!m) return;
  let T = texturas[pg];
  if (!T) {
    const w = anchoTextura(pg),
      cv = crearLienzo(w, (w * HOJA.h) / HOJA.w);
    T = texturas[pg] = { cv, t: texturaDe(cv) };
    m.map = T.t;
    m.needsUpdate = true;
  }
  const c = T.cv.getContext('2d');
  c.setTransform(T.cv.width / HOJA.w, 0, 0, T.cv.height / HOJA.h, 0, 0);
  let s = 1;
  if (pg === 1) pintarDatos(c, partida);
  else if (pg === ULTIMA) {
    pintarSellos(c, partida);
    s = 0;
  } else {
    const L = LAMINAS[pg - 2],
      st = avanceDe(L);
    pintarLamina(c, L, st);
    if (st.open) s = 0;
  }
  m.userData.s.value = s;
  T.t.needsUpdate = true;
  mundo.dirty = true;
}

export function prepararHojas(pg) {
  const k = pg ? Math.floor(pg / 2) * 2 : 0;
  for (let p = 1; p <= ULTIMA; p++) {
    const near = Math.abs(p - k) <= 3 || (pg === 0 && p < 2);
    if (near && !texturas[p]) pintarHoja(p);
    else if (!near && texturas[p] && Math.abs(p - k) > 5) {
      texturas[p].t.dispose();
      delete texturas[p];
      mundo.pm[p].map = mundo.blank;
      mundo.pm[p].needsUpdate = true;
    } else if (!texturas[p] && mundo.pm[p].map !== mundo.blank) {
      mundo.pm[p].map = mundo.blank;
      mundo.pm[p].needsUpdate = true;
    }
  }
}

export function pintarTapas() {
  const [a, b, c] = pintarPortada(partida),
    m = mundo.coverM;
  [m.map, m.metalnessMap, m.bumpMap].forEach((t) => t && t.dispose());
  m.map = texturaDe(a);
  m.metalnessMap = m.roughnessMap = texturaDe(b, false);
  m.bumpMap = texturaDe(c, false);
  m.needsUpdate = true;
  mundo.dirty = true;
}
