import { existsSync } from 'node:fs';
import { beforeAll, expect, it } from 'vitest';
import { FICHA, LUGAR } from '@/datos/especies.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { NUM_LAMINAS } from '@/nucleo/util.js';
import { ponerLaminas } from './laminas.js';

beforeAll(ponerLaminas);

it('el total declarado coincide con los datos y llena hojas completas', () => {
  expect(LAMINAS).toHaveLength(NUM_LAMINAS);
  expect(NUM_LAMINAS % 2).toBe(0);
});

it('cada especie tiene grabado, ficha, lugar y colores válidos', () => {
  for (const L of LAMINAS) {
    expect(existsSync(new URL(`../src/assets/vinetas/${L.key}.webp`, import.meta.url)), L.key).toBe(true);
    expect(FICHA[L.key].mas.length, L.key).toBeGreaterThanOrEqual(3);
    expect(LUGAR[L.key], L.key).toHaveLength(2);
    expect(
      L.regions.every((z) => L.pal[z.c]),
      L.key,
    ).toBe(true);
  }
});
