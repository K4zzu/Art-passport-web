import { Component, lazy, Suspense } from 'react';
import { Carga } from './Carga.jsx';

/* El motor 3D va en su propio paquete: la pantalla de carga aparece sin esperarlo. */
const Pasaporte = lazy(() => import('./Pasaporte.jsx'));

class Red extends Component {
  state = { roto: false };
  static getDerivedStateFromError() {
    return { roto: true };
  }
  render() {
    if (!this.state.roto) return this.props.children;
    return (
      <div className="roto" role="alert">
        <p>No se pudo abrir el pasaporte. Revisa tu conexión y vuelve a intentarlo.</p>
        <button type="button" className="btn" onClick={() => location.reload()}>
          Recargar
        </button>
      </div>
    );
  }
}

export function App() {
  return (
    <Red>
      <Carga />
      <Suspense fallback={null}>
        <Pasaporte />
      </Suspense>
    </Red>
  );
}
