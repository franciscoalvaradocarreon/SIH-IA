import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { aplicarPaleta, paletaGuardada } from './utils/paletas';

// La paleta se aplica ANTES de pintar: si se hiciera dentro de un componente,
// el primer fotograma saldria con los colores por defecto y se veria un salto.
aplicarPaleta(paletaGuardada());

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
