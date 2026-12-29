import { HOJA, PANTALLA_CHICA, TAU, crearLienzo, fuente, ULTIMA } from '@/nucleo/util.js';

/* ---------- papel de seguridad: líneas finas, relieve de cordillera y guilloché ---------- */
const cachePapel = {};

export const TINTAS = [
  { p: ['#e3ece4', '#d9e5ea', '#ece5d8'], a: '#2c6e60', b: '#34597f', c: '#9a5a3c' },
  { p: ['#e9e6da', '#dde8df', '#dbe3ec'], a: '#5d6b34', b: '#2d6674', c: '#8a4a5c' },
  { p: ['#dfe7ee', '#e8e4ec', '#e6ebdd'], a: '#365a86', b: '#6a4f7c', c: '#2f7468' },
];

export function curva(c, f, a0, a1, n) {
  c.beginPath();
  for (let i = 0; i <= n; i++) {
    const p = f(a0 + ((a1 - a0) * i) / n);
    i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
  }
  c.stroke();
}

/* banda trenzada: K senos desfasados */
export function trenza(c, x, y, R, amp, n, K, a0, a1, mod = 0) {
  for (let k = 0; k < K; k++)
    curva(
      c,
      (t) => {
        const r = R + amp * Math.sin(n * t + (k * TAU) / K) * (mod ? 0.62 + 0.38 * Math.cos(mod * t) : 1);
        return [x + Math.cos(t) * r, y + Math.sin(t) * r];
      },
      a0,
      a1,
      Math.ceil((n * 22 * (a1 - a0)) / TAU),
    );
}

function roseton(c, x, y, R, n, K, a0 = 0, a1 = TAU, tw = 0.17) {
  for (let k = 1; k <= K; k++)
    curva(
      c,
      (t) => {
        const r = ((R * k) / K) * (1 + 0.17 * Math.cos(n * t + k * tw * 6));
        return [x + Math.cos(t) * r, y + Math.sin(t) * r];
      },
      a0,
      a1,
      Math.ceil((n * 18 * (a1 - a0)) / TAU) + 40,
    );
}

export function roseta(c, x, y, r, k) {
  c.save();
  c.strokeStyle = k;
  c.lineWidth = 0.9;
  trenza(c, x, y, r * 0.84, r * 0.16, 18, 6, 0, TAU);
  roseton(c, x, y, r * 0.62, 9, 7);
  c.restore();
}

export const cumbre = (X, k) =>
  [560, 800, 1010][k] +
  [90, 70, 50][k] * Math.sin(X / [310, 235, 190][k] + k * 2.1) +
  [44, 38, 26][k] * Math.sin(X / [117, 83, 71][k] + k) +
  [16, 13, 11][k] * Math.sin(X / [41, 33, 27][k] + k * 3.7);

