/** Escribe y lee números de pocos bits en un texto base 32, el alfabeto que un QR guarda más apretado. */
const B32 = '0123456789ABCDEFGHIJKLMNOPQRSTUV';

function verificador(texto) {
  let a = 7;
  for (const c of texto) a = (a * 33 + B32.indexOf(c) + 1) % 1021;
  return B32[a % 32];
}

export function escritor() {
  let bits = '';
  return {
    poner(valor, n) {
      const v = Math.max(0, Math.min(2 ** n - 1, Math.round(valor)));
      bits += v.toString(2).padStart(n, '0');
    },
    texto() {
      const llenos = bits.padEnd(Math.ceil(bits.length / 5) * 5, '0');
      const t = llenos.replace(/.{5}/g, (b) => B32[parseInt(b, 2)]);
      return t + verificador(t);
    },
  };
}

/** Lector de un texto hecho por `escritor`, o null si llegó dañado. Leer más allá del final lanza un error. */
export function lector(texto) {
  const cuerpo = texto.slice(0, -1).toUpperCase();
  if (verificador(cuerpo) !== texto.at(-1).toUpperCase()) return null;
  const bits = [...cuerpo].map((c) => B32.indexOf(c).toString(2).padStart(5, '0')).join('');
  let i = 0;
  return (n) => {
    if (i + n > bits.length) throw new Error('Código incompleto');
    i += n;
    return parseInt(bits.slice(i - n, i), 2);
  };
}
