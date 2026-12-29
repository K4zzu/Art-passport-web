import { beforeAll, expect, it } from 'vitest';
import * as P from '@/nucleo/partida.js';
import { PAISES, nombrePais } from '@/datos/paises.js';
import { duracion, fechaNacimiento, reloj } from '@/nucleo/fechas.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { ponerLaminas } from './laminas.js';

beforeAll(ponerLaminas);

it('una lámina casi completa no dice 100 %', () => {
  expect(P.porcentaje(0.999)).toBe(99);
  expect(P.porcentaje(1)).toBe(100);
});

it('calcula el avance de una lámina', () => {
  const L = LAMINAS[0];
  expect(P.fraccion(L)).toBe(0);
  P.avanceDe(L).f = '1'.repeat(L.n);
  expect(P.fraccion(L)).toBe(1);
});

it('mirar otro pasaporte no toca ni borra el mío', () => {
  P.partida.who.nombre = 'Yo';
  P.guardar();
  P.visitar({ who: { nombre: 'Otra persona' }, lv: {} });
  expect(P.partida.who.nombre).toBe('Otra persona');
  P.partida.vol = 0.2;
  P.guardar();
  expect(JSON.parse(localStorage.getItem('pasaporte-colorear-v2')).who.nombre).toBe('Yo');
  P.terminarVisita();
  expect(P.partida).toMatchObject({ vol: 0.2, who: { nombre: 'Yo' } });
  expect(P.esVisita()).toBe(false);
});

it('escribe duraciones y reloj', () => {
  expect(duracion(18000)).toBe('18 s');
  expect(duracion(3725000)).toBe('1 h 2 min');
  expect(reloj(65000)).toBe('1:05');
});

it('muestra la fecha de nacimiento sin correr el día y descarta las imposibles', () => {
  expect(fechaNacimiento('1999-05-03')).toBe('03 MAY 1999');
  for (const f of ['', undefined, '0199-05-03', '2999-01-01']) expect(fechaNacimiento(f)).toBe('');
});

it('lista los países en español, con Colombia de primera y sin repetir', () => {
  expect(PAISES[0]).toEqual(['CO', 'Colombia']);
  expect(nombrePais('DE')).toBe('Alemania');
  expect(new Set(PAISES.map(([, n]) => n)).size).toBe(PAISES.length);
  expect(PAISES.every(([c, n]) => n && n !== c)).toBe(true);
});