export function papelSeguridad(side, v = 0, o = 0) {
  const id = side + v + (o ? 'o' : '');
  if (cachePapel[id]) return cachePapel[id];
  const K = PANTALLA_CHICA ? 0.76 : 0.94,
    cv = crearLienzo(HOJA.w * K, HOJA.h * K),
    c = cv.getContext('2d');
  c.scale(K, K);
  const W = HOJA.w,
    H = HOJA.h,
    T = TINTAS[v],
    R = side === 'R';
  c.save();
  if (R) {
    c.translate(W, 0);
    c.scale(-1, 1);
  } // se dibuja como hoja izquierda, con el lomo a la derecha
  let g = c.createLinearGradient(0, 0, W * 0.35, H);
  T.p.forEach((k, i) => g.addColorStop(i / 2, k));
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(W, 600, 40, W, 600, 900);
  g.addColorStop(0, '#fffdf6cc');
  g.addColorStop(1, '#fffdf600');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  // cordillera en relieve: renglones que se aprietan bajo cada cumbre
  c.lineWidth = 0.85;
  for (let j = 0; j < 196; j++) {
    const y0 = j * 8.4 - 20;
    c.strokeStyle = j % 2 ? T.a + '72' : T.b + '62';
    c.beginPath();
    for (let x = 0; x <= W; x += 7) {
      const X = R ? 2 * W - x : x;
      let y = y0;
      for (let q = 0; q < 3; q++) {
        const d = y0 - cumbre(X, q);
        if (d > 0) y -= [46, 40, 34][q] * Math.exp(-d / [95, 80, 70][q]) * Math.min(1, d / 7);
        else y += 5 * Math.exp(d / 46);
      }
      y += 1.6 * Math.sin(X / 19 + j * 0.9);
      x ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.stroke();
  }
  // medallón de guilloché sobre el lomo
  const h0 = Math.PI / 2,
    h1 = Math.PI * 1.5,
    cx = W,
    cy = 600;
  g = c.createRadialGradient(cx, cy, 60, cx, cy, 520);
  g.addColorStop(0, '#fffdf7e6');
  g.addColorStop(0.86, '#fffdf7a8');
  g.addColorStop(1, '#fffdf700');
  c.fillStyle = g;
  c.fillRect(W - 520, cy - 520, 520, 1040);
  c.lineWidth = 0.9;
  c.strokeStyle = T.b + '8c';
  trenza(c, cx, cy, 438, 44, 30, 9, h0, h1, 6);
  c.strokeStyle = T.a + '80';
  trenza(c, cx, cy, 338, 40, 48, 8, h0, h1, 12);
  c.strokeStyle = T.b + '66';
  trenza(c, cx, cy, 392, 8, 120, 2, h0, h1);
  trenza(c, cx, cy, 290, 7, 96, 2, h0, h1);
  c.strokeStyle = T.c + '78';
  roseton(c, cx, cy, 238, 16, 19, h0, h1);
  c.strokeStyle = T.a + '70';
  trenza(c, cx, cy, 252, 16, 64, 5, h0, h1);
  // cinta lateral y esquina de la numeración
  c.strokeStyle = T.b + '78';
  for (let k = 0; k < 7; k++)
    curva(
      c,
      (y) => [54 + 25 * Math.sin(y / 38 + (k * TAU) / 7) * (0.6 + 0.4 * Math.sin(y / 170)), y],
      196,
      H - 52,
      560,
    );
  c.strokeStyle = T.a + '5c';
  for (let k = 0; k < 5; k++)
    curva(c, (y) => [54 + 11 * Math.sin(y / 21 + (k * TAU) / 5), y], 196, H - 52, 620);
  if (!o) {
    c.fillStyle = '#fffdf7b0';
    c.beginPath();
    c.arc(78, 80, 66, 0, TAU);
    c.fill();
    c.strokeStyle = T.a + '8a';
    trenza(c, 78, 80, 64, 12, 26, 6, 0, TAU);
  }
  c.restore();
  c.fillStyle = T.b + 'b0';
  c.font = fuente(7.4, 600);
  const mt = 'FAUNA Y FLORA DE COLOMBIA · PASAPORTE PARA COLOREAR · '.repeat(8);
  c.save();
  c.beginPath();
  c.rect(100, 0, W - 200, H);
  c.clip();
  c.fillText(mt, 100, H - 26);
  c.fillText(mt, 64, 34);
  c.restore();
  g = c.createLinearGradient(R ? 0 : W, 0, R ? 100 : W - 100, 0);
  g.addColorStop(0, '#2b2f3a4d');
  g.addColorStop(0.35, '#2b2f3a14');
  g.addColorStop(1, '#2b2f3a00');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  return (cachePapel[id] = cv);
}

export const tintaDe = (pg) => (pg === 1 || pg === ULTIMA ? 0 : Math.floor(pg / 2) % 3);

export function entintar(img, w, h, stops) {
  const cv = crearLienzo(w, h),
    c = cv.getContext('2d');
  c.imageSmoothingQuality = 'high';
  c.drawImage(img, 0, 0, w, h);
  c.globalCompositeOperation = 'source-in';
  const g = c.createLinearGradient(0, 0, w, h);
  stops.forEach((k, i) => g.addColorStop(i / (stops.length - 1), k));
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  return cv;
}

export const TINTES_VINETA = [
  ['#17614f', '#1f7a78', '#2a5f8c'],
  ['#4b5d24', '#2d6b45', '#23646c'],
  ['#2b4f80', '#5a4a86', '#80436a'],
  ['#17614f', '#1f7a78', '#2a5f8c'],
];
