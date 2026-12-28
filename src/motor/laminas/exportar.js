import { clamp, crearLienzo, luminancia } from '@/nucleo/util.js';

/* ---------- exportar ---------- */
const rgbPdf = (h) => [1, 3, 5].map((i) => (parseInt(h.substr(i, 2), 16) / 255).toFixed(3)).join(' ');

class PlumaLienzo {
  constructor(c) {
    this.c = c;
  }
  rect(x, y, w, h, f, s, lw = 1) {
    const c = this.c;
    if (f) {
      c.fillStyle = f;
      c.fillRect(x, y, w, h);
    }
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = lw;
      c.strokeRect(x, y, w, h);
    }
  }
  text(t, x, y, z, o = {}) {
    const c = this.c;
    c.font = `${o.b ? 700 : 400} ${z}px Helvetica,Arial,sans-serif`;
    c.fillStyle = o.k || '#222222';
    c.textAlign = o.a || 'left';
    c.textBaseline = 'alphabetic';
    c.fillText(t, x, y);
  }
  group(x, y, s, f) {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    f();
    c.restore();
  }
  path(o, f, st, lw) {
    const c = this.c;
    c.lineJoin = 'round';
    if (f) {
      c.fillStyle = f;
      c.fill(o.p, 'evenodd');
    }
    if (st) {
      c.strokeStyle = st;
      c.lineWidth = lw;
      c.stroke(o.p);
    }
  }
}

const medidor = crearLienzo(4, 4).getContext('2d');

class PlumaPdf {
  constructor() {
    this.o = ['1 0 0 -1 0 792 cm 1 j 1 J'];
  }
  rect(x, y, w, h, f, s, lw = 1) {
    this.o.push(
      (f ? rgbPdf(f) + ' rg ' : '') +
        (s ? rgbPdf(s) + ` RG ${lw} w ` : '') +
        `${x} ${y} ${w} ${h} re ${f && s ? 'B' : f ? 'f' : 'S'}`,
    );
  }
  text(t, x, y, z, o = {}) {
    medidor.font = `${o.b ? 700 : 400} 100px Helvetica,Arial,sans-serif`;
    const w = (medidor.measureText(t).width * z) / 100;
    if (o.a === 'center') x -= w / 2;
    if (o.a === 'right') x -= w;
    const e = [...String(t)]
      .map((h) => (h.charCodeAt(0) > 255 ? '?' : /[()\\]/.test(h) ? '\\' + h : h))
      .join('');
    this.o.push(
      `BT ${rgbPdf(o.k || '#222222')} rg /F${o.b ? 2 : 1} ${z} Tf 1 0 0 -1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${e}) Tj ET`,
    );
  }
  group(x, y, s, f) {
    this.o.push(`q ${s} 0 0 ${s} ${x} ${y} cm`);
    f();
    this.o.push('Q');
  }
  path(o, f, st, lw) {
    let r = '';
    for (const a of o.d) {
      let x = a[0],
        y = a[1];
      r += `${x / 2} ${y / 2} m `;
      for (let i = 2; i < a.length; i += 2) {
        x += a[i];
        y += a[i + 1];
        r += `${x / 2} ${y / 2} l `;
      }
    }
    this.o.push(
      (f ? rgbPdf(f) + ' rg ' : '') +
        (st ? rgbPdf(st) + ` RG ${lw} w ` : '') +
        r +
        (f && st ? 'B*' : f ? 'f*' : 'S'),
    );
  }
}

