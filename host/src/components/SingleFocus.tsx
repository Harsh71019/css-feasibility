import React, { Suspense, useEffect } from 'react';
import { ThemeStrategy } from '@shared';
import { useThemeContext } from '../context/ThemeContext';
import { ErrorBoundary } from './ErrorBoundary';

const MFE_MAP: Record<ThemeStrategy, React.LazyExoticComponent<React.FC>> = {
  'css-swap':    React.lazy(() => import('mfeCssSwap/LoginPage')),
  'scss':        React.lazy(() => import('mfeScss/LoginPage')),
  'css-vars':    React.lazy(() => import('mfeCssVars/LoginPage')),
  'css-modules': React.lazy(() => import('mfeCssModules/LoginPage')),
  'tailwind':    React.lazy(() => import('mfeTailwind/LoginPage')),
};

const MFEFallback: React.FC = () => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    height: '100%', minHeight: '100vh',
    background: '#0a0a0f', color: '#8888aa',
    fontFamily: '"Share Tech Mono", monospace',
    fontSize: '0.85rem', letterSpacing: '0.05em',
    flexDirection: 'column', gap: '0.75rem',
  }}>
    <div style={{
      width: 32, height: 32,
      border: '2px solid #ff00ff', borderTopColor: 'transparent',
      borderRadius: '50%', animation: 'spin 0.8s linear infinite',
    }} />
    <span>Loading MFE...</span>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

const SingleFocus: React.FC = () => {
  const {
    activeTheme,
    activeStrategy,
    setSentinelPassed,
  } = useThemeContext();

  const MFEComponent = MFE_MAP[activeStrategy];

  useEffect(() => {
    const sentinel = document.getElementById('style-sentinel');
    if (sentinel) {
      const cs = getComputedStyle(sentinel);
      setSentinelPassed(
        cs.backgroundColor === 'rgb(0, 128, 0)' &&
        cs.fontFamily.toLowerCase().includes('monospace'),
      );
    }
  }, [activeTheme, setSentinelPassed]);

  return (
    <div style={{ height: '100%', overflow: 'auto' }}>
      <ErrorBoundary key={activeStrategy} strategy={activeStrategy}>
        <Suspense fallback={<MFEFallback />}>
          <MFEComponent />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default SingleFocus;
