/** Láminas en PDF y PNG, y la tarjeta con el código QR. */
import { crearLienzo } from '@/nucleo/util.js';
import { avanceDe, conNombreEnQR, fraccion, partida } from '@/nucleo/partida.js';
import { leer, setUi } from '@/nucleo/tienda.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { crearPdf, lienzoCarta } from '@/motor/laminas/exportar.js';
import { papelSeguridad } from '@/motor/laminas/papel.js';

const ES_IOS =
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const nombreArchivo = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

const aPng = (lienzo) =>
  new Promise((ok, no) =>
    lienzo.toBlob((b) => (b ? ok(b) : no(new Error('El navegador no pudo crear la imagen'))), 'image/png'),
  );

/**
 * Entrega un archivo y devuelve el mensaje para la persona. En iOS usa la hoja de compartir, que permite
 * guardar en Fotos o Archivos e imprimir; un enlace de descarga no funciona con la app instalada.
 */
async function entregar(nombre, blob) {
  if (ES_IOS) {
    const archivo = new File([blob], nombre, { type: blob.type });
    if (navigator.canShare?.({ files: [archivo] })) {
      try {
        await navigator.share({ files: [archivo] });
        return `Listo: ${nombre}.`;
      } catch (e) {
        if (e.name === 'AbortError') return 'No se guardó. Puedes intentarlo otra vez.';
      }
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = nombre;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  return `Listo, se descargó ${nombre}.`;
}

/* ---------- láminas ---------- */
export function abrirDescargas(especie, version) {
  setUi({ dialogo: 'exporta', exporta: { especie, version, aviso: '' } });
}
export const elegirVersion = (version) => setUi({ exporta: { ...leer().exporta, version } });

/** Versiones que se pueden bajar. "Como la llevo" solo aparece con la lámina a medias. */
export function versionesDe(lamina) {
  const p = fraccion(lamina);
  return [
    ['blanco', 'En blanco, con números'],
    ['color', 'Coloreada, como guía'],
    ...(p > 0 && p < 1 ? [['avance', 'Como la llevo']] : []),
  ];
}

const avisarExporta = (aviso) => setUi({ exporta: { ...leer().exporta, aviso } });

async function preparar(tarea) {
  avisarExporta('Preparando el archivo…');
  await new Promise((r) => setTimeout(r, 30)); // deja pintar el aviso antes de ocupar el hilo
  try {
    avisarExporta(await tarea());
  } catch (e) {
    console.error(e);
    avisarExporta('No se pudo crear el archivo. Intenta otra vez.');
  }
}

export const descargarPdf = (L, version) =>
  preparar(async () =>
    entregar(`${nombreArchivo(L.name)}-${version}.pdf`, await crearPdf([[L, version, avanceDe(L)]])),
  );

export const descargarPng = (L, version) =>
  preparar(async () =>
    entregar(
      `${nombreArchivo(L.name)}-${version}.png`,
      await aPng(lienzoCarta(L, version, avanceDe(L), 2200)),
    ),
  );

export const descargarCuaderno = () =>
  preparar(async () =>
    entregar('cuaderno-fauna-y-flora.pdf', await crearPdf(LAMINAS.map((L) => [L, 'blanco', avanceDe(L)]))),
  );

/* ---------- tarjeta con el QR ---------- */
export async function descargarTarjeta(lienzoQR, resumen) {
  const c = crearLienzo(1080, 1350);
  const x = c.getContext('2d');
  const centro = 540;
  const texto = (t, y, fuente, color, max) => {
    x.font = fuente;
    x.fillStyle = color;
    x.fillText(t, centro, y, max);
  };
  x.drawImage(papelSeguridad('L', 0, 1), 0, 0, 1080, 1350 * 1.136);
  x.fillStyle = '#6d1230';
  x.fillRect(0, 0, 1080, 250);
  x.textAlign = 'center';
  texto('Pasaporte para colorear', 122, '84px Marcellus,serif', '#f0cd7c');
  texto(resumen, 190, '600 36px Figtree,sans-serif', '#f0cd7c');
  // el QR se agranda por un número entero para que la cámara lo lea bien
  x.imageSmoothingEnabled = false;
  x.fillStyle = '#fff';
  x.fillRect(190, 310, 700, 700);
  const modulos = lienzoQR.width / 14;
  const lado = Math.floor(700 / modulos) * modulos;
  x.drawImage(lienzoQR, centro - lado / 2, 660 - lado / 2, lado, lado);
  const { nombre } = partida.who;
  if (nombre && conNombreEnQR()) texto(nombre.slice(0, 30), 1110, '62px Marcellus,serif', '#3d0a1e', 960);
  texto('Escanea y mira mi avance', 1190, '600 38px Figtree,sans-serif', '#3d0a1e');
  texto('Recuerdo para jugar. No es un documento oficial.', 1290, '400 26px Figtree,sans-serif', '#4c6a70');
  return entregar('mi-pasaporte-qr.png', await aPng(c));
}
