import { beforeAll, expect, it } from 'vitest';
import { crearPdf } from '@/motor/laminas/exportar.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { ponerLaminas } from './laminas.js';

beforeAll(ponerLaminas);

it('arma un PDF con una página por lámina y la tabla de objetos bien ubicada', async () => {
  const pdf = await crearPdf(LAMINAS.slice(0, 2).map((L) => [L, 'blanco', { f: '0'.repeat(L.n) }]));
  const texto = Buffer.from(await pdf.arrayBuffer()).toString('latin1');
  expect(texto.startsWith('%PDF-1.4')).toBe(true);
  expect(texto).toContain('/Count 2');
  const inicio = Number(texto.match(/startxref\n(\d+)/)[1]);
  const filas = texto.slice(inicio).match(/\d{10} 00000 n/g);
  filas.forEach((fila, i) => expect(texto.slice(parseInt(fila, 10)).startsWith(`${i + 1} 0 obj`)).toBe(true));
});
