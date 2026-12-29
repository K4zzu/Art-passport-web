import { Dialogo } from './Dialogo.jsx';

const FOTOS = [
  {
    lamina: 'Café',
    autor: 'Brian Smith, American Bird Conservancy, vía U.S. Fish and Wildlife Service',
    version: '2.0',
  },
  { lamina: 'Rana dardo dorada', autor: 'Holger Krisp', version: '3.0' },
  { lamina: 'Gallito de roca', autor: 'Jerry Thompson', version: '2.0' },
];

export function Creditos() {
  return (
    <Dialogo nombre="creditos" titulo="Créditos">
      <div className="idea">
        <i aria-hidden="true" />
        <span>Idea original de</span>
        <strong>Andrea Catalina Arenas Quesada</strong>
      </div>
      <h3>Fotografías de referencia</h3>
      <p>
        Las láminas son dibujos hechos a partir de fotografías de uso libre, casi todas CC0 o de dominio
        público, de Wikimedia Commons. Estas tres piden crédito y fueron adaptadas:
      </p>
      <ul>
        {FOTOS.map(({ lamina, autor, version }) => (
          <li key={lamina}>
            <b>{lamina}:</b> {autor},{' '}
            <a href={`https://creativecommons.org/licenses/by/${version}/`} target="_blank" rel="noopener">
              CC BY {version}
            </a>
          </li>
        ))}
      </ul>
    </Dialogo>
  );
}
