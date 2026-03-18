import React from 'react';
import LoginPage from './LoginPage';
import { dispatchThemeChange, getCurrentTheme } from '@shared';

const App: React.FC = () => {
  const toggle = () => {
    const next = getCurrentTheme() === 'cyberpunk' ? 'corporate' : 'cyberpunk';
    dispatchThemeChange(next);
  };

  return (
    <>
      <LoginPage />
      <button
        onClick={toggle}
        style={{
          position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 9999,
          padding: '0.5rem 1rem', borderRadius: 6, border: 'none',
          background: '#06b6d4', color: '#fff', fontWeight: 700,
          cursor: 'pointer', fontSize: '0.8rem',
        }}
      >
        Toggle Theme
      </button>
    </>
  );
};

export default App;
