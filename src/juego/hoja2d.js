/** La lámina plana del modo colorear: encuadre, zoom y dibujo sobre el lienzo 2D. */
import { AREA, HOJA, clamp, crearLienzo, curvas, ladoDe, lerp } from '@/nucleo/util.js';
import { avanceDe } from '@/nucleo/partida.js';
import { esVertical, util } from '@/nucleo/pantalla.js';
import { refs } from '@/nucleo/refs.js';
import { dibujarArte } from '@/motor/laminas/dibujo.js';
import { pintarLamina, pintarPie } from '@/motor/laminas/hojas.js';
import { papelSeguridad, tintaDe } from '@/motor/laminas/papel.js';
import { animar } from '@/motor/libro/animacion.js';

const MS_RELLENO = 330;
const MS_ANILLO = 1500;

/** Estado del taller. Cambia a cada toque y fotograma, por eso no pasa por React. */
export const taller = {
  lamina: null,
  color: -1,
  vista: { s: 1, x: 0, y: 0 }, // escala y desplazamiento de la hoja en pantalla
  historial: [], // grupos de zonas pintadas de una vez, para deshacer
  rellenos: new Map(), // zonas cuyo color todavía se está extendiendo
  transicion: null, // { col, drain, bg } mientras el dibujo toma o pierde color
  anillo: null, // señal de la pista
};

let densidad = 1;
let pedido = false;
let trama = null;
let sombra = null;

export function medirLienzo() {
  densidad = Math.min(devicePixelRatio || 1, 2);
  refs.hoja.width = innerWidth * densidad;
  refs.hoja.height = innerHeight * densidad;
}

export function zonaColorear() {
  const { x, y, w, h } = util();
  return esVertical()
    ? { x: x + 8, y: y + 62, w: w - 16, h: h - 62 - 198 }
    : { x: x + 70, y: y + 62, w: w - 70 - 238, h: h - 74 };
}

/** Vista con la hoja completa y centrada. */
export function vistaCompleta() {
  const r = zonaColorear();
  const s = Math.min(r.w / HOJA.w, r.h / HOJA.h);
  return { s, x: r.x + (r.w - HOJA.w * s) / 2, y: r.y + (r.h - HOJA.h * s) / 2 };
}

/** Mantiene la hoja a la vista y el zoom dentro de sus límites. */
export function acotar(vista) {
  const r = zonaColorear();
  const base = vistaCompleta().s;
  const margen = 90;
  const s = clamp(vista.s, base * 0.9, base * 9);
  const eje = (pos, ini, largo, tam) =>
    tam <= largo ? ini + (largo - tam) / 2 : clamp(pos, ini + largo - tam - margen, ini + margen);
  return { s, x: eje(vista.x, r.x, r.w, HOJA.w * s), y: eje(vista.y, r.y, r.h, HOJA.h * s) };
}

/** Lleva la vista actual hacia otra; t va de 0 a 1. */
export function mezclarVista(desde, hasta, t) {
  taller.vista = {
    s: lerp(desde.s, hasta.s, t),
    x: lerp(desde.x, hasta.x, t),
    y: lerp(desde.y, hasta.y, t),
  };
  redibujar();
}

export function acercarA(vista) {
  const desde = taller.vista;
  const hasta = acotar(vista);
  return animar(420, (t) => mezclarVista(desde, hasta, t), curvas.io);
}

export function acercarEn(px, py, factor) {
  const { s: s0, x, y } = taller.vista;
  const base = vistaCompleta().s;
  const s = clamp(s0 * factor, base * 0.9, base * 9);
  const q = s / s0;
  taller.vista = acotar({ s, x: px - (px - x) * q, y: py - (py - y) * q });
  redibujar();
}

export const verCompleta = () => acercarA(vistaCompleta());

/** Punto de la pantalla → coordenadas del dibujo. */
export function aDibujo(px, py) {
  const { s, x, y } = taller.vista;
  return [(px - x) / s - AREA.x, (py - y) / s - AREA.y];
}

/* ---------- dibujo ---------- */
export function redibujar() {
  if (pedido) return;
  pedido = true;
  requestAnimationFrame(dibujarHoja);
}

function tramaDe(c) {
  if (trama) return trama;
  const h = crearLienzo(12, 12);
  const q = h.getContext('2d');
  q.fillStyle = '#ffe59a';
  q.fillRect(0, 0, 12, 12);
  q.strokeStyle = '#f2bf3a';
  q.lineWidth = 2.6;
  q.beginPath();
  for (const o of [-12, 0, 12]) {
    q.moveTo(o - 2, 14);
    q.lineTo(o + 14, -2);
  }
  q.stroke();
  return (trama = c.createPattern(h, 'repeat'));
}

