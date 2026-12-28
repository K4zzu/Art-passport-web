import * as THREE from 'three';
import { aplicarCamara } from '@/motor/libro/camara.js';
import { mundo } from '@/motor/libro/mundo.js';
import { refs } from '@/nucleo/refs.js';
import { PANTALLA_CHICA, TAU, clamp, lerp } from '@/nucleo/util.js';

/* Suelo de bosque andino en 3D: todo es geometría, sin fotos. Las piezas pequeñas van instanciadas. */
export const brisa = { t: { value: 0 }, nivel: 0 };

let sd = 7;

const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
  rr = (a, b) => a + (b - a) * rnd();

const hs = (x, z) => {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const ruido = (x, z) => {
  const i = Math.floor(x),
    j = Math.floor(z),
    f = x - i,
    g = z - j,
    u = f * f * (3 - 2 * f),
    v = g * g * (3 - 2 * g);
  return lerp(lerp(hs(i, j), hs(i + 1, j), u), lerp(hs(i, j + 1), hs(i + 1, j + 1), u), v);
};

const fbm = (x, z) =>
  ruido(x, z) * 0.55 + ruido(x * 2.1 + 5, z * 2.1 + 9) * 0.3 + ruido(x * 4.3 + 1, z * 4.3 + 3) * 0.15;

const K = new THREE.Color(),
  hsl = (h, s, l) => {
    K.setHSL(h, s, l);
    return [K.r, K.g, K.b];
  },
  mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

const ss = (a, b, x) => {
  x = clamp((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/* distancia al hueco del pasaporte abierto */
const lejos = (x, z) => Math.hypot(Math.max(0, Math.abs(x) - 1.045), Math.max(0, Math.abs(z) - 0.745));

const alto = (x, z) => {
  const d = lejos(x, z);
  return (
    ss(0.03, 1.0, d) * (0.06 + 0.26 * fbm(x * 1.1 + 3, z * 1.1)) +
    0.016 * ss(0.0, 0.2, d) * (ruido(x * 9, z * 9) - 0.4)
  );
};

const luzDe = (x, z) => 1 - 0.62 * ss(1.0, 2.6, Math.hypot(x * 0.82, z * 1.05));

/* malla acumulada con color por vértice */
const G = () => ({
  P: [],
  C: [],
  I: [],
  v(x, y, z, c) {
    this.P.push(x, y, z);
    this.C.push(c[0], c[1], c[2]);
    return this.P.length / 3 - 1;
  },
});

/* lámina vegetal: nervio central que se arquea y ancho w(t). Sirve para briznas, hojas y pétalos */
function hoja(g, o) {
  const {
    x = 0,
    y = 0,
    z = 0,
    yaw = 0,
    p0 = 0,
    p1 = 0,
    L,
    w,
    nt = 6,
    nu = 2,
    cup = 0,
    ola = 0,
    on = 5,
    roll = 0,
    col,
    gy = 0,
  } = o;
  let cx = x,
    cy = y,
    cz = z,
    prev = null;
  for (let i = 0; i <= nt; i++) {
    const t = i / nt,
      p = lerp(p0, p1, t),
      ya = yaw + gy * t,
      cp = Math.cos(p),
      D = [Math.cos(ya) * cp, Math.sin(p), Math.sin(ya) * cp];
    if (i) {
      cx += (D[0] * L) / nt;
      cy += (D[1] * L) / nt;
      cz += (D[2] * L) / nt;
    }
    let S = [-Math.sin(ya), 0, Math.cos(ya)],
      N = [-Math.cos(ya) * Math.sin(p), cp, -Math.sin(ya) * Math.sin(p)];
    if (roll) {
      const a = Math.cos(roll),
        b = Math.sin(roll),
        s = S;
      S = S.map((q, k) => q * a + N[k] * b);
      N = N.map((q, k) => q * a - s[k] * b);
    }
    const W = w(t) * L,
      row = [];
    for (let j = 0; j <= nu; j++) {
      const u = (j / nu) * 2 - 1,
        a = u * W * Math.cos(cup),
        b = Math.abs(u) * W * Math.sin(cup) + ola * L * u * u * Math.sin(t * on * 6.28 + (u > 0 ? 1.3 : 0));
      row.push(g.v(cx + S[0] * a + N[0] * b, cy + S[1] * a + N[1] * b, cz + S[2] * a + N[2] * b, col(t, u)));
    }
    if (prev)
      for (let j = 0; j < nu; j++) g.I.push(prev[j], row[j], prev[j + 1], prev[j + 1], row[j], row[j + 1]);
    prev = row;
  }
  return [cx, cy, cz];
}

/* tallo redondo entre puntos */
function tallo(g, pts, r0, r1, c0, c1, n = 6) {
  let pr = null;
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)],
      b = pts[Math.min(pts.length - 1, i + 1)],
      d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(),
      s = new THREE.Vector3(0, 0, 1).cross(d);
    if (s.lengthSq() < 0.01) s.set(1, 0, 0);
    s.normalize();
    const q = d.clone().cross(s),
      t = i / (pts.length - 1),
      r = lerp(r0, r1, t),
      c = mix(c0, c1, t),
      row = [];
    for (let k = 0; k <= n; k++) {
      const h = (k / n) * TAU,
        u = Math.cos(h) * r,
        v = Math.sin(h) * r;
      row.push(g.v(p[0] + s.x * u + q.x * v, p[1] + s.y * u + q.y * v, p[2] + s.z * u + q.z * v, c));
    }
    if (pr) for (let k = 0; k < n; k++) g.I.push(pr[k], row[k], pr[k + 1], pr[k + 1], row[k], row[k + 1]);
    pr = row;
  });
}

