import * as THREE from 'three';
import { mundo } from '@/motor/libro/mundo.js';
import { clamp } from '@/nucleo/util.js';

/* hoja con espesor: malla frontal, trasera y canto */
export class HojaCurva {
  constructor(W, H, r, th, cols, rows, mats) {
    this.W = W;
    this.H = H;
    this.th = th;
    this.t = 0;
    this.base = 0;
    this.bump = 0;
    this.bend = 0;
    this.lift = 0;
    const s = [];
    for (let i = 0; i <= cols; i++) s.push((i / cols) * (W - r));
    for (let i = 1; i <= 6; i++) s.push(W - r + r * Math.sin(((i / 6) * Math.PI) / 2));
    this.s = s;
    this.rows = rows;
    const n = s.length,
      m = rows + 1,
      N = n * m;
    this.n = n;
    this.hz = s.map((x) => {
      const d = x - (W - r);
      return H / 2 - (d > 0 ? r - Math.sqrt(Math.max(0, r * r - d * d)) : 0);
    });
    const rim = [];
    for (let i = 0; i < n; i++) rim.push([i, 0]);
    for (let j = 1; j < m; j++) rim.push([n - 1, j]);
    for (let i = n - 2; i >= 0; i--) rim.push([i, m - 1]);
    this.rim = rim;
    const V = N * 2 + rim.length * 2,
      g = (this.g = new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(V * 3), 3));
    const uv = new Float32Array(V * 2),
      ix = [];
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        const k = j * n + i,
          z = -this.hz[i] + (2 * this.hz[i] * j) / rows,
          v = 0.5 - z / H,
          u = s[i] / W;
        uv.set([u, v], k * 2);
        uv.set([1 - u, v], (N + k) * 2);
      }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < n - 1; i++) {
        const a = j * n + i,
          b = a + n;
        ix.push(a, b, a + 1, a + 1, b, b + 1);
      }
    const f = ix.length;
    for (let i = 0; i < f; i += 3) ix.push(N + ix[i], N + ix[i + 2], N + ix[i + 1]);
    for (let q = 0; q < rim.length - 1; q++) {
      const a = N * 2 + q * 2;
      ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    g.setIndex(ix);
    g.addGroup(0, f, 0);
    g.addGroup(f, f, 1);
    g.addGroup(f * 2, (rim.length - 1) * 6, 2);
    this.N = N;
    this.mesh = new THREE.Mesh(g, mats);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.up();
  }
  up() {
    // con 14 hojas, casi todas están quietas en cada cuadro: solo se recalculan las que cambian
    const estado = `${this.t},${this.base},${this.bump},${this.bend},${this.lift}`;
    if (estado === this.estado) return;
    this.estado = estado;
    const { s, n, rows, hz, N, th, W } = this,
      P = this.g.attributes.position.array,
      t0 = this.t,
      X = new Float32Array(n),
      Y = new Float32Array(n),
      A = new Float32Array(n);
    for (let j = 0; j <= rows; j++) {
      const t = clamp(t0 + 0.11 * this.bend * Math.sin(Math.PI * t0) * (0.5 - j / rows)),
        th0 = Math.PI * t,
        bd = this.bend * Math.sin(2 * Math.PI * t),
        dir = Math.cos(th0);
      let x = 0,
        y = 0,
        pa = null;
      for (let i = 0; i < n; i++) {
        const q = s[i] / W,
          a =
            th0 +
            bd * q * 1.05 +
            this.bump * Math.exp(-s[i] / 0.055) * dir +
            this.lift * q * q * 2.2 * (t0 < 0.5 ? 1 : -1);
        if (i) {
          const d = s[i] - s[i - 1],
            h = (a + pa) / 2;
          x += Math.cos(h) * d;
          y += Math.sin(h) * d;
        }
        pa = a;
        X[i] = x;
        Y[i] = Math.max(y, 0);
        A[i] = a;
      }
      for (let i = 0; i < n; i++) {
        const k = j * n + i,
          z = -hz[i] + (2 * hz[i] * j) / rows,
          nx = (-Math.sin(A[i]) * th) / 2,
          ny = (Math.cos(A[i]) * th) / 2,
          y = Y[i] + this.base;
        P[k * 3] = X[i] + nx;
        P[k * 3 + 1] = y + ny;
        P[k * 3 + 2] = z;
        P[(N + k) * 3] = X[i] - nx;
        P[(N + k) * 3 + 1] = y - ny;
        P[(N + k) * 3 + 2] = z;
      }
    }
    this.rim.forEach(([i, j], q) => {
      const k = j * n + i,
        a = N * 2 + q * 2;
      for (let c = 0; c < 3; c++) {
        P[a * 3 + c] = P[k * 3 + c];
        P[(a + 1) * 3 + c] = P[(N + k) * 3 + c];
      }
    });
    this.g.attributes.position.needsUpdate = true;
    this.g.computeVertexNormals();
    mundo.dirty = true;
  }
}
