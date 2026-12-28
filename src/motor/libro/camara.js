import * as THREE from 'three';
import { animar } from '@/motor/libro/animacion.js';
import { mundo } from '@/motor/libro/mundo.js';
import { curvas, lerp } from '@/nucleo/util.js';

/* cámara */
const FOV = (30 * Math.PI) / 180;

export function encuadrar(rect, cx, cz, w, h, ph = 0, az = 0) {
  const H = innerHeight,
    ppu = Math.min(rect.w / w, rect.h / (h * Math.cos(ph) + 0.08 * Math.sin(ph)));
  return {
    x: cx,
    z: cz,
    d: H / (2 * Math.tan(FOV / 2) * ppu),
    ph,
    az,
    ox: rect.x + rect.w / 2 - innerWidth / 2,
    oy: rect.y + rect.h / 2 - H / 2,
  };
}

export function moverCamara(g, ms = 1000, e = curvas.io) {
  const a = { ...mundo.C },
    id = (mundo.camId = (mundo.camId || 0) + 1);
  return animar(
    ms,
    (t) => {
      if (mundo.camId !== id) return;
      for (const k in g) mundo.C[k] = lerp(a[k], g[k], t);
    },
    e,
  );
}

export function aplicarCamara() {
  const { C, cam } = mundo,
    ph = Math.max(0, C.ph + mundo.py * 0.1 * mundo.par),
    az = C.az + mundo.px * 0.16 * mundo.par,
    W = innerWidth,
    H = innerHeight,
    y = 0.03;
  cam.position.set(
    C.x + C.d * Math.sin(ph) * Math.sin(az),
    y + C.d * Math.cos(ph),
    C.z + C.d * Math.sin(ph) * Math.cos(az),
  );
  cam.up.set(-Math.sin(az) * Math.cos(ph) * 1e-3 + 0, 0, -1);
  cam.lookAt(C.x, y, C.z);
  const s = mundo.shake;
  cam.setViewOffset(
    W,
    H,
    -C.ox + (s ? (Math.random() - 0.5) * s : 0),
    -C.oy + (s ? (Math.random() - 0.5) * s : 0),
    W,
    H,
  );
  cam.updateMatrixWorld();
}

export function redimensionar() {
  const W = innerWidth,
    H = innerHeight;
  mundo.R.setSize(W, H, false);
  mundo.cam.aspect = W / H;
  mundo.cam.updateProjectionMatrix();
  mundo.dirty = true;
}

export function aPantalla(x, y, z) {
  const v = new THREE.Vector3(x, y, z).project(mundo.cam);
  return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight];
}

export function aMesa(px, py, y = 0.05) {
  const v = new THREE.Vector3((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2, 0.5)
      .unproject(mundo.cam)
      .sub(mundo.cam.position),
    o = mundo.cam.position,
    k = (y - o.y) / v.y;
  return [o.x + v.x * k, o.z + v.z * k];
}
