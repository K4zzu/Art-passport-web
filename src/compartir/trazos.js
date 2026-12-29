/**
 * La firma como líneas en vez de imagen: así cabe en el código QR.
 * Se adelgaza el dibujo hasta dejar líneas de un píxel, se recorren y se guardan solo los puntos necesarios.
 * Forma: { alto, lineas: [[x, y, x, y, …], …] } en una cuadrícula de 256 de ancho.
 */
export const ANCHO = 256;
const ALTO_MAX = 127;
const MAX_BITS = 900; // ~180 caracteres: más haría el QR difícil de leer
const MAX_LINEAS = 63;
const MAX_PUNTOS = 127;

/* vecinos en orden, desde arriba y en el sentido del reloj */
const VECINOS = [
  [0, -1],
  [1, -1],
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
];

/** Adelgazado de Zhang-Suen. `m` es una matriz de 0 y 1 con borde vacío. */
function adelgazar(m, w, h) {
  const v = (i) => VECINOS.map(([dx, dy]) => m[i + dx + dy * w]);
  for (let cambio = true; cambio;) {
    cambio = false;
    for (const paso of [0, 1]) {
      const borrar = [];
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (!m[i]) continue;
          const p = v(i);
          const n = p.reduce((a, b) => a + b, 0);
          if (n < 2 || n > 6) continue;
          if (p.filter((q, k) => !q && p[(k + 1) % 8]).length !== 1) continue;
          const [a, b] = paso
            ? [p[0] * p[2] * p[6], p[0] * p[4] * p[6]]
            : [p[0] * p[2] * p[4], p[2] * p[4] * p[6]];
          if (!a && !b) borrar.push(i);
        }
      for (const i of borrar) m[i] = 0;
      cambio ||= borrar.length > 0;
    }
  }
}

/** Recorre las líneas de un píxel y devuelve listas de puntos. En los cruces sigue derecho. */
function recorrer(m, w) {
  const libre = new Set();
  m.forEach((v, i) => v && libre.add(i));
  const cerca = (i) => VECINOS.map(([dx, dy]) => i + dx + dy * w);
  const lineas = [];
  const seguir = (inicio) => {
    const camino = [inicio];
    libre.delete(inicio);
    let dir = null;
    for (let i = inicio; ;) {
      let mejor = -1;
      let costo = Infinity;
      cerca(i).forEach((j, k) => {
        if (!libre.has(j)) return;
        const giro = dir === null ? 0 : Math.min((k - dir + 8) % 8, (dir - k + 8) % 8);
        const c = giro + (k % 2) * 0.1;
        if (c < costo) [mejor, costo] = [k, c];
      });
      if (mejor < 0) return camino;
      dir = mejor;
      i = cerca(i)[mejor];
      camino.push(i);
      libre.delete(i);
    }
  };
  while (libre.size) {
    let inicio = -1;
    for (const i of libre)
      if (cerca(i).filter((j) => libre.has(j)).length <= 1) {
        inicio = i;
        break;
      }
    if (inicio < 0) [inicio] = libre; // solo quedan lazos cerrados
    const lazo = cerca(inicio).filter((j) => libre.has(j)).length > 1;
    const camino = seguir(inicio);
    const fin = camino.at(-1);
    if (lazo && camino.length > 4 && cerca(fin).includes(inicio)) camino.push(inicio);
    // une las ramas con la línea de donde salen
    const usado = (i) => cerca(i).find((j) => m[j] && !libre.has(j) && !camino.includes(j));
    const antes = usado(inicio);
    const despues = usado(fin);
    if (antes !== undefined) camino.unshift(antes);
    if (despues !== undefined && camino.length > 2) camino.push(despues);
    lineas.push(camino.map((i) => [i % w, Math.floor(i / w)]));
  }
  return lineas;
}

/** Ramer-Douglas-Peucker: quita los puntos que se desvían menos que `tol`. */
function simplificar(p, tol) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)];
  const largo = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let lejos = 0;
  let k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const [x, y] = p[i];
    const d = largo
      ? Math.abs((b[0] - a[0]) * (a[1] - y) - (a[0] - x) * (b[1] - a[1])) / largo
      : Math.hypot(x - a[0], y - a[1]);
    if (d > lejos) [lejos, k] = [d, i];
  }
  if (lejos <= tol) return [a, b];
  return [...simplificar(p.slice(0, k + 1), tol).slice(0, -1), ...simplificar(p.slice(k), tol)];
}

