import { NUM_LAMINAS } from '@/nucleo/util.js';
import { avanceDe } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { lienzoCarta } from '@/motor/laminas/exportar.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import {
  descargarCuaderno,
  descargarPdf,
  descargarPng,
  elegirVersion,
  versionesDe,
} from '@/juego/descargas.js';
import { Dialogo } from './Dialogo.jsx';
import { Miniatura } from './Miniatura.jsx';

const ANCHO = 420;
const ALTO = Math.round((ANCHO * 792) / 612);

export function Descargar() {
  const abierto = useTienda((ui) => ui.dialogo === 'exporta');
  const { especie, version, aviso } = useTienda((ui) => ui.exporta);
  const lamina = LAMINAS.find((l) => l.key === especie);
  return (
    <Dialogo nombre="exporta" titulo={`Descargar ${lamina?.name ?? ''}`}>
      <div id="ops">
        {abierto &&
          versionesDe(lamina).map(([v, texto]) => (
            <button type="button" key={v} aria-pressed={v === version} onClick={() => elegirVersion(v)}>
              <Miniatura
                ancho={ANCHO}
                alto={ALTO}
                pintar={(c) => c.drawImage(lienzoCarta(lamina, v, avanceDe(lamina), ANCHO), 0, 0)}
              />
              {texto}
            </button>
          ))}
      </div>
      <div className="fila">
        <button type="button" className="btn" onClick={() => descargarPdf(lamina, version)}>
          PDF para imprimir
        </button>
        <button type="button" className="btn sec" onClick={() => descargarPng(lamina, version)}>
          Imagen PNG
        </button>
      </div>
      <div className="fila">
        <button type="button" className="txt" onClick={descargarCuaderno}>
          Cuaderno completo: las {NUM_LAMINAS} láminas en blanco (PDF)
        </button>
      </div>
      <p className="mensaje" role="status">
        {aviso}
      </p>
    </Dialogo>
  );
}
