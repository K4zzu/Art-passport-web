import { avanceDe, fraccion, porcentaje } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { irA, ULTIMA } from '@/juego/navegacion.js';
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
    <button type="button" style={{ '--i': orden }} onClick={ir}>
      <Miniatura ancho={300} alto={390} pintar={pintar} />
      {titulo}
      {detalle && <small>{detalle}</small>}
    </button>
  );
}

export function Indice() {
  const abierto = useTienda((ui) => ui.dialogo === 'indice');
  return (
    <Dialogo nombre="indice" titulo="Las hojas">
      {abierto && (
        <div id="lista">
          {LAMINAS.map((l, i) => (
            <Entrada
              key={l.key}
              pagina={l.pg}
              orden={i}
              titulo={l.name}
              detalle={`Hoja ${l.pg}, ${estado(l)}`}
              pintar={pintarIndice(l)}
            />
          ))}
          <Entrada pagina={1} orden={12} titulo="Mis datos" pintar={pintarHojaChica('datos')} />
          <Entrada pagina={ULTIMA} orden={13} titulo="Mis sellos" pintar={pintarHojaChica('sellos')} />
        </div>
      )}
    </Dialogo>
  );
}
