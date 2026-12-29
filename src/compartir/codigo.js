import qrcode from 'qrcode-generator';
import { escritor, lector } from '@/compartir/bits.js';
import { escribirTrazos, leerTrazos } from '@/compartir/trazos.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { clamp } from '@/nucleo/util.js';

/*
 * Compartir: el pasaporte viaja comprimido en el propio enlace (#p-…), así que no hace falta servidor ni cuenta.
 * Van la especie favorita, la fecha de expedición, los sellos y cada zona pintada; y, si la persona quiere,
 * su nombre y su firma. Nunca la foto, la fecha de nacimiento ni el país.
 */
const ENLACE = location.origin + location.pathname.replace(/index\.html$/, '');
const VERSION = 2;
const LAMINAS_V1 = 12; // las que tenía el pasaporte cuando se hicieron esos enlaces

/* Las letras nuevas van siempre al final: el orden es parte del formato. */
const LETRAS = " abcdefghijklmnopqrstuvwxyzáéíóúüñ-'.0123456789çãõâêôàèäö";
const MAX_NOMBRE = 34;
const ORIGEN = Date.UTC(2026, 0, 1) / 864e5; // día 0

const dia = (t) => {
  const d = new Date(t);
  return clamp(Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - ORIGEN), 0, 4095);
};
const fecha = (n, minuto = 720) => {
  const d = new Date((ORIGEN + n) * 864e5);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, minuto).getTime();
};

/* ---------- nombre ---------- */
const enTitulo = (s) => s.replace(/(^|[\s-])(\S)/g, (_, antes, letra) => antes + letra.toUpperCase());
/** Cambia por su letra base las que no están en LETRAS, y quita lo que no se pueda escribir. */
const escribible = (s) =>
  [...s.normalize('NFC').trim()]
    .map((c) => (LETRAS.includes(c.toLowerCase()) ? c : c.normalize('NFD')[0]))
    .filter((c) => LETRAS.includes(c.toLowerCase()))
    .slice(0, MAX_NOMBRE)
    .join('');

function escribirNombre(poner, nombre) {
  const n = escribible(nombre || '');
  const minusculas = n.toLowerCase();
  const comun = enTitulo(minusculas) === n;
  poner(n.length, 6);
  poner(comun ? 0 : 1, 1);
  [...n].forEach((c, i) => {
    poner(LETRAS.indexOf(minusculas[i]), 6);
    if (!comun) poner(c !== minusculas[i] ? 1 : 0, 1);
  });
}
function leerNombre(r) {
  const n = r(6);
  const conMayusculas = r(1);
  let s = '';
  for (let i = 0; i < n; i++) {
    const c = LETRAS[r(6)] ?? '';
    s += conMayusculas && r(1) ? c.toUpperCase() : c;
  }
  return conMayusculas ? s : enTitulo(s);
}

/* ---------- láminas ---------- */
const vacia = (L) => ({ open: 0, f: '0'.repeat(L.n), done: 0, t: 0 });
const zonasDe = (L, color) => L.regions.flatMap((zona, i) => (zona.c === color ? [i] : []));

/** Color por color: completo, sin empezar o zona a zona. Casi siempre se pinta un color a la vez, y así ocupa poco. */
function escribirZonas(poner, L, f) {
  L.pal.forEach((_, color) => {
    const zonas = zonasDe(L, color);
    const pintadas = zonas.filter((i) => f[i] === '1').length;
    poner(pintadas === zonas.length ? 1 : 0, 1);
    if (pintadas === zonas.length) return;
    poner(pintadas ? 1 : 0, 1);
    if (pintadas) for (const i of zonas) poner(f[i] === '1' ? 1 : 0, 1);
  });
}
function leerZonas(r, L) {
  const f = Array(L.n).fill('0');
  L.pal.forEach((_, color) => {
    const zonas = zonasDe(L, color);
    const completo = r(1);
    const empezado = completo || r(1);
    if (empezado) for (const i of zonas) f[i] = completo ? '1' : String(r(1));
  });
  return f.join('');
}

/** `dia0` recuerda el día del último sello: varias láminas selladas el mismo día no lo repiten. */
function escribirLamina(poner, L, avance, dia0) {
  poner(avance?.done ? 1 : 0, 1);
  if (avance?.done) {
    const d = new Date(avance.done);
    const hoy = dia(avance.done);
    const segundos = Math.round((avance.t || 0) / 1000);
    const largo = segundos >= 1024;
    poner(hoy === dia0 ? 1 : 0, 1);
    if (hoy !== dia0) poner(hoy, 12);
    poner(d.getHours() * 60 + d.getMinutes(), 11);
    poner(largo ? 1 : 0, 1);
    poner(segundos, largo ? 18 : 10);
    return hoy;
  }
  const empezada = avance?.f?.length === L.n && avance.f.includes('1');
  poner(empezada ? 1 : 0, 1);
  if (empezada) escribirZonas(poner, L, avance.f);
  return dia0;
}
function leerLamina(r, L, dia0) {
  if (r(1)) {
    const hoy = r(1) ? dia0 : r(12);
    const done = fecha(hoy, Math.min(1439, r(11)));
    return [{ open: 1, f: '1'.repeat(L.n), done, t: r(r(1) ? 18 : 10) * 1000 }, hoy];
  }
  return [r(1) ? { ...vacia(L), open: 1, f: leerZonas(r, L) } : vacia(L), dia0];
}

