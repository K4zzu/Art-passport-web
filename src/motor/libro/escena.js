import * as THREE from 'three';
import { efectos } from '@/motor/audio/efectos.js';
import { brisa, sembrarBosque } from '@/motor/bosque.js';
import { HojaCurva } from '@/motor/libro/HojaCurva.js';
import { animar } from '@/motor/libro/animacion.js';
import { crearHolograma } from '@/motor/libro/holograma.js';
import {
  ALTO_HOJA,
  ALTO_TAPA,
  ANCHO_HOJA,
  ANCHO_TAPA,
  GROSOR_TAPA,
  NUM_HOJAS,
  SEPARACION,
  mundo,
} from '@/motor/libro/mundo.js';
import { MENOS_MOVIMIENTO, PANTALLA_CHICA, clamp, crearLienzo, curvas, lerp } from '@/nucleo/util.js';

export function crearMundo(cv) {
  const R = (mundo.R = new THREE.WebGLRenderer({
    canvas: cv,
    antialias: true,
    powerPreference: 'high-performance',
  }));
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.setClearColor(0x0a120b);
  R.shadowMap.autoUpdate = false;
  const sc = (mundo.sc = new THREE.Scene()),
    cam = (mundo.cam = new THREE.PerspectiveCamera(30, 1, 0.05, 60));
  cam.up.set(0, 0, -1);
  // entorno para los dorados
  crearEntorno();
  sc.add(new THREE.HemisphereLight('#f6faee', '#c9d2ae', 1.2));
  const sp = (mundo.sp = new THREE.SpotLight('#fffaf0', 2.15, 0, 0.5, 0.6, 0));
  sp.position.set(-3.4, 6.4, -3);
  sp.target.position.set(0.2, 0, 0);
  sp.castShadow = true;
  sp.shadow.mapSize.setScalar(PANTALLA_CHICA ? 1024 : 2048);
  sp.shadow.camera.near = 3;
  sp.shadow.camera.far = 13;
  sp.shadow.bias = -0.0004;
  sp.shadow.normalBias = 0.006;
  sp.shadow.radius = 5;
  sp.map = gobo();
  sc.add(sp, sp.target);
  const flat = (tex, w, h, y, o = 1) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: o, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    sc.add(m);
    return m;
  };
  mundo.ao = flat(sombraSuave(), 1, 1, 0.004, 0.85);
  sembrarBosque(sc);
  // materiales con tinta holográfica
  const holoT = { L: crearHolograma('L'), R: crearHolograma('R'), D: crearHolograma('D') };
  mundo.mat = (side, s) => {
    const m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.82, envMapIntensity: 0.28 });
    m.userData.s = { value: s };
    if (side)
      m.onBeforeCompile = (h) => {
        h.uniforms.uH = { value: holoT[side] };
        h.uniforms.uS = m.userData.s;
        h.uniforms.uT = brisa.t;
        h.fragmentShader = h.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform sampler2D uH;uniform float uS,uT;')
          .replace(
            '#include <opaque_fragment>',
            `
    vec4 ht=texture2D(uH,vMapUv);if(uS>0.&&ht.r+ht.b>.01){vec3 rr=reflect(-normalize(vViewPosition),normal);float an=rr.x*1.5+rr.y*1.9+.10*sin(uT*.55);
    float sw=smoothstep(.25,.75,.5+.5*sin(6.2832*(an*1.15+vMapUv.x*.35-vMapUv.y*.55)));float hm=clamp(ht.r*mix(.22,1.,sw)+ht.b*mix(1.,.22,sw),0.,1.)*uS;
    float hp=an*2.0+ht.g*1.15+(vMapUv.x*.8+vMapUv.y*1.3);vec3 rb=.5+.5*cos(6.2832*(hp+vec3(0.,.33,.67)));rb=mix(vec3(dot(rb,vec3(.33))),rb,1.15);
    float gl=pow(.5+.5*cos(6.2832*(an*1.7+ht.g*.9+vMapUv.y*.8)),6.);vec3 pl=mix(vec3(.50,.58,.64),rb,.66)*(.62+.30*gl)+gl*.36;pl=mix(pl,pl*pl*.34+vec3(.02,.03,.05),ht.a);
    float lu=clamp(dot(outgoingLight,vec3(.33)),0.,1.);outgoingLight=mix(outgoingLight,outgoingLight*.12+pl*(.42+.62*lu),hm*.90);}
    #include <opaque_fragment>`,
          );
      };
    return m;
  };
  const rim = new THREE.MeshStandardMaterial({ color: '#efe6d6', roughness: 0.9 }),
    rimC = new THREE.MeshStandardMaterial({ color: '#4b0b21', roughness: 0.7 });
  mundo.book = new THREE.Group();
  sc.add(mundo.book);
  const cM = (mundo.coverM = new THREE.MeshStandardMaterial({
      color: '#fff',
      metalness: 1,
      roughness: 1,
      bumpScale: 1.6,
      envMapIntensity: 1.0,
    })),
    inM = (mundo.inM = mundo.mat(null, 0)),
    bkM = new THREE.MeshStandardMaterial({ color: '#5e0f2a', roughness: 0.6 });
  const cover = new HojaCurva(ANCHO_TAPA, ALTO_TAPA, 0.06, GROSOR_TAPA, 8, 2, [cM, inM, rimC]);
  mundo.leaf = [cover];
  mundo.pm = {};
  for (let i = 1; i <= NUM_HOJAS; i++) {
    const f = mundo.mat(i === 1 ? 'D' : 'R', 1),
      b = mundo.mat('L', 1);
    mundo.pm[2 * i - 1] = f;
    mundo.pm[2 * i] = b;
    mundo.leaf.push(new HojaCurva(ANCHO_HOJA, ALTO_HOJA, 0.05, 0.0032, 26, 8, [f, b, rim]));
  }
  mundo.ibc = mundo.mat(null, 0);
  const back = new HojaCurva(ANCHO_TAPA, ALTO_TAPA, 0.06, GROSOR_TAPA, 8, 2, [mundo.ibc, bkM, rimC]);
  back.base = GROSOR_TAPA / 2;
  back.up();
  mundo.book.add(back.mesh);
  mundo.leaf.forEach((l) => mundo.book.add(l.mesh));
  const sg = new THREE.CylinderGeometry(1, 1, ALTO_TAPA, 20, 1, true, Math.PI, Math.PI);
  sg.rotateX(Math.PI / 2);
  mundo.spine = new THREE.Mesh(
    sg,
    new THREE.MeshStandardMaterial({ color: '#5e0f2a', roughness: 0.55, side: 2 }),
  );
  mundo.spine.castShadow = true;
  mundo.book.add(mundo.spine);
  // sello de goma
  const st = (mundo.stamper = new THREE.Group()),
    wood = new THREE.MeshStandardMaterial({ color: '#8a4b22', roughness: 0.35, envMapIntensity: 0.9 }),
    pts = [
      [0, 0],
      [0.06, 0],
      [0.062, 0.05],
      [0.045, 0.1],
      [0.04, 0.2],
      [0.055, 0.3],
      [0.085, 0.37],
      [0.085, 0.44],
      [0.05, 0.5],
      [0, 0.51],
    ].map((p) => new THREE.Vector2(...p));
  const hd = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), wood);
  hd.position.y = 0.075;
  const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.19, 0.055, 48), wood),
    rb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.178, 0.178, 0.022, 48),
      new THREE.MeshStandardMaterial({ color: '#8f2b3a', roughness: 0.8 }),
    );
  bs.position.y = 0.048;
  rb.position.y = 0.011;
  [hd, bs, rb].forEach((q) => {
    q.castShadow = true;
    st.add(q);
  });
  st.visible = false;
  sc.add(st);
  // la lámina que se despega, vuela y recibe el color como acuarela
  {
    const g = new THREE.PlaneGeometry(1, 1, 24, 30);
    g.rotateX(-Math.PI / 2);
    const u = {
        uE: { value: null },
        uR: { value: 0 },
        uP: { value: 0 },
        uC: { value: new THREE.Vector2(0.5, 0.5) },
      },
      cab = `#include <common>
    uniform sampler2D uE;uniform float uR,uP;uniform vec2 uC;float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1.,0.)),f.x),mix(rh(i+vec2(0.,1.)),rh(i+vec2(1.,1.)),f.x),f.y);}
    vec3 riego(vec2 q){float d=length((q-uC)*vec2(1.,1.3));d+=.20*(rn(q*vec2(4.,5.2))-.5)+.09*(rn(q*vec2(13.,17.))-.5)+.03*(rn(q*vec2(48.,62.))-.5);return vec3(smoothstep(uR,uR-.022,d),smoothstep(uP,uP-.012,d),smoothstep(uR-.10,uR-.012,d));}`;
    const m = new THREE.MeshStandardMaterial({
        roughness: 0.8,
        envMapIntensity: 0.28,
        transparent: true,
        depthWrite: false,
        side: 2,
      }),
      q = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: 2 });
    m.onBeforeCompile = (h) => {
      Object.assign(h.uniforms, u);
      h.fragmentShader = h.fragmentShader.replace('#include <common>', cab).replace(
        '#include <map_fragment>',
        `vec4 pl=texture2D(map,vMapUv),en=texture2D(uE,vMapUv);vec3 w=riego(vMapUv);
      vec3 pig=mix(pl.rgb,pl.rgb*pl.rgb*.80,w.z*w.x*.75);vec3 base=mix(en.rgb,mix(vec3(1.,.985,.94),en.rgb,en.a),w.y);diffuseColor=vec4(mix(base,pig,w.x),max(w.y,en.a));if(diffuseColor.a<.01)discard;`,
      );
    };
    q.onBeforeCompile = (h) => {
      Object.assign(h.uniforms, u);
      h.vertexShader = h.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vQ;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=uv;');
      h.fragmentShader = h.fragmentShader
        .replace('#include <common>', cab + '\nvarying vec2 vQ;')
        .replace('#include <map_fragment>', 'if(max(riego(vQ).y,texture2D(uE,vQ).a)<.4)discard;');
    };
    const o = new THREE.Mesh(g, m);
    o.customDepthMaterial = q;
    o.castShadow = o.receiveShadow = true;
    o.renderOrder = 4;
    o.visible = false;
    o.frustumCulled = false;
    sc.add(o);
    mundo.lift = { m: o, u, b: g.attributes.position.array.slice() };
  }
  // papelitos
  const cf = (mundo.conf = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.045, 0.03),
    new THREE.MeshStandardMaterial({ side: 2, roughness: 0.7 }),
    110,
  ));
  cf.castShadow = true;
  cf.visible = false;
  cf.frustumCulled = false;
  sc.add(cf);
  mundo.C = { x: 0.51, z: 0, d: 6, ph: 0.5, az: 0, ox: 0, oy: 0 };
  mundo.px = mundo.py = 0;
  mundo.tx = mundo.ty = 0;
  mundo.par = 1;
  mundo.shake = 0;
  acomodarHojas();
}

