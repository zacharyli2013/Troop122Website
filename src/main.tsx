import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/source-sans-3/latin-400.css';
import '@fontsource/source-sans-3/latin-600.css';
import '@fontsource/source-sans-3/latin-700.css';
import './styles/main.css';

import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { ROUTER_BASENAME } from './lib/base';

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

const app = (
  <BrowserRouter basename={ROUTER_BASENAME}>
    <App />
  </BrowserRouter>
);

// Prerendered pages are hydrated; the dev server / unknown routes render fresh.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
