import { NUM_LAMINAS } from '@/nucleo/util.js';
import { empezadas, esVisita, partida, selladas } from '@/nucleo/partida.js';
import { setUi, useTienda } from '@/nucleo/tienda.js';
import { entrarAlPasaporte } from '@/juego/gestos.js';
import { volverAlMio } from '@/juego/visitas.js';

function avanceVisita(sellos, enCurso) {
  if (sellos === NUM_LAMINAS) return `Pasaporte completo: las ${NUM_LAMINAS} hojas ya tienen su sello.`;
  if (!sellos && !enCurso) return 'Todavía no ha coloreado ninguna hoja.';
  const partes = [];
  if (sellos) partes.push(`${sellos} de ${NUM_LAMINAS} hojas selladas`);
  if (enCurso) partes.push(enCurso === 1 ? '1 hoja empezada' : `${enCurso} hojas empezadas`);
  return `Lleva ${partes.join(' y ')}. Ábrelo y mira sus láminas.`;
}

function textos({ nombre, visita, sellos, enCurso, error }) {
  if (error)
    return {
      titulo: 'Pasaporte para colorear',
      parrafo:
        'Tu navegador no pudo iniciar el 3D o cargar las láminas. Recarga la página o prueba con otro navegador.',
      boton: 'Recargar',
    };
  if (visita)
    return {
      titulo: nombre ? `Pasaporte de ${nombre.split(' ')[0]}` : 'Pasaporte para colorear',
      parrafo: avanceVisita(sellos, enCurso),
      boton: 'Ver su pasaporte',
    };
  return {
    titulo: 'Pasaporte para colorear',
    parrafo: `${NUM_LAMINAS} hojas con la fauna y la flora de Colombia. Elige una especie, coloréala por números y recibe su sello.`,
    boton: nombre ? 'Abrir mi pasaporte' : 'Abrir',
  };
}

export function Portada() {
  const oculta = useTienda((ui) => ui.vista !== 'portada');
  const listo = useTienda((ui) => ui.listo);
  const error = useTienda((ui) => ui.error);
  const visita = useTienda(esVisita);
  const nombre = useTienda(() => partida.who.nombre);
  const sellos = useTienda(selladas);
  const enCurso = useTienda(() => (listo ? empezadas() : 0));
  const pideToque = useTienda((ui) => ui.pideToque);
  const { titulo, parrafo, boton } = textos({ nombre, visita, sellos, enCurso, error });
  return (
    <main id="home" className={oculta ? 'fuera' : ''}>
      <h1>{titulo}</h1>
      <p>{parrafo}</p>
      <p id="pideToque" className={pideToque ? 'on' : ''} aria-hidden={!pideToque}>
        Toca la pantalla y luego inclina el celular
      </p>
      <button
        type="button"
        className="btn"
        id="abrir"
        disabled={!listo && !error}
        onClick={error ? () => location.reload() : entrarAlPasaporte}
      >
        {listo || error ? boton : 'Cargando…'}
      </button>
      <div className="bajo">
        <button type="button" className="btn sec" id="mio2" hidden={!visita} onClick={volverAlMio}>
          Hacer el mío
        </button>
        <button
          type="button"
          className="btn"
          id="bCred"
          aria-haspopup="dialog"
          onClick={() => setUi({ dialogo: 'creditos' })}
        >
          Créditos
        </button>
      </div>
    </main>
  );
}
