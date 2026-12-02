import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ServiceProvider } from './app/ServiceContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ServiceProvider>
      <App />
    </ServiceProvider>
  </StrictMode>
);
