import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { LowDataProvider } from './context/LowDataContext.jsx';
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <LowDataProvider>
          <App />
        </LowDataProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
