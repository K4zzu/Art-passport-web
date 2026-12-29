/** Abrir, hojear y cerrar el pasaporte: encuadres de cámara y botones anclados a las hojas. */
import { CAJA_QR, cifrar } from '@/compartir/codigo.js';
import { ladoDe, clamp, HOJA, ULTIMA } from '@/nucleo/util.js';
import { avanceDe, esVisita, fraccion, partida, porcentaje } from '@/nucleo/partida.js';
import { esVertical, util } from '@/nucleo/pantalla.js';
import { refs } from '@/nucleo/refs.js';
import { leer, setUi } from '@/nucleo/tienda.js';
import { cajaVineta } from '@/motor/laminas/hojas.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { aPantalla, encuadrar, moverCamara } from '@/motor/libro/camara.js';
import { pasarHojas } from '@/motor/libro/escena.js';
import { ALTO_HOJA, mundo, NUM_HOJAS } from '@/motor/libro/mundo.js';
import { pintarHoja, pintarTapas, prepararHojas, texturas } from '@/motor/libro/texturas.js';

/** Página izquierda del pliego donde está `p`. */
const izquierdaDe = (p) => Math.floor(p / 2) * 2;
/** Cuántas hojas hay pasadas (tapa incluida) cuando se ve la página `p`. */
export const pliegoDe = (p) => (p <= 1 ? 1 : p >= ULTIMA ? NUM_HOJAS + 1 : Math.floor(p / 2) + 1);

/* En vertical se ve una sola cara, así que las solapas de las tapas son paradas propias.
   En horizontal ya se ven junto a la primera y la última hoja. */
export const primeraParada = () => (esVertical() ? 0 : 1);
export const ultimaParada = () => (esVertical() ? ULTIMA + 1 : ULTIMA);
export const paradaCerca = (p) => clamp(p, primeraParada(), ultimaParada());

/** Encuadre de cámara que corresponde a un modo. */
export function encuadreDe(modo) {
  const { x, y, w, h } = util();
  const v = esVertical();
  if (modo === 'portada')
    return v
      ? encuadrar(
          { x: x + w * 0.1, y: y + h * 0.27, w: w * 0.8, h: Math.min(h * 0.56, h * 0.73 - 160) },
          0.51,
          0,
          1.25,
          1.62,
          0.42,
          -0.2,
        )
      : encuadrar(
          { x: x + w * 0.46, y: y + h * 0.05, w: w * 0.5, h: h * 0.9 },
          0.51,
          0,
          1.3,
          1.66,
          0.52,
          -0.3,
        );
  if (modo === 'datos')
    return v
      ? encuadrar({ x: x + 10, y: y + 8, w: w - 20, h: h * 0.44 - 10 }, 0.5, -0.06, 1.02, 1.3, 0.1)
      : encuadrar(
          { x: x + 12, y: y + 16, w: w - Math.min(370, w * 0.42) - w * 0.03 - 36, h: h - 32 },
          0.5,
          0,
          1.1,
          1.5,
          0.16,
        );
  if (v) {
    const centro = leer().pagina % 2 ? 0.5 : -0.5;
    return encuadrar({ x: x + 8, y: y + 70, w: w - 16, h: h - 150 }, centro, 0, 1.06, 1.5, 0.12);
  }
  // celular acostado: el libro usa todo el alto y los botones se van a los lados (ver libro.css)
  if (h < 500) return encuadrar({ x: x + 60, y: y + 8, w: w - 120, h: h - 16 }, 0, 0, 2.12, 1.5, 0.12);
  return encuadrar({ x: x + 14, y: y + 62, w: w - 28, h: h - 140 }, 0, 0, 2.12, 1.5, 0.3);
}

/** Muestra la capa de botones de un modo. */
export function mostrar(modo) {
  setUi({ modo, vista: modo, audio: false });
  calcularAccesos();
}

/* ---------- botones anclados a las viñetas ---------- */
export function calcularAccesos() {
  const { modo, ocupado, pagina } = leer();
  const acceso = (resto) => {
    const p = esVertical() ? (pagina % 2 === resto ? pagina : 0) : izquierdaDe(pagina) + resto;
    const lamina = LAMINAS[p - 2];
    if (modo !== 'libro' || ocupado || !lamina) return null;
    const { done, open } = avanceDe(lamina);
    const q = fraccion(lamina);
    return {
      pagina: p,
      especie: lamina.key,
      nombre: lamina.name,
      visible: !esVisita() || !!done,
      texto: done ? 'Ver lámina' : open && q > 0 ? `Seguir, ${porcentaje(q)} %` : 'Colorear',
    };
  };
  setUi({ accesos: { L: acceso(0), R: acceso(1) } });
  mundo.dirty = true; // con animaciones reducidas no habría otro fotograma que los colocara
}