/** Los enlaces de la versión 1 solo traían el porcentaje: no se sabe qué zonas eran, pero la cifra sí coincide. */
function leerLaminaV1(r, L) {
  if (r(1)) {
    const done = fecha(r(12), Math.min(1439, r(11)));
    return { open: 1, f: '1'.repeat(L.n), done, t: r(1) ? r(10) * 6e4 : r(10) * 1e3 };
  }
  const n = Math.ceil((L.n * Math.min(99, r(7))) / 100);
  return { ...vacia(L), open: n ? 1 : 0, f: '1'.repeat(n).padEnd(L.n, '0') };
}
function leerNombreV1(r) {
  let s = '';
  for (let n = r(5); n--;) s += LETRAS[r(6)] ?? '';
  return enTitulo(s);
}

/* ---------- pasaporte completo ---------- */
/** Partida → texto. Respeta lo que la persona eligió mostrar (`qn`: nombre, `qf`: firma). */
export function cifrar({ who, lv, qn, qf }) {
  const { poner, texto } = escritor();
  poner(VERSION, 3);
  escribirNombre(poner, qn === false ? '' : who.nombre);
  poner(LAMINAS.findIndex((l) => l.key === who.fav) + 1, 6);
  poner(who.fecha ? dia(who.fecha) : 0, 12);
  poner(LAMINAS.length, 6);
  let dia0 = -1;
  for (const L of LAMINAS) dia0 = escribirLamina(poner, L, lv[L.key], dia0);
  const firma = qf === false ? null : who.trazos;
  poner(firma ? 1 : 0, 1);
  if (firma) escribirTrazos(poner, firma);
  return texto();
}

/** Texto → partida, o null si el enlace no trae un pasaporte o llegó dañado. */
export function abrir(hash) {
  const [, texto] = /^#?p-([0-9A-V]{12,2000})$/i.exec(hash || '') ?? [];
  const r = texto && lector(texto);
  if (!r) return null;
  try {
    const version = r(3);
    if (version !== 1 && version !== VERSION) return null;
    const vieja = version === 1;
    const nombre = vieja ? leerNombreV1(r) : leerNombre(r);
    const fav = LAMINAS[r(vieja ? 4 : 6) - 1]?.key ?? '';
    const expedido = r(12);
    const lv = {};
    const cuantas = vieja ? LAMINAS_V1 : r(6);
    if (cuantas > LAMINAS.length) return null; // viene de una versión más nueva que esta
    let dia0 = 0;
    for (const L of LAMINAS.slice(0, cuantas)) {
      if (vieja) lv[L.key] = leerLaminaV1(r, L);
      else [lv[L.key], dia0] = leerLamina(r, L, dia0);
    }
    const trazos = !vieja && r(1) ? leerTrazos(r) : null;
    const who = { nombre, fav, trazos, fecha: expedido ? fecha(expedido) : 0 };
    return { who: { pais: '', nacimiento: '', foto: '', firma: '', ...who }, lv };
  } catch {
    return null;
  }
}

export const enlaceDe = (partida) => `${ENLACE}#p-${cifrar(partida)}`;

/* ---------- QR ---------- */
let ultimo = { texto: '', matriz: null };
/** Cuadrícula del QR (true: oscuro) o null si no se pudo. El avance va en modo alfanumérico, que ocupa menos. */
export function matrizQR(partida) {
  const texto = cifrar(partida);
  if (texto === ultimo.texto) return ultimo.matriz;
  try {
    const q = qrcode(0, 'L');
    q.addData(`${ENLACE}#p-`, 'Byte');
    q.addData(texto, 'Alphanumeric');
    q.make();
    const lado = Array.from({ length: q.getModuleCount() }, (_, i) => i);
    ultimo = { texto, matriz: lado.map((i) => lado.map((j) => q.isDark(i, j))) };
    return ultimo.matriz;
  } catch {
    return null;
  }
}

/** Dibuja el QR en una caja cuadrada, con módulos en píxeles enteros para que la cámara lo lea fácil. */
export function pintarQR(c, M, x, y, w, tinta = '#1c1016', aire = 3) {
  const e = c.getTransform().a || 1,
    n = M.length + aire * 2,
    z = Math.max(1, Math.floor((w * e) / n)) / e,
    m = x + (w - z * n) / 2,
    o = y + (w - z * n) / 2;
  c.fillStyle = '#fff';
  c.fillRect(x, y, w, w);
  c.fillStyle = tinta;
  for (let i = 0; i < M.length; i++)
    for (let j = 0; j < M.length; j++)
      if (M[i][j]) {
        const a = Math.round((m + (j + aire) * z) * e) / e,
          b = Math.round((o + (i + aire) * z) * e) / e;
        c.fillRect(a, b, Math.round(z * e) / e, Math.round(z * e) / e);
      }
}

/** Dónde va el QR en la hoja de datos. */
export const CAJA_QR = { x: 738, y: 212, w: 236 };
