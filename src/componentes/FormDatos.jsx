import { useEffect, useRef } from 'react';
import { partida } from '@/nucleo/partida.js';
import { useTienda } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { cambiarDato, ponerFoto, quitarFoto, terminarDatos } from '@/juego/titular.js';
import { Firma } from './Firma.jsx';

function Campo({ id, campo, etiqueta, ...resto }) {
  const valor = useTienda(() => partida.who[campo]);
  return (
    <>
      <label htmlFor={id}>{etiqueta}</label>
      <input
        type="text"
        id={id}
        value={valor}
        onChange={(e) => cambiarDato(campo, e.target.value)}
        enterKeyHint="done"
        {...resto}
      />
    </>
  );
}

export function FormDatos() {
  const visible = useTienda((ui) => ui.vista === 'datos');
  const listo = useTienda((ui) => ui.listo);
  const favorita = useTienda(() => partida.who.fav);
  const conFoto = useTienda(() => !!partida.who.foto);
  const formulario = useRef(null);
  const archivo = useRef(null);

  useEffect(() => {
    // en el celular no se enfoca: el teclado taparía la hoja que se está llenando
    if (visible && innerWidth > 700) formulario.current.querySelector('input').focus();
  }, [visible]);

  const enviar = (e) => {
    e.preventDefault();
    document.activeElement.blur();
    terminarDatos();
  };
  const elegirFoto = (e) => {
    const [foto] = e.target.files;
    e.target.value = '';
    if (foto) ponerFoto(foto);
  };

  return (
    <form id="form" className="panel" ref={formulario} hidden={!visible} autoComplete="off" onSubmit={enviar}>
      <h2>Datos del titular</h2>
      <Campo
        id="fNombre"
        campo="nombre"
        etiqueta="Nombre"
        maxLength={34}
        placeholder="Como quieras que aparezca"
      />
      <Campo
        id="fCiudad"
        campo="ciudad"
        etiqueta="Lugar de origen"
        maxLength={28}
        placeholder="De dónde eres"
      />
      <Campo id="fCumple" campo="cumple" etiqueta="Cumpleaños" maxLength={24} placeholder="Día y mes" />
      <label htmlFor="fFav">Especie favorita</label>
      <select id="fFav" value={favorita} onChange={(e) => cambiarDato('fav', e.target.value)}>
        <option value="">Escoge una</option>
        {listo &&
          LAMINAS.map((l) => (
            <option key={l.key} value={l.key}>
              {l.name}
            </option>
          ))}
      </select>
      <div className="fila">
        <button type="button" className="btn sec" onClick={() => archivo.current.click()}>
          Subir una foto
        </button>
        <button type="button" className="txt" hidden={!conFoto} onClick={quitarFoto}>
          Quitar foto
        </button>
        <input type="file" ref={archivo} accept="image/*" hidden aria-label="Foto" onChange={elegirFoto} />
      </div>
      <Firma visible={visible} />
      <small>
        Tus datos y tu foto se quedan en este navegador. No pongas números de documento: esto es para jugar.
      </small>
    </form>
  );
}
