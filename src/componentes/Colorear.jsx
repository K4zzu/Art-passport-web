import { useEffect, useRef } from 'react';
import { duracion, reloj } from '@/nucleo/fechas.js';
import { luminancia } from '@/nucleo/util.js';
import { avanceDe, fraccion, porcentaje } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { abrirDescargas } from '@/juego/descargas.js';
import { verCompleta } from '@/juego/hoja2d.js';
import { abrirFicha, salirDeLamina } from '@/juego/lamina.js';
import { darPista, deshacer, elegirColor, faltan, llenarColor, ocultarDato } from '@/juego/pintar.js';
import { BotonIcono, Icono } from './Icono.jsx';
import { BotonSonido } from './Sonido.jsx';

const MENOS_MOVIMIENTO = matchMedia('(prefers-reduced-motion:reduce)').matches;

function Color({ lamina, indice }) {
  const boton = useRef(null);
  const quedan = useTienda(() => faltan(lamina, indice));
  const elegido = useTienda((ui) => ui.color === indice);
  const [nombre, tono] = lamina.pal[indice];

  useEffect(() => {
    if (elegido)
      boton.current.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: MENOS_MOVIMIENTO ? 'auto' : 'smooth',
      });
  }, [elegido]);

  return (
    <button
      type="button"
      ref={boton}
      className={quedan ? 'chip' : 'chip ok'}
      aria-pressed={elegido}
      aria-label={`Color ${indice + 1}, ${nombre}, ${quedan ? `faltan ${quedan}` : 'completo'}`}
      style={{
        '--c': tono,
        '--t': luminancia(tono) < 0.55 ? '#fff' : '#2a1018',
        '--p': 100 * (1 - quedan / lamina.need[indice]),
        '--i': Math.min(indice, 16),
      }}
      onClick={() => elegirColor(indice)}
    >
      <i>{indice + 1}</i>
      <span>
        {nombre}
        <small>{!quedan ? 'Completo' : quedan === 1 ? 'Falta 1' : `Faltan ${quedan}`}</small>
      </span>
    </button>
  );
}

function Titulo({ lamina }) {
  const avance = useTienda(() => porcentaje(fraccion(lamina)));
  const tiempo = useTienda(() => {
    const { done, t } = avanceDe(lamina);
    if (done) return t ? `, ${duracion(t)}` : '';
    return `, ${reloj(t || 0)}`;
  });
  return (
    <div id="tit">
      <div>
        <h2>{lamina.name}</h2>
        <span>
          {avance} %<i> {avance === 100 ? 'coloreada' : 'coloreado'}</i>
          {tiempo}
        </span>
      </div>
    </div>
  );
}

function Herramientas({ lamina }) {
  const puedeDeshacer = useTienda((ui) => ui.puedeDeshacer);
  const nadaQueLlenar = useTienda((ui) => ui.color < 0 || !faltan(lamina, ui.color));
  return (
    <div id="herr" role="toolbar" aria-label="Herramientas">
      <BotonIcono
        icono="bombillo"
        id="saber"
        nombre="Curiosidades de esta especie"
        titulo="Curiosidades"
        onClick={() => abrirFicha(lamina.key)}
      />
      <BotonIcono icono="deshacer" id="undo" nombre="Deshacer" disabled={!puedeDeshacer} onClick={deshacer} />
      <BotonIcono
        icono="lupa"
        id="pista"
        nombre="Mostrar dónde falta este color"
        titulo="¿Dónde falta?"
        disabled={nadaQueLlenar}
        onClick={darPista}
      />
      <BotonIcono
        icono="balde"
        id="balde"
        nombre="Llenar todas las zonas de este número"
        titulo="Llenar todo este número"
        disabled={nadaQueLlenar}
        onClick={llenarColor}
      />
      <BotonIcono
        icono="completa"
        id="fit"
        nombre="Ver la hoja completa"
        titulo="Ver completa"
        onClick={verCompleta}
      />
    </div>
  );
}

export function Colorear() {
  const oculto = useTienda((ui) => ui.vista !== 'color');
  const clave = useTienda((ui) => ui.lamina);
  const aviso = useTienda((ui) => ui.aviso);
  const dato = useTienda((ui) => ui.dato);
  const lamina = LAMINAS.find((l) => l.key === clave);
  if (!lamina) return null;
  return (
    <>
      <section id="color" hidden={oculto} aria-label="Colorear">
        <div className="arriba">
          <BotonIcono icono="atras" id="volver" nombre="Volver al pasaporte" onClick={salirDeLamina} />
          <Titulo key={`t-${clave}`} lamina={lamina} />
          <button
            type="button"
            className="btn sec"
            id="imprimir"
            aria-label="Descargar o imprimir"
            onClick={() => abrirDescargas(clave, fraccion(lamina) >= 1 ? 'color' : 'blanco')}
          >
            <Icono nombre="descargar" />
            <span>Descargar</span>
          </button>
          <BotonSonido />
        </div>
        <div id="pal" role="group" aria-label="Paleta">
          {lamina.pal.map((_, c) => (
            <Color key={`${clave}-${c}`} lamina={lamina} indice={c} />
          ))}
        </div>
        <Herramientas lamina={lamina} />
        <div id="tips" role="status" className={aviso.visible ? 'on' : ''}>
          {aviso.texto}
        </div>
      </section>
      <button type="button" id="dato" className="panel" hidden={!dato.visible} onClick={ocultarDato}>
        <b>¿Sabías que…?</b>
        <span>{dato.texto}</span>
      </button>
    </>
  );
}
