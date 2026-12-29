import { useEffect } from 'react';
import { guardar, partida } from '@/nucleo/partida.js';
import { leer, setUi, useTienda } from '@/nucleo/tienda.js';
import { efectos } from '@/motor/audio/efectos.js';
import { musica } from '@/motor/audio/musica.js';
import { alternarInclinacion, ES_TACTIL, quiereInclinacion } from '@/juego/inclinacion.js';
import { BotonIcono } from './Icono.jsx';

const AJUSTES = ES_TACTIL ? 'Sonido y movimiento' : 'Música y sonido';

export function BotonSonido(props) {
  const abierto = useTienda((ui) => ui.audio);
  const suena = useTienda(() => partida.snd || (partida.mus && partida.vol > 0));
  return (
    <BotonIcono
      icono={suena ? 'sonido' : 'silencio'}
      className="ico son"
      nombre={AJUSTES}
      aria-expanded={abierto}
      onClick={() => setUi({ audio: !leer().audio })}
      {...props}
    />
  );
}

export function Interruptor({ activo, alCambiar, children, ...resto }) {
  return (
    <button type="button" className="sw" role="switch" aria-checked={activo} onClick={alCambiar} {...resto}>
      {children}
      <i />
    </button>
  );
}

const PROBLEMAS = {
  negada:
    'El permiso de movimiento está bloqueado. Cierra Safari del todo, vuelve a entrar y toca «Permitir».',
  'sin-sensor':
    'No llega señal del sensor. En los ajustes del sitio, permite «Sensores de movimiento», o abre la página en Chrome o Safari.',
};

function Movimiento() {
  const activo = useTienda(quiereInclinacion);
  const problema = useTienda((ui) => PROBLEMAS[ui.inclinacion]);
  return (
    <>
      <Interruptor activo={activo} alCambiar={alternarInclinacion}>
        Mover al inclinar
      </Interruptor>
      <p className="problema" role="status">
        {activo && problema}
      </p>
    </>
  );
}

export function PanelSonido() {
  const abierto = useTienda((ui) => ui.audio);
  const conMusica = useTienda(() => partida.mus);
  const conEfectos = useTienda(() => partida.snd);
  const volumen = useTienda(() => Math.round(partida.vol * 100));

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e) => e.target.closest('#audio,.son') || setUi({ audio: false });
    document.addEventListener('pointerdown', cerrar, true);
    return () => document.removeEventListener('pointerdown', cerrar, true);
  }, [abierto]);

  const alternarMusica = () => {
    partida.mus = !partida.mus;
    guardar();
    if (partida.mus) musica.iniciar();
    else musica.poner();
  };
  const alternarEfectos = () => {
    partida.snd = !partida.snd;
    guardar();
    if (partida.snd) efectos.pop(4);
  };
  const cambiarVolumen = (e) => {
    partida.vol = e.target.value / 100;
    musica.poner(0.05);
    guardar();
  };

  return (
    <div id="audio" className="panel" role="group" aria-label={AJUSTES} hidden={!abierto}>
      <Interruptor activo={conMusica} alCambiar={alternarMusica}>
        Música
      </Interruptor>
      <label htmlFor="rVol">Volumen de la música</label>
      <input
        type="range"
        id="rVol"
        min="0"
        max="100"
        step="1"
        value={volumen}
        disabled={!conMusica}
        onChange={cambiarVolumen}
      />
      <Interruptor activo={conEfectos} alCambiar={alternarEfectos}>
        Efectos de sonido
      </Interruptor>
      {ES_TACTIL && <Movimiento />}
    </div>
  );
}
