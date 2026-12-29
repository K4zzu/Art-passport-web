import { useEffect, useRef } from 'react';
import { HOJA } from '@/nucleo/util.js';
import { avanceDe, partida } from '@/nucleo/partida.js';
import { dibujarArte } from '@/motor/laminas/dibujo.js';
import { pintarSellos } from '@/motor/laminas/hojas.js';
import { entintar, TINTES_VINETA, tintaDe } from '@/motor/laminas/papel.js';
import { pintarContratapa, pintarDatos, pintarInstrucciones } from '@/motor/laminas/pasaporte.js';

/** Lienzo que se pinta solo cuando entra en pantalla: en el celular no se dibujan 30 láminas de una vez. */
export function Miniatura({ ancho, alto, pintar }) {
  const lienzo = useRef(null);
  useEffect(() => {
    const observador = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      observador.disconnect();
      const c = lienzo.current.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      pintar(c);
    });
    observador.observe(lienzo.current);
    return () => observador.disconnect();
    // cada miniatura se monta de nuevo al abrir su ventana, así que se pinta una vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <canvas ref={lienzo} width={ancho} height={alto} aria-hidden="true" />;
}

/** Dibuja la lámina a color o, si no se ha empezado, su grabado. Mide 1000×1300 antes de escalar. */
export function pintarResumen(c, lamina, { escala, relleno, grabado, linea }) {
  c.scale(escala, escala);
  c.fillStyle = '#fffdf8';
  c.fillRect(0, 0, 1000, 1300);
  if (relleno) {
    dibujarArte(c, lamina, { fills: relleno, ...linea });
    return;
  }
  const { vig } = lamina;
  const razon = vig.width / vig.height;
  const w = Math.min(grabado[0], grabado[1] * razon);
  const h = w / razon;
  c.drawImage(entintar(vig, w, h, TINTES_VINETA[tintaDe(lamina.pg)]), 500 - w / 2, 650 - h / 2);
}

export const pintarIndice = (lamina) => (c) => {
  const { open, f } = avanceDe(lamina);
  pintarResumen(c, lamina, {
    escala: 0.3,
    relleno: open ? (i) => f[i] === '1' : null,
    grabado: [820, 1060],
    linea: { thin: 0.6, hlw: 4 },
  });
};

const HOJAS = {
  instrucciones: pintarInstrucciones,
  datos: (c) => pintarDatos(c, partida),
  sellos: (c) => pintarSellos(c, partida),
  creditos: pintarContratapa,
};
export const pintarHojaChica = (cual) => (c) => {
  c.scale(300 / HOJA.w, 390 / HOJA.h);
  HOJAS[cual](c);
};
