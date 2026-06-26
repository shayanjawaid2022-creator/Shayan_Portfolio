import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthProvider';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1a1a',
              color: '#F5F0E8',
              border: '1px solid rgba(255,255,255,0.07)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.85rem',
            },
            success: { iconTheme: { primary: '#C9A84C', secondary: '#0a0a0a' } },
            error: { iconTheme: { primary: '#fc8181', secondary: '#0a0a0a' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
