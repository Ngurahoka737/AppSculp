import React from 'react';
import { createRoot } from 'react-dom/client';
import { AplikasiPahat } from './tampilan/AplikasiPahat';
import './gaya.css';

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <AplikasiPahat />
  </React.StrictMode>,
);
