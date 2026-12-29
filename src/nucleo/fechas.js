/* tiempo coloreando, en ms */
export const duracion = (t) => {
  const s = Math.max(1, Math.round(t / 1000)),
    m = Math.floor(s / 60),
    h = Math.floor(m / 60);
  return h ? `${h} h ${m % 60} min` : m ? `${m} min ${s % 60} s` : `${s} s`;
};

export const reloj = (t) => {
  const s = Math.floor(t / 1000),
    m = Math.floor(s / 60),
    h = Math.floor(m / 60),
    z = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${z(m % 60)}:${z(s % 60)}` : `${m}:${z(s % 60)}`;
};

export const hora = (t) => {
  const d = new Date(t),
    h = d.getHours();
  return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`;
};

const MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

/** Hoy como AAAA-MM-DD en la hora local: el tope del selector de fecha. */
export const hoyISO = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
};

export const PRIMER_DIA = '1900-01-01';

/** AAAA-MM-DD → «03 MAY 1999». Vacío si no es una fecha de nacimiento posible. No pasa por UTC: correría el día. */
export const fechaNacimiento = (iso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '') || iso < PRIMER_DIA || iso > hoyISO()) return '';
  const [a, m, d] = iso.split('-');
  return `${d} ${MES[m - 1]} ${a}`;
};

export const fechaCorta = (t) => {
  const d = new Date(t);
  return `${String(d.getDate()).padStart(2, '0')} ${MES[d.getMonth()]} ${d.getFullYear()}`;
};
