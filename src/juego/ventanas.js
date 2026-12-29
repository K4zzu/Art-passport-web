/** Cierre de las ventanas modales: primero la animación, después el cierre real. */
import { MENOS_MOVIMIENTO } from '@/nucleo/util.js';
import { leer, setUi } from '@/nucleo/tienda.js';

const SALIDA = MENOS_MOVIMIENTO ? 0 : 240; // ms; igual que .capa.cerrando en ventanas.css

/* Se hace con un reloj y no con transiciones de `display`, que muchas versiones de Safari no animan. */
export function cerrarDialogo() {
  if (!leer().dialogo || leer().cerrando) return;
  setUi({ cerrando: true });
  setTimeout(() => setUi({ dialogo: null, cerrando: false }), SALIDA);
}
