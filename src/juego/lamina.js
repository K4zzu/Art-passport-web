/** Entrar a una lámina, salir de ella y sellarla: las transiciones entre el libro 3D y la hoja plana. */
import { ALTO_HOJA, mundo } from '@/motor/libro/mundo.js';
import { HOJA, MENOS_MOVIMIENTO, clamp, curvas, ladoDe, lerp, ULTIMA } from '@/nucleo/util.js';
import { avanceDe, esVisita, fraccion, guardar } from '@/nucleo/partida.js';
import { esVertical, util } from '@/nucleo/pantalla.js';
import { refs } from '@/nucleo/refs.js';
import { leer, setUi } from '@/nucleo/tienda.js';
import { efectos } from '@/motor/audio/efectos.js';
import { fotografiarFondo } from '@/motor/bosque.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { animar, esperar } from '@/motor/libro/animacion.js';
import { aplicarCamara, encuadrar, moverCamara } from '@/motor/libro/camara.js';
import { animarSello } from '@/motor/libro/sello.js';
import { pintarHoja, texturas } from '@/motor/libro/texturas.js';
import { iniciarVuelo, posarVuelo, terminarVuelo } from '@/motor/libro/vuelo.js';
import { calcularAccesos, encuadreDe, irA, mostrar } from './navegacion.js';
import { dibujarHoja, medirLienzo, mezclarVista, redibujar, taller, vistaCompleta } from './hoja2d.js';
import { avisarTexto, cerrarTrazo, elegirColor, faltan, huboGesto, ocultarDato } from './pintar.js';
import { soltarGestos } from './gestos.js';

const opacarVelo = (v) => (refs.velo.style.opacity = v);
const opacarHoja = (v) => (refs.hoja.style.opacity = v);
const verHoja = (si) => (refs.hoja.style.visibility = si ? 'visible' : 'hidden');

/** Encuadre 3D en el que la hoja del libro coincide, píxel a píxel, con la hoja plana. */
const encuadrePlano = (vista, lamina) =>
  encuadrar(
    { x: vista.x, y: vista.y, w: HOJA.w * vista.s, h: HOJA.h * vista.s },
    ladoDe(lamina.pg) === 'L' ? -0.5 : 0.5,
    0,
    1,
    ALTO_HOJA,
    0,
    0,
  );

const nivelarParalaje = (hasta, ms) => {
  const desde = mundo.par;
  return animar(ms, (t) => (mundo.par = lerp(desde, hasta, t)));
};

export function abrirFicha(clave) {
  setUi({ dialogo: 'ficha', especie: clave });
}

/* ---------- entrar ---------- */
export async function abrirLamina(pagina) {
  const L = LAMINAS[pagina - 2];
  if (!L || leer().ocupado) return;
  const avance = avanceDe(L);
  if (esVisita() && !avance.done) return abrirFicha(L.key);
  const nueva = !avance.open;

  Object.assign(taller, {
    lamina: L,
    color: -1,
    historial: [],
    anillo: null,
    transicion: null,
    vista: vistaCompleta(),
  });
  taller.rellenos.clear();
  setUi({ ocupado: true, pagina, lamina: L.key, color: -1, puedeDeshacer: false });
  mostrar('entrando');
  medirLienzo();
  if (nueva) avance.t = 0;
  avance.q = Math.floor(fraccion(L) * 4);
  huboGesto();
  nivelarParalaje(0, 600);
  opacarHoja(0);

  // un toque salta la animación
  let salto = false;
  const saltar = () => {
    salto = true;
    for (const a of mundo.anims) a.t0 = -1e9;
  };
  document.addEventListener('pointerdown', saltar, true);
  if (nueva) await entrarNueva(L, () => salto);
  else await entrarEmpezada(L);
  document.removeEventListener('pointerdown', saltar, true);

  opacarHoja(1);
  opacarVelo(1);
  mundo.hide = true;
  setUi({ ocupado: false });
  mostrar('color');
  const primero = L.pal.findIndex((_, c) => faltan(L, c) > 0);
  elegirColor(avance.done ? -1 : Math.max(0, primero));
  if (avance.done) avisarTexto('Lámina completa. Descárgala o vuelve al pasaporte.');
  else if (nueva)
    avisarTexto(
      matchMedia('(pointer:coarse)').matches
        ? 'Pinta con un dedo. Pellizca con dos para acercar.'
        : 'Escoge un número y pinta sus zonas. Puedes arrastrar. La rueda acerca.',
    );
}

/** La viñeta se despega, crece hasta llenar la hoja, toma color y el color se retira dejando los números. */
async function entrarNueva(L, saltada) {
  iniciarVuelo(L);
  posarVuelo(L, 0);
  await esperar(30);
  efectos.flip();
  setTimeout(() => saltada() || efectos.pen(), MENOS_MOVIMIENTO ? 0 : 900);
  await Promise.all([
    moverCamara(encuadrePlano(taller.vista, L), 1900),
    animar(2300, (t) => posarVuelo(L, t), curvas.l),
  ]);
  efectos.done();
  taller.transicion = { col: 1, drain: 0, bg: 0 };
  verHoja(true);
  dibujarHoja(performance.now());
  await animar(220, opacarHoja, curvas.l);
  fotografiarFondo();
  animar(800, opacarVelo, curvas.io);
  const llevar = (k, ms, curva) =>
    animar(
      ms,
      (t) => {
        if (!taller.transicion) return;
        taller.transicion[k] = t;
        redibujar();
      },
      curva,
    );
  llevar('bg', 600, curvas.io);
  await esperar(saltada() ? 1 : 520);
  efectos.pen();
  await llevar('drain', 1500, curvas.l);
  taller.transicion = null;
  terminarVuelo();
}

