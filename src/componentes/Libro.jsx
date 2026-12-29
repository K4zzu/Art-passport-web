import { useLayoutEffect } from 'react';
import { ULTIMA } from '@/nucleo/util.js';
import { esVisita } from '@/nucleo/partida.js';
import { anotar } from '@/nucleo/refs.js';
import { setUi, useTienda } from '@/nucleo/tienda.js';
import {
  avanzar,
  cerrarLibro,
  colocarAccesos,
  editarDatos,
  primeraParada,
  ultimaParada,
} from '@/juego/navegacion.js';
import { abrirFicha, abrirLamina } from '@/juego/lamina.js';
import { abrirCompartir, volverAlMio } from '@/juego/visitas.js';
import { BotonIcono } from './Icono.jsx';
import { BotonSonido } from './Sonido.jsx';

/** Botón para colorear y botón de curiosidades, anclados a la viñeta de un lado del libro. */
function Acceso({ lado }) {
  const acceso = useTienda((ui) => ui.accesos[lado]);
  // el ancho depende del texto: se recoloca apenas cambia
  useLayoutEffect(colocarAccesos, [acceso]);
  return (
    <>
      <button
        type="button"
        className="hot"
        id={`hot${lado}`}
        ref={anotar(`hot${lado}`)}
        hidden={!acceso?.visible}
        aria-label={acceso ? `${acceso.texto}: ${acceso.nombre}` : undefined}
        onClick={() => acceso && abrirLamina(acceso.pagina)}
      >
        {acceso?.texto}
      </button>
      <BotonIcono
        icono="bombillo"
        className="hot inf"
        id={`inf${lado}`}
        ref={anotar(`inf${lado}`)}
        hidden={!acceso}
        nombre={`Curiosidades: ${acceso?.nombre ?? ''}`}
        titulo="Curiosidades"
        onClick={() => acceso && abrirFicha(acceso.especie)}
      />
    </>
  );
}

function rotulo(pagina, vertical, visita) {
  if (pagina < 1) return 'Solapa interior';
  if (pagina > ULTIMA) return 'Solapa final';
  if (pagina === 1) return visita ? 'Sus datos' : 'Mis datos';
  if (pagina === ULTIMA) return visita ? 'Sus sellos' : 'Mis sellos';
  if (vertical) return `Hoja ${pagina} de ${ULTIMA - 1}`;
  const a = Math.floor(pagina / 2) * 2;
  return `Hojas ${a} y ${a + 1} de ${ULTIMA - 1}`;
}

export function Libro() {
  const oculto = useTienda((ui) => ui.vista !== 'libro');
  const pagina = useTienda((ui) => ui.pagina);
  const vertical = useTienda((ui) => ui.vertical);
  const conQR = useTienda((ui) => ui.vista === 'libro' && ui.pagina === 1 && !ui.ocupado);
  const visita = useTienda(esVisita);
  return (
    <div id="libro" hidden={oculto}>
      <div className="barra">
        <button type="button" className="btn sec" id="cerrar" onClick={cerrarLibro}>
          Cerrar pasaporte
        </button>
        <span className="sp" />
        <button type="button" className="btn" id="mio" hidden={!visita} onClick={volverAlMio}>
          Hacer el mío
        </button>
        <BotonIcono icono="qr" id="compartir" nombre="Compartir con código QR" onClick={abrirCompartir} />
        <BotonIcono
          icono="persona"
          id="datos"
          nombre="Editar mis datos"
          titulo="Mis datos"
          hidden={visita}
          onClick={editarDatos}
        />
        <BotonSonido />
      </div>
      <button
        type="button"
        className="hot"
        id="hotQ"
        ref={anotar('hotQ')}
        aria-label="Agrandar el código QR para compartir"
        title="Agrandar para compartir"
        hidden={!conQR}
        onClick={abrirCompartir}
      />
      <Acceso lado="L" />
      <Acceso lado="R" />
      <nav id="nav" aria-label="Hojas del pasaporte">
        <BotonIcono
          icono="atras"
          id="prev"
          nombre="Hoja anterior"
          disabled={pagina <= primeraParada()}
          onClick={() => avanzar(-1)}
        />
        <button
          type="button"
          className="btn sec"
          id="ind"
          title="Ver todas las hojas"
          onClick={() => setUi({ dialogo: 'indice' })}
        >
          {rotulo(pagina, vertical, visita)}
        </button>
        <BotonIcono
          icono="adelante"
          id="next"
          nombre="Hoja siguiente"
          disabled={pagina >= ultimaParada()}
          onClick={() => avanzar(1)}
        />
      </nav>
    </div>
  );
}
