// Lo mínimo del navegador que los módulos leen al importarse.
import { vi } from 'vitest';
const almacen = new Map();
vi.stubGlobal('innerWidth', 390);
vi.stubGlobal('innerHeight', 844);
vi.stubGlobal('matchMedia', () => ({ matches: false }));
vi.stubGlobal('location', { origin: 'https://ejemplo.test', pathname: '/pasaporte/', hash: '' });
vi.stubGlobal('localStorage', {
  getItem: (k) => almacen.get(k) ?? null,
  setItem: (k, v) => almacen.set(k, String(v)),
});
const contexto = { measureText: (t) => ({ width: String(t).length * 50 }) };
vi.stubGlobal('document', { createElement: () => ({ getContext: () => contexto }), addEventListener() {} });