/** Coloca los botones sobre el libro. Corre en cada fotograma, así que escribe directo en el DOM. */
export function colocarAccesos() {
  const { modo, ocupado, pagina, accesos } = leer();
  if (modo !== 'libro') return;
  if (pagina === 1 && !ocupado && refs.hotQ) {
    const punto = (x, y) => aPantalla(x / HOJA.w, 0.05, (y / HOJA.h - 0.5) * ALTO_HOJA);
    const [a, b] = punto(CAJA_QR.x, CAJA_QR.y);
    const [c, d] = punto(CAJA_QR.x + CAJA_QR.w, CAJA_QR.y + CAJA_QR.w);
    Object.assign(refs.hotQ.style, {
      transform: `translate(${a - 6}px,${b - 6}px)`,
      width: `${c - a + 12}px`,
      height: `${d - b + 12}px`,
    });
  }
  const { x: x0, w: ancho } = util();
  for (const lado of ['L', 'R']) {
    const boton = refs[`hot${lado}`];
    const info = refs[`inf${lado}`];
    if (!accesos[lado] || !boton) continue;
    const lamina = LAMINAS[accesos[lado].pagina - 2];
    const izq = ladoDe(lamina.pg) === 'L';
    const vineta = cajaVineta(lamina);
    let u = 0.5;
    let v = 0.505;
    if (!avanceDe(lamina).open) {
      u = (izq ? vineta.x + vineta.w + 150 : vineta.x - 150) / HOJA.w;
      v = 1428 / HOJA.h;
    }
    const [x, y] = aPantalla(u - (izq ? 1 : 0), 0.05, (v - 0.5) * ALTO_HOJA);
    const w = boton.offsetWidth;
    const arriba = y - boton.offsetHeight / 2;
    const izquierda = clamp(x - w / 2, x0 + 6 + (izq ? 0 : 52), x0 + ancho - w - 6 - (izq ? 52 : 0));
    boton.style.transform = `translate(${izquierda}px,${arriba}px)`;
    info.style.transform = `translate(${izq ? izquierda + w + 8 : izquierda - 52}px,${arriba}px)`;
  }
}

/* ---------- moverse por el libro ---------- */
let datosPintados = '';
/** La hoja de datos lleva un QR con el avance: se repinta solo si cambió. */
export function datosAlDia(forzar = false) {
  const v = cifrar(partida);
  if (texturas[1] && (forzar || v !== datosPintados)) pintarHoja(1);
  datosPintados = v;
}

export async function irA(p, ms = 1000) {
  if (leer().ocupado) return;
  p = paradaCerca(p);
  setUi({ ocupado: true, pagina: p });
  if (p < 4) datosAlDia();
  prepararHojas(p);
  mostrar('libro');
  await Promise.all([pasarHojas(pliegoDe(p)), moverCamara(encuadreDe('libro'), ms)]);
  setUi({ ocupado: false });
  prepararHojas(p);
  calcularAccesos();
}

/** Pasa a la hoja (en vertical) o al pliego (en horizontal) siguiente o anterior. */
export function avanzar(d) {
  const { pagina } = leer();
  if (esVertical()) return irA(pagina + d);
  const a = pagina <= 1 ? 1 : pagina >= ULTIMA ? ULTIMA : izquierdaDe(pagina);
  if (d > 0) return irA(a === 1 ? 2 : a + 2);
  return irA(a === 2 ? 1 : a - 2);
}

export async function abrirLibro() {
  if (leer().ocupado) return;
  const destino = !partida.who.nombre && !esVisita() ? 'datos' : 'libro';
  setUi({ ocupado: true, pagina: 1 });
  mostrar('abriendo');
  prepararHojas(1);
  datosAlDia(); // el QR de la hoja pudo quedar viejo si se coloreó antes de cerrar
  await Promise.all([pasarHojas(1), moverCamara(encuadreDe(destino), 1500)]);
  setUi({ ocupado: false });
  mostrar(destino);
}

export async function cerrarLibro() {
  if (leer().ocupado) return;
  setUi({ ocupado: true, modo: 'portada', vista: '' });
  pintarTapas();
  await Promise.all([pasarHojas(0), moverCamara(encuadreDe('portada'), 1500)]);
  setUi({ ocupado: false });
  mostrar('portada');
}

export async function editarDatos() {
  if (leer().ocupado || esVisita()) return;
  if (leer().pagina !== 1) await irA(1);
  mostrar('datos');
  moverCamara(encuadreDe('datos'), 700);
}
