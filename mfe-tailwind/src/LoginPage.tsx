import React, { useState } from 'react';
import './globals.css';
import { useThemeListener } from './hooks/useThemeListener';

// ── Icons ─────────────────────────────────────────────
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
// Key architectural difference: theme = toggling `dark` class on root element.
// Tailwind `dark:` variants handle all conditional styling.
// cyberpunk → dark class present; corporate → no dark class.
const LoginPage: React.FC = () => {
  const theme = useThemeListener();
  const [showPass, setShowPass] = useState(false);
  const isCyberpunk = theme === 'cyberpunk';

  return (
    // Root: toggle `dark` class here for Tailwind dark: variants
    <div className={`tw-grid tw-grid-cols-2 tw-min-h-screen tw-transition-colors tw-duration-200 tw-font-body ${isCyberpunk ? 'dark tw-bg-cyberpunk-bg tw-text-cyberpunk-text' : 'tw-bg-corporate-bg tw-text-corporate-text'}`}>

      {/* ── Form column ── */}
      <div className={`tw-flex tw-flex-col tw-justify-center tw-items-center tw-px-10 tw-py-16 tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-bg-cyberpunk-bg' : 'tw-bg-corporate-bg'}`}>
        <div className="tw-w-full tw-max-w-md">

          {/* Brand */}
          <div className="tw-mb-6">
            <span className={`tw-inline-flex tw-items-center tw-gap-2 tw-font-bold tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-font-mono tw-text-xl tw-text-cyberpunk-primary tw-uppercase tw-tracking-widest' : 'tw-font-heading tw-text-lg tw-text-corporate-primary tw-tracking-wide'}`}>
              <span className={`tw-w-2 tw-h-2 tw-rounded-full tw-transition-all tw-duration-200 ${isCyberpunk ? 'tw-bg-cyberpunk-accent tw-shadow-neon' : 'tw-bg-corporate-accent'}`} />
              {isCyberpunk ? 'NEXUS.IO' : 'Nexus'}
            </span>
          </div>

          {/* Heading */}
          <h1 className={`tw-mb-2 tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-font-mono tw-text-4xl tw-font-bold tw-text-cyberpunk-text tw-uppercase tw-tracking-wider tw-leading-tight' : 'tw-font-heading tw-text-4xl tw-font-bold tw-text-corporate-text tw-leading-tight'}`}>
            {isCyberpunk
              ? <><span>ACCESS //</span><span className="tw-text-cyberpunk-accent"> GRANTED</span></>
              : 'Welcome Back'
            }
          </h1>
          <p className={`tw-mb-6 tw-text-sm tw-leading-relaxed tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
            {isCyberpunk ? 'Authentication required. Proceed with caution.' : 'Sign in to your account to continue.'}
          </p>

          {/* Form */}
          <form className="tw-flex tw-flex-col tw-gap-4" onSubmit={e => e.preventDefault()}>

            {/* Email */}
            <div className="tw-flex tw-flex-col tw-gap-1">
              <label className={`tw-text-sm tw-font-medium tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
                Email address
              </label>
              <div className="tw-relative tw-flex tw-items-center">
                <span className={`tw-absolute tw-left-4 tw-pointer-events-none tw-flex tw-items-center ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
                  <MailIcon />
                </span>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder={isCyberpunk ? 'user@nexus.io' : 'you@company.com'}
                  className={`tw-w-full tw-pl-10 tw-pr-4 tw-py-3.5 tw-rounded-lg tw-border tw-text-sm tw-outline-none tw-transition-all tw-duration-200 ${
                    isCyberpunk
                      ? 'tw-bg-cyberpunk-input-bg tw-border-cyberpunk-border tw-text-cyberpunk-text placeholder:tw-text-cyberpunk-text-muted/60 focus:tw-border-cyberpunk-primary focus:tw-shadow-neon'
                      : 'tw-bg-corporate-input-bg tw-border-corporate-border tw-text-corporate-text placeholder:tw-text-corporate-text-muted/60 focus:tw-border-blue-400 focus:tw-shadow-sm'
                  }`}
                />
              </div>
            </div>

            {/* Password */}
            <div className="tw-flex tw-flex-col tw-gap-1">
              <label className={`tw-text-sm tw-font-medium tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
                Password
              </label>
              <div className="tw-relative tw-flex tw-items-center">
                <span className={`tw-absolute tw-left-4 tw-pointer-events-none tw-flex tw-items-center ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
                  <LockIcon />
                </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={`tw-w-full tw-pl-10 tw-pr-12 tw-py-3.5 tw-rounded-lg tw-border tw-text-sm tw-outline-none tw-transition-all tw-duration-200 ${
                    isCyberpunk
                      ? 'tw-bg-cyberpunk-input-bg tw-border-cyberpunk-border tw-text-cyberpunk-text placeholder:tw-text-cyberpunk-text-muted/60 focus:tw-border-cyberpunk-primary focus:tw-shadow-neon'
                      : 'tw-bg-corporate-input-bg tw-border-corporate-border tw-text-corporate-text placeholder:tw-text-corporate-text-muted/60 focus:tw-border-blue-400 focus:tw-shadow-sm'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className={`tw-absolute tw-right-4 tw-bg-transparent tw-border-none tw-cursor-pointer tw-p-0 tw-flex tw-items-center tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted hover:tw-text-cyberpunk-primary' : 'tw-text-corporate-text-muted hover:tw-text-corporate-primary'}`}
                >
                  {showPass
                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            {/* Remember row */}
            <div className="tw-flex tw-justify-between tw-items-center tw-mt-1">
              <label className={`tw-flex tw-items-center tw-gap-2 tw-text-sm tw-cursor-pointer tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
                <input
                  type="checkbox"
                  className={`tw-w-4 tw-h-4 tw-cursor-pointer tw-rounded tw-border tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-accent-cyberpunk-primary tw-border-cyberpunk-border' : 'tw-accent-corporate-primary tw-border-corporate-border'}`}
                />
                Remember me
              </label>
              <a
                href="#"
                className={`tw-text-sm tw-no-underline tw-transition-colors tw-duration-200 hover:tw-underline ${isCyberpunk ? 'tw-text-cyberpunk-primary hover:tw-text-cyberpunk-accent' : 'tw-text-corporate-primary hover:tw-text-corporate-accent'}`}
              >
                Forgot password?
              </a>
            </div>

            {/* Sign in button */}
            <button
              type="submit"
              className={`tw-w-full tw-py-3.5 tw-px-6 tw-rounded-lg tw-border-none tw-font-bold tw-text-white tw-cursor-pointer tw-transition-all tw-duration-200 tw-mt-1 ${
                isCyberpunk
                  ? 'tw-bg-gradient-to-r tw-from-cyberpunk-primary tw-to-cyberpunk-accent tw-font-mono tw-uppercase tw-tracking-widest tw-shadow-neon hover:tw-shadow-neon-lg hover:-tw-translate-y-px'
                  : 'tw-bg-corporate-primary tw-font-heading tw-shadow-card hover:tw-shadow-card-hover hover:-tw-translate-y-px'
              }`}
            >
              {isCyberpunk ? 'INITIATE ACCESS' : 'Sign In'}
            </button>

            {/* Divider */}
            <div className="tw-flex tw-items-center tw-gap-4 tw-my-1">
              <div className={`tw-flex-1 tw-h-px tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-bg-cyberpunk-border' : 'tw-bg-corporate-border'}`} />
              <span className={`tw-text-xs tw-whitespace-nowrap tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>or continue with</span>
              <div className={`tw-flex-1 tw-h-px tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-bg-cyberpunk-border' : 'tw-bg-corporate-border'}`} />
            </div>

            {/* Social buttons */}
            <div className="tw-flex tw-gap-4">
              {[{ label: 'Google', Icon: GoogleIcon }, { label: 'GitHub', Icon: GitHubIcon }].map(({ label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  className={`tw-flex-1 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-py-2.5 tw-px-4 tw-rounded-lg tw-border tw-text-sm tw-font-medium tw-cursor-pointer tw-transition-all tw-duration-200 ${
                    isCyberpunk
                      ? 'tw-bg-cyberpunk-surface tw-border-cyberpunk-border tw-text-cyberpunk-text hover:tw-border-cyberpunk-primary hover:tw-shadow-neon'
                      : 'tw-bg-corporate-surface tw-border-corporate-border tw-text-corporate-text hover:tw-border-corporate-primary hover:tw-shadow-card'
                  }`}
                >
                  <Icon /> {label}
                </button>
              ))}
            </div>

            {/* Footer */}
            <p className={`tw-text-center tw-mt-4 tw-text-sm tw-transition-colors tw-duration-200 ${isCyberpunk ? 'tw-text-cyberpunk-text-muted' : 'tw-text-corporate-text-muted'}`}>
              Don't have an account?{' '}
              <a href="#" className={`tw-font-medium tw-no-underline tw-transition-colors tw-duration-200 hover:tw-underline ${isCyberpunk ? 'tw-text-cyberpunk-primary hover:tw-text-cyberpunk-accent' : 'tw-text-corporate-primary hover:tw-text-corporate-accent'}`}>
                Sign up
              </a>
            </p>
          </form>
        </div>
      </div>

      {/* ── Hero column ── */}
      <div className={`tw-relative tw-overflow-hidden tw-flex tw-flex-col tw-justify-center tw-items-center tw-p-12 tw-transition-all tw-duration-200 ${isCyberpunk ? 'tw-bg-cyberpunk-hero' : 'tw-bg-corporate-hero'}`}>
        {isCyberpunk ? (
          <>
            {/* Grid overlay */}
            <div className="tw-absolute tw-inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,0,255,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,0,255,0.07) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
            {/* Floating shapes */}
            <div className="tw-absolute tw-top-1/4 tw-right-10 tw-w-28 tw-h-28 tw-border-2 tw-border-cyberpunk-accent/40 tw-rotate-45" style={{ boxShadow: '0 0 20px rgba(0,255,255,0.3)' }} />
            <div className="tw-absolute tw-bottom-1/4 tw-left-8 tw-w-20 tw-h-20 tw-border-2 tw-border-cyberpunk-primary/50 tw-rotate-12" style={{ boxShadow: '0 0 20px rgba(255,0,255,0.3)' }} />
            {/* Content */}
            <div className="tw-relative tw-z-10 tw-text-center">
              <div className="tw-font-mono tw-font-bold tw-uppercase tw-tracking-widest tw-leading-tight tw-mb-4" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#ff00ff', textShadow: '0 0 20px rgba(255,0,255,0.8),4px 4px 0 rgba(0,255,255,0.4)' }}>
                NEURAL<br /><span style={{ color: '#00ffff', textShadow: '0 0 20px rgba(0,255,255,0.8)' }}>LINK</span>
              </div>
              <div className="tw-font-mono tw-text-xs tw-tracking-widest tw-uppercase tw-mb-8 tw-text-cyberpunk-accent/70">
                TAILWIND CSS // DARK VARIANTS
              </div>
              <div className="tw-bg-black/60 tw-border tw-border-cyberpunk-accent/30 tw-rounded tw-p-4 tw-font-mono tw-text-xs tw-text-cyberpunk-accent/60 tw-text-left tw-max-w-xs" style={{ boxShadow: '0 0 20px rgba(0,255,255,0.1)' }}>
                <div className="tw-text-green-400 tw-mb-1">{'> STRATEGY: DARK CLASS'}</div>
                <div>{'> PREFIX: tw-'}</div>
                <div>{'> VARIANTS: dark:'}</div>
                <div className="tw-text-cyberpunk-primary tw-mt-1">{'> SWITCH: INSTANT'}</div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Dot grid */}
            <div className="tw-absolute tw-inset-0" style={{ backgroundImage: 'radial-gradient(circle,rgba(26,54,93,0.14) 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
            {/* Decorative circle */}
            <div className="tw-absolute -tw-top-20 -tw-right-20 tw-w-72 tw-h-72 tw-rounded-full tw-bg-corporate-accent/10 tw-border tw-border-corporate-accent/20" />
            {/* Content */}
            <div className="tw-relative tw-z-10 tw-text-center tw-max-w-sm">
              <div className="tw-mb-6">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(26,54,93,0.5)" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10" stroke="rgba(49,151,149,0.8)" strokeWidth="2"/>
                </svg>
              </div>
              <div className="tw-font-heading tw-font-bold tw-text-corporate-primary tw-leading-snug tw-mb-4" style={{ fontSize: 'clamp(1.75rem,3vw,2.75rem)' }}>
                Trusted by<br /><span className="tw-text-corporate-accent">50,000+</span> teams
              </div>
              <p className="tw-text-sm tw-text-corporate-text-muted tw-leading-relaxed tw-mb-6">
                Tailwind's utility-first approach with <code className="tw-font-mono tw-text-xs tw-bg-corporate-border/50 tw-px-1 tw-py-0.5 tw-rounded">dark:</code> variants for instant theme switching.
              </p>
              {[
                { icon: '🛡️', text: 'Utility-First CSS' },
                { icon: '⚡', text: 'Dark Class Toggle' },
                { icon: '🎯', text: 'tw- Prefix Isolation' },
              ].map(({ icon, text }) => (
                <div key={text} className="tw-flex tw-items-center tw-gap-3 tw-bg-white/70 tw-border tw-border-corporate-border/80 tw-rounded-lg tw-px-4 tw-py-2 tw-mb-2 tw-backdrop-blur-sm tw-shadow-card">
                  <span className="tw-text-base">{icon}</span>
                  <span className="tw-text-sm tw-font-medium tw-text-corporate-text">{text}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
