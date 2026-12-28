import { useEffect, useRef } from 'react';
import { efectos } from '@/motor/audio/efectos.js';
import { retratos } from '@/motor/laminas/pasaporte.js';
import { ponerFirma } from '@/juego/titular.js';

const NITIDEZ = 2;

/** Recuadro para firmar con el dedo o el ratón, junto con los botones que cierran el formulario. */
export function Firma({ visible }) {
  const lienzo = useRef(null);
  const punto = useRef(null);

  useEffect(() => {
    if (!visible) return;
    const c = lienzo.current;
    c.width = c.clientWidth * NITIDEZ;
    c.height = c.clientHeight * NITIDEZ;
    const { firma } = retratos;
    if (firma) c.getContext('2d').drawImage(firma, 0, 0, c.width, (c.width * firma.height) / firma.width);
  }, [visible]);

  const donde = (e) => {
    const r = lienzo.current.getBoundingClientRect();
    return [(e.clientX - r.left) * NITIDEZ, (e.clientY - r.top) * NITIDEZ];
  };
  const empezar = (e) => {
    lienzo.current.setPointerCapture(e.pointerId);
    punto.current = donde(e);
  };
  const trazar = (e) => {
    if (!punto.current) return;
    const c = lienzo.current.getContext('2d');
    const hasta = donde(e);
    Object.assign(c, { strokeStyle: '#1d2a63', lineWidth: 5, lineCap: 'round' });
    c.beginPath();
    c.moveTo(...punto.current);
    c.lineTo(...hasta);
    c.stroke();
    punto.current = hasta;
  };
  const soltar = () => {
    if (!punto.current) return;
    punto.current = null;
    efectos.pen();
    ponerFirma(lienzo.current.toDataURL('image/png'));
  };
  const borrar = () => {
    const c = lienzo.current;
    c.getContext('2d').clearRect(0, 0, c.width, c.height);
    ponerFirma('');
  };

  return (
    <>
      <p className="rotulo">
        Firma <span>(dibújala aquí)</span>
      </p>
      <canvas
        id="firma"
        ref={lienzo}
        role="img"
        aria-label="Recuadro para firmar"
        onPointerDown={empezar}
        onPointerMove={trazar}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      />
      <div className="fila">
        <button type="submit" className="btn" id="okForm">
          Listo
        </button>
        <button type="button" className="txt" onClick={borrar}>
          Borrar firma
        </button>
      </div>
    </>
  );
}
