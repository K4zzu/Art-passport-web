import { useEffect, useRef } from 'react';
import { NUM_LAMINAS } from '@/nucleo/util.js';
import { LUGAR } from '@/datos/especies.js';
import { duracion, fechaCorta, hora } from '@/nucleo/fechas.js';
import { avanceDe, selladas } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { abrirDescargas } from '@/juego/descargas.js';
import { abrirFicha, dejarSello, siguienteHoja } from '@/juego/lamina.js';

/** Resumen que aparece después del sello. */
export function Sellada() {
  const visible = useTienda((ui) => ui.vista === 'fin');
  const clave = useTienda((ui) => ui.sellada);
  const completo = useTienda(selladas) === NUM_LAMINAS;
  const siguiente = useRef(null);
  useEffect(() => {
    if (visible) siguiente.current.focus();
  }, [visible]);

  const lamina = LAMINAS.find((l) => l.key === clave);
  if (!lamina) return null;
  const { done, t } = avanceDe(lamina);
  const descargar = () => {
    dejarSello();
    abrirDescargas(clave, 'color');
  };
  return (
    <section id="fin" className="panel" hidden={!visible} aria-labelledby="hFin">
      <h2 id="hFin">{completo ? '¡Pasaporte completo!' : `${lamina.name}: hoja sellada`}</h2>
      <p className="tie">
        {fechaCorta(done).toLowerCase()}, {hora(done)} La coloreaste en {duracion(t || 1000)}.
      </p>
      <p className="lug">{completo ? `Las ${NUM_LAMINAS} hojas ya tienen su sello.` : LUGAR[clave][1]}</p>
      <div className="fila">
        <button type="button" className="btn" id="sig" ref={siguiente} onClick={siguienteHoja}>
          {completo ? 'Ver mis sellos' : 'Siguiente hoja'}
        </button>
        <button type="button" className="btn sec" onClick={descargar}>
          Descargar
        </button>
        <button type="button" className="btn sec" onClick={() => abrirFicha(clave)}>
          Curiosidades
        </button>
      </div>
    </section>
  );
}
