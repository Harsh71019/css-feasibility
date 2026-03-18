import React, { useState } from 'react';
import { useThemeSwap } from './hooks/useThemeSwap';

// ── Icon components ──────────────────────────────────
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);
const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

// ── LoginPage ─────────────────────────────────────────
// Key architectural difference: zero CSS modules, zero CSS-in-JS.
// Styles come from a <link> tag injected by useThemeSwap. The ~150ms
// simulated CDN latency is the defining tradeoff of this strategy.
const LoginPage: React.FC = () => {
  const { theme, isLoading } = useThemeSwap();
  const [showPass, setShowPass] = useState(false);
  const isCyberpunk = theme === 'cyberpunk';

  return (
    <div className="mfe-swap-page">
      {/* Loading overlay during CSS file fetch */}
      {isLoading && (
        <div className="mfe-swap-loading">
          <div className="mfe-swap-loading-spinner" />
          <span>LOADING THEME...</span>
        </div>
      )}

      {/* ── Form column ── */}
      <div className="mfe-swap-form-col">
        <div className="mfe-swap-form-inner">
          <div className="mfe-swap-brand">
            <span className="mfe-swap-brand-mark">
              <span className="mfe-swap-brand-dot" />
              {isCyberpunk ? 'NEXUS.IO' : 'Nexus'}
            </span>
          </div>

          <h1 className="mfe-swap-heading">
            {isCyberpunk ? <>ACCESS //<span className="mfe-swap-heading-accent"> GRANTED</span></> : 'Welcome Back'}
          </h1>
          <p className="mfe-swap-subheading">
            {isCyberpunk ? 'Authentication required. Proceed with caution.' : 'Sign in to your account to continue.'}
          </p>

          <form className="mfe-swap-form" onSubmit={e => e.preventDefault()}>
            {/* Email */}
            <div className="mfe-swap-field-group">
              <label htmlFor="email-swap" className="mfe-swap-label">Email address</label>
              <div className="mfe-swap-input-wrapper">
                <span className="mfe-swap-input-icon"><MailIcon /></span>
                <input id="email-swap" type="email"
                  className="mfe-swap-input"
                  placeholder={isCyberpunk ? 'user@nexus.io' : 'you@company.com'}
                  autoComplete="email" />
              </div>
            </div>

            {/* Password */}
            <div className="mfe-swap-field-group">
              <label htmlFor="password-swap" className="mfe-swap-label">Password</label>
              <div className="mfe-swap-input-wrapper">
                <span className="mfe-swap-input-icon"><LockIcon /></span>
                <input id="password-swap" type={showPass ? 'text' : 'password'}
                  className="mfe-swap-input" placeholder="••••••••"
                  autoComplete="current-password" />
                <button type="button" className="mfe-swap-eye-btn"
                  onClick={() => setShowPass(v => !v)}>
                  {showPass
                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <div className="mfe-swap-remember-row">
              <label className="mfe-swap-checkbox-label">
                <input type="checkbox" className="mfe-swap-checkbox" /> Remember me
              </label>
              <a href="#" className="mfe-swap-forgot-link">Forgot password?</a>
            </div>

            <button type="submit" className="mfe-swap-sign-in-btn">
              {isCyberpunk ? 'INITIATE ACCESS' : 'Sign In'}
            </button>

            <div className="mfe-swap-divider">
              <div className="mfe-swap-divider-line" />
              <span className="mfe-swap-divider-text">or continue with</span>
              <div className="mfe-swap-divider-line" />
            </div>

            <div className="mfe-swap-social-row">
              <button type="button" className="mfe-swap-social-btn"><GoogleIcon /> Google</button>
              <button type="button" className="mfe-swap-social-btn"><GitHubIcon /> GitHub</button>
            </div>

            <p className="mfe-swap-footer">
              Don't have an account?{' '}
              <a href="#" className="mfe-swap-footer-link">Sign up</a>
            </p>
          </form>
        </div>
      </div>

      {/* ── Hero column ── */}
      <div className="mfe-swap-hero-col">
        <div className="mfe-swap-hero-grid" />
        {isCyberpunk && <div className="mfe-swap-hero-scanlines" />}
        {isCyberpunk && <>
          <div className="mfe-swap-hero-box1" />
          <div className="mfe-swap-hero-box2" />
        </>}
        {!isCyberpunk && <>
          <div className="mfe-swap-hero-dot-grid" />
          <div className="mfe-swap-hero-circle1" />
          <div className="mfe-swap-hero-circle2" />
        </>}

        <div className="mfe-swap-hero-content">
          {isCyberpunk ? (
            <>
              <div className="mfe-swap-hero-title">NEURAL<br /><span style={{ color: '#00ffff' }}>LINK</span></div>
              <div className="mfe-swap-hero-subtitle">RUNTIME SWAP // CSS FILE FETCH</div>
              <div className="mfe-swap-hero-terminal">
                <div className="mfe-swap-hero-terminal-green">{'> STRATEGY: LINK INJECT'}</div>
                <div>{'> CDN LATENCY: ~150ms'}</div>
                <div>{'> ISOLATION: AT RISK'}</div>
                <div className="mfe-swap-hero-terminal-pink">{'> SWITCH: ASYNC'}</div>
              </div>
            </>
          ) : (
            <>
              <div className="mfe-swap-hero-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(26,54,93,0.5)" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10" stroke="rgba(49,151,149,0.8)" strokeWidth="2"/>
                </svg>
              </div>
              <div className="mfe-swap-hero-title">
                Trusted by<br /><span className="mfe-swap-hero-title-accent">50,000+</span> teams
              </div>
              <p className="mfe-swap-hero-subtitle">
                CSS file swap strategy. Each theme is a separate stylesheet fetched at runtime.
              </p>
              {[
                { icon: '🔗', text: 'Runtime CSS File Injection' },
                { icon: '⚠️', text: '~150ms Simulated CDN Delay' },
                { icon: '🌐', text: 'Network-Dependent Switching' },
              ].map(({ icon, text }) => (
                <div key={text} className="mfe-swap-hero-badge">
                  <span className="mfe-swap-hero-badge-icon">{icon}</span>
                  <span className="mfe-swap-hero-badge-text">{text}</span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
