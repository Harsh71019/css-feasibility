import React from 'react';
import { ThemeName } from '@shared';

interface HeroPanelProps {
  theme: ThemeName;
}

const cyberpunkStyles: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'var(--effect-hero-bg-gradient)',
  overflow: 'hidden',
  padding: '3rem',
};

const corporateStyles: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'var(--effect-hero-bg-gradient)',
  overflow: 'hidden',
  padding: '3rem',
};

const CyberpunkHero: React.FC = () => (
  <div style={cyberpunkStyles}>
    {/* Neon grid lines */}
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `
        linear-gradient(rgba(255,0,255,0.07) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,0,255,0.07) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px',
      animation: 'gridPulse 4s ease-in-out infinite',
    }} />

    {/* Scanline overlay */}
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
      pointerEvents: 'none',
    }} />

    {/* Floating neon shapes */}
    <div style={{
      position: 'absolute',
      top: '15%',
      right: '10%',
      width: 120,
      height: 120,
      border: '2px solid rgba(0,255,255,0.4)',
      transform: 'rotate(45deg)',
      boxShadow: '0 0 20px rgba(0,255,255,0.3), inset 0 0 20px rgba(0,255,255,0.1)',
      animation: 'floatBox 6s ease-in-out infinite',
    }} />
    <div style={{
      position: 'absolute',
      bottom: '20%',
      left: '8%',
      width: 80,
      height: 80,
      border: '2px solid rgba(255,0,255,0.5)',
      transform: 'rotate(20deg)',
      boxShadow: '0 0 20px rgba(255,0,255,0.3)',
      animation: 'floatBox 8s ease-in-out infinite reverse',
    }} />
    <div style={{
      position: 'absolute',
      top: '55%',
      right: '5%',
      width: 50,
      height: 50,
      borderRadius: '50%',
      border: '2px solid rgba(255,102,0,0.6)',
      boxShadow: '0 0 20px rgba(255,102,0,0.4)',
      animation: 'floatBox 5s ease-in-out infinite',
    }} />

    {/* Corner accent lines */}
    <div style={{
      position: 'absolute',
      top: 24,
      left: 24,
      width: 60,
      height: 60,
      borderTop: '2px solid rgba(0,255,255,0.7)',
      borderLeft: '2px solid rgba(0,255,255,0.7)',
    }} />
    <div style={{
      position: 'absolute',
      bottom: 24,
      right: 24,
      width: 60,
      height: 60,
      borderBottom: '2px solid rgba(255,0,255,0.7)',
      borderRight: '2px solid rgba(255,0,255,0.7)',
    }} />

    {/* Main content */}
    <div style={{ position: 'relative', textAlign: 'center', zIndex: 1 }}>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
        fontWeight: 700,
        color: '#ff00ff',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        lineHeight: 1.1,
        textShadow: '0 0 20px rgba(255,0,255,0.8), 4px 4px 0 rgba(0,255,255,0.4), -2px -2px 0 rgba(255,102,0,0.3)',
        marginBottom: '1rem',
      }}>
        NEURAL<br />
        <span style={{ color: '#00ffff', textShadow: '0 0 20px rgba(0,255,255,0.8), 4px 4px 0 rgba(255,0,255,0.4)' }}>
          LINK
        </span>
      </div>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--font-size-sm)',
        color: 'rgba(0,255,255,0.7)',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        marginBottom: '2rem',
      }}>
        v2.0 // SECURE CHANNEL
      </div>

      {/* Terminal-style info box */}
      <div style={{
        background: 'rgba(0,0,0,0.6)',
        border: '1px solid rgba(0,255,255,0.3)',
        borderRadius: '4px',
        padding: '1rem 1.5rem',
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--font-size-xs)',
        color: 'rgba(0,255,255,0.6)',
        textAlign: 'left',
        maxWidth: 320,
        boxShadow: '0 0 20px rgba(0,255,255,0.1)',
      }}>
        <div style={{ color: '#00ff88', marginBottom: '0.25rem' }}>{'> SYS.STATUS: ONLINE'}</div>
        <div>{'> ENCRYPTION: AES-256'}</div>
        <div>{'> NODES: 2,481 ACTIVE'}</div>
        <div style={{ color: '#ff00ff', marginTop: '0.25rem' }}>{'> AWAITING AUTH...'}</div>
      </div>
    </div>

    <style>{`
      @keyframes gridPulse {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }
      @keyframes floatBox {
        0%, 100% { transform: rotate(45deg) translateY(0); }
        50% { transform: rotate(45deg) translateY(-15px); }
      }
    `}</style>
  </div>
);

const CorporateHero: React.FC = () => (
  <div style={corporateStyles}>
    {/* Subtle dot grid */}
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(26,54,93,0.15) 1px, transparent 1px)',
      backgroundSize: '28px 28px',
    }} />

    {/* Geometric shapes */}
    <div style={{
      position: 'absolute',
      top: '-80px',
      right: '-80px',
      width: 320,
      height: 320,
      borderRadius: '50%',
      background: 'rgba(49, 151, 149, 0.08)',
      border: '1px solid rgba(49,151,149,0.15)',
    }} />
    <div style={{
      position: 'absolute',
      bottom: '-60px',
      left: '-60px',
      width: 260,
      height: 260,
      borderRadius: '50%',
      background: 'rgba(26, 54, 93, 0.07)',
      border: '1px solid rgba(26,54,93,0.12)',
    }} />
    <div style={{
      position: 'absolute',
      top: '30%',
      left: '5%',
      width: 100,
      height: 100,
      background: 'rgba(49,151,149,0.06)',
      border: '1px solid rgba(49,151,149,0.12)',
      transform: 'rotate(15deg)',
    }} />

    {/* Main content */}
    <div style={{ position: 'relative', textAlign: 'center', zIndex: 1, maxWidth: 380 }}>
      {/* Shield icon */}
      <div style={{ marginBottom: '1.5rem' }}>
        <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="rgba(26,54,93,0.6)" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <polyline points="9 12 11 14 15 10" stroke="rgba(49,151,149,0.8)" strokeWidth="2"/>
        </svg>
      </div>

      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
        fontWeight: 700,
        color: 'var(--color-primary)',
        lineHeight: 1.2,
        marginBottom: '1rem',
        letterSpacing: '-0.01em',
      }}>
        Trusted by<br />
        <span style={{ color: 'var(--color-accent)' }}>50,000+</span> teams
      </div>

      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--font-size-md)',
        color: 'var(--color-text-muted)',
        lineHeight: 1.6,
        marginBottom: '2rem',
      }}>
        Enterprise-grade security with the simplicity your team deserves.
      </p>

      {/* Trust badges */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {[
          { icon: '🔒', text: 'SOC 2 Type II Certified' },
          { icon: '⚡', text: '99.99% Uptime SLA' },
          { icon: '🌍', text: 'GDPR & CCPA Compliant' },
        ].map(({ icon, text }) => (
          <div key={text} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            background: 'rgba(255,255,255,0.7)',
            border: '1px solid rgba(226,232,240,0.8)',
            borderRadius: '8px',
            padding: '0.625rem 1rem',
            backdropFilter: 'blur(4px)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}>
            <span style={{ fontSize: '1rem' }}>{icon}</span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 500,
              color: 'var(--color-text)',
            }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const HeroPanel: React.FC<HeroPanelProps> = ({ theme }) => {
  return theme === 'cyberpunk' ? <CyberpunkHero /> : <CorporateHero />;
};

export default HeroPanel;
