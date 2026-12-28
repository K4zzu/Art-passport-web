import { useEffect, useRef, useState } from 'react';
import { useTienda } from '@/nucleo/tienda.js';

const VUELTA = Math.PI * 2;

function curva(radio, puntos) {
  let d = '';
  for (let i = 0; i <= puntos; i++) {
    const a = (i / puntos) * VUELTA;
    const r = radio(a);
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  }
  return `${d}Z`;
}
const repetir = (n, f) => Array.from({ length: n }, (_, k) => f(k));

/* Roseta de seguridad: líneas onduladas desfasadas, como en el papel de un pasaporte */
const EXTERIOR = repetir(9, (k) =>
  curva((a) => 80 + 14 * Math.sin(12 * a + (k * VUELTA) / 9) * (0.65 + 0.35 * Math.cos(6 * a)), 420),
);
const ANILLOS = [96.5, 66, 43].map((r) => curva(() => r, 90));
const INTERIOR = repetir(7, (k) => curva((a) => 55 + 9 * Math.sin(16 * a + (k * VUELTA) / 7), 420));

const Trazos = ({ curvas, grueso }) =>
  curvas.map((d) => <path key={d.slice(0, 40)} d={d} strokeWidth={grueso} />);

export function Carga() {
  const { avance, texto, termino } = useTienda((ui) => ui.carga);
  const [quitar, setQuitar] = useState(false);
  const [lento, setLento] = useState(false);
  const numero = useRef(null);
  const meta = useRef(0);

  useEffect(() => {
    meta.current = avance;
  }, [avance]);

  // el número alcanza al avance real poco a poco
  useEffect(() => {
    let n = 0;
    let id = requestAnimationFrame(function paso() {
      n = Math.min(meta.current, n + Math.max(0.35, (meta.current - n) * 0.16));
      if (numero.current) numero.current.textContent = Math.round(n);
      if (n < 100) id = requestAnimationFrame(paso);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const reloj = termino ? setTimeout(() => setQuitar(true), 1200) : setTimeout(() => setLento(true), 25000);
    return () => clearTimeout(reloj);
  }, [termino]);

  if (quitar) return null;
  return (
    <div id="carga" className={termino ? 'va' : ''} role="status" style={{ '--p': avance }}>
      <div id="cG">
        <i className="ar" />
        <svg className="g1" viewBox="-100 -100 200 200" aria-hidden="true">
          <Trazos curvas={EXTERIOR} grueso={0.38} />
          <Trazos curvas={ANILLOS} grueso={0.7} />
        </svg>
        <svg className="g2" viewBox="-100 -100 200 200" aria-hidden="true">
          <Trazos curvas={INTERIOR} grueso={0.38} />
        </svg>
        <b id="cN" ref={numero} aria-hidden="true">
          0
        </b>
      </div>
      <div id="cT">
        {lento && !termino ? 'Está tardando más de lo normal. Si no avanza, recarga la página.' : texto}
      </div>
    </div>
  );
}
