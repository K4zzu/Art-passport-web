import LAMINAS_URL from '@/assets/laminas.json?url';

const VINETAS_URL = Object.fromEntries(
  Object.entries(
    import.meta.glob('@/assets/vinetas/*.webp', { eager: true, query: '?url', import: 'default' }),
  ).map(([ruta, url]) => [ruta.match(/([a-z]+)\.webp$/)[1], url]),
);

export let LAMINAS = [];

function aTrazo(d) {
  const p = new Path2D();
  for (const a of d) {
    let x = a[0] / 2,
      y = a[1] / 2;
    p.moveTo(x, y);
    for (let i = 2; i < a.length; i += 2) {
      x += a[i] / 2;
      y += a[i + 1] / 2;
      p.lineTo(x, y);
    }
  }
  return p;
}

function cajaDe(d) {
  let a = 1e9,
    b = 1e9,
    c = -1e9,
    e = -1e9;
  for (const q of d) {
    let x = q[0] / 2,
      y = q[1] / 2;
    for (let i = 0; i < q.length; i += 2) {
      if (i) {
        x += q[i] / 2;
        y += q[i + 1] / 2;
      }
      a = Math.min(a, x);
      b = Math.min(b, y);
      c = Math.max(c, x);
      e = Math.max(e, y);
    }
  }
  return [a, b, c, e];
}

export async function cargarLaminas(onP) {
  const r = await fetch(LAMINAS_URL);
  if (!r.ok) throw new Error('No se pudieron traer las láminas: ' + r.status);
  const rd = r.body.getReader(),
    parts = [];
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    parts.push(value);
    n += value.length;
    onP(n / 1e6);
  }
  LAMINAS = JSON.parse(await new Blob(parts).text());
  LAMINAS.forEach((L, i) => {
    L.i = i;
    L.pg = i + 2;
    for (const g of L.regions) {
      g.p = aTrazo(g.d);
      g.b = cajaDe(g.d);
    }
    L.hp = aTrazo(L.heavy);
    for (const k of L.inks) k.p = aTrazo(k.d);
    L.n = L.regions.length;
    L.need = L.pal.map((_, c) => L.regions.filter((g) => g.c === c).length);
  });
  await Promise.all(
    LAMINAS.map(
      (L) =>
        new Promise((ok) => {
          const m = new Image();
          m.onload = () => {
            L.vig = m;
            ok();
          };
          m.onerror = ok;
          m.src = VINETAS_URL[L.key];
        }),
    ),
  );
}
