import { beforeAll, describe, expect, it } from 'vitest';
import { escritor } from '@/compartir/bits.js';
import { abrir, cifrar, enlaceDe, matrizQR } from '@/compartir/codigo.js';
import { fraccion, porcentaje, partida } from '@/nucleo/partida.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { ponerLaminas } from './laminas.js';

beforeAll(ponerLaminas);

const fecha = new Date(2026, 4, 3, 16, 20).getTime();
const TRAZOS = {
  alto: 75,
  lineas: [
    [10, 20, 15, 25, 200, 70],
    [5, 5],
  ],
};
/** Pinta zonas al azar, siempre las mismas para una semilla. */
const alAzar = (n, cuanto, semilla = 7) => {
  let s = semilla;
  return Array.from({ length: n }, () =>
    (s = (s * 16807) % 2147483647) / 2147483647 < cuanto ? '1' : '0',
  ).join('');
};
const ejemplo = (cambios = {}) => ({
  who: {
    nombre: 'Ana de la Torre',
    fav: 'condor',
    fecha,
    foto: 'data:secreta',
    firma: 'data:imagen',
    trazos: TRAZOS,
    pais: 'CO',
    nacimiento: '1999-05-03',
  },
  lv: Object.fromEntries(
    LAMINAS.map((L, i) => [
      L.key,
      i === 0
        ? { open: 1, f: '1'.repeat(L.n), done: fecha, t: 1101000 }
        : { open: 1, f: alAzar(L.n, i / 27, i + 1), done: 0, t: 5000 },
    ]),
  ),
  ...cambios,
});
const idaYVuelta = (p) => abrir(`#p-${cifrar(p)}`);

describe('compartir el pasaporte', () => {
  it('lleva exactamente las mismas zonas pintadas en todas las láminas', () => {
    const original = ejemplo();
    const vuelta = idaYVuelta(original);
    for (const L of LAMINAS) expect(vuelta.lv[L.key].f, L.key).toBe(original.lv[L.key].f);
  });

  it('muestra el mismo porcentaje, pinte lo que pinte', () => {
    for (const L of LAMINAS)
      for (const cuantas of [1, 2, Math.floor(L.n / 3), L.n - 1]) {
        const f = '1'.repeat(cuantas).padStart(L.n, '0');
        const ver = (g) => {
          partida.lv[L.key] = { open: 1, f: g };
          return porcentaje(fraccion(L));
        };
        expect(ver(idaYVuelta(ejemplo({ lv: { [L.key]: { open: 1, f } } })).lv[L.key].f)).toBe(ver(f));
      }
  });

  it('conserva el sello con su fecha y su tiempo exacto', () => {
    expect(idaYVuelta(ejemplo()).lv.oso).toMatchObject({ done: fecha, t: 1101000 });
  });

  it('sirve con las 26 selladas, el mismo día o en días distintos', () => {
    const lv = Object.fromEntries(
      LAMINAS.map((L, i) => [
        L.key,
        { open: 1, f: '1'.repeat(L.n), done: fecha + (i >> 1) * 864e5, t: 6e4 * i },
      ]),
    );
    const vuelta = idaYVuelta(ejemplo({ lv })).lv;
    for (const L of LAMINAS) expect(vuelta[L.key]).toEqual(lv[L.key]);
  });

  it('una lámina sin tocar sigue sin tocar', () => {
    expect(idaYVuelta(ejemplo({ lv: {} })).lv.titi).toMatchObject({ open: 0, done: 0 });
  });

  it('respeta mayúsculas, tildes y nombres largos', () => {
    for (const nombre of [
      'Ana de la Torre',
      'María José Ñúñez',
      'McArthur',
      'João Gonçalves',
      'A'.repeat(34),
    ])
      expect(idaYVuelta(ejemplo({ who: { nombre } })).who.nombre).toBe(nombre);
  });

  it('lleva la firma, y se puede quitar junto con el nombre', () => {
    expect(idaYVuelta(ejemplo()).who.trazos).toEqual(TRAZOS);
    expect(idaYVuelta(ejemplo({ qf: false })).who.trazos).toBeNull();
    expect(idaYVuelta(ejemplo({ qn: false })).who.nombre).toBe('');
  });

  it('nunca incluye foto, imagen de la firma, país ni fecha de nacimiento', () => {
    expect(idaYVuelta(ejemplo()).who).toMatchObject({ foto: '', firma: '', pais: '', nacimiento: '' });
  });

  it('volver a compartir un pasaporte recibido da el mismo código', () => {
    const c = cifrar(ejemplo());
    expect(cifrar(abrir(`#p-${c}`))).toBe(c);
  });

  it('rechaza códigos dañados o ajenos', () => {
    const c = cifrar(ejemplo());
    const roto = (c[0] === '0' ? '1' : '0') + c.slice(1);
    for (const h of ['', '#otra-cosa', '#p-corto', `#p-${roto}`]) expect(abrir(h)).toBeNull();
  });

  it('abre los enlaces de la versión anterior', () => {
    const { poner, texto } = escritor();
    poner(1, 3);
    poner(3, 5);
    for (const letra of [1, 14, 1]) poner(letra, 6);
    poner(11, 4);
    poner(122, 12);
    LAMINAS.slice(0, 12).forEach((_, i) => {
      poner(i === 0 ? 1 : 0, 1);
      if (i) poner(i === 1 ? 37 : 0, 7);
      else
        for (const [v, n] of [
          [122, 12],
          [980, 11],
          [0, 1],
          [125, 10],
        ])
          poner(v, n);
    });
    const { who, lv } = abrir(`#p-${texto()}`);
    expect(who).toMatchObject({ nombre: 'Ana', fav: 'condor', trazos: null });
    expect(lv.oso).toMatchObject({ done: fecha, t: 125000 });
    partida.lv.anturios = lv.anturios;
    expect(porcentaje(fraccion(LAMINAS[1]))).toBe(37);
  });

  it('cabe en un QR incluso con todo a medias, y el enlace apunta al sitio publicado', () => {
    expect(enlaceDe(ejemplo())).toMatch(/^https:\/\/ejemplo\.test\/pasaporte\/#p-[0-9A-V]+$/);
    const lado = matrizQR(ejemplo()).length;
    expect(lado).toBeLessThan(100);
  });
});
