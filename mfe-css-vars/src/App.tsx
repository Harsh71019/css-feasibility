import React, { useState } from 'react';
import { ThemeName, dispatchThemeChange } from '@shared';
import LoginPage from './LoginPage';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeName>('cyberpunk');

  const toggle = () => {
    const next: ThemeName = theme === 'cyberpunk' ? 'corporate' : 'cyberpunk';
    setTheme(next);
    dispatchThemeChange(next);
  };

  return (
    <>
      <LoginPage />
      {/* Standalone dev toggle — not shown when loaded via Module Federation */}
      <button
        onClick={toggle}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 9999,
          padding: '0.625rem 1.25rem',
          background: theme === 'cyberpunk'
            ? 'linear-gradient(135deg, #ff00ff, #00ffff)'
            : '#1a365d',
          color: '#fff',
          border: 'none',
          borderRadius: theme === 'cyberpunk' ? '4px' : '8px',
          fontFamily: theme === 'cyberpunk' ? '"Share Tech Mono", monospace' : '"DM Sans", sans-serif',
          fontSize: '0.8rem',
          fontWeight: 600,
          letterSpacing: theme === 'cyberpunk' ? '0.1em' : '0.02em',
          cursor: 'pointer',
          boxShadow: theme === 'cyberpunk'
            ? '0 0 20px rgba(255,0,255,0.5)'
            : '0 4px 12px rgba(0,0,0,0.15)',
          textTransform: theme === 'cyberpunk' ? 'uppercase' : 'none',
          transition: 'all 0.25s ease',
        }}
      >
        {theme === 'cyberpunk' ? '→ Corporate' : '→ Cyberpunk'}
      </button>
    </>
  );
};

export default App;
