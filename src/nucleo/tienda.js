/**
 * Estado de la interfaz. Es una tienda mínima sobre useSyncExternalStore: los controladores de `juego/`
 * escriben con `setUi` y cada componente se suscribe solo al dato que usa.
 */
import { useSyncExternalStore } from 'react';

let ui = {
  carga: { avance: 0, texto: 'Abriendo el taller', termino: false },
  listo: false,
  error: false,
  /* qué está pasando: carga | portada | abriendo | datos | libro | entrando | color | saliendo | fin */
  modo: 'carga',
  /* qué capa de botones se ve. Va aparte del modo porque los menús salen antes de que acabe la animación */
  vista: '',
  ocupado: false,
  pagina: 0,
  vertical: innerWidth <= innerHeight,
  accesos: { L: null, R: null },
  dialogo: null, // indice | exporta | comparte | ficha | creditos
  cerrando: false, // la ventana abierta está saliendo
  especie: null, // clave de la ficha abierta
  exporta: { especie: null, version: 'blanco', aviso: '' },
  audio: false,
  pideToque: false, // el sensor de inclinación necesita un toque para arrancar
  inclinacion: 'apagada', // apagada | esperando | activa | negada | sin-sensor
  /* taller de colorear */
  lamina: null, // clave de la última lámina abierta
  color: -1,
  puedeDeshacer: false,
  aviso: { texto: '', visible: false },
  dato: { texto: '', visible: false },
  sellada: null, // clave de la lámina recién terminada
};

const oyentes = new Set();
export const leer = () => ui;
export const avisar = () => oyentes.forEach((f) => f());
export function setUi(cambios) {
  ui = { ...ui, ...cambios };
  avisar();
}

const suscribir = (f) => {
  oyentes.add(f);
  return () => oyentes.delete(f);
};

/** Lee un dato de la interfaz o de la partida. El selector debe devolver un primitivo o una referencia estable. */
export function useTienda(selector) {
  const foto = () => selector(ui);
  return useSyncExternalStore(suscribir, foto);
}
