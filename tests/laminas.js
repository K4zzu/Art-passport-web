import { readFileSync } from 'node:fs';
import { LAMINAS } from '@/motor/laminas/niveles.js';

/** Llena LAMINAS con los datos reales, sin fetch ni imágenes. */
export function ponerLaminas() {
  const datos = JSON.parse(readFileSync(new URL('../src/assets/laminas.json', import.meta.url), 'utf8'));
  datos.forEach((l, i) => Object.assign(l, { i, pg: i + 2, n: l.regions.length }));
  LAMINAS.splice(0, LAMINAS.length, ...datos);
}
