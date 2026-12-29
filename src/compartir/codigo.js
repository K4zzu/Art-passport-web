import qrcode from 'qrcode-generator';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { clamp } from '@/nucleo/util.js';

/* Compartir: el avance viaja comprimido en el propio enlace (#p-…), así que el código QR no necesita servidor ni cuenta.
   Solo van nombre, especie favorita, fecha de expedición y estado de cada hoja. Nunca foto, firma, fecha de nacimiento ni país. */
const ENLACE = location.origin + location.pathname.replace(/index\.html$/, '');

export const codigo = (() => {
  const AB = " abcdefghijklmnopqrstuvwxyzáéíóúüñ-'.0123456789",
    B32 = '0123456789ABCDEFGHIJKLMNOPQRSTUV',
    D0 = Date.UTC(2026, 0, 1) / 864e5;
  const dia = (t) => {
      const d = new Date(t);
      return clamp(Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - D0), 0, 4095);
    },
    fecha = (n, m = 720) => {
      const d = new Date((D0 + n) * 864e5);
      return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, m).getTime();
    };
  const sum = (s) => {
    let a = 7;
    for (const c of s) a = (a * 33 + B32.indexOf(c) + 1) % 1021;
    return a % 32;
  };
  /* estado → texto en base 32 */
  function cifrar(S, nombre = true) {
    let b = '';
    const w = (v, n) => {
      b += Math.max(0, Math.min(2 ** n - 1, Math.round(v)))
        .toString(2)
        .padStart(n, '0');
    };
    w(1, 3);
    const nm = nombre
      ? [...(S.who.nombre || '').toLowerCase().normalize('NFC').trim()]
          .map((c) => AB.indexOf(c))
          .filter((i) => i >= 0)
          .slice(0, 24)
      : [];
    w(nm.length, 5);
    nm.forEach((i) => w(i, 6));
    w(LAMINAS.findIndex((l) => l.key === S.who.fav) + 1, 4);
    w(S.who.fecha ? dia(S.who.fecha) : 0, 12);
    for (const L of LAMINAS) {
      const s = S.lv[L.key] || {};
      if (s.done) {
        w(1, 1);
        w(dia(s.done), 12);
        const d = new Date(s.done);
        w(d.getHours() * 60 + d.getMinutes(), 11);
        const t = Math.round((s.t || 0) / 1000);
        if (t < 1024) {
          w(0, 1);
          w(t, 10);
        } else {
          w(1, 1);
          w(t / 60, 10);
        }
      } else {
        const n = s.open ? (s.f.split('1').length - 1) / L.n : 0;
        w(0, 1);
        w(n > 0 ? Math.max(1, Math.min(99, n * 100)) : 0, 7);
      }
    }
    while (b.length % 5) b += '0';
    let o = '';
    for (let i = 0; i < b.length; i += 5) o += B32[parseInt(b.slice(i, i + 5), 2)];
    return o + B32[sum(o)];
  }
  /* texto → estado, o null si el código está mal */
  function abrir(h) {
    const m = /^#?p-([0-9A-Va-v]{12,220})$/.exec(h || '');
    if (!m) return null;
    const x = m[1].toUpperCase(),
      o = x.slice(0, -1);
    if (B32[sum(o)] !== x.at(-1)) return null;
    let b = '',
      p = 0;
    for (const c of o) b += B32.indexOf(c).toString(2).padStart(5, '0');
    const r = (n) => {
      if (p + n > b.length) throw 0;
      p += n;
      return parseInt(b.slice(p - n, p), 2);
    };
    try {
      if (r(3) !== 1) return null;
      let nm = '';
      for (let n = r(5); n--;) nm += AB[r(6)] || '';
      nm = nm.replace(/(^|[\s-])(\S)/g, (a, c, d) => c + d.toUpperCase());
      const f = r(4),
        e = r(12),
        lv = {};
      for (const L of LAMINAS) {
        if (r(1)) {
          const d = r(12),
            mi = r(11),
            u = r(1),
            t = r(10);
          lv[L.key] = {
            open: 1,
            f: '1'.repeat(L.n),
            done: fecha(d, Math.min(1439, mi)),
            t: t * (u ? 6e4 : 1e3),
          };
        } else {
          const q = Math.min(99, r(7)),
            k = q ? Math.max(1, Math.round((L.n * q) / 100)) : 0;
          lv[L.key] = { open: k ? 1 : 0, f: '1'.repeat(k) + '0'.repeat(L.n - k), done: 0, t: 0 };
        }
      }
      return {
        who: {
          nombre: nm,
          pais: '',
          nacimiento: '',
          fav: LAMINAS[f - 1]?.key || '',
          foto: '',
          firma: '',
          fecha: e ? fecha(e) : 0,
        },
        lv,
      };
    } catch {
      return null;
    }
  }
  const url = (S, n) => ENLACE + '#p-' + cifrar(S, n);
  /* cuadrícula del QR: el enlace en modo byte y el avance en modo alfanumérico, que ocupa menos */
  let ult = '',
    mat = null;
  function qr(S, n) {
    const c = cifrar(S, n);
    if (c === ult) return mat;
    try {
      const q = qrcode(0, 'L');
      q.addData(ENLACE + '#p-', 'Byte');
      q.addData(c, 'Alphanumeric');
      q.make();
      const k = q.getModuleCount();
      mat = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => q.isDark(i, j)));
      ult = c;
      return mat;
    } catch {
      return null;
    }
  }
  /* dibuja en una caja cuadrada, con módulos en píxeles enteros para que la cámara lo lea fácil */
  function pintar(c, M, x, y, w, tinta = '#1c1016', aire = 3) {
    const e = c.getTransform().a || 1,
      n = M.length + aire * 2,
      z = Math.max(1, Math.floor((w * e) / n)) / e,
      m = x + (w - z * n) / 2,
      o = y + (w - z * n) / 2;
    c.fillStyle = '#fff';
    c.fillRect(x, y, w, w);
    c.fillStyle = tinta;
    for (let i = 0; i < M.length; i++)
      for (let j = 0; j < M.length; j++)
        if (M[i][j]) {
          const a = Math.round((m + (j + aire) * z) * e) / e,
            b = Math.round((o + (i + aire) * z) * e) / e;
          c.fillRect(a, b, Math.round(z * e) / e, Math.round(z * e) / e);
        }
  }
  return { cifrar, abrir, url, qr, pintar };
})();

export const CAJA_QR = { x: 738, y: 212, w: 236 };
