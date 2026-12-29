import { describe, expect, it } from 'vitest';
import { posturaDe } from '@/juego/inclinacion.js';

const grados = ({ lado, frente }) => [lado, frente].map((r) => Math.round((r * 180) / Math.PI) + 0);

describe('postura del celular respecto a la pantalla', () => {
  it('vertical: gamma es de lado y beta de frente', () => {
    expect(grados(posturaDe(0, 10, 0))).toEqual([10, 0]);
    expect(grados(posturaDe(40, 0, 0))).toEqual([0, 40]);
  });
  it('acostado: los ejes se intercambian según el giro', () => {
    expect(grados(posturaDe(10, 0, 90))).toEqual([10, 0]);
    expect(grados(posturaDe(10, 0, 270))).toEqual([-10, 0]);
  });
  it('no salta cuando el celular pasa por la vertical', () => {
    const [, a] = grados(posturaDe(89, 0, 0));
    const [, b] = grados(posturaDe(91, 0, 0));
    expect(b - a).toBe(2);
  });
});
