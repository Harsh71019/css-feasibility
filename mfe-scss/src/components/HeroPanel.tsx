import React from 'react';
import { ThemeName } from '@shared';
import styles from '../styles/login.module.scss';

interface HeroPanelProps {
  theme: ThemeName;
}

const CyberpunkHero: React.FC = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '100vh',
    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
    padding: '3rem', overflow: 'hidden' }}>
    {/* Neon grid */}
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage: `linear-gradient(rgba(255,0,255,0.07) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,0,255,0.07) 1px, transparent 1px)`,
      backgroundSize: '40px 40px',
    }} />
    {/* Scanlines */}
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)',
    }} />
    {/* Floating shapes */}
    <div style={{ position: 'absolute', top: '15%', right: '10%', width: 110, height: 110,
      border: '2px solid rgba(0,255,255,0.4)', transform: 'rotate(45deg)',
      boxShadow: '0 0 20px rgba(0,255,255,0.3)' }} />
    <div style={{ position: 'absolute', bottom: '20%', left: '8%', width: 75, height: 75,
      border: '2px solid rgba(255,0,255,0.5)', transform: 'rotate(20deg)',
      boxShadow: '0 0 20px rgba(255,0,255,0.3)' }} />
    {/* Corner marks */}
    <div style={{ position: 'absolute', top: 24, left: 24, width: 50, height: 50,
      borderTop: '2px solid rgba(0,255,255,0.7)', borderLeft: '2px solid rgba(0,255,255,0.7)' }} />
    <div style={{ position: 'absolute', bottom: 24, right: 24, width: 50, height: 50,
      borderBottom: '2px solid rgba(255,0,255,0.7)', borderRight: '2px solid rgba(255,0,255,0.7)' }} />

    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
        fontWeight: 700,
        color: '#ff00ff',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        lineHeight: 1.1,
        textShadow: '0 0 20px rgba(255,0,255,0.8), 4px 4px 0 rgba(0,255,255,0.4)',
        marginBottom: '1rem',
      }}>
        NEURAL<br />
        <span style={{ color: '#00ffff', textShadow: '0 0 20px rgba(0,255,255,0.8)' }}>LINK</span>
      </div>
      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '0.75rem',
        color: 'rgba(0,255,255,0.7)',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        marginBottom: '2rem',
      }}>
        SCSS // COMPILE-TIME THEME
      </div>
      {/* Terminal box */}
      <div style={{
        background: 'rgba(0,0,0,0.6)',
        border: '1px solid rgba(0,255,255,0.3)',
        borderRadius: 4,
        padding: '1rem 1.5rem',
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: '0.72rem',
        color: 'rgba(0,255,255,0.6)',
        textAlign: 'left',
        maxWidth: 300,
        boxShadow: '0 0 20px rgba(0,255,255,0.1)',
      }}>
        <div style={{ color: '#00ff88', marginBottom: '0.25rem' }}>{'> SCSS.COMPILED: TRUE'}</div>
        <div>{'> BOTH THEMES: IN BUNDLE'}</div>
        <div>{'> SWITCH: CLASS TOGGLE'}</div>
        <div style={{ color: '#ff00ff', marginTop: '0.25rem' }}>{'> TRANSITION: NONE'}</div>
      </div>
    </div>
  </div>
);

const CorporateHero: React.FC = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '100vh',
    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
    padding: '3rem', overflow: 'hidden' }}>
    {/* Dot grid */}
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(26,54,93,0.15) 1px, transparent 1px)',
      backgroundSize: '28px 28px',
    }} />
    {/* Shapes */}
    <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: 300, height: 300,
      borderRadius: '50%', background: 'rgba(49,151,149,0.07)', border: '1px solid rgba(49,151,149,0.14)' }} />
    <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: 240, height: 240,
      borderRadius: '50%', background: 'rgba(26,54,93,0.06)', border: '1px solid rgba(26,54,93,0.12)' }} />

    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 360 }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(26,54,93,0.55)" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <polyline points="9 12 11 14 15 10" stroke="rgba(49,151,149,0.8)" strokeWidth="2"/>
        </svg>
      </div>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
        fontWeight: 700, color: '#1a365d', lineHeight: 1.2, marginBottom: '1rem' }}>
        Trusted by<br /><span style={{ color: '#319795' }}>50,000+</span> teams
      </div>
      <p style={{ fontFamily: "'Source Sans Pro', sans-serif", fontSize: '0.9rem',
        color: '#718096', lineHeight: 1.6, marginBottom: '1.75rem' }}>
        SCSS compile-time themes. Both variants live in one bundle — no runtime fetch needed.
      </p>
      {[
        { icon: '🔒', text: 'SOC 2 Type II Certified' },
        { icon: '⚡', text: '99.99% Uptime SLA' },
        { icon: '🎨', text: 'SCSS Compile-time Theming' },
      ].map(({ icon, text }) => (
        <div key={text} style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(226,232,240,0.8)',
          borderRadius: 8, padding: '0.5rem 1rem', marginBottom: '0.5rem',
          backdropFilter: 'blur(4px)', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}>
          <span style={{ fontSize: '1rem' }}>{icon}</span>
          <span style={{ fontFamily: "'Source Sans Pro', sans-serif", fontSize: '0.82rem',
            fontWeight: 500, color: '#2d3748' }}>{text}</span>
        </div>
      ))}
    </div>
  </div>
);

const HeroPanel: React.FC<HeroPanelProps> = ({ theme }) => (
  <div className={styles.heroColumn}>
    {theme === 'cyberpunk' ? <CyberpunkHero /> : <CorporateHero />}
  </div>
);

export default HeroPanel;