function gobo() {
  const c = crearLienzo(128, 128),
    x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 128, 128);
  x.fillStyle = '#5b6a4a';
  const fr = (X, Y, a, L) => {
    for (let i = 0; i < 13; i++) {
      const t = i / 12,
        px = X + Math.cos(a) * L * t,
        py = Y + Math.sin(a) * L * t;
      for (const s of [-1, 1]) {
        const b = a + s * (1.15 - 0.45 * t),
          l = L * 0.42 * Math.sin(0.5 + t * 2.4);
        x.beginPath();
        x.moveTo(px, py);
        x.quadraticCurveTo(
          px + Math.cos(b - 0.25 * s) * l * 0.6,
          py + Math.sin(b - 0.25 * s) * l * 0.6,
          px + Math.cos(b) * l,
          py + Math.sin(b) * l,
        );
        x.quadraticCurveTo(
          px + Math.cos(b + 0.2 * s) * l * 0.5,
          py + Math.sin(b + 0.2 * s) * l * 0.5,
          px,
          py,
        );
        x.fill();
      }
    }
  };
  fr(-6, 20, 0.35, 70);
  fr(20, -8, 1.0, 56);
  fr(134, 96, -2.7, 60);
  fr(118, 134, -1.9, 52);
  const d = crearLienzo(44, 44),
    q = d.getContext('2d');
  q.imageSmoothingQuality = 'high';
  q.drawImage(c, 0, 0, 44, 44);
  const e = crearLienzo(256, 256),
    w = e.getContext('2d');
  w.imageSmoothingQuality = 'high';
  w.drawImage(d, 0, 0, 256, 256);
  const t = new THREE.CanvasTexture(e);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function sombraSuave() {
  const c = crearLienzo(24, 24),
    x = c.getContext('2d');
  x.fillStyle = '#050d08';
  x.fillRect(4, 4, 16, 16);
  const d = crearLienzo(128, 128),
    q = d.getContext('2d');
  q.imageSmoothingQuality = 'high';
  for (const o of [-3, 0, 3])
    for (const v of [-3, 0, 3]) {
      q.globalAlpha = 0.2;
      q.drawImage(c, o, v, 128, 128);
    }
  const t = new THREE.CanvasTexture(d);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* alturas y curva en reposo de cada hoja */
export function acomodarHojas() {
  const L = mundo.leaf,
    op = L[0].t;
  L.forEach((l, i) => {
    const yr =
        i === 0
          ? GROSOR_TAPA + SEPARACION * (NUM_HOJAS + 0.6) + GROSOR_TAPA / 2
          : GROSOR_TAPA + (NUM_HOJAS - i) * SEPARACION + SEPARACION * 0.6,
      yl = i === 0 ? GROSOR_TAPA / 2 : GROSOR_TAPA + (i - 1) * SEPARACION + SEPARACION * 0.6;
    l.base = lerp(yr, yl, l.t);
    l.bump = i ? 0.42 * clamp(op * 1.4 - 0.3) : 0;
    l.bend = i ? 0.95 : 0.0;
    l.up();
  });
  const h = Math.max(GROSOR_TAPA / 2, L[0].base / 2 + GROSOR_TAPA * 0.25);
  mundo.spine.scale.set(lerp(0.018, 0.001, op), h, 1);
  mundo.spine.position.set(0, h, 0);
  mundo.spine.visible = op < 0.98;
  mundo.ao.scale.set(lerp(1.62, 2.9, op), 2.1, 1);
  mundo.ao.position.set(lerp(0.54, 0.02, op), 0.004, 0.03);
  mundo.bajo.scale.y = lerp(1, 0.04, curvas.io(clamp(op * 1.8 - 0.75)));
  mundo.dirty = true;
}

export function pasarHojas(k) {
  // k = hojas pasadas a la izquierda, tapa incluida
  const L = mundo.leaf,
    mv = L.map((l, i) => [l, i < k ? 1 : 0]).filter(([l, g]) => Math.abs(l.t - g) > 1e-3);
  if (!mv.length) return Promise.resolve();
  const fw = mv[0][1] === 1,
    o = fw ? mv : mv.reverse(),
    many = o.length > 1,
    ms = many ? 760 : 900;
  return Promise.all(
    o.map(([l, g], n) => {
      const a = l.t,
        D = n * (many ? Math.min(95, 700 / o.length) : 0);
      if (!MENOS_MOVIMIENTO) setTimeout(() => efectos.flip(l === L[0]), D);
      l.lift = 0;
      return animar(
        ms * Math.max(0.45, Math.abs(g - a)),
        (t) => {
          l.t = lerp(a, g, t);
          acomodarHojas();
        },
        curvas.io,
        D,
      );
    }),
  );
}

/* luz de entorno para los dorados. Se rehace si el navegador pierde el contexto WebGL */
export function crearEntorno() {
  const es = new THREE.Scene(),
    em = (k, i, w, h, x, y, z) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(k).multiplyScalar(i), side: 2 }),
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      es.add(m);
    };
  es.background = new THREE.Color('#4a5238');
  em('#fff', 7, 3, 2, -3, 5, -3);
  em('#ffe2b0', 4, 2, 4, 5, 3, 1);
  em('#e6e2b0', 2.2, 6, 1, 0, 4, 5);
  em('#1d2a18', 1, 8, 8, 0, -5, 0);
  const pm = new THREE.PMREMGenerator(mundo.R);
  mundo.sc.environment = pm.fromScene(es, 0.03).texture;
  pm.dispose();
}
