import { beforeAll, describe, expect, it } from 'vitest';
import { codigo } from '@/compartir/codigo.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { ponerLaminas } from './laminas.js';

beforeAll(ponerLaminas);

const fecha = new Date(2026, 4, 3, 16, 20).getTime();
const ejemplo = () => {
  const [a, b] = LAMINAS;
  const mitad = Math.round(b.n / 2);
  return {
    who: {
      nombre: 'Ana María',
      fav: 'condor',
      fecha,
      foto: 'data:secreta',
      firma: 'data:firma',
      pais: 'CO',
      nacimiento: '1999-05-03',
    },
    lv: {
      [a.key]: { open: 1, f: '1'.repeat(a.n), done: fecha, t: 125000 },
      [b.key]: { open: 1, f: '1'.repeat(mitad) + '0'.repeat(b.n - mitad), done: 0, t: 0 },
    },
  };
};

describe('código para compartir', () => {
  it('lleva nombre, favorita, sellos y avance de ida y vuelta', () => {
    const vuelta = codigo.abrir(`#p-${codigo.cifrar(ejemplo())}`);
    expect(vuelta.who).toMatchObject({ nombre: 'Ana María', fav: 'condor' });
    expect(vuelta.lv.oso).toMatchObject({ done: fecha, t: 125000 });
    const { f } = vuelta.lv.anturios;
    expect((f.split('1').length - 1) / f.length).toBeCloseTo(0.5, 1);
    expect(vuelta.lv.mariposas.open).toBe(0);
  });

  it('no incluye foto, firma, país ni fecha de nacimiento', () => {
    const { who } = codigo.abrir(codigo.cifrar(ejemplo()).replace(/^/, 'p-'));
    expect(who).toMatchObject({ foto: '', firma: '', pais: '', nacimiento: '' });
  });

  it('puede ir sin nombre', () => {
    expect(codigo.abrir(`#p-${codigo.cifrar(ejemplo(), false)}`).who.nombre).toBe('');
  });

  it('rechaza códigos dañados o ajenos', () => {
    const c = codigo.cifrar(ejemplo());
    const roto = (c[0] === '0' ? '1' : '0') + c.slice(1);
    for (const h of ['', '#otra-cosa', '#p-corto', `#p-${roto}`]) expect(codigo.abrir(h)).toBeNull();
  });

  it('el enlace apunta a donde esté publicada la página y cabe en un QR', () => {
    expect(codigo.url(ejemplo())).toMatch(/^https:\/\/ejemplo\.test\/pasaporte\/#p-[0-9A-V]+$/);
    expect(codigo.qr(ejemplo(), true).length).toBeLessThan(70);
  });
});
