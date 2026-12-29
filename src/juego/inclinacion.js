/**
 * Inclinar el celular mueve la escena como lo hace el ratón en el computador.
 * La postura en que la persona lo sostiene cuenta como centro.
 */
import { clamp, MENOS_MOVIMIENTO } from '@/nucleo/util.js';
import { guardar, partida } from '@/nucleo/partida.js';
import { leer, setUi } from '@/nucleo/tienda.js';
import { mundo } from '@/motor/libro/mundo.js';

const RAD = Math.PI / 180;
const RECORRIDO = 14 * RAD; // inclinación que equivale a llevar el ratón al borde
const RECENTRAR = 25000; // ms que tarda en acostumbrarse a una postura nueva
const RUIDO = 0.012; // temblor del sensor que no vale la pena dibujar
const SUAVIZADO = 0.15; // del acelerómetro, que también siente el pulso de la mano
const PACIENCIA = 6000; // ms sin lecturas para avisar que no hay sensor
const REINTENTO = 1200; // ms entre intentos de despertar el sensor

export const ES_TACTIL = navigator.maxTouchPoints > 0 && matchMedia('(pointer:coarse)').matches;
const pedirPermiso = globalThis.DeviceOrientationEvent?.requestPermission; // solo existe en iOS

/* ---------- geometría ---------- */
/** Hacia dónde cae la gravedad, en los ejes del aparato, según el giroscopio. */
export function gravedadDe(beta, gamma) {
  const b = beta * RAD;
  const g = gamma * RAD;
  return [Math.cos(b) * Math.sin(g), -Math.sin(b), -Math.cos(b) * Math.cos(g)];
}

/** Inclinación lateral y frontal respecto a la pantalla, que puede estar girada. En radianes. */
export function posturaDe([x, y, z], giro) {
  const a = giro * RAD;
  const px = x * Math.cos(a) - y * Math.sin(a);
  const py = x * Math.sin(a) + y * Math.cos(a);
  return { lado: Math.asin(clamp(px, -1, 1)), frente: Math.atan2(-py, -z) };
}

const vuelta = (r) => Math.atan2(Math.sin(r), Math.cos(r));

/**
 * Mueve el centro y devuelve cuánto se inclinó el celular desde él. Dentro del recorrido el centro casi no
 * cambia, para que una inclinación lenta también se note; al pasarse, el centro acompaña.
 */
export function medirEje(ahora, centro, ms) {
  const d = vuelta(ahora - centro);
  const sobra = d - clamp(d, -RECORRIDO, RECORRIDO);
  const nuevo = centro + sobra + (d - sobra) * Math.min(1, ms / RECENTRAR);
  return { centro: nuevo, valor: clamp(vuelta(ahora - nuevo) / RECORRIDO, -1, 1) };
}

/* ---------- lecturas ---------- */
let centro = null;
let angulo = 0;
let ultima = 0;
let conGiroscopio = false;
let suave = null;
let espera = 0;
let reintento = 0;

export const hayInclinacion = () => leer().inclinacion === 'activa';

function mover(gravedad) {
  if (leer().inclinacion !== 'activa') {
    clearTimeout(espera);
    clearInterval(reintento);
    setUi({ inclinacion: 'activa', pideToque: false });
  }
  const giro = screen.orientation?.angle ?? window.orientation ?? 0;
  const ahora = posturaDe(gravedad, giro);
  const t = performance.now();
  if (!centro || giro !== angulo) centro = ahora;
  const ms = Math.min(200, t - ultima);
  angulo = giro;
  ultima = t;
  const lado = medirEje(ahora.lado, centro.lado, ms);
  const frente = medirEje(ahora.frente, centro.frente, ms);
  centro = { lado: lado.centro, frente: frente.centro };
  if (Math.abs(lado.valor - mundo.tx) + Math.abs(frente.valor - mundo.ty) < RUIDO) return;
  mundo.tx = lado.valor;
  mundo.ty = frente.valor;
}

function alGirar({ beta, gamma }) {
  if (beta === null || gamma === null) return; // avisa sin tener sensor
  conGiroscopio = true;
  mover(gravedadDe(beta, gamma));
}

/* Respaldo para celulares sin giroscopio: el acelerómetro lo tienen todos */
function alAcelerar({ accelerationIncludingGravity: a }) {
  if (conGiroscopio || !a || a.x === null) return;
  const largo = Math.hypot(a.x, a.y, a.z);
  if (!largo) return;
  const g = [-a.x / largo, -a.y / largo, -a.z / largo];
  suave = suave ? suave.map((v, i) => v + (g[i] - v) * SUAVIZADO) : g;
  mover(suave);
}

/* Volver a suscribirse obliga al navegador a encender el sensor de nuevo: al cargar puede no estar listo. */
function suscribir() {
  removeEventListener('deviceorientation', alGirar);
  removeEventListener('devicemotion', alAcelerar);
  addEventListener('deviceorientation', alGirar);
  // en iOS el acelerómetro usa el signo contrario, pero allí siempre hay giroscopio
  if (!pedirPermiso) addEventListener('devicemotion', alAcelerar);
}

function escuchar() {
  callar();
  centro = suave = null;
  conGiroscopio = false;
  setUi({ inclinacion: 'esperando' });
  suscribir();
  reintento = setInterval(suscribir, REINTENTO);
  espera = setTimeout(() => setUi({ inclinacion: 'sin-sensor' }), PACIENCIA);
}

function callar() {
  clearTimeout(espera);
  clearInterval(reintento);
  removeEventListener('deviceorientation', alGirar);
  removeEventListener('devicemotion', alAcelerar);
  mundo.tx = mundo.ty = 0;
  setUi({ inclinacion: 'apagada' });
}

/* ---------- permiso ---------- */
let preguntando = false;
/** En iOS hay que preguntar durante un toque. Devuelve false si el navegador no dejó ni preguntar. */
async function activar() {
  if (!pedirPermiso) {
    escuchar();
    return true;
  }
  if (preguntando) return false;
  preguntando = true;
  try {
    const respuesta = await pedirPermiso.call(DeviceOrientationEvent);
    if (respuesta === 'granted') escuchar();
    else setUi({ inclinacion: 'negada' });
    return true;
  } catch {
    return false;
  } finally {
    preguntando = false;
  }
}

/** Encendida salvo que la persona la apague, o que el sistema pida menos animaciones y no la haya encendido. */
export const quiereInclinacion = () => partida.mov ?? !MENOS_MOVIMIENTO;

export function alternarInclinacion() {
  partida.mov = !quiereInclinacion();
  guardar();
  if (partida.mov) activar();
  else callar();
}

export async function conectarInclinacion() {
  if (!ES_TACTIL || !quiereInclinacion()) return;
  // si en iOS ya había permiso, esto arranca solo; si no, hay que esperar un toque
  const resuelto = await activar();
  const eventos = ['touchend', 'click'];
  let tocado = false;
  const alTocar = async () => {
    tocado = true;
    setUi({ pideToque: false });
    const falta = quiereInclinacion() && !['activa', 'negada'].includes(leer().inclinacion);
    if (!falta || (await activar())) for (const e of eventos) removeEventListener(e, alTocar, true);
  };
  for (const e of eventos) addEventListener(e, alTocar, true);
  setTimeout(
    () => {
      if (['apagada', 'esperando'].includes(leer().inclinacion) && quiereInclinacion() && !tocado)
        setUi({ pideToque: true });
    },
    resuelto ? REINTENTO * 2 : 0,
  );
}