async function entrarEmpezada(L) {
  await moverCamara(encuadrePlano(taller.vista, L), 950);
  verHoja(true);
  dibujarHoja(performance.now());
  await animar(240, opacarHoja, curvas.l);
  fotografiarFondo();
  await animar(420, opacarVelo, curvas.io);
}

/* ---------- salir ---------- */
export async function salirDeLamina() {
  if (leer().ocupado || leer().modo !== 'color') return;
  const L = taller.lamina;
  const avance = avanceDe(L);
  const intacta = !avance.open;
  cerrarTrazo();
  soltarGestos();
  if (intacta) avance.t = 0;
  setUi({ ocupado: true, modo: 'saliendo', vista: 'saliendo', audio: false });
  ocultarDato();
  taller.color = -1;
  taller.anillo = null;

  const desde = taller.vista;
  const completa = vistaCompleta();
  if (
    Math.abs(desde.s - completa.s) > 0.001 ||
    Math.abs(desde.x - completa.x) + Math.abs(desde.y - completa.y) > 1
  )
    await animar(320, (t) => mezclarVista(desde, completa, t));
  mundo.C = { ...mundo.C, ...encuadrePlano(completa, L) };

  if (intacta) {
    // sin nada pintado: la lámina recupera el color, se despega y vuelve a ser el grabado de la esquina
    iniciarVuelo(L);
    posarVuelo(L, 1);
    mundo.hide = false;
    efectos.pen();
    await Promise.all([
      animar(620, (t) => opacarVelo(1 - t), curvas.io),
      animar(
        620,
        (t) => {
          taller.transicion = { col: 1, drain: 1 - t, bg: 1 - t };
          redibujar();
        },
        curvas.l,
      ),
    ]);
  } else {
    pintarHoja(L.pg);
    mundo.hide = false;
    mundo.dirty = true;
    await esperar(50);
    await animar(380, (t) => opacarVelo(1 - t), curvas.io);
  }
  opacarVelo(0);
  await animar(200, (t) => opacarHoja(1 - t), curvas.l);
  verHoja(false);
  opacarHoja(1);
  taller.transicion = null;
  taller.lamina = null;
  setUi({ modo: 'libro' });
  nivelarParalaje(1, 900);
  if (intacta) {
    efectos.flip();
    await Promise.all([
      moverCamara(encuadreDe('libro'), 1500),
      animar(1600, (t) => posarVuelo(L, 1 - t), curvas.l),
    ]);
    pintarHoja(L.pg);
    terminarVuelo();
  } else await moverCamara(encuadreDe('libro'), 950);
  setUi({ ocupado: false });
  guardar();
  mostrar('libro');
}

/* ---------- terminar: vuelve al libro y recibe el sello ---------- */
export async function terminarLamina() {
  if (leer().ocupado) return;
  const L = taller.lamina;
  const avance = avanceDe(L);
  setUi({ ocupado: true, modo: 'fin' });
  cerrarTrazo();
  soltarGestos();
  ocultarDato();
  efectos.done();
  taller.color = -1;
  await esperar(430);
  setUi({ vista: '', audio: false });
  const desde = taller.vista;
  await animar(500, (t) => mezclarVista(desde, vistaCompleta(), t));

  avance.done = Date.now();
  setUi({ sellada: L.key }); // el resumen se monta oculto desde ya, para que luego entre con transición
  guardar();
  avance.hideStamp = 1; // el sello aparece cuando golpea, no antes
  pintarHoja(L.pg);
  await esperar(60);
  mundo.hide = false;
  mundo.C = { ...mundo.C, ...encuadrePlano(vistaCompleta(), L) };
  aplicarCamara();
  mundo.dirty = true;
  await animar(420, (t) => {
    opacarVelo(1 - t);
    opacarHoja(1 - clamp(t * 2 - 1));
  });
  verHoja(false);
  opacarHoja(1);
  taller.lamina = null;

  const izq = ladoDe(L.pg) === 'L';
  const { x, y, w, h } = util();
  const marco = esVertical()
    ? { x: x + 14, y: y + 40, w: w - 28, h: h * 0.52 }
    : { x: x + w * 0.18, y: y + 16, w: w * 0.64, h: h * 0.66 };
  moverCamara(encuadrar(marco, izq ? -0.5 : 0.5, 0.12, 1.15, 1.5, 0.62, izq ? 0.16 : -0.16), 1100);
  await esperar(560);
  await animarSello(L, () => {
    delete avance.hideStamp;
    guardar();
    pintarHoja(L.pg);
    if (texturas[ULTIMA]) pintarHoja(ULTIMA);
  });
  await esperar(250);
  nivelarParalaje(1, 700);
  setUi({ vista: 'fin', ocupado: false });
}

/** Desde el sello: a la siguiente hoja sin terminar o, si ya no quedan, a la colección de sellos. */
export function siguienteHoja() {
  const actual = LAMINAS.find((l) => l.key === leer().sellada).pg;
  const quedan = LAMINAS.filter((l) => !avanceDe(l).done).map((l) => l.pg);
  return irA(quedan.find((p) => p > actual) ?? quedan[0] ?? ULTIMA);
}

export function dejarSello() {
  mostrar('libro');
  moverCamara(encuadreDe('libro'), 900).then(calcularAccesos);
}
