import { esVisita, partida, selladas } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { entrarAlPasaporte } from '@/juego/gestos.js';
import { volverAlMio } from '@/juego/visitas.js';

function textos({ nombre, visita, sellos, error }) {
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
      parrafo:
        sellos === 12
          ? 'Pasaporte completo: las doce hojas ya tienen su sello.'
          : sellos
            ? `Lleva ${sellos} de 12 hojas selladas. Ábrelo y mira sus láminas.`
            : 'Todavía no tiene hojas selladas, pero ya empezó su viaje.',
      boton: 'Ver su pasaporte',
    };
  return {
    titulo: 'Pasaporte para colorear',
    parrafo:
      'Doce hojas con la fauna y la flora de Colombia. Elige una especie, coloréala por números y recibe su sello.',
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
  const pideToque = useTienda((ui) => ui.pideToque);
  const { titulo, parrafo, boton } = textos({ nombre, visita, sellos, error });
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
      <button type="button" className="btn sec" id="mio2" hidden={!visita} onClick={volverAlMio}>
        Hacer el mío
      </button>
    </main>
  );
}
