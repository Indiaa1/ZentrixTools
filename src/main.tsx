import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const hasServerHtml =
  container.innerHTML.trim().length > 0 && !container.innerHTML.includes('<!--SSR_OUTLET-->');

if (hasServerHtml) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
