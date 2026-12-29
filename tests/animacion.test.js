import { expect, it } from 'vitest';
import { nivelPara } from '@/motor/libro/animacion.js';

it('no recorta efectos a 60 ni a 30 cuadros por segundo', () => {
  for (const ms of [8, 16.7, 33.4]) expect(nivelPara(ms, 0)).toBe(0);
});

it('en un equipo lento recorta por pasos, y la brisa es lo último', () => {
  expect(nivelPara(50, 0)).toBe(1);
  expect(nivelPara(50, 1)).toBe(2);
  expect(nivelPara(50, 2)).toBe(2);
  expect(nivelPara(70, 2)).toBe(3);
});
