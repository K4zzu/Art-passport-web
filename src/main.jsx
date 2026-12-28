import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/400-italic.css';
import '@fontsource/figtree/600.css';
import '@fontsource/figtree/700.css';
import '@fontsource/figtree/800.css';
import '@fontsource/marcellus/400.css';
import '@fontsource/b612-mono/400.css';
import '@fontsource/b612-mono/700.css';
import './estilos/base.css';
import './estilos/carga.css';
import './estilos/libro.css';
import './estilos/colorear.css';
import './estilos/ventanas.css';
import { App } from './componentes/App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
