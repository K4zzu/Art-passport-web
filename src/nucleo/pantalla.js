/** Medidas de la pantalla útil: descuenta muesca, barra de inicio y esquinas de iOS y Android. */
let sonda = null;
let margenes = { t: 0, r: 0, b: 0, l: 0 };

export function medirMargenes() {
  if (!sonda) {
    sonda = document.createElement('div');
    sonda.style.cssText =
      'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
    document.body.append(sonda);
  }
  const e = getComputedStyle(sonda);
  margenes = {
    t: parseFloat(e.paddingTop) || 0,
    r: parseFloat(e.paddingRight) || 0,
    b: parseFloat(e.paddingBottom) || 0,
    l: parseFloat(e.paddingLeft) || 0,
  };
}

export const esVertical = () => innerWidth <= innerHeight;

export const util = () => ({
  x: margenes.l,
  y: margenes.t,
  w: innerWidth - margenes.l - margenes.r,
  h: innerHeight - margenes.t - margenes.b,
});
