import { cajaArte, cajaVineta, pintarLamina, vinetaColor } from '@/motor/laminas/hojas.js';
import { ALTO_HOJA, mundo } from '@/motor/libro/mundo.js';
import { pintarHoja, texturaDe } from '@/motor/libro/texturas.js';
import { avanceDe } from '@/nucleo/partida.js';
import { AREA, HOJA, PANTALLA_CHICA, clamp, crearLienzo, curvas, ladoDe, lerp } from '@/nucleo/util.js';

/* vuelo de la lámina: k=0 en su esquina, k=1 llenando la hoja y ya coloreada */
export function posarVuelo(L, k) {
  const f = mundo.lift,
    o = f.m,
    l = ladoDe(L.pg) === 'L',
    V = cajaVineta(L),
    T = cajaArte(L),
    a = curvas.io(clamp(k / 0.22)),
    g = 0.5 - 0.5 * Math.cos(Math.PI * clamp((k - 0.08) / 0.86)),
    ar = Math.sin(Math.PI * g),
    lf = mundo.leaf[Math.floor(L.pg / 2) + (l ? 0 : 1)],
    P = lf.g.attributes.position.array,
    y0 = P[(Math.round(lf.rows / 2) * lf.n + 14) * 3 + 1] + 0.0065;
  const s = Math.pow(V.w / T.w, 1 - g),
    cx = lerp(V.x + V.w / 2, T.x + T.w / 2, g) + (AREA.x + AREA.w / 2 - T.x - T.w / 2) * s,
    cy = lerp(V.y + V.h / 2, T.y + T.h / 2, g) + (AREA.y + AREA.h / 2 - T.y - T.h / 2) * s,
    w = (AREA.w * s) / HOJA.w,
    h = ((AREA.h * s) / HOJA.h) * ALTO_HOJA,
    fin = clamp((k - 0.94) / 0.06);
  // papel que se comba: primero se levanta por una orilla, luego ondea y al final se asienta
  const A = o.geometry.attributes.position.array,
    B = f.b,
    cu = 0.1 * a * (1 - g) + 0.13 * ar,
    on = 0.03 * ar + 0.012 * a * (1 - g);
  for (let i = 0; i < A.length; i += 3) {
    const u = B[i],
      v = B[i + 2],
      e = (l ? u : -u) + 0.5;
    A[i] = u * w;
    A[i + 2] = v * h;
    A[i + 1] =
      cu * (u * u * 2.2 + v * v * 0.7) +
      on * Math.sin(u * 4.2 + v * 3.1 - k * 15) * (0.4 + e) +
      0.05 * a * (1 - g) * e * e;
  }
  o.geometry.attributes.position.needsUpdate = true;
  o.geometry.computeVertexNormals();
  const lev = 0.035 * a * (1 - g) + 0.6 * Math.pow(ar, 1.15);
  o.position.set(cx / HOJA.w - (l ? 1 : 0), y0 + lev, (cy / HOJA.h - 0.5) * ALTO_HOJA);
  o.rotation.set(0.3 * ar, 0.07 * Math.sin(2 * Math.PI * g) * (l ? 1 : -1), (l ? -1 : 1) * 0.2 * ar);
  const rg = (t) => 1.8 * (0.5 - 0.5 * Math.cos(Math.PI * clamp(t)));
  f.u.uP.value = rg((k - 0.13) / 0.5) - 0.13 * (1 - clamp((k - 0.13) * 9));
  f.u.uR.value = rg((k - 0.27) / 0.6) - 0.13 * (1 - clamp((k - 0.27) * 9));
  f.u.uC.value.set((L.vb[0] + L.vb[2] / 2) / AREA.w, 1 - (L.vb[1] + L.vb[3] / 2) / AREA.h);
  o.castShadow = k > 0.02 && fin < 1;
  o.visible = true;
  mundo.dirty = true;
}

export function iniciarVuelo(L) {
  const f = mundo.lift,
    m = f.m.material;
  if (f.key !== L.key) {
    f.key = L.key;
    m.map?.dispose();
    f.u.uE.value?.dispose();
    const z = PANTALLA_CHICA ? 0.7 : 0.9,
      c = crearLienzo(AREA.w * z, AREA.h * z),
      x = c.getContext('2d');
    x.scale(z, z);
    x.translate(-AREA.x, -AREA.y);
    pintarLamina(x, L, avanceDe(L), { col: 1, drain: 0, bg: 0 });
    m.map = texturaDe(c);
    const e = crearLienzo(AREA.w * z, AREA.h * z),
      q = e.getContext('2d');
    q.scale(z, z);
    q.drawImage(vinetaColor(L), ...L.vb);
    f.u.uE.value = texturaDe(e);
    m.needsUpdate = true;
  }
  const st = avanceDe(L);
  st.bare = 1;
  pintarHoja(L.pg);
  delete st.bare;
}

export function terminarVuelo() {
  mundo.lift.m.visible = false;
  mundo.dirty = true;
}
