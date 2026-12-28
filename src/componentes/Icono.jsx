const TRAZOS = {
  bombillo: (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z" />
  ),
  atras: <path d="M15 5l-7 7 7 7" />,
  adelante: <path d="M9 5l7 7-7 7" />,
  cerrar: <path d="M6 6l12 12M18 6L6 18" />,
  qr: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18v2M18 18h2v2h-2z" />,
  persona: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-5 4-7 8-7s7 2 8 7" />
    </>
  ),
  descargar: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  deshacer: (
    <>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10a6 6 0 010 12h-3" />
    </>
  ),
  lupa: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.6-4.6M11 8.5v5M8.5 11h5" />
    </>
  ),
  balde: (
    <>
      <path d="M4 12l8-8 8 8-7 7a2 2 0 01-3 0z" />
      <path d="M5 12h14M20.5 16c1.2 1.7 1.5 2.4 1.5 3a1.5 1.5 0 01-3 0c0-.6.3-1.3 1.5-3z" />
    </>
  ),
  completa: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  sonido: <path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11" />,
  silencio: <path d="M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4" />,
};

export function Icono({ nombre }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {TRAZOS[nombre]}
    </svg>
  );
}

/** Botón redondo con solo un ícono: el nombre accesible es obligatorio. */
export function BotonIcono({ icono, nombre, titulo = nombre, className = 'ico', children, ...resto }) {
  return (
    <button type="button" className={className} aria-label={nombre} title={titulo} {...resto}>
      <Icono nombre={icono} />
      {children}
    </button>
  );
}