/* superficie de revolución deformable */
function torno(g, per, n, f) {
  let pr = null;
  per.forEach((q, i) => {
    const row = [];
    for (let k = 0; k <= n; k++) {
      const h = (k / n) * TAU,
        r = f(q[0], q[1], h, i);
      row.push(g.v(r[0], r[1], r[2], r[3]));
    }
    if (pr) for (let k = 0; k < n; k++) g.I.push(pr[k], pr[k + 1], row[k], pr[k + 1], row[k + 1], row[k]);
    pr = row;
  });
}

function geo(g, arriba = 0) {
  const b = new THREE.BufferGeometry();
  b.setAttribute('position', new THREE.Float32BufferAttribute(g.P, 3));
  b.setAttribute('color', new THREE.Float32BufferAttribute(g.C, 3));
  b.setIndex(g.I);
  b.computeVertexNormals();
  if (arriba) {
    const n = b.attributes.normal,
      v = new THREE.Vector3();
    for (let i = 0; i < n.count; i++) {
      v.fromBufferAttribute(n, i);
      if (v.y < 0) v.negate();
      v.y += arriba;
      v.normalize();
      n.setXYZ(i, v.x, v.y, v.z);
    }
  }
  return b;
}

/* material con brisa. suave: no invierte la normal por detrás */
function mat(o = {}, viento = 0, suave = false) {
  const { lam, ...q } = o,
    m = lam
      ? new THREE.MeshLambertMaterial({ vertexColors: true, side: 2, ...q })
      : new THREE.MeshStandardMaterial({
          vertexColors: true,
          side: 2,
          roughness: 0.6,
          envMapIntensity: 0.22,
          ...q,
        });
  m.onBeforeCompile = (h) => {
    h.uniforms.uT = brisa.t;
    if (viento)
      h.vertexShader = h.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uT;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
    #ifdef USE_INSTANCING
    float vf=uT*1.3+instanceMatrix[3].x*2.3+instanceMatrix[3].z*1.6;float va=max(0.,position.y);
    #else
    float vf=uT*1.1+position.x*1.9+position.z*1.4;float va=max(0.,position.y-.05);
    #endif
    transformed.x+=(sin(vf)+.4*sin(vf*2.7))*va*${viento.toFixed(3)};transformed.z+=cos(vf*.8)*va*${(viento * 0.6).toFixed(3)};`,
        );
    if (suave)
      h.fragmentShader = h.fragmentShader.replace(
        '#include <normal_fragment_begin>',
        THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'),
      );
  };
  m.customProgramCacheKey = () => 'bq' + viento + suave + !!lam;
  return m;
}

const M4 = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  E = new THREE.Euler(),
  V = new THREE.Vector3(),
  O = new THREE.Vector3();

/* lista de {x,y,z,yaw,s,sy,tx,tz,c} → InstancedMesh */
function inst(padre, g, m, L, somb = false) {
  if (!L.length) return null;
  const im = new THREE.InstancedMesh(g, m, L.length);
  L.forEach((p, i) => {
    Q.setFromEuler(E.set(p.tx || 0, p.yaw || 0, p.tz || 0, 'YXZ'));
    M4.compose(V.set(p.x, p.y, p.z), Q, O.set(p.s, p.s * (p.sy || 1), p.s));
    im.setMatrixAt(i, M4);
    im.setColorAt(i, K.setRGB(...p.c));
  });
  im.receiveShadow = true;
  im.castShadow = somb;
  im.frustumCulled = false;
  padre.add(im);
  return im;
}

/* ---- piezas ---- */
function gMusgo() {
  const g = G();
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4 + rr(-0.2, 0.2),
      r = Math.sqrt(i / 17) * 0.45,
      b = hsl(rr(0.27, 0.32), 0.55, 0.025),
      t = hsl(rr(0.215, 0.275), 0.56, rr(0.15, 0.25));
    hoja(g, {
      x: Math.cos(a) * r * 0.5,
      z: Math.sin(a) * r * 0.5,
      yaw: a,
      p0: 1.45 - r * 1.2,
      p1: 0.55 - r * 1.3,
      L: rr(0.75, 1.1),
      w: (q) => 0.105 * (1 - q) ** 0.7 + 0.004,
      nt: 2,
      nu: 1,
      col: (q) => mix(b, t, q ** 0.8),
    });
  }
  return geo(g, 1.1);
}

function gPasto() {
  const g = G();
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      b = hsl(0.25, 0.55, 0.04),
      t = hsl(rr(0.19, 0.24), 0.6, rr(0.2, 0.3));
    hoja(g, {
      x: Math.cos(a) * 0.05,
      z: Math.sin(a) * 0.05,
      yaw: a,
      p0: rr(1.2, 1.5),
      p1: rr(-0.5, 0.5),
      L: rr(0.7, 1.15),
      w: (q) => 0.03 * (1 - q ** 2.2) + 0.002,
      nt: 5,
      nu: 1,
      col: (q) => mix(b, t, q ** 0.7),
    });
  }
  return geo(g, 0.7);
}

function gTrebol() {
  const g = G(),
    v = hsl(0.27, 0.5, 0.07),
    n = 3,
    h = 0.75;
  tallo(
    g,
    [
      [0, 0, 0],
      [0.04, h * 0.5, 0.02],
      [0, h, 0],
    ],
    0.022,
    0.015,
    hsl(0.24, 0.4, 0.08),
    hsl(0.25, 0.5, 0.2),
    4,
  );
  for (let i = 0; i < n; i++)
    hoja(g, {
      y: h,
      yaw: (i / n) * TAU,
      p0: 0.25,
      p1: -0.22,
      L: 0.52,
      w: (t) => 0.5 * Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.8)) ** 0.8 * (t > 0.93 ? 0.72 : 1),
      nt: 7,
      nu: 4,
      cup: 0.28,
      col: (t, u) => {
        const cv = Math.abs(t - 0.52 + Math.abs(u) * 0.16);
        return mix(mix(v, hsl(0.3, 0.6, 0.12), 0.3 + t * 0.6), hsl(0.28, 0.34, 0.27), cv < 0.05 ? 0.5 : 0);
      },
    });
  return geo(g, 0.5);
}

function gFlor() {
  const g = G();
  tallo(
    g,
    [
      [0, 0, 0],
      [0.05, 0.4, 0],
      [0, 0.8, 0],
    ],
    0.02,
    0.014,
    hsl(0.25, 0.5, 0.06),
    hsl(0.25, 0.5, 0.18),
    4,
  );
  for (let i = 0; i < 5; i++)
    hoja(g, {
      y: 0.8,
      yaw: (i / 5) * TAU,
      p0: 0.45,
      p1: -0.15,
      L: 0.42,
      w: (t) => 0.38 * Math.sin(Math.PI * (0.1 + t * 0.82)) ** 0.75,
      nt: 5,
      nu: 2,
      cup: 0.15,
      col: (t) => mix([0.55, 0.5, 0.3], [1, 1, 1], ss(0, 0.5, t)),
    });
  torno(
    g,
    [
      [0.001, 0.87],
      [0.05, 0.86],
      [0.07, 0.82],
      [0.06, 0.79],
    ],
    8,
    (r, y, h) => [Math.cos(h) * r, y, Math.sin(h) * r, hsl(0.12, 0.95, 0.42)],
  );
  return geo(g, 0.5);
}

function gSeca() {
  const g = G();
  hoja(g, {
    p0: 0.35,
    p1: -0.35,
    L: 1,
    w: (t) => 0.3 * Math.sin(Math.PI * t ** 0.8) ** 0.8 + 0.004,
    nt: 12,
    nu: 6,
    cup: 0.35,
    ola: 0.03,
    on: 2,
    col: (t, u) => {
      const ve = Math.abs(((t - Math.abs(u) * 0.3) * 7) % 1);
      const c = mix([0.55, 0.28, 0.1], [0.3, 0.12, 0.045], Math.abs(u) * 0.6 + t * 0.25);
      return Math.abs(u) < 0.1 || ve < 0.16 ? mix(c, [0.75, 0.5, 0.25], 0.5) : c;
    },
  });
  return geo(g);
}

function gHojaGrande() {
  const g = G();
  tallo(
    g,
    [
      [-0.62, -0.12, 0],
      [-0.3, 0.02, 0],
      [0, 0.05, 0],
    ],
    0.018,
    0.014,
    hsl(0.27, 0.45, 0.08),
    hsl(0.27, 0.5, 0.2),
    5,
  );
  hoja(g, {
    x: -0.16,
    y: 0.05,
    p0: 0.22,
    p1: -0.62,
    L: 1.05,
    w: (t) =>
      0.44 *
        (t < 0.16
          ? 0.52 + 0.48 * Math.sin((t / 0.16) * 1.57)
          : Math.cos(((t - 0.16) / 0.84) * 1.57) ** 0.72) +
      0.002,
    nt: 64,
    nu: 36,
    cup: 0.2,
    ola: 0.012,
    on: 3.2,
    col: (t, u) => {
      const a = Math.abs(u),
        ve = (t - a * 0.3 + 0.02) * 8,
        f = Math.abs(ve - Math.round(ve)),
        c = mix(
          hsl(0.335, 0.62, 0.085),
          hsl(0.29, 0.6, 0.15),
          0.35 * t + 0.4 * (1 - a) * Math.min(1, f * 2.6),
        );
      return a < 0.05 || (f < 0.09 && t < 0.93) ? mix(c, hsl(0.25, 0.45, 0.4), 0.62) : c;
    },
  });
  return geo(g);
}

function gHongo() {
  const g = G(),
    te = (r, y, h) => [
      Math.cos(h) * r + 0.05 * Math.sin(y * 3),
      y,
      Math.sin(h) * r,
      mix([0.35, 0.28, 0.18], [0.86, 0.78, 0.62], ss(0, 0.6, y)),
    ];
  torno(
    g,
    [
      [0.13, 0],
      [0.09, 0.15],
      [0.075, 0.5],
      [0.08, 0.82],
    ],
    10,
    te,
  );
  const cap = [
    [0.001, 1.08],
    [0.07, 1.078],
    [0.14, 1.06],
    [0.21, 1.03],
    [0.28, 0.985],
    [0.34, 0.93],
    [0.39, 0.86],
    [0.43, 0.76],
    [0.41, 0.735],
    [0.26, 0.79],
    [0.08, 0.82],
  ];
  torno(g, cap, 44, (r, y, h, i) => {
    const e = i > 7;
    return [
      Math.cos(h) * r * (1 + 0.03 * Math.sin(h * 5)) + 0.05 * Math.sin(2.6),
      y + 0.012 * Math.sin(h * 3) * r,
      Math.sin(h) * r * (1 + 0.03 * Math.cos(h * 4)),
      e
        ? mix([0.62, 0.5, 0.34], [0.38, 0.28, 0.17], (Math.floor(h * 14) % 2) * 0.7)
        : mix(
            mix([0.2, 0.055, 0.022], [0.5, 0.17, 0.055], ss(0.02, 0.24, r)),
            mix([0.6, 0.3, 0.13], [0.74, 0.56, 0.34], (Math.floor(h * 22) % 2) * 0.8),
            ss(0.22, 0.42, r),
          ),
    ];
  });
  return geo(g);
}

function gPiedra(s) {
  const g = G(),
    n = 64,
    m = 44,
    a = [];
  for (let i = 0; i <= m; i++) {
    const f = (i / m) * Math.PI;
    a.push([Math.sin(f), Math.cos(f)]);
  }
  torno(g, a, n, (r, y, h) => {
    const x = Math.cos(h) * r,
      z = Math.sin(h) * r,
      k =
        0.78 +
        0.34 * fbm(x * 1.7 + s * 9 + 4, z * 1.7 + y * 1.9 + 7) +
        0.06 * ruido(x * 7 + s + 20, z * 7 + y * 6 + 20) +
        0.022 * ruido(x * 22 + 20, z * 22 + y * 18 + 20),
      mu = ss(0.3, 0.62, y * 0.75 + 0.55 * (fbm(x * 2.6 + s + 9, z * 2.6 + 3) - 0.32)),
      gr =
        0.05 +
        0.16 *
          ruido(x * 13 + 40, z * 13 + y * 11 + 40) *
          (0.6 + 0.7 * ruido(x * 40 + 9, z * 40 + y * 30 + 9)) +
        0.05 * y;
    return [
      x * k,
      y * k * 0.68,
      z * k * 0.88,
      mix([gr, gr * 0.98, gr * 0.9], hsl(0.25, 0.5, 0.035 + 0.12 * ruido(x * 30 + 9, z * 30 + 9)), mu),
    ];
  });
  return geo(g);
}

/* Cattleya: tres sépalos, dos pétalos anchos y rizados, labelo */
function orquidea3(g, o) {
  const f = G(),
    li = (t, u) =>
      mix(
        mix([0.93, 0.8, 0.93], [0.74, 0.44, 0.78], ss(0.35, 1, t) * 0.75 + Math.abs(u) * 0.18),
        [0.8, 0.86, 0.62],
        (1 - ss(0, 0.22, t)) * 0.55,
      ),
    ve = (c, u, n) => mix(c, [0.66, 0.36, 0.7], Math.abs(((((u * n) % 1) + 1) % 1) - 0.5) < 0.09 ? 0.28 : 0);
  for (const a of [1.57, 3.83, 5.59])
    hoja(f, {
      yaw: -a,
      y: -0.02,
      p0: 0.18,
      p1: -0.42,
      L: 1,
      w: (t) => 0.155 * Math.sin(Math.PI * (0.13 + t * 0.84)) ** 0.8,
      nt: 16,
      nu: 6,
      cup: 0.18,
      col: (t, u) => ve(li(t, u), u, 3),
    });
  for (const s of [1, -1])
    hoja(f, {
      yaw: -(1.57 + s * 1.18),
      y: 0.02,
      p0: 0.3,
      p1: -0.3,
      L: 1,
      w: (t) => 0.4 * Math.sin(Math.PI * (0.05 + t * 0.86)) ** 0.72,
      nt: 22,
      nu: 14,
      cup: 0.1,
      ola: 0.055,
      on: 2.6,
      col: (t, u) => ve(li(t, u), u, 6),
    });
  hoja(f, {
    yaw: -4.712,
    y: 0.05,
    p0: 0.75,
    p1: -0.75,
    L: 0.92,
    w: (t) => (t < 0.45 ? 0.17 + 0.1 * t : 0.215 + 0.36 * Math.sin(((t - 0.45) / 0.55) * 2.75) ** 0.8),
    nt: 24,
    nu: 16,
    cup: 0.62,
    ola: 0.07,
    on: 3.3,
    col: (t, u) => {
      const a = Math.abs(u);
      let c = mix([0.9, 0.72, 0.88], [0.42, 0.012, 0.2], ss(0.42, 0.66, t));
      c = mix(c, [0.95, 0.62, 0.06], ss(0.24, 0.4, t) * (1 - ss(0.5, 0.64, t)) * (1 - a * 0.55));
      return mix(c, [0.86, 0.52, 0.8], ss(0.93, 1, t) * 0.8 + ss(0.9, 1, a) * 0.5 * ss(0.5, 0.7, t));
    },
  });
  torno(
    f,
    [
      [0.001, 0.3],
      [0.05, 0.29],
      [0.07, 0.22],
      [0.06, 0.08],
      [0.05, 0.0],
    ],
    10,
    (r, y, h) => [
      Math.cos(h) * r,
      y,
      Math.sin(h) * r - 0.02,
      mix([0.95, 0.85, 0.93], [0.8, 0.45, 0.75], ss(0.2, 0.3, y)),
    ],
  );
  M4.compose(
    V.set(o.x, o.y, o.z),
    Q.setFromEuler(E.set(o.tx || 0, o.yaw || 0, o.tz || 0, 'YXZ')),
    O.setScalar(o.s),
  );
  const b = g.P.length / 3,
    p = new THREE.Vector3();
  for (let i = 0; i < f.P.length; i += 3) {
    p.set(f.P[i], f.P[i + 1], f.P[i + 2]).applyMatrix4(M4);
    g.P.push(p.x, p.y, p.z);
  }
  g.C.push(...f.C);
  for (const i of f.I) g.I.push(i + b);
}

/* fronda de helecho */
function fronda(g, x, y, z, ang, len, al, cv) {
  const N = 26,
    ax = (s) => [
      x + Math.cos(ang + cv * s * 0.5) * len * s,
      y + al * Math.sin(Math.PI * Math.min(1, s * 0.9 + 0.02)),
      z + Math.sin(ang + cv * s * 0.5) * len * s,
      ang + cv * s,
    ],
    hu = rr(0.235, 0.28),
    ba = rr(0.085, 0.12);
  tallo(
    g,
    Array.from({ length: 22 }, (_, i) => ax(i / 21)),
    0.011,
    0.002,
    hsl(0.12, 0.4, 0.08),
    hsl(0.22, 0.5, 0.18),
    5,
  );
  for (let i = 0; i < N; i++) {
    const s = 0.08 + (0.91 * i) / (N - 1),
      [a, b, c, d] = ax(s),
      L = len * 0.33 * Math.sin(Math.PI * (s * 0.86 + 0.13)) ** 0.85 * rr(0.94, 1.06) + 0.012,
      lz = 1 - 0.35 * (1 - s);
    for (const sg of [-1, 1])
      hoja(g, {
        x: a,
        y: b,
        z: c,
        yaw: d + sg * (1.28 - 0.5 * s) + rr(-0.04, 0.04),
        gy: -sg * 0.18,
        p0: 0.22,
        p1: -0.75,
        L,
        w: (t) => 0.165 * (1 - t) ** 0.7 * (0.4 + 0.6 * Math.abs(Math.sin(t * Math.PI * 9))) + 0.002,
        nt: PANTALLA_CHICA ? 18 : 27,
        nu: 2,
        cup: 0.16,
        roll: rr(-0.2, 0.2),
        col: (t, u) =>
          mix(
            hsl(hu + 0.03, 0.6, ba * 0.6 * lz),
            hsl(hu - 0.02, 0.6, (ba + 0.12) * lz),
            Math.abs(u) * 0.55 + t * 0.4,
          ),
      });
  }
}

export function sembrarBosque(sc) {
  // terreno
  {
    const n = PANTALLA_CHICA ? 110 : 170,
      W = 9,
      H = 7,
      g = G();
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= n; i++) {
        const x = (i / n - 0.5) * W,
          z = (j / n - 0.5) * H,
          m = ss(0.35, 0.6, fbm(x * 2 + 8, z * 2 + 2)),
          l = luzDe(x, z) * (0.6 + 0.7 * ruido(x * 22 + 50, z * 22 + 50));
        g.v(
          x,
          alto(x, z) - 0.006,
          z,
          mix([0.05 * l, 0.036 * l, 0.02 * l], [0.04 * l, 0.062 * l, 0.016 * l], m),
        );
      }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const a = j * (n + 1) + i,
          b = a + n + 1;
        g.I.push(a, b, a + 1, a + 1, b, b + 1);
      }
    const t = new THREE.Mesh(geo(g), mat({ roughness: 1, envMapIntensity: 0.06 }));
    t.receiveShadow = true;
    sc.add(t);
  }
  const chico = PANTALLA_CHICA,
    bajo = (mundo.bajo = new THREE.Group()),
    bajoD = (mundo.bajoD = new THREE.Group());
  sc.add(bajo, bajoD);
  bajoD.visible = false;
  /* piedras y tronco primero: lo pequeño los esquiva o los cubre */
  const piedras = [
      [-1.3, 0.52, 0.17, 0.2],
      [-1.52, 0.8, 0.23, 1.1],
      [1.3, -0.62, 0.15, 0.8],
      [1.55, -0.42, 0.24, 2.3],
      [0.86, 1.02, 0.15, 0.4],
      [-0.62, 1.06, 0.12, 2.0],
      [-0.46, -1.0, 0.13, 1.4],
      [1.42, 1.18, 0.22, 0.7],
      [-1.9, -0.25, 0.26, 0.3],
      [2.0, 0.55, 0.28, 1.9],
      [-1.17, 0.95, 0.075, 0.5],
      [1.19, -0.86, 0.07, 0.9],
      [0.3, 1.2, 0.1, 1.2],
      [-2.1, 1.4, 0.3, 0.6],
      [2.3, -1.3, 0.3, 0.1],
    ],
    pz = [0, 1, 2].map(gPiedra),
    mp = mat({ roughness: 0.95, envMapIntensity: 0.12 });
  pz.forEach((g, k) =>
    inst(
      sc,
      g,
      mp,
      piedras
        .filter((_, i) => i % 3 === k)
        .map(([x, z, s, yaw]) => ({
          x,
          z,
          y: alto(x, z) + s * 0.22,
          s,
          yaw,
          c: Array(3).fill(luzDe(x, z) * 1.15),
        })),
      true,
    ),
  );
  const enPiedra = (x, z) => piedras.some((p) => Math.hypot(x - p[0], z - p[1]) < p[2] * 0.86);
  const TR = {
    x0: -2.5,
    x1: 2.3,
    z: (x) => -1.36 - 0.05 * x + 0.05 * Math.sin(x * 1.7),
    r: (x) => 0.19 + 0.03 * Math.sin(x * 2.3 + 1),
    y: (x) => 0.1 + 0.03 * Math.sin(x * 1.1),
  };
  {
    const g = G(),
      n = 120,
      k = 26;
    let pr = null;
    for (let i = 0; i <= n; i++) {
      const x = lerp(TR.x0, TR.x1, i / n),
        row = [];
      for (let j = 0; j <= k; j++) {
        const h = (j / k) * TAU,
          ri = Math.abs(Math.sin(h * 9 + fbm(x * 3 + 9, h + 4) * 7)),
          r = TR.r(x) * (1 + 0.11 * ri + 0.12 * fbm(x * 4 + 30, Math.cos(h) * 2 + 30) - 0.1),
          up = Math.sin(h),
          mu = ss(0.35, 0.8, up * 0.7 + 0.5 * fbm(x * 3 + 60, Math.cos(h) * 3 + 60)),
          l = luzDe(x, TR.z(x)) * (0.45 + 0.75 * ri);
        row.push(
          g.v(
            x,
            TR.y(x) + up * r,
            TR.z(x) + Math.cos(h) * r,
            mix([0.115 * l, 0.068 * l, 0.036 * l], hsl(0.23, 0.55, 0.07 + 0.05 * ri), mu),
          ),
        );
      }
      if (pr) for (let j = 0; j < k; j++) g.I.push(pr[j], pr[j + 1], row[j], pr[j + 1], row[j + 1], row[j]);
      pr = row;
    }
    const t = new THREE.Mesh(geo(g), mat({ roughness: 0.95, envMapIntensity: 0.1 }));
    t.castShadow = t.receiveShadow = true;
    sc.add(t);
  }
  const sobre = (x, z) => {
    const d = z - TR.z(x),
      r = TR.r(x) * 0.98;
    return x > TR.x0 && x < TR.x1 && Math.abs(d) < r
      ? Math.max(alto(x, z), TR.y(x) + Math.sqrt(r * r - d * d) - 0.012)
      : alto(x, z);
  };
  // reparto de lo pequeño: zona visible con más densidad cerca del pasaporte
  const gm = gMusgo(),
    gp = gPasto(),
    gt = gTrebol(),
    gf = gFlor(),
    mm = mat({ lam: 1 }, 0.05, true),
    mq = mat({ lam: 1 }, 0.1, true),
    mt = mat({ roughness: 0.62 }, 0.1, true);
  const pto = () => {
    const a = rnd() < 0.74 ? 1 : 1.7;
    return [rr(-1.75, 1.75) * a, rr(-1.5, 1.35) * (a > 1 ? 1.25 : 1)];
  };
  const L = { m: [], p: [], t: [], f: [] },
    I = { m: [], t: [], f: [] },
    D = { m: [], t: [] };
  const nM = chico ? 2900 : 4700;
  let q = 0;
  for (let i = 0; i < nM * 1.9 && q < nM; i++) {
    const [x, z] = pto(),
      d = lejos(x, z),
      mu = fbm(x * 2.2 + 8, z * 2.2 + 2);
    if (mu < 0.26 + 0.12 * rnd()) continue;
    const l = luzDe(x, z) * rr(0.72, 1.2) * (0.55 + 0.9 * mu),
      it = {
        x,
        z,
        y: 0,
        yaw: rr(0, 6.28),
        s: rr(0.045, 0.085) * (0.8 + mu * 0.5),
        sy: rr(0.8, 1.2),
        c: [l * rr(0.62, 1.22), l * rr(0.85, 1.05), l * rr(0.6, 1.1)],
      };
    if (d <= 0) {
      it.s *= 0.82;
      (x < -0.05 ? I : D).m.push(it);
      continue;
    }
    if (d < 0.028 || (enPiedra(x, z) && rnd() < 0.6)) continue;
    it.y = sobre(x, z) + (enPiedra(x, z) ? 0.05 : 0) - 0.006;
    if (d < 0.09) it.s *= 0.75;
    q++;
    L.m.push(it);
  }
  for (let i = 0; i < (chico ? 420 : 640); i++) {
    const [x, z] = pto(),
      d = lejos(x, z);
    if (fbm(x * 1.6 + 31, z * 1.6 + 17) < 0.5 || enPiedra(x, z)) continue;
    const l = luzDe(x, z) * rr(0.8, 1.25),
      it = {
        x,
        z,
        y: d ? sobre(x, z) : 0,
        yaw: rr(0, 6.28),
        s: rr(0.085, 0.15),
        tx: rr(-0.25, 0.25),
        tz: rr(-0.25, 0.25),
        c: [l * rr(0.85, 1.15), l, l * 0.9],
      };
    if (!d) {
      it.s *= 0.7;
      (x < -0.08 ? I : D).t.push(it);
    } else if (d > 0.07) L.t.push(it);
  }
  for (let i = 0; i < (chico ? 120 : 210); i++) {
    const [x, z] = pto(),
      d = lejos(x, z);
    if (d < 0.12 || enPiedra(x, z)) continue;
    const l = luzDe(x, z);
    L.p.push({
      x,
      z,
      y: sobre(x, z) - 0.01,
      yaw: rr(0, 6.28),
      s: rr(0.12, 0.26) * (d < 0.3 ? 0.8 : 1.15),
      c: [l * rr(0.8, 1.1), l, l * 0.8],
    });
  }
  const FL = [
    [1, 0.98, 0.95],
    [1, 0.98, 0.95],
    [0.98, 0.8, 0.16],
    [0.66, 0.5, 0.92],
  ];
  for (let i = 0; i < 70; i++) {
    const [x, z] = pto(),
      d = lejos(x, z);
    if (enPiedra(x, z) || fbm(x * 1.9 + 3, z * 1.9 + 71) < 0.48) continue;
    const k = FL[Math.floor(rnd() * 4)],
      l = luzDe(x, z),
      it = {
        x,
        z,
        y: d ? sobre(x, z) : 0,
        yaw: rr(0, 6.28),
        s: rr(0.075, 0.12),
        tx: rr(-0.1, 0.4),
        tz: rr(-0.2, 0.2),
        c: k.map((v) => v * l),
      };
    if (!d) {
      if (x < -0.1) {
        it.s *= 0.75;
        I.f.push(it);
      }
    } else if (d > 0.06) L.f.push(it);
  }
  mundo.musgo = inst(sc, gm, mm, L.m);
  inst(sc, gp, mq, L.p, true);
  inst(sc, gt, mt, L.t, true);
  inst(sc, gf, mt, L.f, true);
  inst(bajo, gm, mm, I.m);
  inst(bajo, gt, mt, I.t);
  inst(bajo, gf, mt, I.f);
  inst(bajoD, gm, mm, D.m);
  inst(bajoD, gt, mt, D.t);
  // hojarasca
  const S = [];
  for (let i = 0; i < 64; i++) {
    const [x, z] = pto(),
      d = lejos(x, z);
    if (d < 0.13) continue;
    const l = luzDe(x, z) * rr(0.6, 1.25);
    S.push({
      x,
      z,
      y: sobre(x, z) + 0.028,
      yaw: rr(0, 6.28),
      s: rr(0.09, 0.17),
      tx: rr(-0.35, 0.35),
      tz: rr(-0.3, 0.3),
      c: [l * rr(0.9, 1.25), l * rr(0.8, 1.1), l * 0.9],
    });
  }
  inst(sc, gSeca(), mat({ roughness: 0.75 }), S, true);
  // hongos en corros, algunos sobre el tronco
  const H = [];
  for (const [x, z, n] of [
    [-1.22, 0.3, 4],
    [1.22, -0.18, 5],
    [0.42, -1.2, 6],
    [-0.78, -1.17, 4],
    [-0.12, 0.98, 3],
    [1.02, -1.0, 3],
  ])
    for (let i = 0; i < n; i++) {
      const a = rr(0, 6.28),
        r = 0.03 + 0.022 * i,
        X = x + Math.cos(a) * r * 1.5,
        Z = z + Math.sin(a) * r;
      H.push({
        x: X,
        z: Z,
        y: sobre(X, Z) - 0.01,
        yaw: rr(0, 6),
        s: rr(0.07, 0.15),
        tx: rr(-0.1, 0.3),
        tz: rr(-0.25, 0.25),
        c: Array(3).fill(luzDe(X, Z) * rr(0.9, 1.15)),
      });
    }
  inst(sc, gHongo(), mat({ roughness: 0.42, envMapIntensity: 0.4 }), H, true);
  // hojas grandes de anturio, brillantes
  const A = [];
  for (const [x, z, yaw, s, y] of [
    [-1.42, -0.98, 0.5, 0.46, 0.2],
    [-1.58, -0.66, -0.1, 0.42, 0.16],
    [-1.24, -1.22, 1.0, 0.4, 0.24],
    [-1.78, -1.0, 0.2, 0.5, 0.3],
    [1.56, 0.7, 3.4, 0.42, 0.14],
    [1.4, 0.96, 3.9, 0.46, 0.2],
    [1.7, 0.84, 3.1, 0.5, 0.28],
    [1.08, 1.22, 4.4, 0.36, 0.16],
    [1.56, -1.05, 2.5, 0.42, 0.24],
    [-1.62, 1.14, -0.7, 0.44, 0.2],
    [-1.3, 1.24, -1.2, 0.36, 0.17],
    [0.06, -1.56, 1.5, 0.4, 0.34],
    [-0.36, 1.3, -1.5, 0.34, 0.12],
    [0.62, -1.62, 1.9, 0.42, 0.34],
  ])
    A.push({
      x,
      z,
      y: alto(x, z) + y,
      yaw: -yaw,
      s,
      tx: rr(-0.2, 0.2),
      tz: rr(-0.1, 0.12),
      c: Array(3).fill(luzDe(x, z) * rr(1.0, 1.25)),
    });
  inst(sc, gHojaGrande(), mat({ roughness: 0.3, envMapIntensity: 0.55 }, 0.035), A, true);
  // helechos
  const F = G();
  for (const [x, z, a, n, ab, L0] of [
    [-1.95, -1.35, 0.62, 5, 1.9, 1.0],
    [2.02, -1.22, 2.55, 5, 1.9, 1.05],
    [-2.0, 0.95, -0.42, 4, 1.5, 0.98],
    [2.05, 1.42, 3.75, 4, 1.5, 1.0],
    [-0.98, -1.78, 1.25, 3, 1.3, 0.72],
    [0.98, -1.85, 1.75, 3, 1.2, 0.78],
    [-0.95, 1.72, -1.25, 3, 1.3, 0.74],
    [0.5, 1.78, -1.75, 3, 1.2, 0.72],
  ])
    for (let i = 0; i < n; i++) {
      const u = n > 1 ? i / (n - 1) - 0.5 : 0;
      fronda(
        F,
        x,
        alto(x, z),
        z,
        a + u * ab + rr(-0.08, 0.08),
        L0 * rr(0.82, 1.08) * (1 - 0.25 * Math.abs(u)),
        rr(0.26, 0.4),
        rr(-0.45, 0.45),
      );
    }
  {
    const m = new THREE.Mesh(geo(F), mat({ roughness: 0.55, envMapIntensity: 0.2 }, 0.055));
    m.castShadow = m.receiveShadow = true;
    sc.add(m);
  }
  // orquídeas
  const U = G();
  for (const o of [
    { x: -1.27, z: -0.36, s: 0.19, tx: 0.34, tz: -0.2, yaw: 0.25, y: 0.16 },
    { x: -1.4, z: -0.02, s: 0.15, tx: 0.22, tz: -0.3, yaw: -0.35, y: 0.13 },
    { x: 1.27, z: 0.44, s: 0.19, tx: 0.22, tz: 0.22, yaw: -0.25, y: 0.16 },
    { x: 0.66, z: -0.99, s: 0.16, tx: 0.5, tz: 0.05, yaw: 0.1, y: 0.15 },
    { x: -0.6, z: -1.0, s: 0.16, tx: 0.5, tz: -0.05, yaw: -0.15, y: 0.15 },
    { x: 1.36, z: -0.92, s: 0.15, tx: 0.4, tz: 0.2, yaw: 0.4, y: 0.2 },
  ]) {
    const b = alto(o.x, o.z);
    tallo(
      U,
      [
        [o.x - 0.1, b, o.z - 0.1],
        [o.x - 0.07, b + o.y * 0.6, o.z - 0.07],
        [o.x, b + o.y - 0.01, o.z],
      ],
      0.012,
      0.009,
      hsl(0.25, 0.5, 0.08),
      hsl(0.25, 0.5, 0.2),
      6,
    );
    orquidea3(U, { ...o, y: b + o.y });
  }
  {
    const m = new THREE.Mesh(geo(U), mat({ roughness: 0.48, envMapIntensity: 0.35 }, 0.03));
    m.castShadow = m.receiveShadow = true;
    sc.add(m);
  }
}

/* fondo del modo colorear: el mismo bosque, visto desde arriba y sin el pasaporte */
export function fotografiarFondo() {
  const cv = refs.veloLienzo,
    R = mundo.R,
    o = [mundo.book, mundo.lift.m, mundo.ao],
    v = o.map((m) => m.visible),
    sy = mundo.bajo.scale.y;
  o.forEach((m) => (m.visible = false));
  mundo.bajoD.visible = true;
  mundo.bajo.scale.y = 1;
  aplicarCamara();
  R.shadowMap.needsUpdate = true;
  R.render(mundo.sc, mundo.cam);
  const w = Math.min(900, innerWidth),
    h = (w * innerHeight) / innerWidth;
  cv.width = w;
  cv.height = h;
  cv.getContext('2d').drawImage(R.domElement, 0, 0, w, h);
  o.forEach((m, i) => (m.visible = v[i]));
  mundo.bajoD.visible = false;
  mundo.bajo.scale.y = sy;
  R.shadowMap.needsUpdate = true;
  R.render(mundo.sc, mundo.cam);
}
