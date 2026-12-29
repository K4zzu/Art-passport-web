import { nombrePais } from '@/datos/paises.js';
import { CAJA_QR, matrizQR, pintarQR } from '@/compartir/codigo.js';
import { numeroHoja } from '@/motor/laminas/hojas.js';
import { LAMINAS } from '@/motor/laminas/niveles.js';
import { cumbre, curva, entintar, papelSeguridad, trenza } from '@/motor/laminas/papel.js';
import { fechaNacimiento, fechaCorta } from '@/nucleo/fechas.js';
import { HOJA, MONO, NUM_LAMINAS, TAU, crearLienzo, fuente } from '@/nucleo/util.js';

/* ---------- otras hojas ---------- */
function parrafo(c, t, x, y, w, lh) {
  let l = '';
  for (const p of t.split(' ')) {
    if (c.measureText(l + p).width > w) {
      c.fillText(l.trim(), x, y);
      y += lh;
      l = '';
    }
    l += p + ' ';
  }
  c.fillText(l.trim(), x, y);
  return y + lh;
}

export const retratos = { foto: null, firma: null };

function silueta(c, x, y, w, h) {
  let g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#e4eaea');
  g.addColorStop(1, '#c9d5d6');
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  c.save();
  c.beginPath();
  c.moveTo(x - 2, y + h + 2);
  c.bezierCurveTo(x, y + h * 0.8, x + w * 0.12, y + h * 0.755, x + w * 0.3, y + h * 0.715);
  c.bezierCurveTo(x + w * 0.385, y + h * 0.69, x + w * 0.4, y + h * 0.665, x + w * 0.395, y + h * 0.61);
  c.bezierCurveTo(x + w * 0.3, y + h * 0.54, x + w * 0.265, y + h * 0.44, x + w * 0.27, y + h * 0.35);
  c.bezierCurveTo(x + w * 0.275, y + h * 0.2, x + w * 0.37, y + h * 0.135, x + w * 0.5, y + h * 0.135);
  c.bezierCurveTo(x + w * 0.63, y + h * 0.135, x + w * 0.725, y + h * 0.2, x + w * 0.73, y + h * 0.35);
  c.bezierCurveTo(x + w * 0.735, y + h * 0.44, x + w * 0.7, y + h * 0.54, x + w * 0.605, y + h * 0.61);
  c.bezierCurveTo(x + w * 0.6, y + h * 0.665, x + w * 0.615, y + h * 0.69, x + w * 0.7, y + h * 0.715);
  c.bezierCurveTo(x + w * 0.88, y + h * 0.755, x + w, y + h * 0.8, x + w + 2, y + h + 2);
  c.closePath();
  c.clip();
  c.fillStyle = '#8fa3a6';
  c.fillRect(x, y, w, h);
  c.strokeStyle = '#5d767a';
  c.lineWidth = 1.5;
  for (let j = 0; j < h; j += 5.2)
    curva(c, (t) => [x + t * w, y + j + 5 * Math.sin(t * 7 + j * 0.02)], 0, 1, 30);
  c.restore();
}

function retrato(c, x, y, w, h) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  if (retratos.foto) {
    const k = Math.max(w / retratos.foto.width, h / retratos.foto.height);
    c.drawImage(
      retratos.foto,
      x + (w - retratos.foto.width * k) / 2,
      y + (h - retratos.foto.height * k) / 2,
      retratos.foto.width * k,
      retratos.foto.height * k,
    );
    c.globalCompositeOperation = 'saturation';
    c.globalAlpha = 0.82;
    c.fillStyle = '#808080';
    c.fillRect(x, y, w, h);
    c.globalCompositeOperation = 'source-over';
    c.globalAlpha = 1;
    c.strokeStyle = '#ffffff2e';
    c.lineWidth = 0.8;
    for (let j = -20; j < h + 20; j += 7)
      curva(c, (t) => [x + t * w, y + j + 6 * Math.sin(t * 9 + j * 0.05)], 0, 1, 40);
  } else silueta(c, x, y, w, h);
  c.restore();
}

