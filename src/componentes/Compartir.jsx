import { useMemo, useState } from 'react';
import { codigo } from '@/compartir/codigo.js';
import { conNombreEnQR, esVisita, partida, selladas } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { descargarTarjeta } from '@/juego/descargas.js';
import { alternarNombre } from '@/juego/visitas.js';
import { Dialogo } from './Dialogo.jsx';
import { Interruptor } from './Sonido.jsx';

const AIRE = 4; // margen blanco, en cuadritos, que necesita la cámara

/** El QR va en SVG: nítido a cualquier tamaño y sin gastar la memoria de canvas, que en iOS es escasa. */
function CodigoQR({ matriz }) {
  const lado = matriz.length + AIRE * 2;
  const trazo = useMemo(
    () =>
      matriz
        .flatMap((fila, y) => fila.map((lleno, x) => (lleno ? `M${x + AIRE} ${y + AIRE}h1v1h-1z` : '')))
        .join(''),
    [matriz],
  );
  return (
    <svg id="qCv" viewBox={`0 0 ${lado} ${lado}`} role="img" aria-label="Código QR con tu avance">
      <path d={trazo} fill="#3d0a1e" shapeRendering="crispEdges" />
    </svg>
  );
}

function resumenDe(n) {
  if (n === 12) return 'Las doce hojas selladas';
  return n === 1 ? '1 hoja sellada de 12' : `${n} hojas selladas de 12`;
}

function Contenido() {
  const conNombre = useTienda(conNombreEnQR);
  const tieneNombre = useTienda(() => !!partida.who.nombre);
  const resumen = resumenDe(useTienda(selladas));
  const matriz = codigo.qr(partida, conNombre);
  const [aviso, setAviso] = useState('');
  const [enlace, setEnlace] = useState('');
  const url = () => codigo.url(partida, conNombreEnQR());

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setAviso('Enlace copiado.');
    } catch {
      setEnlace(url());
      setAviso('Copia el enlace desde aquí.');
    }
  };
  const tarjeta = async () => {
    try {
      setAviso(await descargarTarjeta(matriz, resumen));
    } catch (e) {
      console.error(e);
      setAviso('No se pudo crear la tarjeta. Intenta otra vez.');
    }
  };

  return (
    <div className="qc">
      {matriz ? (
        <CodigoQR matriz={matriz} />
      ) : (
        <p role="alert">No se pudo crear el código. Copia el enlace.</p>
      )}
      <div>
        <b>{resumen}</b>
        <p>
          Pídele a alguien que lo escanee con la cámara. Verá tu pasaporte con las hojas que has sellado, la
          fecha, el tiempo y cuánto llevas en las demás.
        </p>
        <p>El código guarda tu avance de este momento. Cuando sigas coloreando, vuelve a mostrarlo.</p>
        {tieneNombre && (
          <Interruptor id="qn" activo={conNombre} alCambiar={alternarNombre}>
            Mostrar mi nombre
          </Interruptor>
        )}
        <small>Tu foto, firma, fecha de nacimiento y país de origen no van en el código.</small>
        <div className="fila">
          <button type="button" className="btn" id="qCop" onClick={copiar}>
            Copiar enlace
          </button>
          <button type="button" className="btn sec" disabled={!matriz} onClick={tarjeta}>
            Descargar tarjeta
          </button>
        </div>
        {enlace && (
          <input
            type="text"
            id="qUrl"
            readOnly
            autoFocus
            value={enlace}
            aria-label="Enlace"
            onFocus={(e) => e.target.select()}
          />
        )}
        <p id="qMsg" role="status">
          {aviso}
        </p>
      </div>
    </div>
  );
}

export function Compartir() {
  const abierto = useTienda((ui) => ui.dialogo === 'comparte');
  const visita = useTienda(esVisita);
  return (
    <Dialogo nombre="comparte" titulo={visita ? 'Compartir este pasaporte' : 'Compartir mi pasaporte'}>
      {abierto && <Contenido />}
    </Dialogo>
  );
}
