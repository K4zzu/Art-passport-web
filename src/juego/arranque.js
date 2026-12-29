/** Carga las láminas, arma la escena 3D y pone a andar el ciclo de animación. */
import { MENOS_MOVIMIENTO, HOJA, crearLienzo, curvas } from '@/nucleo/util.js';
import { avanceDe, guardar, partida, recuperar } from '@/nucleo/partida.js';
import { esVertical, medirMargenes } from '@/nucleo/pantalla.js';
import { refs } from '@/nucleo/refs.js';
import { leer, setUi } from '@/nucleo/tienda.js';
import { musica } from '@/motor/audio/musica.js';
import { cargarLaminas, LAMINAS } from '@/motor/laminas/niveles.js';
import { papelSeguridad } from '@/motor/laminas/papel.js';
import { pintarContratapa, pintarInstrucciones } from '@/motor/laminas/pasaporte.js';
import { cuadro } from '@/motor/libro/animacion.js';
import { aplicarCamara, moverCamara, redimensionar } from '@/motor/libro/camara.js';
import { crearEntorno, crearMundo } from '@/motor/libro/escena.js';
import { mundo } from '@/motor/libro/mundo.js';
import { pintarTapas, prepararHojas, texturaDe } from '@/motor/libro/texturas.js';
import { conectarGestos } from './gestos.js';
import { conectarInclinacion } from './inclinacion.js';
import { medirLienzo, redibujar, taller, vistaCompleta } from './hoja2d.js';
import { calcularAccesos, colocarAccesos, encuadreDe, mostrar, paradaCerca } from './navegacion.js';
import { iniciarCronometro } from './pintar.js';
import { cargarRetratos } from './titular.js';
import { alCambiarEnlace, leerEnlace } from './visitas.js';

const PESO_LAMINAS = 2.99; // MB sin comprimir, para la barra de carga
const FUENTES = [
  '40px Marcellus',
  '700 30px "B612 Mono"',
  '400 30px "B612 Mono"',
  '400 20px Figtree',
  '600 20px Figtree',
  '700 20px Figtree',
  '800 20px Figtree',
  'italic 400 20px Figtree',
];

function cargando(avance, texto) {
  const { carga } = leer();
  setUi({ carga: { ...carga, avance: Math.max(carga.avance, avance), texto: texto || carga.texto } });
}
/** Cede el hilo para que la pantalla de carga siga viva entre pasos pesados. */
const respiro = () => new Promise((r) => setTimeout(r, 45));

async function terminarCarga() {
  cargando(100, 'Listo');
  await new Promise((r) => setTimeout(r, Math.max(420, 1300 - performance.now())));
  setUi({ carga: { ...leer().carga, termino: true } });
}

/** Dibuja una hoja del libro en un lienzo a la escala dada y la vuelve textura. */
function texturaPintada(escala, pintar) {
  const lienzo = crearLienzo(HOJA.w * escala, HOJA.h * escala);
  const c = lienzo.getContext('2d');
  c.scale(escala, escala);
  pintar(c);
  return texturaDe(lienzo);
}

let relojTamano = 0;
function alCambiarTamano() {
  medirMargenes();
  redimensionar();
  setUi({ vertical: esVertical(), pagina: paradaCerca(leer().pagina) });
  if (taller.lamina) {
    medirLienzo();
    taller.vista = vistaCompleta();
    redibujar();
  }
  clearTimeout(relojTamano);
  relojTamano = setTimeout(() => {
    const { ocupado, modo } = leer();
    if (!ocupado && ['portada', 'libro', 'datos'].includes(modo))
      moverCamara(encuadreDe(modo), 400).then(calcularAccesos);
  }, 120);
}

/* Los celulares sueltan el contexto WebGL cuando la app pasa un rato en segundo plano. */
function cuidarContexto() {
  refs.gl.addEventListener('webglcontextrestored', () => {
    crearEntorno();
    mundo.R.shadowMap.needsUpdate = true;
    mundo.dirty = true;
  });
}

async function arrancar() {
  medirMargenes();
  recuperar();
  cargando(22, 'Trayendo las láminas');
  await cargarLaminas((mb) => cargando(22 + 36 * Math.min(1, mb / PESO_LAMINAS)));
  cargando(64, 'Afinando las tintas');
  // el canvas no espera a las fuentes: hay que tenerlas antes de pintar la primera hoja
  await Promise.all(FUENTES.map((f) => document.fonts.load(f, 'Áa'))).catch(() => {});
  for (const lamina of LAMINAS) {
    const avance = avanceDe(lamina);
    avance.open = avance.done || avance.f.includes('1') ? 1 : 0;
    delete avance.hideStamp;
    delete avance.bare;
  }
  if (leerEnlace()) LAMINAS.forEach(avanceDe);
  await cargarRetratos();

  cargando(74, 'Sembrando el bosque');
  await respiro();
  crearMundo(refs.gl);
  mundo.onFrame = colocarAccesos;

  cargando(88, 'Imprimiendo el papel');
  await respiro();
  mundo.blank = texturaPintada(0.2, (c) => c.drawImage(papelSeguridad('L'), 0, 0, HOJA.w, HOJA.h));
  mundo.inM.map = texturaPintada(0.8, pintarInstrucciones);
  mundo.ibc.map = texturaPintada(0.8, pintarContratapa);
  pintarTapas();
  prepararHojas(0);
  redimensionar();

  cargando(96, 'Encuadernando');
  await respiro();
  const portada = encuadreDe('portada');
  mundo.C = { ...portada, ph: portada.ph + 0.35, az: portada.az - 1.1, d: portada.d * 1.25 };
  mostrar('portada');
  aplicarCamara();
  mundo.R.shadowMap.needsUpdate = true;
  mundo.R.render(mundo.sc, mundo.cam);

  conectarGestos();
  musica.escucharToques();
  conectarInclinacion();
  iniciarCronometro();
  cuidarContexto();
  addEventListener('resize', alCambiarTamano);
  addEventListener('hashchange', alCambiarEnlace);
  addEventListener('pagehide', () => leer().modo === 'color' && guardar());

  setUi({ listo: true });
  await terminarCarga();
  moverCamara(portada, MENOS_MOVIMIENTO ? 1 : 1900, curvas.o);
  requestAnimationFrame(function ciclo(t) {
    cuadro(t);
    requestAnimationFrame(ciclo);
  });
  // la música pesa 1 MB: se adelanta solo si está encendida y no hay ahorro de datos
  if (partida.mus && !navigator.connection?.saveData) setTimeout(musica.preparar, 600);
}

let arranque = null;
/** Arranca una sola vez, aunque React monte el componente dos veces en desarrollo. */
export const iniciar = () =>
  (arranque ??= arrancar().catch((e) => {
    console.error(e);
    setUi({ error: true, modo: 'portada', vista: 'portada', carga: { ...leer().carga, termino: true } });
  }));