export function pintarDatos(c, S) {
  const w = S.who,
    W = HOJA.w,
    H = HOJA.h,
    ink = '#1c2f36',
    lab = '#4c6a70';
  c.drawImage(papelSeguridad('R', 0), 0, 0, W, H);
  let g = c.createLinearGradient(0, 150, 0, 1330);
  g.addColorStop(0, '#fffdf7d0');
  g.addColorStop(0.75, '#fffdf7b8');
  g.addColorStop(1, '#fffdf770');
  c.fillStyle = g;
  c.fillRect(56, 176, W - 160, 1140);
  const fav = LAMINAS.find((L) => L.key === w.fav) || null,
    dn = LAMINAS.filter((L) => S.lv[L.key]?.done).length;
  if (fav && fav.vig) {
    const a = fav.vig.width / fav.vig.height,
      vw = Math.min(296, 262 * a);
    c.globalAlpha = 0.42;
    c.drawImage(
      entintar(fav.vig, vw, vw / a, ['#1f6e62', '#2f5f88']),
      W - 126 - vw,
      1228 - vw / a,
      vw,
      vw / a,
    );
    c.globalAlpha = 1;
  }
  c.textBaseline = 'alphabetic';
  c.textAlign = 'left';
  c.fillStyle = '#5e0f2a';
  c.font = '60px Marcellus,serif';
  let X = 70;
  for (const h of 'COLOMBIA') {
    c.fillText(h, X, 140);
    X += c.measureText(h).width + 7;
  }
  c.textAlign = 'right';
  c.font = '27px Marcellus,serif';
  c.fillText('Pasaporte', W - 176, 112);
  c.fillText('para colorear', W - 176, 143);
  c.strokeStyle = '#5e0f2a';
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(70, 168);
  c.lineTo(W - 116, 168);
  c.stroke();
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(70, 174);
  c.lineTo(W - 116, 174);
  c.stroke();
  c.textAlign = 'left';
  const px = 78,
    py = 212,
    pw = 332,
    ph = 426;
  retrato(c, px, py, pw, ph);
  c.strokeStyle = '#1c2f3680';
  c.lineWidth = 1.6;
  c.strokeRect(px, py, pw, ph);
  const F = (es, en, v, x, y, mw, z = 35) => {
    c.fillStyle = lab;
    c.font = '600 20px Figtree,sans-serif';
    c.fillText(es, x, y);
    const m = c.measureText(es).width;
    c.font = 'italic 400 19px Figtree,sans-serif';
    c.fillStyle = '#7d9296';
    c.fillText(en, x + m + 9, y);
    c.fillStyle = ink;
    v = (v || '').toUpperCase();
    const an = (t, k) => {
      c.font = `700 ${k}px ${MONO}`;
      return c.measureText(t).width;
    };
    let ls = [v];
    if (an(v, z) > mw && v.includes(' ')) {
      const p = v.split(' ');
      let m = 1e9;
      for (let i = 1; i < p.length; i++) {
        const a = p.slice(0, i).join(' '),
          b = p.slice(i).join(' '),
          k = Math.max(a.length, b.length);
        if (k < m) {
          m = k;
          ls = [a, b];
        }
      }
    }
    const mx = Math.max(...ls.map((t) => an(t, z)));
    z = Math.min(ls[1] ? Math.min(z, 34) : z, (z * mw) / mx);
    c.font = `700 ${z}px ${MONO}`;
    if (v) ls.forEach((t, i) => c.fillText(t, x, y + z + 9 + i * (z + 3)));
    else {
      c.strokeStyle = '#4c6a7066';
      c.lineWidth = 1.2;
      c.setLineDash([3, 5]);
      c.beginPath();
      c.moveTo(x, y + z + 9);
      c.lineTo(x + mw * 0.72, y + z + 9);
      c.stroke();
      c.setLineDash([]);
    }
  };
  F('Nombre', 'Name', w.nombre, 442, 238, 278, 40);
  // `ciudad` y `cumple` eran texto libre: se muestran en pasaportes viejos hasta que se elija el dato nuevo
  F('País de origen', 'Country of origin', nombrePais(w.pais) || w.ciudad, 442, 364, 278);
  const nacimiento = fechaNacimiento(w.nacimiento) || w.cumple || '';
  F('Fecha de nacimiento', 'Date of birth', nacimiento.replace(/ /g, '\u00a0'), 442, 482, 278);
  F('Especie favorita', 'Favourite species', fav ? fav.name : '', 442, 588, 530);
  c.strokeStyle = '#1c2f3633';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(78, 728);
  c.lineTo(W - 126, 728);
  c.stroke();
  F('Expedido', 'Issued', fechaCorta(w.fecha || Date.now()), 78, 770, 330, 31);
  F('Validez', 'Valid for', 'Solo para jugar', 492, 770, 480, 31);
  c.fillStyle = lab;
  c.font = '600 20px Figtree,sans-serif';
  c.fillText('Hojas selladas', 78, 872);
  c.fillStyle = ink;
  c.font = `700 31px ${MONO}`;
  c.fillText(`${String(dn).padStart(2, '0')}/${NUM_LAMINAS}`, 78, 913);
  LAMINAS.forEach((L, i) => {
    const x = 262 + (i % 13) * 54,
      y = 872 + ((i / 13) | 0) * 50,
      ok = S.lv[L.key]?.done;
    c.strokeStyle = ok ? '#17614f' : '#4c6a7070';
    c.lineWidth = ok ? 1.1 : 0.9;
    if (ok) {
      c.fillStyle = '#17614f24';
      c.beginPath();
      c.arc(x, y, 21, 0, TAU);
      c.fill();
      trenza(c, x, y, 18.5, 3.5, 14, 4, 0, TAU);
    } else {
      c.beginPath();
      c.arc(x, y, 20, 0, TAU);
      c.stroke();
    }
    c.fillStyle = ok ? '#17614f' : '#4c6a70';
    c.font = fuente(17, 700);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(L.pg, x, y + 1);
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
  });
  c.strokeStyle = '#1c2f3633';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(78, 956);
  c.lineTo(W - 126, 956);
  c.stroke();
  if (retratos.firma)
    c.drawImage(retratos.firma, 82, 978, 440, (440 * retratos.firma.height) / retratos.firma.width);
  c.strokeStyle = ink;
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(78, 1130);
  c.lineTo(528, 1130);
  c.stroke();
  c.fillStyle = lab;
  c.font = '600 20px Figtree,sans-serif';
  c.fillText('Firma del titular', 78, 1160);
  c.fillStyle = '#7d9296';
  c.font = 'italic 400 19px Figtree,sans-serif';
  c.fillText("Holder's signature", 236, 1160);
  c.fillStyle = '#5e0f2a';
  c.font = '600 21px Figtree,sans-serif';
  c.fillText('Recuerdo para jugar. No es un documento oficial ni sirve para viajar.', 78, 1272);
  {
    const M = matrizQR(S),
      { x, y, w: z } = CAJA_QR;
    if (M) {
      c.fillStyle = '#fff';
      c.fillRect(x, y, z, z);
      pintarQR(c, M, x, y, z);
      c.strokeStyle = '#1c2f3655';
      c.lineWidth = 1.4;
      c.strokeRect(x, y, z, z);
      c.fillStyle = lab;
      c.font = '600 20px Figtree,sans-serif';
      c.textAlign = 'right';
      c.fillText('Escanea este avance', x + z, y + z + 26);
      c.textAlign = 'left';
    }
  }
  // franja inferior: guiño a la zona de lectura, dice claramente que no vale
  c.fillStyle = '#fffefa';
  c.fillRect(0, 1334, W, 184);
  c.strokeStyle = '#1c2f3626';
  c.beginPath();
  c.moveTo(0, 1334);
  c.lineTo(W, 1334);
  c.moveTo(0, 1518);
  c.lineTo(W, 1518);
  c.stroke();
  const nm = textoMRZ(w.nombre || 'TU NOMBRE'),
    l1 = ('COLOREAR<<' + nm + '<'.repeat(40)).slice(0, 38),
    l2 = ('NO<VALIDO<PARA<VIAJAR<<FAUNA<Y<FLORA' + '<'.repeat(40)).slice(0, 38);
  c.fillStyle = '#1d2226';
  let z = 40;
  c.font = `400 ${z}px ${MONO}`;
  z *= (W - 150) / c.measureText(l2).width;
  c.font = `400 ${z}px ${MONO}`;
  c.fillText(l1, 66, 1410);
  c.fillText(l2, 66, 1474);
  numeroHoja(c, 1);
}

