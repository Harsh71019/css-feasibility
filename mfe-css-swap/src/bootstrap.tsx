import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { enableIframeThemeSync } from '@shared';

enableIframeThemeSync();
const root = createRoot(document.getElementById('root')!);
root.render(<App />);
