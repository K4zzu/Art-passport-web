import * as THREE from 'three';
import { CAJA_QR } from '@/compartir/codigo.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { curva, entintar, trenza } from '@/motor/laminas/papel.js';
import { HOJA, PANTALLA_CHICA, TAU, crearLienzo } from '@/nucleo/util.js';

/* laminado holográfico. R y B: dos imágenes que se turnan según el ángulo; G: fase de difracción */
export function crearHolograma(side) {
  const K = PANTALLA_CHICA ? 0.7 : 0.93,
    W = HOJA.w * K,
    H = HOJA.h * K,
    D = side === 'D',
    cs = [crearLienzo(W, H), crearLienzo(W, H), crearLienzo(W, H), crearLienzo(W, H)],
    [a, p, b, k] = cs.map((c) => {
      const x = c.getContext('2d');
      x.fillStyle = '#000';
      x.fillRect(0, 0, W, H);
      x.scale(K, K);
      x.strokeStyle = x.fillStyle = '#fff';
      x.lineJoin = 'round';
      return x;
    }),
    mx = side === 'R',
    X = (v) => (mx ? HOJA.w - v : v);
  const negra = (L) => entintar(L.vig, L.vig.width, L.vig.height, ['#000', '#000']),
    gris = (v) => {
      const q = Math.round((((v % 1) + 1) % 1) * 255);
      return `rgb(${q},${q},${q})`;
    },
    blanca = (L) => (L.vigW = L.vigW || entintar(L.vig, L.vig.width, L.vig.height, ['#fff', '#fff'])),
    de = (k) => LAMINAS.find((l) => l.key === k);
  const bicho = (c, k, x, y, z, al) => {
    const L = de(k),
      r = L.vig.width / L.vig.height,
      w = r > 1 ? z : z * r,
      h = w / r;
    c.globalAlpha = al;
    c.drawImage(blanca(L), x - w / 2, y - h / 2, w, h);
    c.globalAlpha = 1;
  };
  // fase general: bandas diagonales suaves para que el arcoíris barra toda la hoja
  let g = p.createLinearGradient(0, 0, HOJA.w, HOJA.h);
  for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, gris(i % 2 ? 0.62 : 0.2));
  p.fillStyle = g;
  p.fillRect(0, 0, HOJA.w, HOJA.h);
  // 1. red de guilloché de hoja completa
  const y1 = D ? 1310 : 1080,
    al = D ? 0.3 : 0.52;
  a.save();
  a.beginPath();
  a.rect(0, 0, HOJA.w, y1);
  a.clip();
  a.globalAlpha = al;
  a.lineWidth = 1.5;
  for (let i = -6; i < 34; i++)
    curva(
      a,
      (t) => [t, i * 56 + 34 * Math.sin(t / 88 + i * 0.55) + 18 * Math.sin(t / 41 - i * 0.3)],
      0,
      HOJA.w,
      150,
    );
  a.restore();
  b.save();
  b.beginPath();
  b.rect(0, 0, HOJA.w, y1);
  b.clip();
  b.globalAlpha = al;
  b.lineWidth = 1.5;
  for (let i = -6; i < 34; i++)
    curva(
      b,
      (t) => [t, i * 56 - 34 * Math.sin(t / 88 + i * 0.55) + 18 * Math.sin(t / 41 + i * 0.3)],
      0,
      HOJA.w,
      150,
    );
  b.restore();
  // 2. especies en trama regular, como el escudo repetido de un laminado
  const E1 = ['condor', 'orquidea', 'jaguar', 'colibri', 'palma', 'rana'],
    E2 = ['mariposas', 'guacamaya', 'titi', 'tucan', 'flamenco', 'anturios'],
    kx = X(D ? 128 : 300),
    ky = D ? 606 : 352,
    R = D ? 104 : 196;
  for (let j = 0, n = 0; j < 6; j++)
    for (let i = 0; i < 5; i++, n++) {
      const x = 130 + i * 215 + (j % 2) * 107,
        y = 140 + j * 182,
        X0 = x;
      if (
        x > HOJA.w - (D ? 150 : 50) ||
        y > y1 - 90 ||
        Math.hypot(X0 - kx, y - ky) < R + 78 ||
        (Math.abs(X0 - X(54)) < 105 && !D)
      )
        continue;
      const o = D ? 0.34 : 0.72,
        z = 128;
      (n % 2 ? b : a).lineWidth = 2;
      const c = n % 2 ? b : a;
      p.fillStyle = gris(0.13 * n + 0.1);
      p.beginPath();
      p.arc(X0, y, 74, 0, TAU);
      p.fill();
      bicho(c, (n % 2 ? E2 : E1)[(i + j * 2) % 6], X0, y, z, o);
      c.globalAlpha = o * 0.8;
      c.lineWidth = 1.3;
      for (const q of [70, 74]) {
        c.beginPath();
        c.arc(X0, y, q, 0, TAU);
        c.stroke();
      }
      c.globalAlpha = 1;
    }
  // 3. banda metálica vertical en el borde exterior
  {
    const x = D ? 1046 : X(56),
      y0 = D ? 212 : 168,
      yf = D ? 1296 : 990,
      w = 64,
      lim = (c) => {
        c.fillStyle = '#000';
        c.fillRect(x - w / 2 - 6, y0 - 6, w + 12, yf - y0 + 12);
        c.fillStyle = '#fff';
      };
    lim(a);
    lim(b);
    a.globalAlpha = 0.8;
    a.fillRect(x - w / 2, y0, w, yf - y0);
    b.globalAlpha = 0.8;
    b.fillRect(x - w / 2, y0, w, yf - y0);
    a.globalAlpha = b.globalAlpha = 1;
    const n = Math.round((yf - y0) / 62),
      h = (yf - y0) / n;
    for (let i = 0; i < n; i++) {
      const cy = y0 + (i + 0.5) * h;
      for (let s = -1; s <= 1; s += 2)
        for (let q = 0; q < 4; q++) {
          p.fillStyle = gris(i * 0.09 + q * 0.1 + (s > 0 ? 0.38 : 0));
          p.beginPath();
          const f = 1 - q * 0.25;
          p.moveTo(x, cy - (h / 2) * f);
          p.lineTo(x + ((s * w) / 2) * f, cy);
          p.lineTo(x, cy + (h / 2) * f);
          p.fill();
        }
      for (const c of [a, b]) {
        c.strokeStyle = '#000';
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(x, cy - h / 2);
        c.lineTo(x + w / 2, cy);
        c.lineTo(x, cy + h / 2);
        c.lineTo(x - w / 2, cy);
        c.closePath();
        c.stroke();
        c.strokeStyle = '#fff';
      }
    }
    k.save();
    k.translate(x, (y0 + yf) / 2);
    k.rotate(-Math.PI / 2);
    k.font = '38px Marcellus,serif';
    k.textAlign = 'center';
    k.textBaseline = 'middle';
    k.beginPath();
    k.rect(-(yf - y0) / 2, -w / 2, yf - y0, w);
    k.clip();
    k.fillText('COLOMBIA   FAUNA Y FLORA   '.repeat(4), 0, 2);
    k.restore();
  }
  // 4. medallón cinético: coronas con fases propias y dos especies que se alternan
  for (const c of [a, b]) {
    c.fillStyle = '#000';
    c.beginPath();
    c.arc(kx, ky, R * 1.07, 0, TAU);
    c.fill();
    c.fillStyle = '#fff';
  }
  for (let k = 0; k < 72; k++) {
    const t0 = (k / 72) * TAU,
      t1 = ((k + 1.05) / 72) * TAU;
    p.fillStyle = gris(k / 12);
    p.beginPath();
    p.arc(kx, ky, R * 1.05, t0, t1);
    p.arc(kx, ky, R * 0.86, t1, t0, true);
    p.fill();
    p.fillStyle = gris(-k / 9 + 0.4);
    p.beginPath();
    p.arc(kx, ky, R * 0.86, t0, t1);
    p.arc(kx, ky, R * 0.62, t1, t0, true);
    p.fill();
  }
  g = p.createRadialGradient(kx, ky, 0, kx, ky, R * 0.62);
  for (let i = 0; i <= 5; i++) g.addColorStop(i / 5, gris(0.4 + 0.05 * i));
  p.fillStyle = g;
  p.beginPath();
  p.arc(kx, ky, R * 0.62, 0, TAU);
  p.fill();
  [a, b].forEach((c, v) => {
    const n = v ? 96 : 120;
    c.lineWidth = R * 0.016;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * TAU;
      c.globalAlpha = 1;
      c.beginPath();
      c.moveTo(kx + Math.cos(t) * R * 0.9, ky + Math.sin(t) * R * 0.9);
      c.lineTo(
        kx + Math.cos(t + (v ? -0.05 : 0.05)) * R * 1.02,
        ky + Math.sin(t + (v ? -0.05 : 0.05)) * R * 1.02,
      );
      c.stroke();
    }
    c.lineWidth = R * 0.012;
    for (const q of [1.045, 0.885, 0.63]) {
      c.beginPath();
      c.arc(kx, ky, R * q, 0, TAU);
      c.stroke();
    }
    c.globalAlpha = 0.74;
    c.beginPath();
    c.arc(kx, ky, R * 0.88, 0, TAU);
    c.arc(kx, ky, R * 0.64, 0, TAU, true);
    c.fill();
    c.globalAlpha = 1;
    c.lineWidth = R * 0.0095;
    trenza(c, kx, ky, R * 0.755, R * 0.1, v ? 18 : 24, 8, 0, TAU);
    c.globalAlpha = 0.86;
    c.beginPath();
    c.arc(kx, ky, R * 0.62, 0, TAU);
    c.fill();
    c.globalAlpha = 1;
  });
  // relieve oscuro sobre el metal: especie grabada, rayos y leyenda circular
  {
    const L = de(D ? 'orquidea' : side === 'L' ? 'condor' : 'orquidea'),
      q = L.vig.width / L.vig.height,
      w = R * (q > 1 ? 1.1 : 1.12 * q),
      h = w / q;
    k.lineWidth = R * 0.006;
    k.globalAlpha = 0.55;
    for (let i = 0; i < 120; i++) {
      const t = (i / 90) * TAU;
      k.beginPath();
      k.moveTo(kx + Math.cos(t) * R * 0.52, ky + Math.sin(t) * R * 0.52);
      k.lineTo(kx + Math.cos(t) * R * 0.61, ky + Math.sin(t) * R * 0.61);
      k.stroke();
    }
    k.globalAlpha = 1;
    for (let i = 0; i < 14; i++) {
      const t = (i / 14) * TAU,
        o = R * 0.022;
      k.drawImage(negra(L), kx - w / 2 + Math.cos(t) * o, ky - h / 2 + Math.sin(t) * o, w, h);
    }
    k.drawImage(blanca(L), kx - w / 2, ky - h / 2, w, h);
    k.drawImage(blanca(L), kx - w / 2, ky - h / 2, w, h);
    const tx = D ? 'COLOMBIA · FAUNA Y FLORA · ' : 'FAUNA Y FLORA DE COLOMBIA · PASAPORTE PARA COLOREAR · ',
      n = tx.length;
    k.font = `${R * (D ? 0.17 : 0.135)}px Marcellus,serif`;
    k.textAlign = 'center';
    k.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const t = (i / n) * TAU - Math.PI / 2;
      k.save();
      k.translate(kx + Math.cos(t) * R * 0.755, ky + Math.sin(t) * R * 0.755);
      k.rotate(t + Math.PI / 2);
      k.fillText(tx[i], 0, 0);
      k.restore();
    }
    k.lineWidth = R * 0.014;
    for (const v of [0.635, 0.875]) {
      k.beginPath();
      k.arc(kx, ky, R * v, 0, TAU);
      k.stroke();
    }
  }
  if (D)
    for (const c of [a, b, k]) {
      c.fillStyle = '#000';
      c.fillRect(CAJA_QR.x - 6, CAJA_QR.y - 6, CAJA_QR.w + 12, CAJA_QR.w + 12);
    }
  const n = cs[0].width,
    m = cs[0].height,
    Z = [a, p, b, k].map((c) => c.getImageData(0, 0, n, m).data),
    o = new Uint8Array(n * m * 4);
  for (let i = 0; i < o.length; i++) o[i] = Z[i & 3][i & ~3];
  const t = new THREE.DataTexture(o, n, m);
  t.flipY = true;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 8;
  t.needsUpdate = true;
  cs.forEach((q) => {
    q.width = q.height = 0;
  });
  return t;
}