const textoMRZ = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]+/g, '<')
    .replace(/^<|<$/g, '');

function guarda(c) {
  c.fillStyle = '#6a1430';
  c.fillRect(0, 0, HOJA.w, HOJA.h);
  c.lineWidth = 0.9;
  c.strokeStyle = '#e9bf5b38';
  for (let j = 0; j < 120; j++)
    curva(
      c,
      (x) => {
        let y = j * 13.4 - 10;
        for (let q = 0; q < 3; q++) {
          const d = y - cumbre(x, q);
          if (d > 0) y -= [40, 34, 28][q] * Math.exp(-d / 90);
        }
        return [x, y];
      },
      0,
      HOJA.w,
      130,
    );
}

export function pintarInstrucciones(c) {
  guarda(c);
  c.textAlign = 'left';
  c.textBaseline = 'alphabetic';
  c.fillStyle = '#f0cd7c';
  c.font = '76px Marcellus,serif';
  c.fillText('Cómo se usa', 100, 220);
  c.strokeStyle = '#e9bf5b';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(100, 256);
  c.lineTo(HOJA.w - 100, 256);
  c.stroke();
  const T = [
    ['Registra tus datos', 'Nombre, foto y firma, en la hoja de enfrente.'],
    ['Elige una especie', 'El grabado crece hasta llenar la hoja y se divide en zonas numeradas.'],
    ['Colorea por números', 'Cada número corresponde a un color de la paleta.'],
    ['Recibe el sello', 'La hoja terminada queda sellada con lugar y fecha.'],
    ['Llévala al papel', 'Descárgala en blanco para pintarla, o a color como guía.'],
    ['Muéstralo', 'Tu código QR, en la hoja de datos, lleva tu avance a quien lo escanee.'],
  ];
  let y = 372;
  for (const [a, b] of T) {
    c.fillStyle = '#fff1d6';
    c.font = '44px Marcellus,serif';
    c.fillText(a, 100, y);
    c.font = '400 32px Figtree,sans-serif';
    c.fillStyle = '#f1d5cb';
    y = parrafo(c, b, 100, y + 52, 860, 44) + 76;
  }
}

