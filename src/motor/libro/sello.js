import * as THREE from 'three';
import { efectos } from '@/motor/audio/efectos.js';
import { posicionSello } from '@/motor/laminas/sellos.js';
import { animar, esperar } from '@/motor/libro/animacion.js';
import { ALTO_HOJA, GROSOR_TAPA, NUM_HOJAS, SEPARACION, mundo } from '@/motor/libro/mundo.js';
import { HOJA, MENOS_MOVIMIENTO, curvas, ladoDe, lerp } from '@/nucleo/util.js';

/* sello: baja, golpea, se levanta */
export async function animarSello(L, onHit) {
  const st = mundo.stamper,
    [sx, sy, sr] = posicionSello(L),
    left = ladoDe(L.pg) === 'L',
    x = sx / HOJA.w - (left ? 1 : 0),
    z = (sy / HOJA.h - 0.5) * ALTO_HOJA,
    y0 = mundo.leaf[1].th + GROSOR_TAPA + NUM_HOJAS * SEPARACION * 0.5 + 0.012;
  st.visible = true;
  st.position.set(x, 2.4, z);
  await animar(
    620,
    (t) => {
      st.position.set(lerp(x + 0.9, x, t), lerp(2.0, 0.62, t), lerp(z + 0.5, z, t));
      st.rotation.set(lerp(-0.5, -0.12, t), lerp(1.6, -sr, t), lerp(0.5, 0.1, t));
    },
    curvas.io,
  );
  await esperar(140);
  await animar(
    130,
    (t) => {
      st.position.y = lerp(0.62, y0, t);
      st.rotation.x = lerp(-0.12, 0, t);
      st.rotation.z = lerp(0.1, 0, t);
    },
    curvas.in,
  );
  efectos.stamp();
  onHit();
  lanzarPapelitos(L, x, z);
  animar(
    420,
    (t) => {
      mundo.shake = (1 - t) * 13;
      if (t === 1) mundo.shake = 0;
    },
    curvas.o,
  );
  await animar(
    230,
    (t) => {
      st.scale.y = 1 - 0.13 * Math.sin(t * 3.14);
    },
    curvas.l,
  );
  await esperar(120);
  await animar(
    620,
    (t) => {
      st.position.set(lerp(x, x + 1.1, t), lerp(y0, 2.4, t), lerp(z, z + 0.4, t));
      st.rotation.z = lerp(0, -0.5, t);
      st.rotation.x = lerp(0, 0.3, t);
    },
    curvas.in,
  );
  st.visible = false;
}

function lanzarPapelitos(L, x, z) {
  if (MENOS_MOVIMIENTO) return;
  const m = mundo.conf,
    n = m.count,
    q = [],
    M = new THREE.Matrix4(),
    E = new THREE.Euler(),
    Q = new THREE.Quaternion(),
    V = new THREE.Vector3(),
    O = new THREE.Vector3(1, 1, 1),
    K = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      v = 0.35 + Math.random() * 1.25;
    q.push([
      Math.cos(a) * v,
      1.5 + Math.random() * 1.7,
      Math.sin(a) * v,
      Math.random() * 9,
      Math.random() * 9,
    ]);
    m.setColorAt(i, K.set(L.pal[i % L.pal.length][1]));
  }
  m.instanceColor.needsUpdate = true;
  m.visible = true;
  animar(
    1900,
    (_, r) => {
      const t = r * 1.5;
      q.forEach((p, i) => {
        const y = Math.max(0.05, 0.08 + p[1] * t - 2.9 * t * t);
        Q.setFromEuler(E.set(p[3] * t * 2, p[4] * t, p[3] * t));
        V.set(x + p[0] * t * 0.8, y, z + p[2] * t * 0.8);
        O.setScalar(r > 0.8 ? (1 - r) * 5 : 1);
        M.compose(V, Q, O);
        m.setMatrixAt(i, M);
      });
      m.instanceMatrix.needsUpdate = true;
      if (r >= 1) m.visible = false;
    },
    curvas.l,
  );
}
