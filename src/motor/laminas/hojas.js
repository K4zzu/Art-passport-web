import { dibujarArte, dibujarLineas } from '@/motor/laminas/dibujo.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import {
  TINTAS,
  TINTES_VINETA,
  entintar,
  papelSeguridad,
  roseta,
  tintaDe,
  trenza,
} from '@/motor/laminas/papel.js';
import { LADO_SELLO, posicionSello, selloDe } from '@/motor/laminas/sellos.js';
import { AREA, HOJA, MONO, TAU, ULTIMA, clamp, fuente, ladoDe } from '@/nucleo/util.js';

export function cajaVineta(L) {
  const a = L.vig ? L.vig.width / L.vig.height : 1,
    bw = 430,
    bh = 430,
    w = Math.min(bw, bh * a),
    h = w / a,
    x = ladoDe(L.pg) === 'L' ? 58 : HOJA.w - 58 - w;
  return { x, y: 1490 - h, w, h };
}

export function numeroHoja(c, pg) {
  const x = ladoDe(pg) === 'L' ? 78 : HOJA.w - 78;
  c.save();
  c.fillStyle = '#1c3a3c';
  c.font = `400 36px ${MONO}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(pg, x, 82);
  c.restore();
}

/* a={col,drain,back,bg}: momentos de la transición, de 0 a 1; sin a = estado guardado. bare: la hoja sin viñeta (la viñeta va aparte, en 3D) */
export const cajaArte = (L) => ({ x: AREA.x + L.vb[0], y: AREA.y + L.vb[1], w: L.vb[2], h: L.vb[3] });

export const vinetaColor = (L) =>
  (L.vigC = L.vigC || entintar(L.vig, L.vig.width, L.vig.height, TINTES_VINETA[tintaDe(L.pg)]));

function pintarPortadilla(c, L, done) {
  const V = cajaVineta(L),
    l = ladoDe(L.pg) === 'L',
    cx = V.x + V.w / 2,
    cy = V.y + V.h / 2,
    T = TINTAS[tintaDe(L.pg)];
  let g = c.createRadialGradient(cx, cy, 60, cx, cy, 300);
  g.addColorStop(0, '#fffdf7f2');
  g.addColorStop(0.7, '#fffdf7b0');
  g.addColorStop(1, '#fffdf700');
  c.fillStyle = g;
  c.fillRect(cx - 300, cy - 300, 600, 600);
  const tx = l ? V.x + V.w + 44 : V.x - 44;
  c.textAlign = l ? 'left' : 'right';
  c.textBaseline = 'alphabetic';
  c.fillStyle = '#17383a';
  c.font = '46px Marcellus,serif';
  c.lineJoin = 'round';
  c.strokeStyle = '#fffdf7d8';
  c.lineWidth = 9;
  const ws = L.name.split(' '),
    ln = ws.length > 2 || L.name.length > 14 ? [ws.slice(0, -1).join(' '), ws[ws.length - 1]] : [L.name];
  let y = 1278 - (ln.length - 1) * 50;
  for (const t of ln) {
    c.strokeText(t, tx, y);
    c.fillText(t, tx, y);
    y += 50;
  }
  c.font = 'italic 400 23px Figtree,sans-serif';
  c.fillStyle = '#3c5a60';
  c.lineWidth = 6;
  c.strokeText(L.sci, tx, y - 12);
  c.fillText(L.sci, tx, y - 12);
  roseta(c, l ? tx + 30 : tx - 30, 1278 - ln.length * 50 - 24, 28, done ? T.a : T.c);
  c.textAlign = 'left';
}

export function pintarLamina(c, L, st, a) {
  const open = a || st.open,
    done = st.done,
    T = cajaArte(L);
  c.drawImage(papelSeguridad(ladoDe(L.pg), tintaDe(L.pg), open), 0, 0, HOJA.w, HOJA.h);
  if (!open) {
    pintarPortadilla(c, L, done);
    if (!st.bare) {
      const V = cajaVineta(L);
      c.drawImage(vinetaColor(L), V.x, V.y, V.w, V.h);
    }
    numeroHoja(c, L.pg);
    return;
  }
  c.fillStyle = '#fffdf8';
  c.fillRect(AREA.x, AREA.y, AREA.w, AREA.h);
  c.save();
  c.beginPath();
  c.rect(AREA.x, AREA.y, AREA.w, AREA.h);
  c.clip();
  if (a) {
    const cx = L.vb[0] + L.vb[2] / 2,
      cy = L.vb[1] + L.vb[3] / 2,
      D = 1080,
      w = (t, g, k) => clamp((t * (1 + 1 / k + 0.12) - Math.hypot(g.x - cx, g.y - cy) / D) * k),
      ba = a.back || 0;
    const ea = ba ? ba : 1;
    if (a.col < 1 || ba) {
      c.globalAlpha = ea;
      c.drawImage(vinetaColor(L), T.x, T.y, T.w, T.h);
      c.globalAlpha = 1;
    }
    c.translate(AREA.x, AREA.y);
    c.lineJoin = 'round';
    if (!ba) {
      for (const g of L.regions) {
        const q = w(a.col, g, 5);
        if (q <= 0) continue;
        const d = w(a.drain, g, 4.5);
        if (d > 0 || q >= 1) {
          c.fillStyle = '#fffdf8';
          c.fill(g.p, 'evenodd');
        }
        if (d < 1) {
          c.globalAlpha = q * (1 - d);
          c.fillStyle = c.strokeStyle = L.pal[g.c][1];
          c.fill(g.p, 'evenodd');
          c.lineWidth = 1.2;
          c.stroke(g.p);
        }
        c.globalAlpha = q * 0.6;
        c.strokeStyle = '#2a1b20';
        c.lineWidth = 1.1;
        c.stroke(g.p);
        c.globalAlpha = 1;
      }
      c.globalAlpha = clamp(a.col * 1.5 - 0.3);
      c.strokeStyle = '#241318';
      c.lineWidth = 2.6;
      c.stroke(L.hp);
      for (const k of L.inks) {
        c.fillStyle = k.k;
        c.fill(k.p, 'evenodd');
      }
      if (a.drain > 0) {
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        for (const g of L.regions) {
          const d = clamp(w(a.drain, g, 4.5) * 1.6 - 0.6);
          if (d <= 0) continue;
          c.globalAlpha = d;
          c.font = fuente(clamp(g.r * 1.02, 8.5, 25) * (0.86 + 0.14 * d), 600);
          c.fillStyle = '#3b2a30';
          c.fillText(g.c + 1, g.x, g.y + 0.5);
        }
      }
      c.globalAlpha = 1;
    } else {
      c.globalAlpha = 1 - ba;
      dibujarLineas(c, L);
      c.globalAlpha = 1;
    }
  } else {
    c.translate(AREA.x, AREA.y);
    dibujarArte(c, L, { fills: (i) => st.f[i] === '1', nums: !done, thin: done ? 0.6 : 1 });
  }
  c.restore();
  c.strokeStyle = '#24131866';
  c.lineWidth = 2;
  c.strokeRect(AREA.x, AREA.y, AREA.w, AREA.h);
  c.globalAlpha = a ? a.bg : 1;
  pintarPie(c, L);
  c.globalAlpha = 1;
  if (!a && done && !st.hideStamp) {
    const s = selloDe(L, st),
      [sx, sy, sr] = posicionSello(L);
    c.save();
    c.translate(sx, sy);
    c.rotate(sr);
    c.drawImage(s, -LADO_SELLO / 2, -LADO_SELLO / 2, LADO_SELLO, LADO_SELLO);
    c.restore();
  }
}

export function pintarPie(c, L) {
  c.save();
  c.textAlign = 'left';
  c.textBaseline = 'alphabetic';
  c.lineJoin = 'round';
  c.strokeStyle = '#fffdf7d0';
  c.lineWidth = 10;
  c.fillStyle = '#17383a';
  c.font = '58px Marcellus,serif';
  c.font = `${Math.min(58, (58 * 474) / c.measureText(L.name).width)}px Marcellus,serif`;
  c.strokeText(L.name, 104, 1456);
  c.fillText(L.name, 104, 1456);
  c.font = 'italic 400 26px Figtree,sans-serif';
  c.fillStyle = '#3c5a60';
  c.lineWidth = 7;
  c.strokeText(L.sci, 106, 1498);
  c.fillText(L.sci, 106, 1498);
  c.textAlign = 'right';
  c.font = `400 36px ${MONO}`;
  c.fillStyle = '#1c3a3c';
  c.lineWidth = 9;
  c.strokeText(L.pg, 1040, 1456);
  c.fillText(L.pg, 1040, 1456);
  c.restore();
}

export function pintarSellos(c, S) {
  c.drawImage(papelSeguridad('L', 0), 0, 0, HOJA.w, HOJA.h);
  c.fillStyle = '#fffdf7b8';
  c.fillRect(100, 150, HOJA.w - 156, 1370);
  c.fillStyle = '#17383a';
  c.textAlign = 'left';
  c.textBaseline = 'alphabetic';
  c.font = '58px Marcellus,serif';
  c.fillText('Sellos', 170, 104);
  c.font = 'italic 400 25px Figtree,sans-serif';
  c.fillStyle = '#7d9296';
  c.fillText('Stamps', 352, 104);
  LAMINAS.forEach((L, i) => {
    const x = 218 + (i % 4) * 236,
      y = 250 + ((i / 4) | 0) * 196,
      st = S.lv[L.key];
    if (st?.done) {
      c.save();
      c.translate(x, y);
      c.rotate(posicionSello(L)[2] * 0.7);
      c.drawImage(selloDe(L, st), -100, -100, 200, 200);
      c.restore();
    } else {
      c.strokeStyle = '#34597f66';
      c.lineWidth = 0.9;
      trenza(c, x, y, 80, 7, 32, 3, 0, TAU);
      c.fillStyle = '#3c5a60';
      c.textAlign = 'center';
      c.font = '22px Marcellus,serif';
      // reparte el nombre en renglones que quepan dentro del círculo
      const n = [];
      for (const p of L.name.split(' ')) {
        const junto = n.length ? `${n.at(-1)} ${p}` : '';
        if (junto && c.measureText(junto).width < 128) n[n.length - 1] = junto;
        else n.push(p);
      }
      n.forEach((t, q) => c.fillText(t, x, y + 7 + (q - (n.length - 1) / 2) * 25));
      c.textAlign = 'left';
    }
  });
  numeroHoja(c, ULTIMA);
}
