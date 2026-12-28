import { LUGAR } from '@/datos/especies.js';
import { entintar } from '@/motor/laminas/papel.js';
import { duracion, fechaCorta, hora } from '@/nucleo/fechas.js';
import { crearLienzo, fuente } from '@/nucleo/util.js';

/* ---------- sellos ---------- */
export const LADO_SELLO = 490;

export const posicionSello = (L) => [838, 1296, [-0.2, 0.13, -0.1, 0.22, 0.08, -0.16][L.i % 6]];

const TINTAS_SELLO = ['#1d4fa3', '#a3213c', '#0e7355', '#5a2f8e', '#b4480f'];

const cacheSellos = {};

export function selloDe(L, st) {
  const id = L.key + st.done;
  if (cacheSellos[id]) return cacheSellos[id];
  const S = 600,
    cv = crearLienzo(S, S),
    c = cv.getContext('2d'),
    k = TINTAS_SELLO[L.i % 5],
    sh = L.i % 4;
  c.translate(S / 2, S / 2);
  const shape = (r) => {
    c.beginPath();
    if (sh === 0) c.arc(0, 0, r, 0, 7);
    else if (sh === 1) c.roundRect(-r * 1.02, -r * 0.82, r * 2.04, r * 1.64, r * 0.16);
    else if (sh === 2)
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 1.06, Math.sin(a) * r * 1.0);
      }
    else c.ellipse(0, 0, r * 1.04, r * 0.86, 0, 0, 7);
    c.closePath();
  };
  shape(280);
  c.fillStyle = '#fffdf6e8';
  c.fill();
  c.strokeStyle = k;
  c.fillStyle = k;
  c.lineWidth = 13;
  shape(268);
  c.stroke();
  c.lineWidth = 4;
  shape(246);
  c.stroke();
  // arriba la especie; en la franja, fecha y hora; abajo, lugar y tiempo coloreando
  const al = sh ? -1 : 0,
    vw = L.vig.width,
    vh = L.vig.height,
    q = Math.min(230 / vw, 138 / vh);
  c.drawImage(entintar(L.vig, vw, vh, [k, k]), (-vw * q) / 2, -84 - (vh * q) / 2 + al * 4, vw * q, vh * q);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const fit = (t, y, sz, mw, w = 800) => {
      c.font = fuente(sz, w);
      const m = c.measureText(t).width;
      if (m > mw) c.font = fuente((sz * mw) / m, w);
      c.fillText(t, 0, y);
    },
    fr = () => c.fillRect(-226, 0, 452, 82);
  fit('COLOMBIA', sh ? -178 : -190, 36, sh === 1 ? 420 : 260);
  fr();
  c.save();
  c.globalCompositeOperation = 'destination-out';
  fit(fechaCorta(st.done), 25, 39, 400);
  fit(hora(st.done).toUpperCase(), 61, 30, 300, 700);
  c.restore();
  c.globalCompositeOperation = 'destination-over';
  c.fillStyle = '#fffdf6';
  fr();
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = k;
  fit(L.place.toUpperCase(), 108, 35, 350);
  fit(LUGAR[L.key][0], 137, 20, 300, 700);
  if (st.t) {
    c.fillRect(-120, 153, 240, 2.5);
    fit('COLOREADO EN ' + duracion(st.t).toUpperCase(), 173, 24, sh === 1 ? 420 : sh === 3 ? 270 : 300);
  }
  // desgaste de tinta
  c.globalCompositeOperation = 'destination-out';
  let s = L.i * 77 + 5;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 520; i++) {
    c.globalAlpha = 0.25 + rnd() * 0.5;
    c.beginPath();
    c.arc((rnd() - 0.5) * S, (rnd() - 0.5) * S, rnd() ** 3 * 6 + 0.6, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'destination-over';
  shape(272);
  c.fillStyle = '#fffdf6cc';
  c.fill();
  return (cacheSellos[id] = cv);
}
