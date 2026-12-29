import { useEffect } from 'react';
import { anotar } from '@/nucleo/refs.js';
import { iniciar } from '@/juego/arranque.js';
import { Portada } from './Portada.jsx';
import { Libro } from './Libro.jsx';
import { FormDatos } from './FormDatos.jsx';
import { Colorear } from './Colorear.jsx';
import { Sellada } from './Sellada.jsx';
import { BotonSonido, PanelSonido } from './Sonido.jsx';
import { Indice } from './Indice.jsx';
import { Descargar } from './Descargar.jsx';
import { Compartir } from './Compartir.jsx';
import { Ficha } from './Ficha.jsx';
import { Creditos } from './Creditos.jsx';
import { useTienda } from '@/nucleo/tienda.js';

export default function Pasaporte() {
  const enPortada = useTienda((ui) => ui.vista === 'portada');
  useEffect(() => {
    iniciar();
  }, []);
  return (
    <>
      <canvas id="gl" ref={anotar('gl')} aria-hidden="true" />
      <div id="velo" ref={anotar('velo')}>
        <canvas ref={anotar('veloLienzo')} />
      </div>
      <canvas id="sheet" ref={anotar('hoja')} role="img" aria-label="Lámina para colorear por números" />
      <Portada />
      <BotonSonido id="sonHome" hidden={!enPortada} />
      <Libro />
      <FormDatos />
      <Colorear />
      <PanelSonido />
      <Sellada />
      <Indice />
      <Descargar />
      <Compartir />
      <Ficha />
      <Creditos />
    </>
  );
}
