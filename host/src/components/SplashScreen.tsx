import React, { useEffect, useState } from 'react';

const STRATEGY_DOTS = [
  { color: '#ff6b6b', label: 'CSS Swap' },
  { color: '#f7b731', label: 'SCSS' },
  { color: '#26de81', label: 'CSS Vars' },
  { color: '#45aaf2', label: 'CSS Modules' },
  { color: '#38bdf8', label: 'Tailwind' },
];

const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>('visible');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 1800);
    const doneTimer = setTimeout(() => {
      setPhase('gone');
      onDone();
    }, 2200);
    return () => { clearTimeout(fadeTimer); clearTimeout(doneTimer); };
  }, [onDone]);

  if (phase === 'gone') return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#0a0a0f',
      opacity: phase === 'fading' ? 0 : 1,
      transition: 'opacity 0.4s ease',
      pointerEvents: phase === 'fading' ? 'none' : 'all',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(124,111,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(124,111,255,0.04) 1px,transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      {/* Corner accent lines */}
      <div style={{ position: 'absolute', top: 32, left: 32, width: 48, height: 48, borderTop: '2px solid rgba(124,111,255,0.4)', borderLeft: '2px solid rgba(124,111,255,0.4)' }} />
      <div style={{ position: 'absolute', top: 32, right: 32, width: 48, height: 48, borderTop: '2px solid rgba(124,111,255,0.4)', borderRight: '2px solid rgba(124,111,255,0.4)' }} />
      <div style={{ position: 'absolute', bottom: 32, left: 32, width: 48, height: 48, borderBottom: '2px solid rgba(124,111,255,0.4)', borderLeft: '2px solid rgba(124,111,255,0.4)' }} />
      <div style={{ position: 'absolute', bottom: 32, right: 32, width: 48, height: 48, borderBottom: '2px solid rgba(124,111,255,0.4)', borderRight: '2px solid rgba(124,111,255,0.4)' }} />

      {/* Content */}
      <div style={{ position: 'relative', textAlign: 'center', animation: 'splashIn 0.6s ease both' }}>
        {/* Logo box */}
        <div style={{
          width: 56, height: 56,
          background: 'linear-gradient(135deg, #7c6fff, #00d4ff)',
          borderRadius: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1.5rem',
          fontSize: '1.4rem', fontWeight: 800, color: '#fff',
          boxShadow: '0 0 30px rgba(124,111,255,0.4), 0 0 60px rgba(0,212,255,0.2)',
        }}>
          MF
        </div>

        {/* Title */}
        <h1 style={{
          margin: '0 0 0.5rem',
          fontSize: 'clamp(1.75rem, 4vw, 3rem)',
          fontWeight: 800,
          fontFamily: '"DM Sans", "Inter", system-ui, sans-serif',
          letterSpacing: '-0.01em',
          background: 'linear-gradient(135deg, #c8c8e0 0%, #7c6fff 50%, #00d4ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1,
        }}>
          MFE Theming Lab
        </h1>

        {/* Subtitle */}
        <p style={{
          margin: '0 0 2rem',
          fontSize: '0.9rem',
          color: '#5a5a7a',
          fontFamily: '"Share Tech Mono", monospace',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          CSS Strategy Comparison POC
        </p>

        {/* Strategy dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
          {STRATEGY_DOTS.map(({ color, label }, i) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem', animation: `dotPop 0.4s ${0.1 + i * 0.08}s ease both` }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, boxShadow: `0 0 10px ${color}99` }} />
              <span style={{ fontSize: '0.55rem', color: '#3a3a55', letterSpacing: '0.05em', textTransform: 'uppercase', fontFamily: 'monospace' }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Company badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.375rem 0.875rem',
          border: '1px solid rgba(124,111,255,0.2)',
          borderRadius: 20,
          background: 'rgba(124,111,255,0.06)',
        }}>
          <span style={{ fontSize: '0.72rem', color: '#5a5a7a', fontFamily: '"DM Sans", system-ui', letterSpacing: '0.03em' }}>
            Built for{' '}
          </span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c6fff', letterSpacing: '0.03em' }}>
            Capgemini Engineering
          </span>
        </div>
      </div>

      {/* Keyframe animations injected inline */}
      <style>{`
        @keyframes splashIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes dotPop {
          from { opacity: 0; transform: scale(0.4); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
