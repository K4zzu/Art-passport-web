/**
 * Inclinar el celular mueve la escena como lo hace el ratón en el computador.
 * La postura en que la persona lo sostiene cuenta como centro, y se reajusta poco a poco si cambia.
 */
import { clamp, MENOS_MOVIMIENTO } from '@/nucleo/util.js';
import { mundo } from '@/motor/libro/mundo.js';

const RAD = Math.PI / 180;
const RECORRIDO = 16 * RAD; // inclinación que equivale a llevar el ratón al borde
const REAJUSTE = 0.008;
const RUIDO = 0.012; // temblor del sensor que no vale la pena dibujar

let centro = null;
let angulo = 0;
let activa = false;
export const hayInclinacion = () => activa;

/** Inclinación lateral y frontal respecto a la pantalla, en radianes, según hacia dónde cae la gravedad. */
export function posturaDe(beta, gamma, giro) {
  const b = beta * RAD;
  const g = gamma * RAD;
  const x = Math.cos(b) * Math.sin(g);
  const y = -Math.sin(b);
  const z = -Math.cos(b) * Math.cos(g);
  // de los ejes del aparato a los de la pantalla, que puede estar girada
  const a = giro * RAD;
  const px = x * Math.cos(a) - y * Math.sin(a);
  const py = x * Math.sin(a) + y * Math.cos(a);
  return { lado: Math.asin(clamp(px, -1, 1)), frente: Math.atan2(-py, -z) };
}

const vuelta = (r) => Math.atan2(Math.sin(r), Math.cos(r));

function alInclinar({ beta, gamma }) {
  if (beta === null || gamma === null) return; // el computador avisa sin tener sensor
  activa = true;
  const giro = screen.orientation?.angle ?? window.orientation ?? 0;
  const ahora = posturaDe(beta, gamma, giro);
  if (!centro || giro !== angulo) centro = ahora;
  angulo = giro;
  const lado = ahora.lado - centro.lado;
  const frente = vuelta(ahora.frente - centro.frente);
  centro = { lado: centro.lado + lado * REAJUSTE, frente: centro.frente + frente * REAJUSTE };
  const tx = clamp(lado / RECORRIDO, -1, 1);
  const ty = clamp(frente / RECORRIDO, -1, 1);
  if (Math.abs(tx - mundo.tx) + Math.abs(ty - mundo.ty) < RUIDO) return;
  mundo.tx = tx;
  mundo.ty = ty;
}

const escuchar = () => addEventListener('deviceorientation', alInclinar);

export function conectarInclinacion() {
  if (MENOS_MOVIMIENTO || !('DeviceOrientationEvent' in window)) return;
  const { requestPermission } = DeviceOrientationEvent;
  if (typeof requestPermission !== 'function') return escuchar();
  // iOS pide permiso, y solo deja preguntar durante un toque
  addEventListener(
    'click',
    () => {
      requestPermission.call(DeviceOrientationEvent).then(
        (r) => r === 'granted' && escuchar(),
        () => {},
      );
    },
    { once: true, capture: true },
  );
}