/* solapa final: primero de quién fue la idea; debajo, en pequeño, los créditos de las fotos */
export function pintarContratapa(c) {
  guarda(c);
  const W = HOJA.w,
    M = W / 2,
    O = LAMINAS.find((L) => L.key === 'jaguar').vig,
    oro = (y0, y1) => {
      const g = c.createLinearGradient(0, y0, W, y1);
      g.addColorStop(0, '#f6dc97');
      g.addColorStop(0.5, '#e3b557');
      g.addColorStop(1, '#f3d488');
      return g;
    };
  const ancho = 660;
  const alto = (ancho * O.height) / O.width;
  c.drawImage(entintar(O, ancho, alto, ['#f0cd7c', '#d9a74a']), M - ancho / 2, 350 - alto / 2);
  // medallón de guilloché alrededor del nombre
  c.save();
  c.fillStyle = '#5c0f29b8';
  c.beginPath();
  c.ellipse(M, 850, 470, 250, 0, 0, TAU);
  c.fill();
  c.translate(M, 850);
  c.scale(1, 0.54);
  c.strokeStyle = '#e9bf5b70';
  c.lineWidth = 1.1;
  trenza(c, 0, 0, 452, 22, 48, 7, 0, TAU);
  c.strokeStyle = '#e9bf5bb0';
  c.lineWidth = 1.6;
  trenza(c, 0, 0, 418, 5, 90, 2, 0, TAU);
  c.restore();
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  c.fillStyle = '#f7e3c4';
  c.font = 'italic 400 38px Figtree,sans-serif';
  c.fillText('Idea original de', M, 768);
  c.fillStyle = oro(780, 960);
  c.font = '82px Marcellus,serif';
  c.fillText('Andrea Catalina', M, 862);
  c.fillText('Arenas Quesada', M, 952);
  c.fillStyle = '#f0cd7c';
  c.font = '34px Marcellus,serif';
  c.fillText('Fotografías de referencia', M, 1206);
  c.fillStyle = '#f1d5cb';
  c.font = '400 24px Figtree,sans-serif';
  let y = 1250;
  for (const t of [
    'Láminas hechas a partir de fotografías de uso libre, casi todas CC0 o de dominio público, de Wikimedia Commons.',
    'Café: Brian Smith, American Bird Conservancy, vía U.S. Fish and Wildlife Service, CC BY 2.0.',
    'Rana dardo dorada: Holger Krisp, CC BY 3.0. Gallito de roca: Jerry Thompson, CC BY 2.0.',
    'Las tres fueron adaptadas a dibujo. Licencias: creativecommons.org/licenses/by/2.0 y /by/3.0.',
  ])
    y = parrafo(c, t, M, y, 840, 32) + 7;
  c.textAlign = 'left';
}

