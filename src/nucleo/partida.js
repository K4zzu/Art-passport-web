/** La partida: datos del titular, avance de cada lámina y preferencias. Se guarda en localStorage. */
import { avisar } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';

const CLAVE = 'pasaporte-colorear-v2';

const NUEVA = {
  // pais: código ISO; nacimiento: AAAA-MM-DD; trazos: la firma como líneas, para el código QR
  who: { nombre: '', pais: '', nacimiento: '', fav: '', foto: '', firma: '', trazos: null, fecha: 0 },
  lv: {}, // por especie: { open, f: '0101…' (zonas pintadas), done: fecha del sello, t: ms coloreando }
  snd: true,
  mus: true,
  vol: 0.6,
  // mov: mover la escena al inclinar el celular. Sin valor, decide el sistema
};

/* La partida en pantalla es un objeto mutable: el motor la lee en cada fotograma. */
export let partida = structuredClone(NUEVA);
/* Mi pasaporte, apartado mientras miro el de otra persona. */
let propia = null;

/* Son de la persona que mira, no del pasaporte: acompañan al cambiar de uno a otro. */
const preferencias = () => ({ snd: partida.snd, mus: partida.mus, vol: partida.vol, mov: partida.mov });

export const esVisita = () => !!propia;

export function guardar() {
  if (propia) Object.assign(propia, preferencias());
  try {
    localStorage.setItem(CLAVE, JSON.stringify(propia || partida));
  } catch {
    /* sin espacio o en modo privado: se puede seguir jugando sin guardar */
  }
  avisar();
}

export function recuperar() {
  try {
    const previa = JSON.parse(localStorage.getItem(CLAVE));
    if (previa) partida = { ...partida, ...previa, who: { ...partida.who, ...previa.who } };
  } catch {
    /* datos dañados: se empieza de nuevo */
  }
}

/** Empieza a mirar el pasaporte de otra persona sin perder el mío. */
export function visitar(otra) {
  const mia = propia || partida;
  propia = mia;
  partida = { ...otra, ...preferencias(), qn: true, qf: true };
}

/** Vuelve a mi pasaporte. Las preferencias de sonido cambiadas durante la visita se conservan. */
export function terminarVisita() {
  partida = Object.assign(propia, preferencias());
  propia = null;
}

export function avanceDe(lamina) {
  let avance = partida.lv[lamina.key];
  if (!avance || (avance.f || '').length !== lamina.n) {
    const lista = avance?.done;
    avance = partida.lv[lamina.key] = {
      t: avance?.t || 0,
      open: lista ? 1 : 0,
      f: (lista ? '1' : '0').repeat(lamina.n),
      done: lista || 0,
    };
  }
  return avance;
}

export const fraccion = (lamina) => (avanceDe(lamina).f.split('1').length - 1) / lamina.n;
/** Porcentaje para mostrar: solo dice 100 cuando de verdad está completa. */
export const porcentaje = (p) => (p >= 1 ? 100 : Math.min(99, Math.floor(p * 100)));
export const selladas = () => LAMINAS.filter((l) => partida.lv[l.key]?.done).length;
export const conNombreEnQR = () => partida.qn !== false;
export const conFirmaEnQR = () => partida.qf !== false;
/** Láminas con algo pintado pero sin sello. */
export const empezadas = () => LAMINAS.filter((l) => !avanceDe(l).done && avanceDe(l).open).length;
