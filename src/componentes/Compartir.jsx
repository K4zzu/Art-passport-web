import { useEffect, useRef, useState } from 'react';
import { codigo } from '@/compartir/codigo.js';
import { conNombreEnQR, esVisita, partida, selladas } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { descargarTarjeta } from '@/juego/descargas.js';
import { alternarNombre } from '@/juego/visitas.js';
import { Dialogo } from './Dialogo.jsx';
import { Interruptor } from './Sonido.jsx';

const MODULO = 14; // px por cuadrito del QR
const AIRE = 4;

function resumenDe(n) {
  if (n === 12) return 'Las doce hojas selladas';
  return n === 1 ? '1 hoja sellada de 12' : `${n} hojas selladas de 12`;
}

function Contenido() {
  const conNombre = useTienda(conNombreEnQR);
  const tieneNombre = useTienda(() => !!partida.who.nombre);
  const resumen = resumenDe(useTienda(selladas));
  const lienzo = useRef(null);
  const [aviso, setAviso] = useState('');
  const [enlace, setEnlace] = useState('');
  const url = () => codigo.url(partida, conNombreEnQR());

  useEffect(() => {
    const matriz = codigo.qr(partida, conNombre);
    const c = lienzo.current;
    if (!matriz) return;
    c.width = c.height = (matriz.length + AIRE * 2) * MODULO;
    codigo.pintar(c.getContext('2d'), matriz, 0, 0, c.width, '#3d0a1e', AIRE);
  }, [conNombre]);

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
      setAviso(await descargarTarjeta(lienzo.current, resumen));
    } catch (e) {
      console.error(e);
      setAviso('No se pudo crear la tarjeta. Intenta otra vez.');
    }
  };

  return (
    <div className="qc">
      <canvas id="qCv" ref={lienzo} role="img" aria-label="Código QR con tu avance" />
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
        <small>Tu foto, firma, cumpleaños y lugar de origen no van en el código.</small>
        <div className="fila">
          <button type="button" className="btn" id="qCop" onClick={copiar}>
            Copiar enlace
          </button>
          <button type="button" className="btn sec" onClick={tarjeta}>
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
