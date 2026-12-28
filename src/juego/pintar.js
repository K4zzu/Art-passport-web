/** Reglas de colorear por números: elegir color, pintar, deshacer, pistas y avance. */
import { AREA, MENOS_MOVIMIENTO, clamp, crearLienzo } from '@/nucleo/util.js';
import { curiosidades } from '@/datos/especies.js';
import { avanceDe, fraccion, guardar } from '@/nucleo/partida.js';
import { avisar, leer, setUi } from '@/nucleo/tienda.js';
import { efectos } from '@/motor/audio/efectos.js';
import { acercarA, aDibujo, redibujar, taller, vistaCompleta, zonaColorear } from './hoja2d.js';
import { terminarLamina } from './lamina.js';

const sonda = crearLienzo(1, 1).getContext('2d');
let trazo = null; // zonas pintadas en el gesto en curso
let relojAviso = 0;
let relojDato = 0;

/** Zonas sin pintar de un color. */
export function faltan(lamina, color) {
  const { f } = avanceDe(lamina);
  return lamina.regions.reduce((n, zona, i) => n + (zona.c === color && f[i] !== '1' ? 1 : 0), 0);
}

const pendientes = () => {
  const { lamina, color } = taller;
  const { f } = avanceDe(lamina);
  return lamina.regions.flatMap((zona, i) => (zona.c === color && f[i] !== '1' ? [i] : []));
};

export function avisarTexto(texto) {
  setUi({ aviso: { texto, visible: true } });
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => setUi({ aviso: { texto, visible: false } }), 2600);
}

export function elegirColor(c) {
  taller.color = c;
  setUi({ color: c });
  redibujar();
}

function marcar(i, valor) {
  const avance = avanceDe(taller.lamina);
  avance.f = avance.f.slice(0, i) + valor + avance.f.slice(i + 1);
  avance.open = avance.f.includes('1') ? 1 : 0;
}

/* ---------- gesto de pintar ---------- */
export function empezarTrazo() {
  trazo = [];
}
export function cerrarTrazo() {
  if (trazo?.length) taller.historial.push(trazo);
  trazo = null;
  setUi({ puedeDeshacer: taller.historial.length > 0 });
}
export const hayTrazo = () => !!trazo;

/** Pinta la zona bajo un punto de la pantalla. `toque`: avisa si la zona es de otro color. */
export function pintarEn(px, py, toque) {
  const { lamina, color } = taller;
  const [x, y] = aDibujo(px, py);
  if (x < 0 || y < 0 || x > AREA.w || y > AREA.h) return;
  const i = lamina.regions.findIndex(
    ({ b, p }) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && sonda.isPointInPath(p, x, y, 'evenodd'),
  );
  const avance = avanceDe(lamina);
  if (i < 0 || avance.f[i] === '1' || avance.done) return;
  const zona = lamina.regions[i];
  if (zona.c === color) return rellenar([i], x, y);
  if (toque) {
    efectos.no();
    avisarTexto(`Esa zona es el ${zona.c + 1}, ${lamina.pal[zona.c][0].toLowerCase()}`);
  }
}

function rellenar(zonas, x, y) {
  const ahora = performance.now();
  zonas.forEach((i, n) => {
    marcar(i, '1');
    const zona = taller.lamina.regions[i];
    taller.rellenos.set(i, { t: ahora + n * 28, x: x ?? zona.x, y: y ?? zona.y });
  });
  if (trazo) trazo.push(...zonas);
  else taller.historial.push(zonas);
  setUi({ puedeDeshacer: true });
  efectos.pop(taller.color);
  trasPintar();
}

function trasPintar() {
  const { lamina, color } = taller;
  guardar();
  redibujar();
  if (fraccion(lamina) >= 1) return terminarLamina();
  mostrarDato();
  if (color < 0 || faltan(lamina, color)) return;
  efectos.done();
  const quedan = lamina.pal.map((_, c) => c).filter((c) => faltan(lamina, c));
  const sigue = quedan.find((c) => c > color) ?? quedan[0];
  avisarTexto(
    `${lamina.pal[color][0]} completo. Sigue el ${sigue + 1}, ${lamina.pal[sigue][0].toLowerCase()}`,
  );
  cerrarTrazo();
  setTimeout(() => leer().modo === 'color' && elegirColor(sigue), MENOS_MOVIMIENTO ? 0 : 260);
}

/* ---------- herramientas ---------- */
export function deshacer() {
  const zonas = taller.historial.pop();
  if (!zonas) return;
  for (const i of zonas) {
    marcar(i, '0');
    taller.rellenos.delete(i);
  }
  setUi({ puedeDeshacer: taller.historial.length > 0 });
  guardar();
  elegirColor(taller.lamina.regions[zonas[0]].c);
}

export function llenarColor() {
  const zonas = pendientes();
  if (zonas.length) rellenar(zonas);
}

/** Acerca la vista a la zona más pequeña que falta: es la más difícil de encontrar. */
export function darPista() {
  const zonas = pendientes().map((i) => taller.lamina.regions[i]);
  if (!zonas.length) return;
  const zona = zonas.reduce((a, b) => (b.r < a.r ? b : a));
  const r = zonaColorear();
  const base = vistaCompleta().s;
  const s = clamp(26 / zona.r, base * 1.6, base * 5);
  acercarA({ s, x: r.x + r.w / 2 - (zona.x + AREA.x) * s, y: r.y + r.h / 2 - (zona.y + AREA.y) * s });
  taller.anillo = { x: zona.x, y: zona.y, r: zona.r * 1.7 + 8, t: performance.now() + 350 };
}

/* ---------- curiosidades: una por cada cuarto de lámina ---------- */
function mostrarDato() {
  const avance = avanceDe(taller.lamina);
  const cuarto = Math.floor(fraccion(taller.lamina) * 4);
  if (cuarto <= (avance.q || 0) || cuarto > 3) return;
  avance.q = cuarto;
  setUi({ dato: { texto: curiosidades(taller.lamina)[cuarto], visible: true } });
  clearTimeout(relojDato);
  relojDato = setTimeout(ocultarDato, 11000);
}
export const ocultarDato = () => setUi({ dato: { ...leer().dato, visible: false } });

/* ---------- cronómetro ----------
   Solo cuenta con la lámina abierta, la pestaña a la vista y manos a la obra: se detiene tras un minuto quieto. */
const QUIETO = 60000;
let ultimoTic = 0;
let ultimoGesto = 0;
export const huboGesto = () => {
  ultimoGesto = Date.now();
};

export function iniciarCronometro() {
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel'])
    addEventListener(e, huboGesto, { passive: true, capture: true });
  setInterval(() => {
    const ahora = Date.now();
    const pasado = Math.min(1500, ahora - ultimoTic);
    ultimoTic = ahora;
    const { modo, ocupado } = leer();
    if (modo !== 'color' || ocupado || !taller.lamina || document.hidden || ahora - ultimoGesto > QUIETO)
      return;
    const avance = avanceDe(taller.lamina);
    if (avance.done) return;
    avance.t = (avance.t || 0) + pasado;
    avisar();
  }, 500);
}
