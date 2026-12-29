import { describe, expect, it } from 'vitest';
import { gravedadDe, medirEje, posturaDe } from '@/juego/inclinacion.js';

const grados = ({ lado, frente }) => [lado, frente].map((r) => Math.round((r * 180) / Math.PI) + 0);

const postura = (beta, gamma, giro) => posturaDe(gravedadDe(beta, gamma), giro);

describe('postura del celular respecto a la pantalla', () => {
  it('vertical: gamma es de lado y beta de frente', () => {
    expect(grados(postura(0, 10, 0))).toEqual([10, 0]);
    expect(grados(postura(40, 0, 0))).toEqual([0, 40]);
  });
  it('acostado: los ejes se intercambian según el giro', () => {
    expect(grados(postura(10, 0, 90))).toEqual([10, 0]);
    expect(grados(postura(10, 0, 270))).toEqual([-10, 0]);
  });
  it('no salta cuando el celular pasa por la vertical', () => {
    const [, a] = grados(postura(89, 0, 0));
    const [, b] = grados(postura(91, 0, 0));
    expect(b - a).toBe(2);
  });
});

describe('centro de la inclinación', () => {
  const RAD = Math.PI / 180;
  const inclinar = (hasta, segundos) => {
    let r = { centro: 0, valor: 0 };
    const n = segundos * 60;
    for (let i = 1; i <= n; i++) r = medirEje((hasta * RAD * i) / n, r.centro, 1000 / 60);
    return r;
  };
  it('una inclinación lenta también se nota', () => {
    expect(inclinar(10, 3).valor).toBeGreaterThan(0.6);
  });
  it('al pasarse del recorrido, el regreso responde de inmediato', () => {
    const { centro, valor } = inclinar(60, 1);
    expect(valor).toBeCloseTo(1);
    expect(medirEje(50 * RAD, centro, 16).valor).toBeLessThan(0.5);
  });
});
