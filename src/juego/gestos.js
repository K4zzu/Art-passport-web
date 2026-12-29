/** Dedos, ratón y teclado: hojear el libro en 3D y pintar, mover o acercar la lámina. */
import { clamp, curvas, lerp, ULTIMA } from '@/nucleo/util.js';
import { esVisita } from '@/nucleo/partida.js';
import { esVertical } from '@/nucleo/pantalla.js';
import { refs } from '@/nucleo/refs.js';
import { leer, setUi } from '@/nucleo/tienda.js';
import { efectos } from '@/motor/audio/efectos.js';
import { musica } from '@/motor/audio/musica.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { animar } from '@/motor/libro/animacion.js';
import { aMesa } from '@/motor/libro/camara.js';
import { acomodarHojas } from '@/motor/libro/escena.js';
import { mundo, NUM_HOJAS } from '@/motor/libro/mundo.js';
import { prepararHojas } from '@/motor/libro/texturas.js';
import { hayInclinacion } from './inclinacion.js';
import { abrirLamina, salirDeLamina } from './lamina.js';
import {
  abrirLibro,
  avanzar,
  cerrarLibro,
  editarDatos,
  irA,
  pliegoDe,
  primeraParada,
  ultimaParada,
} from './navegacion.js';
import { acercarEn, acotar, redibujar, taller } from './hoja2d.js';
import { cerrarTrazo, deshacer, elegirColor, empezarTrazo, hayTrazo, pintarEn } from './pintar.js';

const enColor = () => leer().modo === 'color';

/* ==================== lámina ==================== */
const ESPERA_TOQUE = 70; // ms que se espera por un segundo dedo antes de pintar
const dedos = new Map();
let pellizco = null;
let ultimo = null;
let toque = null; // toque pendiente de pintar
let moviendo = false;
let espacio = false;

const medirPellizco = () => {
  const [a, b] = [...dedos.values()];
  return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
};
const cancelarToque = () => {
  clearTimeout(toque);
  toque = null;
};

export function soltarGestos() {
  dedos.clear();
  cancelarToque();
  pellizco = ultimo = null;
}

function bajarEnLamina(e) {
  if (!enColor()) return;
  refs.hoja.setPointerCapture(e.pointerId);
  const punto = [e.clientX, e.clientY];
  dedos.set(e.pointerId, punto);
  if (dedos.size === 2) {
    cancelarToque();
    cerrarTrazo();
    ultimo = null;
    pellizco = medirPellizco();
  }
  if (dedos.size > 1) return;
  moviendo = e.button === 1 || e.button === 2 || espacio || taller.color < 0;
  ultimo = punto;
  empezarTrazo();
  if (moviendo) return;
  if (e.pointerType !== 'touch') return pintarEn(...punto, true);
  toque = setTimeout(() => {
    toque = null;
    if (enColor()) pintarEn(...punto, true);
  }, ESPERA_TOQUE);
}

function moverEnLamina(e) {
  if (!enColor() || !dedos.has(e.pointerId)) return;
  const punto = [e.clientX, e.clientY];
  dedos.set(e.pointerId, punto);
  if (dedos.size === 2 && pellizco) {
    const ahora = medirPellizco();
    taller.vista.x += ahora.x - pellizco.x;
    taller.vista.y += ahora.y - pellizco.y;
    acercarEn(ahora.x, ahora.y, ahora.d / Math.max(1, pellizco.d));
    pellizco = ahora;
    return;
  }
  if (!ultimo) return;
  const dx = punto[0] - ultimo[0];
  const dy = punto[1] - ultimo[1];
  if (moviendo) {
    const { s, x, y } = taller.vista;
    taller.vista = acotar({ s, x: x + dx, y: y + dy });
    redibujar();
  } else {
    // se pinta todo el recorrido, no solo donde cayó el evento
    const pasos = Math.ceil(Math.hypot(dx, dy) / 5);
    if (toque && pasos < 2) return;
    const [x0, y0] = ultimo;
    if (toque) {
      cancelarToque();
      pintarEn(x0, y0, false);
    }
    for (let i = 1; i <= pasos && hayTrazo(); i++)
      pintarEn(x0 + (dx * i) / pasos, y0 + (dy * i) / pasos, false);
  }
  if (ultimo) ultimo = punto;
}