function dibujarCarta(p, L, mode, st) {
  // mode: blanco | color | avance ; carta 612×792 pt
  p.rect(0, 0, 612, 792, '#ffffff');
  p.text('Colorea con números: ' + L.name, 34, 42, 19, { b: 1 });
  p.text(L.sci, 34, 55, 8.5, { k: '#666666' });
  const per = 10,
    cw = mode === 'blanco' ? 47.2 : 54.4;
  L.pal.forEach(([n, k], i) => {
    const x = 34 + (i % per) * cw,
      y = 63 + ((i / per) | 0) * 25;
    p.rect(x, y, cw - 7, 12.5, k, '#444444', 0.5);
    p.text(i + 1, x + (cw - 7) / 2, y + 9.4, 8.6, {
      b: 1,
      a: 'center',
      k: luminancia(k) < 0.55 ? '#ffffff' : '#111111',
    });
    let z = 5.9;
    medidor.font = '400 100px Helvetica,Arial,sans-serif';
    z = Math.min(z, ((cw - 1.5) * 100) / medidor.measureText(n).width);
    p.text(n, x + (cw - 7) / 2, y + 19, z, { a: 'center', k: '#333333' });
  });
  const f = (i) => mode === 'color' || (mode === 'avance' && st.f[i] === '1'),
    art = (x, y, s, all, num) =>
      p.group(x, y, s, () => {
        L.regions.forEach((g, i) => {
          const q = all || f(i),
            k = L.pal[g.c][1];
          p.path(g, q ? k : null, q ? (num === null ? k : '#4b3b40') : '#6d6266', q ? 0.7 : 0.9);
        });
        p.path({ d: L.heavy, p: L.hp }, null, '#1d1216', 2.1);
        for (const q of L.inks) p.path(q, q.k);
        if (num)
          L.regions.forEach((g, i) => {
            if (f(i)) return;
            const z = clamp(g.r * 1.02, 8.8, 22);
            p.text(g.c + 1, g.x, g.y + z * 0.36, z, { a: 'center', k: '#2b2024' });
          });
        p.rect(0, 0, 1000, 1300, null, '#1d1216', 2.4);
      });
  if (mode === 'blanco') art(515, 22, 0.063, true, null);
  const top = 63 + Math.ceil(L.pal.length / per) * 25 + 5,
    s = Math.min(544 / 1000, (770 - top) / 1300);
  art((612 - 1000 * s) / 2, top, s, false, mode !== 'color');
  p.text('Nombre: ______________________   Fecha: ____________', 34, 784, 8.5, { k: '#444444' });
  p.text('Pasaporte para colorear', 578, 784, 8.5, { a: 'right', k: '#444444' });
}

const aLatin1 = (s) => {
  const b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b;
};

export async function crearPdf(items) {
  const out = [],
    off = [];
  let n = 0;
  const put = (x) => {
    const b = typeof x === 'string' ? aLatin1(x) : x;
    out.push(b);
    n += b.length;
  };
  put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  const N = items.length,
    obj = (i, s) => {
      off[i] = n;
      put(`${i} 0 obj\n${s}\nendobj\n`);
    };
  obj(1, '<</Type/Catalog/Pages 2 0 R>>');
  obj(2, `<</Type/Pages/Count ${N}/Kids[${items.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}]>>`);
  obj(3, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>');
  obj(4, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>');
  for (let i = 0; i < N; i++) {
    const p = new PlumaPdf();
    dibujarCarta(p, ...items[i]);
    let d = aLatin1(p.o.join('\n')),
      z = '';
    if (globalThis.CompressionStream) {
      d = new Uint8Array(
        await new Response(
          new Blob([d]).stream().pipeThrough(new CompressionStream('deflate')),
        ).arrayBuffer(),
      );
      z = '/Filter/FlateDecode';
    }
    obj(
      5 + i * 2,
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6 + i * 2} 0 R>>`,
    );
    off[6 + i * 2] = n;
    put(`${6 + i * 2} 0 obj\n<</Length ${d.length}${z}>>\nstream\n`);
    put(d);
    put('\nendstream\nendobj\n');
  }
  const T = 5 + N * 2,
    x = n;
  put(`xref\n0 ${T}\n0000000000 65535 f \n`);
  for (let i = 1; i < T; i++) put(String(off[i]).padStart(10, '0') + ' 00000 n \n');
  put(`trailer\n<</Size ${T}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(out, { type: 'application/pdf' });
}

export function lienzoCarta(L, mode, st, w) {
  const cv = crearLienzo(w, (w * 792) / 612),
    c = cv.getContext('2d');
  c.scale(w / 612, w / 612);
  dibujarCarta(new PlumaLienzo(c), L, mode, st);
  return cv;
}
