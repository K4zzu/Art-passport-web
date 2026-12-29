/** Compartir el avance por QR o enlace, y mirar el pasaporte de otra persona. */
import { abrir } from '@/compartir/codigo.js';
import {
  avanceDe,
  conFirmaEnQR,
  conNombreEnQR,
  esVisita,
  guardar,
  partida,
  terminarVisita,
  visitar,
} from '@/nucleo/partida.js';
import { avisar, leer, setUi } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { mundo } from '@/motor/libro/mundo.js';
import { pintarTapas, prepararHojas, texturas } from '@/motor/libro/texturas.js';
import { cerrarLibro, datosAlDia, mostrar } from './navegacion.js';
import { cargarRetratos } from './titular.js';

/** Si el enlace trae un pasaporte válido, lo pone en pantalla. */
export function leerEnlace() {
  const otra = abrir(location.hash);
  if (!otra) return false;
  visitar(otra);
  return true;
}

/** Rehace todo lo pintado con los datos de la partida actual. */
async function repintarTodo() {
  LAMINAS.forEach(avanceDe);
  await cargarRetratos();
  for (const p in texturas) {
    texturas[p].t.dispose();
    delete texturas[p];
    mundo.pm[p].map = mundo.blank;
    mundo.pm[p].needsUpdate = true;
  }
  pintarTapas();
  prepararHojas(leer().pagina);
  avisar();
  mostrar('portada');
}

export async function volverAlMio() {
  if (!esVisita() || leer().ocupado) return;
  history.replaceState(null, '', location.pathname + location.search);
  if (leer().modo === 'libro') await cerrarLibro();
  terminarVisita();
  await repintarTodo();
}

/** Alguien abrió otro enlace con la página ya cargada. */
export async function alCambiarEnlace() {
  if (!abrir(location.hash)) return;
  const { modo, ocupado } = leer();
  if (ocupado || !['portada', 'libro'].includes(modo)) {
    // en medio de una lámina o del formulario: se guarda y se abre el enlace desde cero
    guardar();
    location.reload();
    return;
  }
  if (modo === 'libro') await cerrarLibro();
  if (leerEnlace()) await repintarTodo();
}

export function abrirCompartir() {
  if (!partida.who.fecha && !esVisita()) {
    partida.who.fecha = Date.now();
    guardar();
  }
  setUi({ dialogo: 'comparte' });
}

export function alternarNombre() {
  partida.qn = !conNombreEnQR();
  guardar();
  datosAlDia();
}

export function alternarFirma() {
  partida.qf = !conFirmaEnQR();
  guardar();
  datosAlDia();
}