function soltarEnLamina(e) {
  dedos.delete(e.pointerId);
  if (toque && ultimo) {
    cancelarToque();
    if (e.type === 'pointerup' && enColor()) pintarEn(...ultimo, true);
  }
  if (dedos.size < 2) pellizco = null;
  if (!dedos.size) {
    cerrarTrazo();
    ultimo = null;
  }
}

/* ==================== libro ==================== */
let arrastre = null;
let resaltada = null;

/** Levanta un poco la hoja que se pasaría al hacer clic. */
function resaltar(hoja) {
  if (resaltada === hoja) return;
  const anterior = resaltada;
  resaltada = hoja;
  for (const [h, hasta] of [
    [anterior, 0],
    [hoja, 0.16],
  ]) {
    if (!h) continue;
    const desde = h.lift;
    animar(
      260,
      (t) => {
        h.lift = lerp(desde, hasta, t);
        acomodarHojas();
      },
      curvas.o,
    );
  }
}

function bajarEnLibro(e) {
  const { ocupado, modo, listo } = leer();
  if (ocupado) return;
  const [x, z] = aMesa(e.clientX, e.clientY);
  if (modo === 'portada') {
    if (x > -0.05 && x < 1.1 && Math.abs(z) < 0.78 && listo) entrarAlPasaporte();
    return;
  }
  if (modo !== 'libro') return;
  refs.gl.setPointerCapture(e.pointerId);
  arrastre = {
    x0: e.clientX,
    y0: e.clientY,
    mesaX: x,
    mesaZ: z,
    hoja: null,
    dir: 0,
    v: 0,
    ultimoX: e.clientX,
  };
}

function moverEnLibro(e) {
  if (e.pointerType === 'mouse' || !hayInclinacion()) {
    mundo.tx = (e.clientX / innerWidth) * 2 - 1;
    mundo.ty = (e.clientY / innerHeight) * 2 - 1;
  }
  const { modo, ocupado, pagina } = leer();
  if (!arrastre) {
    if (e.pointerType !== 'mouse') return;
    if (modo !== 'libro' || ocupado) {
      refs.gl.style.cursor = '';
      return;
    }
    const [x, z] = aMesa(e.clientX, e.clientY);
    const n = pliegoDe(pagina);
    const dentro = Math.abs(z) < 0.75;
    if (dentro && x > 0.82 && x < 1.06) resaltar(mundo.leaf[n] ?? null);
    else if (dentro && x < -0.82 && x > -1.06 && n > 1) resaltar(mundo.leaf[n - 1]);
    else resaltar(null);
    refs.gl.style.cursor = dentro && Math.abs(x) < 1.05 ? 'pointer' : '';
    return;
  }
  const d = arrastre;
  const dx = e.clientX - d.x0;
  d.v = e.clientX - d.ultimoX;
  d.ultimoX = e.clientX;
  if (esVertical()) return;
  if (!d.hoja && Math.abs(dx) > 9 && Math.abs(d.mesaZ) < 0.8) {
    const n = pliegoDe(pagina);
    if (dx < 0 && d.mesaX > 0 && n <= NUM_HOJAS) [d.hoja, d.dir] = [mundo.leaf[n], 1];
    else if (dx > 0 && d.mesaX < 0 && n > 1) [d.hoja, d.dir] = [mundo.leaf[n - 1], -1];
    if (d.hoja) {
      resaltar(null);
      efectos.flip();
      setUi({ accesos: { L: null, R: null } });
      prepararHojas(clamp(pagina + d.dir * 2, 1, ULTIMA));
    }
  }
  if (d.hoja) {
    // la hoja sigue al dedo: el ángulo sale de dónde está sobre la mesa
    const [x] = aMesa(e.clientX, e.clientY);
    const t = Math.acos(clamp(x / Math.max(0.35, Math.abs(d.mesaX)), -1, 1)) / Math.PI;
    d.hoja.t += (t - d.hoja.t) * 0.55;
    acomodarHojas();
  }
}

