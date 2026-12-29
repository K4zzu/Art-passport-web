export const PANTALLA_CHICA = Math.min(innerWidth, innerHeight) < 600;

/* El pasaporte: la hoja 1 son los datos; de la 2 en adelante, las especies; ULTIMA, los sellos.
   Las solapas interiores de las tapas son la 0 y la ULTIMA + 1. */
export const NUM_LAMINAS = 26;
export const ULTIMA = NUM_LAMINAS + 2;

/* Láminas: datos, dibujo por números, texturas de las hojas, sellos y exportación */
export const HOJA = { w: 1100, h: 1562 };

export const AREA = { x: 50, y: 84, w: 1000, h: 1300 };

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const lerp = (a, b, t) => a + (b - a) * t;

export const crearLienzo = (w, h) => {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c;
};

export const luminancia = (h) => {
  const n = parseInt(h.slice(1), 16);
  return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) / 255;
};

export const fuente = (sz, w = 700, f = 'Figtree') => `${w} ${sz}px ${f},sans-serif`;

export const TAU = Math.PI * 2;

export const ladoDe = (pg) => (pg % 2 ? 'R' : 'L');

export const MONO = '"B612 Mono",ui-monospace,monospace';

export const MENOS_MOVIMIENTO = matchMedia('(prefers-reduced-motion:reduce)').matches;

export const curvas = {
  io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  o: (t) => 1 - (1 - t) ** 3,
  in: (t) => t * t * t,
  back: (t) => 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2,
  l: (t) => t,
};
