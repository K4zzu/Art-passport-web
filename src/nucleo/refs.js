/**
 * Elementos del DOM que el motor necesita tocar en cada fotograma (lienzos y botones anclados al libro).
 * React los registra con `ref={anotar('nombre')}`; el motor los lee sin provocar renders.
 */
export const refs = {};

const anotadores = {};
export const anotar = (nombre) =>
  (anotadores[nombre] ??= (nodo) => {
    refs[nombre] = nodo;
  });
