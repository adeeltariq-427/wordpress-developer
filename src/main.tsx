import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const hasPrerenderedContent =
  rootElement.hasChildNodes() &&
  rootElement.innerHTML.trim() !== '' &&
  rootElement.innerHTML.trim() !== '<!--app-html-->';

if (hasPrerenderedContent) {
  hydrateRoot(rootElement, <App />);
} else {
  createRoot(rootElement).render(<App />);
}
