import { ULTIMA } from '@/nucleo/util.js';
import { avanceDe, esVisita, fraccion, porcentaje } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { irA } from '@/juego/navegacion.js';
import { cerrarDialogo } from '@/juego/ventanas.js';
import { Dialogo } from './Dialogo.jsx';
import { Miniatura, pintarHojaChica, pintarIndice } from './Miniatura.jsx';

function estado(lamina) {
  const { done, open } = avanceDe(lamina);
  if (done) return 'sellada';
  return open ? `${porcentaje(fraccion(lamina))} %` : 'sin empezar';
}

function Entrada({ pagina, orden, titulo, detalle, pintar }) {
  const ir = () => {
    cerrarDialogo();
    irA(pagina);
  };
  return (
    <button type="button" style={{ '--i': Math.min(orden, 14) }} onClick={ir}>
      <Miniatura ancho={300} alto={390} pintar={pintar} />
      {titulo}
      {detalle && <small>{detalle}</small>}
    </button>
  );
}

export function Indice() {
  const abierto = useTienda((ui) => ui.dialogo === 'indice');
  const de = useTienda(esVisita) ? 'Sus' : 'Mis';
  return (
    <Dialogo nombre="indice" titulo="Las hojas">
      {abierto && (
        <div id="lista">
          <Entrada
            pagina={0}
            orden={0}
            titulo="Solapa interior"
            detalle="Cómo se usa"
            pintar={pintarHojaChica('instrucciones')}
          />
          <Entrada pagina={1} orden={1} titulo={`${de} datos`} pintar={pintarHojaChica('datos')} />
          {LAMINAS.map((l, i) => (
            <Entrada
              key={l.key}
              pagina={l.pg}
              orden={i + 2}
              titulo={l.name}
              detalle={`Hoja ${l.pg}, ${estado(l)}`}
              pintar={pintarIndice(l)}
            />
          ))}
          <Entrada pagina={ULTIMA} orden={14} titulo={`${de} sellos`} pintar={pintarHojaChica('sellos')} />
          <Entrada
            pagina={ULTIMA + 1}
            orden={14}
            titulo="Solapa final"
            detalle="Idea original y créditos"
            pintar={pintarHojaChica('creditos')}
          />
        </div>
      )}
    </Dialogo>
  );
}
