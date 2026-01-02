import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';
import './index.css';
import TarefasProvider from './context/TarefasProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TarefasProvider>
      <App />
    </TarefasProvider>
  </StrictMode>
);