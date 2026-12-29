/** Datos personales: nombre, foto y firma. Se quedan en el navegador; al QR solo van el nombre y la firma. */
import { altoPara, ANCHO, dibujarTrazos, vectorizar } from '@/compartir/trazos.js';
import { crearLienzo } from '@/nucleo/util.js';
import { guardar, partida } from '@/nucleo/partida.js';
import { avisar, setUi } from '@/nucleo/tienda.js';
import { retratos } from '@/motor/laminas/pasaporte.js';
import { moverCamara } from '@/motor/libro/camara.js';
import { calcularAccesos, datosAlDia, encuadreDe, mostrar } from './navegacion.js';

const abrirImagen = (src) =>
  new Promise((ok) => {
    if (!src) return ok(null);
    const m = new Image();
    m.onload = () => ok(m);
    m.onerror = () => ok(null);
    m.src = src;
  });

/** Imagen de la firma → trazos que caben en el código QR. */
function trazosDe(imagen) {
  if (!imagen) return null;
  const alto = altoPara(imagen.width, imagen.height);
  const c = crearLienzo(ANCHO, alto).getContext('2d');
  c.imageSmoothingQuality = 'high';
  c.drawImage(imagen, 0, 0, ANCHO, alto);
  return vectorizar(c.getImageData(0, 0, ANCHO, alto).data, alto);
}

/** Firma que llegó en un enlace → imagen para la hoja de datos. */
function imagenDe(trazos) {
  const escala = 3;
  const lienzo = crearLienzo(ANCHO * escala, trazos.alto * escala);
  dibujarTrazos(lienzo.getContext('2d'), trazos, escala);
  return lienzo;
}

export async function cargarRetratos() {
  const { who } = partida;
  [retratos.foto, retratos.firma] = await Promise.all([abrirImagen(who.foto), abrirImagen(who.firma)]);
  if (retratos.firma) who.trazos = trazosDe(retratos.firma);
  else if (who.trazos) retratos.firma = imagenDe(who.trazos);
}

let espera = 0;
/** Cambia un dato y lo lleva a la hoja del pasaporte mientras se escribe. */
export function cambiarDato(campo, valor) {
  partida.who[campo] = valor;
  avisar();
  clearTimeout(espera);
  espera = setTimeout(() => {
    datosAlDia(true);
    guardar();
  }, 60);
}

export async function ponerFoto(archivo) {
  const url = URL.createObjectURL(archivo);
  const m = await abrirImagen(url);
  if (m) {
    // se reduce antes de guardar: una foto de celular no cabe en localStorage
    const k = Math.max(360 / m.width, 470 / m.height);
    const c = crearLienzo(m.width * k, m.height * k);
    c.getContext('2d').drawImage(m, 0, 0, c.width, c.height);
    const foto = c.toDataURL('image/jpeg', 0.82);
    retratos.foto = await abrirImagen(foto);
    cambiarDato('foto', foto);
  }
  URL.revokeObjectURL(url);
}

export function quitarFoto() {
  retratos.foto = null;
  cambiarDato('foto', '');
}

export async function ponerFirma(dataUrl) {
  retratos.firma = await abrirImagen(dataUrl);
  partida.who.trazos = trazosDe(retratos.firma);
  cambiarDato('firma', dataUrl);
}

export function terminarDatos() {
  partida.who.fecha ||= Date.now();
  guardar();
  datosAlDia(true);
  setUi({ pagina: 1 });
  mostrar('libro');
  moverCamara(encuadreDe('libro'), 900).then(calcularAccesos);
}