/* La sombra se calcula una sola vez: shadowBlur a pantalla completa en cada fotograma ahoga a los celulares. */
const MARGEN_SOMBRA = 24;
function sombraDe() {
  if (sombra) return sombra;
  const w = 138;
  const h = Math.round((w * HOJA.h) / HOJA.w);
  sombra = crearLienzo(w + MARGEN_SOMBRA * 2, h + MARGEN_SOMBRA * 2);
  const c = sombra.getContext('2d');
  c.shadowColor = '#000000a0';
  c.shadowBlur = 9;
  c.fillStyle = '#fff';
  c.fillRect(MARGEN_SOMBRA, MARGEN_SOMBRA, w, h);
  return sombra;
}

function pintarRellenos(c, L, ahora) {
  for (const [i, a] of taller.rellenos) {
    const t = clamp((ahora - a.t) / MS_RELLENO);
    const zona = L.regions[i];
    const radio = Math.hypot(zona.b[2] - zona.b[0], zona.b[3] - zona.b[1]) * 1.02;
    c.save();
    c.clip(zona.p, 'evenodd');
    c.fillStyle = L.pal[zona.c][1];
    c.beginPath();
    c.arc(a.x, a.y, Math.max(2, radio * curvas.o(t)), 0, 7);
    c.fill();
    c.restore();
    if (t >= 1) taller.rellenos.delete(i);
  }
}

function pintarAnillo(c, ahora) {
  const { anillo, vista } = taller;
  if (!anillo) return;
  const t = (ahora - anillo.t) / MS_ANILLO;
  if (t >= 1) {
    taller.anillo = null;
    return;
  }
  c.globalAlpha = clamp(1 - t);
  c.strokeStyle = '#d3265f';
  c.lineWidth = 5 / vista.s;
  c.beginPath();
  c.arc(anillo.x, anillo.y, anillo.r * (1 + 0.35 * Math.sin(t * 16)), 0, 7);
  c.stroke();
  c.globalAlpha = 1;
}

export function dibujarHoja(ahora) {
  pedido = false;
  const { lamina: L, vista: Z, rellenos } = taller;
  if (!L) return;
  const lienzo = refs.hoja;
  const c = lienzo.getContext('2d');
  const avance = avanceDe(L);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, lienzo.width, lienzo.height);
  c.setTransform(densidad * Z.s, 0, 0, densidad * Z.s, densidad * Z.x, densidad * Z.y);
  const m = (MARGEN_SOMBRA / 138) * HOJA.w;
  c.drawImage(sombraDe(), -m, -m, HOJA.w + m * 2, HOJA.h + m * 2);
  c.fillStyle = '#fff';
  c.fillRect(0, 0, HOJA.w, HOJA.h);
  if (taller.transicion) {
    pintarLamina(c, L, avance, taller.transicion);
    return;
  }
  c.save();
  c.beginPath();
  c.rect(0, 0, HOJA.w, HOJA.h);
  c.clip();
  c.drawImage(papelSeguridad(ladoDe(L.pg), tintaDe(L.pg), 1), 0, 0, HOJA.w, HOJA.h);
  c.fillStyle = '#fffdf8';
  c.fillRect(AREA.x, AREA.y, AREA.w, AREA.h);
  pintarPie(c, L);
  c.beginPath();
  c.rect(AREA.x, AREA.y, AREA.w, AREA.h);
  c.clip();
  c.translate(AREA.x, AREA.y);
  const grueso = clamp(1.9 / Z.s, 1.2, 3);
  dibujarArte(c, L, {
    fills: (i) => avance.f[i] === '1' && !rellenos.has(i),
    nums: true,
    sel: taller.color,
    hatch: tramaDe(c),
    view: [...aDibujo(0, 0), ...aDibujo(innerWidth, innerHeight)],
    lw: clamp(0.9 / Z.s, 0.45, 1.5),
    hlw: grueso,
  });
  if (rellenos.size) {
    pintarRellenos(c, L, ahora);
    // las líneas fuertes van siempre por encima del color
    c.strokeStyle = '#241318';
    c.lineWidth = grueso;
    c.stroke(L.hp);
    for (const tinta of L.inks) {
      c.fillStyle = tinta.k;
      c.fill(tinta.p, 'evenodd');
    }
    redibujar();
  }
  pintarAnillo(c, ahora);
  c.restore();
  if (taller.anillo) redibujar();
}
