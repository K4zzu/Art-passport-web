import { clamp, fuente } from '@/nucleo/util.js';

/* o: fills(i)->bool, nums, thin alpha, hvA, sel, view=[x0,y0,x1,y1], reveal(region)->0..1, pop(region)->0..1 */
export function dibujarArte(c, L, o = {}) {
  const v = o.view,
    vis = (g) => !v || (g.b[2] > v[0] && g.b[0] < v[2] && g.b[3] > v[1] && g.b[1] < v[3]);
  c.lineJoin = c.lineCap = 'round';
  L.regions.forEach((g, i) => {
    if (!vis(g)) return;
    const f = o.fills && o.fills(i);
    if (f) {
      c.fillStyle = L.pal[g.c][1];
      c.fill(g.p, 'evenodd');
      c.strokeStyle = L.pal[g.c][1];
      c.lineWidth = 1.2;
      c.stroke(g.p);
    } else if (o.sel === g.c && o.hatch) {
      c.fillStyle = o.hatch;
      c.fill(g.p, 'evenodd');
    }
  });
  if (o.thin !== 0) {
    c.lineWidth = o.lw || 1.1;
    L.regions.forEach((g, i) => {
      if (!vis(g)) return;
      const a = (o.reveal ? o.reveal(g) : 1) * (o.thin ?? 1);
      if (a <= 0) return;
      c.globalAlpha = a * (o.fills && o.fills(i) ? 0.22 : 0.62);
      c.strokeStyle = '#2a1b20';
      c.stroke(g.p);
    });
    c.globalAlpha = 1;
  }
  const H = o.hvA ?? 1;
  if (H > 0) {
    c.globalAlpha = H;
    c.strokeStyle = '#241318';
    c.lineWidth = o.hlw || 2.6;
    c.stroke(L.hp);
    for (const k of L.inks) {
      c.fillStyle = k.k;
      c.fill(k.p, 'evenodd');
    }
    c.globalAlpha = 1;
  }
  if (o.nums) {
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    L.regions.forEach((g, i) => {
      if (!vis(g) || (o.fills && o.fills(i))) return;
      const s = o.pop ? o.pop(g) : 1;
      if (s <= 0) return;
      const on = o.sel === g.c;
      c.font = fuente(clamp(g.r * 1.02, 8.5, 25) * s, on ? 800 : 600);
      c.fillStyle = on ? '#6d1230' : '#3b2a30';
      c.fillText(g.c + 1, g.x, g.y + 0.5);
    });
  }
}

export function dibujarLineas(c, L) {
  const A = c.globalAlpha;
  c.strokeStyle = '#2a1b20';
  c.lineWidth = 1.1;
  c.globalAlpha = A * 0.62;
  for (const g of L.regions) c.stroke(g.p);
  c.globalAlpha = A;
  c.strokeStyle = '#241318';
  c.lineWidth = 2.6;
  c.stroke(L.hp);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = '#3b2a30';
  for (const g of L.regions) {
    c.font = fuente(clamp(g.r * 1.02, 8.5, 25), 600);
    c.fillText(g.c + 1, g.x, g.y + 0.5);
  }
}
