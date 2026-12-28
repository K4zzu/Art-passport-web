import { FICHA, LUGAR, curiosidades } from '@/datos/especies.js';
import { duracion, fechaCorta, hora } from '@/nucleo/fechas.js';
import { avanceDe } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { Dialogo } from './Dialogo.jsx';
import { Miniatura, pintarResumen } from './Miniatura.jsx';

/** Datos y curiosidades de una especie. */
export function Ficha() {
  const abierto = useTienda((ui) => ui.dialogo === 'ficha');
  const clave = useTienda((ui) => ui.especie);
  const lamina = LAMINAS.find((l) => l.key === clave);
  const { done, t } = lamina ? avanceDe(lamina) : {};
  return (
    <Dialogo nombre="ficha" titulo={lamina?.name} subtitulo={lamina?.sci}>
      {abierto && lamina && (
        <div className="fc">
          <Miniatura
            ancho={500}
            alto={650}
            pintar={(c) =>
              pintarResumen(c, lamina, {
                escala: 0.5,
                relleno: done ? () => true : null,
                grabado: [840, 1080],
                linea: { thin: 0.4, hlw: 3 },
              })
            }
          />
          <div>
            <dl>
              {FICHA[clave].dc.map(([dato, valor]) => (
                <div key={dato}>
                  <dt>{dato}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
            <ul>
              {curiosidades(lamina).map((texto, i) => (
                <li key={texto} style={{ '--i': i * 3 }}>
                  {texto}
                </li>
              ))}
            </ul>
            {!!done && (
              <p className="sello">
                Sellada el {fechaCorta(done).toLowerCase()}, {hora(done)}
                {t ? ` La coloreaste en ${duracion(t)}.` : ''} {LUGAR[clave][1]}
              </p>
            )}
          </div>
        </div>
      )}
    </Dialogo>
  );
}