/* portada: mapas de color, metal/rugosidad y relieve */
export function pintarPortada(S) {
  const K = 0.94,
    mkc = () => {
      const v = crearLienzo(HOJA.w * K, HOJA.h * K),
        c = v.getContext('2d');
      c.scale(K, K);
      return [v, c];
    };
  const [vc, c] = mkc(),
    [vm, m] = mkc(),
    [vb, b] = mkc();
  const W = HOJA.w,
    H = HOJA.h;
  c.fillStyle = '#5e0f2a';
  c.fillRect(0, 0, W, H);
  m.fillStyle = 'rgb(0,150,0)';
  m.fillRect(0, 0, W, H);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, W, H);
  let s = 9;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 15000; i++) {
    const x = r() * W,
      y = r() * H,
      q = 1 + r() * 3.4;
    b.fillStyle = r() > 0.5 ? '#9090905c' : '#6a6a6a5c';
    b.beginPath();
    b.ellipse(x, y, q * 1.5, q, r() * 3, 0, 7);
    b.fill();
    if (i % 4 === 0) {
      c.fillStyle = r() > 0.5 ? '#7a1a3a22' : '#3f081a30';
      c.beginPath();
      c.arc(x, y, q * 1.6, 0, 7);
      c.fill();
    }
  }
  const each = (f) => {
    for (const [q, k] of [
      [c, '#e9bf5b'],
      [m, 'rgb(0,72,255)'],
      [b, '#d6d6d6'],
    ]) {
      q.fillStyle = q.strokeStyle = k;
      f(q, k);
    }
  };
  const tx = (q, t, x, y, f, ls = 0) => {
    q.font = f;
    q.textBaseline = 'alphabetic';
    q.textAlign = 'left';
    let w = 0;
    for (const h of t) w += q.measureText(h).width + ls;
    w -= ls;
    let X = x - w / 2;
    for (const h of t) {
      q.fillText(h, X, y);
      X += q.measureText(h).width + ls;
    }
  };
  const O = LAMINAS.find((L) => L.key === 'orquidea').vig;
  each((q, k) => {
    tx(q, 'COLOMBIA', W / 2, 300, '104px Marcellus,serif', 16);
    const w = 430,
      h = (w * O.height) / O.width;
    q.drawImage(entintar(O, w, h, [k, k]), W / 2 - w / 2, 430);
    q.lineWidth = 5;
    q.beginPath();
    q.arc(W / 2, 430 + h / 2, 300, 0, 7);
    q.stroke();
    q.lineWidth = 2;
    q.beginPath();
    q.arc(W / 2, 430 + h / 2, 284, 0, 7);
    q.stroke();
    tx(q, 'PASAPORTE', W / 2, 1090, '88px Marcellus,serif', 14);
    tx(q, 'para colorear', W / 2, 1160, '50px Marcellus,serif', 3);
    // lápiz
    q.save();
    q.translate(W / 2, 1270);
    q.rotate(-0.5);
    q.lineWidth = 5;
    q.strokeRect(-62, -14, 88, 28);
    q.beginPath();
    q.moveTo(26, -14);
    q.lineTo(62, 0);
    q.lineTo(26, 14);
    q.stroke();
    q.beginPath();
    q.moveTo(50, -5);
    q.lineTo(64, 0);
    q.lineTo(50, 5);
    q.fill();
    q.fillRect(-78, -14, 12, 28);
    q.restore();
  });
  if (S.who.nombre)
    each((q) => {
      const t = S.who.nombre.toUpperCase();
      let z = 40;
      q.font = `${z}px Marcellus,serif`;
      const m = q.measureText(t).width + t.length * 4;
      if (m > 760) z *= 760 / m;
      tx(q, t, W / 2, 1424, `${z}px Marcellus,serif`, 4);
      q.fillRect(W / 2 - 130, 1366, 260, 2);
    });
  return [vc, vm, vb];
}
