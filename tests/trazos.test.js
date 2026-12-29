import { expect, it } from 'vitest';
import { escritor, lector } from '@/compartir/bits.js';
import { ANCHO, escribirTrazos, leerTrazos, vectorizar } from '@/compartir/trazos.js';

const ALTO = 75;
/** Lienzo de mentira: pinta con un pincel de 2 px a lo largo de una función. */
function dibujo(...curvas) {
  const px = new Uint8ClampedArray(ANCHO * ALTO * 4);
  const puntos = [];
  for (const f of curvas)
    for (let t = 0; t <= 1; t += 0.001) {
      const [x, y] = f(t);
      puntos.push([x, y]);
      for (const dx of [0, 1])
        for (const dy of [0, 1]) px[((Math.round(y) + dy) * ANCHO + Math.round(x) + dx) * 4 + 3] = 255;
    }
  return { px, puntos };
}
const onda = (t) => [20 + 200 * t, 37 + 25 * Math.sin(t * 14)];
const lazo = (t) => [120 + 30 * Math.cos(t * 6.283), 37 + 25 * Math.sin(t * 6.283)];

/** Distancia máxima de los puntos dibujados a las líneas guardadas. */
function desvio(puntos, { lineas }) {
  const tramos = lineas.flatMap((l) =>
    Array.from({ length: l.length / 2 - 1 }, (_, i) => l.slice(i * 2, i * 2 + 4)),
  );
  return Math.max(
    ...puntos.map(([x, y]) =>
      Math.min(
        ...tramos.map(([a, b, c, d]) => {
          const n = (c - a) ** 2 + (d - b) ** 2 || 1;
          const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / n));
          return Math.hypot(x - a - t * (c - a), y - b - t * (d - b));
        }),
      ),
    ),
  );
}

it('la firma guardada sigue de cerca lo que se dibujó, con curvas, lazos y cruces', () => {
  const { px, puntos } = dibujo(onda, lazo);
  const trazos = vectorizar(px, ALTO);
  expect(desvio(puntos, trazos)).toBeLessThan(5);
  const { poner, texto } = escritor();
  escribirTrazos(poner, trazos);
  expect(texto().length).toBeLessThan(185);
  expect(leerTrazos(lector(texto()))).toEqual(trazos);
});

it('un garabato enorme se recorta para que el QR siga siendo legible', () => {
  const { px } = dibujo((t) => [128 + 120 * Math.sin(t * 190), 37 + 35 * Math.cos(t * 233)]);
  const { poner, texto } = escritor();
  escribirTrazos(poner, vectorizar(px, ALTO));
  expect(texto().length).toBeLessThan(185);
});

it('una firma en blanco no se guarda', () => {
  expect(vectorizar(new Uint8ClampedArray(ANCHO * ALTO * 4), ALTO)).toBeNull();
});
