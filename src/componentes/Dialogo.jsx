import { useEffect, useRef } from 'react';
import { setUi, useTienda } from '@/nucleo/tienda.js';
import { BotonIcono } from './Icono.jsx';

/**
 * Ventana modal sobre <dialog>: el navegador se encarga del foco, de Escape y del gesto de atrás en Android.
 * El propio <dialog> ocupa toda la pantalla y hace de fondo; tocarlo fuera del panel la cierra.
 */
export function Dialogo({ nombre, titulo, subtitulo, children }) {
  const abierto = useTienda((ui) => ui.dialogo === nombre);
  const dialogo = useRef(null);
  const idTitulo = `titulo-${nombre}`;

  useEffect(() => {
    const d = dialogo.current;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogo}
      id={nombre}
      className="capa"
      aria-labelledby={idTitulo}
      onClose={() => abierto && setUi({ dialogo: null })}
      onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
    >
      <div className="panel">
        <header>
          <div>
            <h2 id={idTitulo}>{titulo}</h2>
            {subtitulo && <i className="sci">{subtitulo}</i>}
          </div>
          <BotonIcono icono="cerrar" nombre="Cerrar" data-x="" onClick={() => dialogo.current.close()} />
        </header>
        {children}
      </div>
    </dialog>
  );
}
