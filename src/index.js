import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import '@fontsource/lexend-deca/400.css';
import '@fontsource/lexend-deca/700.css';
import App from './App';

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);