function soltarEnLibro(e) {
  const d = arrastre;
  arrastre = null;
  const { modo, ocupado, pagina } = leer();
  if (!d || modo !== 'libro' || ocupado) return;
  if (d.hoja) {
    const pasa = d.dir > 0 ? d.hoja.t > 0.45 || d.v < -6 : !(d.hoja.t < 0.55 || d.v > 6);
    const n = pliegoDe(pagina);
    const k = d.dir > 0 ? (pasa ? n + 1 : n) : pasa ? n : n - 1;
    if (k === 0) return cerrarLibro();
    return irA(k === 1 ? 1 : k === NUM_HOJAS + 1 ? ULTIMA : (k - 1) * 2, 650);
  }
  if (e.type === 'pointercancel') return;
  const dx = e.clientX - d.x0;
  if (Math.abs(dx) > 45) return avanzar(dx < 0 ? 1 : -1);
  const fuera = Math.abs(d.mesaZ) > 0.74 || Math.abs(d.mesaX) > 1.05;
  if (fuera || Math.hypot(dx, e.clientY - d.y0) > 10) return;
  if (Math.abs(d.mesaX) > 0.88 && !esVertical()) return avanzar(d.mesaX > 0 ? 1 : -1);
  const p = esVertical() ? pagina : Math.floor(pagina / 2) * 2 + (d.mesaX > 0 ? 1 : 0);
  if (p === 1) {
    if (!esVisita()) editarDatos();
  } else if (LAMINAS[p - 2]) {
    resaltar(null);
    abrirLamina(p);
  }
}

/** Abre el libro y arranca la música: los navegadores solo dejan sonar algo después de un toque. */
export function entrarAlPasaporte() {
  musica.iniciar();
  return abrirLibro();
}

/* ==================== teclado ==================== */
function tecla(e) {
  const { modo, audio, dialogo, color } = leer();
  if (dialogo) return; // el <dialog> nativo maneja Escape y el foco
  if (e.key === 'Escape') {
    if (audio) setUi({ audio: false });
    else if (modo === 'color') salirDeLamina();
    return;
  }
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (modo === 'libro') {
    const { pagina } = leer();
    if (e.key === 'ArrowRight' && pagina < ultimaParada()) avanzar(1);
    if (e.key === 'ArrowLeft' && pagina > primeraParada()) avanzar(-1);
  }
  if (modo === 'color') {
    if (e.key === ' ' && e.target === document.body) {
      espacio = true;
      e.preventDefault();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      deshacer();
    } else if (color >= 0 && /^[1-9]$/.test(e.key) && taller.lamina.pal[e.key - 1]) elegirColor(e.key - 1);
  }
}

export function conectarGestos() {
  const { hoja, gl } = refs;
  const oir = (nodo, eventos) => {
    for (const [tipo, f] of Object.entries(eventos)) nodo.addEventListener(tipo, f);
  };
  oir(hoja, {
    pointerdown: bajarEnLamina,
    pointermove: moverEnLamina,
    pointerup: soltarEnLamina,
    pointercancel: soltarEnLamina,
    contextmenu: (e) => e.preventDefault(),
  });
  hoja.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (enColor()) acercarEn(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)));
    },
    { passive: false },
  );
  oir(gl, {
    pointerdown: bajarEnLibro,
    pointermove: moverEnLibro,
    pointerup: soltarEnLibro,
    pointercancel: soltarEnLibro,
  });
  addEventListener('keydown', tecla);
  addEventListener('keyup', (e) => {
    if (e.key === ' ') espacio = false;
  });
  // Safari de iOS: el pellizco es de la lámina, no de la página
  document.addEventListener('gesturestart', (e) => e.preventDefault());
}