const corto = (dx, dy) => dx >= -16 && dx < 16 && dy >= -16 && dy < 16;

/** Escribe la firma. Cada punto va como salto corto desde el anterior, o completo si está lejos. */
export function escribirTrazos(poner, { alto, lineas }) {
  poner(alto, 7);
  poner(lineas.length, 6);
  for (const l of lineas) {
    poner(l.length / 2 - 1, 7);
    poner(l[0], 8);
    poner(l[1], 7);
    for (let i = 2; i < l.length; i += 2) {
      const dx = l[i] - l[i - 2];
      const dy = l[i + 1] - l[i - 1];
      if (corto(dx, dy)) {
        poner(0, 1);
        poner(dx + 16, 5);
        poner(dy + 16, 5);
      } else {
        poner(1, 1);
        poner(l[i], 8);
        poner(l[i + 1], 7);
      }
    }
  }
}

export function leerTrazos(r) {
  const alto = r(7);
  const lineas = Array.from({ length: r(6) }, () => {
    const n = r(7);
    const l = [r(8), r(7)];
    for (let i = 0; i < n; i++) {
      if (r(1)) l.push(r(8), r(7));
      else l.push(l.at(-2) + r(5) - 16, l.at(-1) + r(5) - 16);
    }
    return l;
  });
  return { alto, lineas };
}

function pesar(trazos) {
  let bits = 0;
  escribirTrazos((_, n) => (bits += n), trazos);
  return bits;
}

/** Convierte los píxeles de la firma (RGBA, `ANCHO` de ancho) en trazos. Null si está en blanco. */
export function vectorizar(rgba, alto) {
  const w = ANCHO + 2;
  const h = alto + 2;
  const m = new Uint8Array(w * h);
  for (let y = 0; y < alto; y++)
    for (let x = 0; x < ANCHO; x++) if (rgba[(y * ANCHO + x) * 4 + 3] > 90) m[(y + 1) * w + x + 1] = 1;
  adelgazar(m, w, h);
  const caminos = recorrer(m, w)
    .map((c) => c.map(([x, y]) => [x - 1, y - 1]))
    .sort((a, b) => b.length - a.length)
    .slice(0, MAX_LINEAS);
  if (!caminos.length) return null;
  // si no cabe, se simplifica más; si aún no cabe, se sueltan los trazos más cortos
  for (let tol = 0.7, cuantas = caminos.length; ;) {
    const lineas = caminos.slice(0, cuantas).map((c) => simplificar(c, tol).slice(0, MAX_PUNTOS).flat());
    const trazos = { alto, lineas };
    if (pesar(trazos) <= MAX_BITS) return trazos;
    if (tol < 3) tol *= 1.3;
    else cuantas--;
  }
}

export const altoPara = (ancho, alto) => Math.min(ALTO_MAX, Math.max(1, Math.round((ANCHO * alto) / ancho)));

/** Dibuja los trazos en un lienzo, con curvas suaves entre puntos. */
export function dibujarTrazos(c, { lineas }, escala) {
  c.strokeStyle = '#1d2a63';
  c.lineWidth = 2 * escala;
  c.lineCap = c.lineJoin = 'round';
  const e = (v) => (v + 0.5) * escala;
  for (const l of lineas) {
    c.beginPath();
    c.moveTo(e(l[0]), e(l[1]));
    if (l.length === 2) c.lineTo(e(l[0]) + 0.1, e(l[1]));
    for (let i = 2; i < l.length - 2; i += 2)
      c.quadraticCurveTo(e(l[i]), e(l[i + 1]), (e(l[i]) + e(l[i + 2])) / 2, (e(l[i + 1]) + e(l[i + 3])) / 2);
    if (l.length > 2) c.lineTo(e(l.at(-2)), e(l.at(-1)));
    c.stroke();
  }
}
