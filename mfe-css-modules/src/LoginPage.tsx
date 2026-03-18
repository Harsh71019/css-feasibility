import React, { useState } from 'react';
import styles from './LoginPage.module.css';
import { useThemeListener } from './hooks/useThemeListener';
import { themeMap } from './themeMap';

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
// Key architectural difference: CSS custom properties are injected
// via the `style` prop on the root element (from themeMap.ts).
// The CSS module file references these vars — zero hardcoded values in CSS.
// Switching theme = React re-render updating inline vars → instant.
const LoginPage: React.FC = () => {
  const theme = useThemeListener();
  const [showPass, setShowPass] = useState(false);
  const isCyberpunk = theme === 'cyberpunk';

  return (
    <div
      className={styles.loginPage}
      style={themeMap[theme] as React.CSSProperties}
    >
      {/* ── Form column ── */}
      <div className={styles.formColumn}>
        <div className={styles.formInner}>
          <div className={styles.brand}>
            <span className={styles.brandMark}>
              <span className={styles.brandDot} />
              {isCyberpunk ? 'NEXUS.IO' : 'Nexus'}
            </span>
          </div>

          <h1 className={styles.heading}>
            {isCyberpunk ? <>ACCESS //<span className={styles.headingAccent}> GRANTED</span></> : 'Welcome Back'}
          </h1>
          <p className={styles.subheading}>
            {isCyberpunk ? 'Authentication required. Proceed with caution.' : 'Sign in to your account to continue.'}
          </p>

          <form className={styles.form} onSubmit={e => e.preventDefault()}>
            <div className={styles.fieldGroup}>
              <label htmlFor="email-mod" className={styles.label}>Email address</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}><MailIcon /></span>
                <input id="email-mod" type="email" className={styles.input}
                  placeholder={isCyberpunk ? 'user@nexus.io' : 'you@company.com'} autoComplete="email" />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="pass-mod" className={styles.label}>Password</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}><LockIcon /></span>
                <input id="pass-mod" type={showPass ? 'text' : 'password'} className={styles.input}
                  placeholder="••••••••" autoComplete="current-password" />
                <button type="button" className={styles.eyeButton} onClick={() => setShowPass(v => !v)}>
                  {showPass
                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <div className={styles.rememberRow}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" className={styles.checkbox} /> Remember me
              </label>
              <a href="#" className={styles.forgotLink}>Forgot password?</a>
            </div>

            <button type="submit" className={styles.signInBtn}>
              {isCyberpunk ? 'INITIATE ACCESS' : 'Sign In'}
            </button>

            <div className={styles.divider}>
              <div className={styles.dividerLine} />
              <span className={styles.dividerText}>or continue with</span>
              <div className={styles.dividerLine} />
            </div>

            <div className={styles.socialRow}>
              <button type="button" className={styles.socialBtn}><GoogleIcon /> Google</button>
              <button type="button" className={styles.socialBtn}><GitHubIcon /> GitHub</button>
            </div>

            <p className={styles.footer}>
              Don't have an account?{' '}
              <a href="#" className={styles.footerLink}>Sign up</a>
            </p>
          </form>
        </div>
      </div>

      {/* ── Hero column ── */}
      <div className={styles.heroColumn}>
        {isCyberpunk ? (
          <>
            <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,0,255,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,0,255,0.07) 1px,transparent 1px)',backgroundSize:'40px 40px' }} />
            <div style={{ position:'absolute',top:'15%',right:'10%',width:110,height:110,border:'2px solid rgba(0,255,255,0.4)',transform:'rotate(45deg)',boxShadow:'0 0 20px rgba(0,255,255,0.3)' }} />
            <div style={{ position:'absolute',bottom:'20%',left:'8%',width:75,height:75,border:'2px solid rgba(255,0,255,0.5)',transform:'rotate(20deg)',boxShadow:'0 0 20px rgba(255,0,255,0.3)' }} />
            <div style={{ position:'relative',zIndex:1,textAlign:'center' }}>
              <div style={{ fontFamily:"'Share Tech Mono',monospace",fontSize:'clamp(2rem,4vw,3.5rem)',fontWeight:700,color:'#ff00ff',textTransform:'uppercase',letterSpacing:'0.12em',lineHeight:1.1,textShadow:'0 0 20px rgba(255,0,255,0.8),4px 4px 0 rgba(0,255,255,0.4)',marginBottom:'1rem' }}>
                NEURAL<br /><span style={{ color:'#00ffff',textShadow:'0 0 20px rgba(0,255,255,0.8)' }}>LINK</span>
              </div>
              <div style={{ fontFamily:"'Share Tech Mono',monospace",fontSize:'0.7rem',color:'rgba(0,255,255,0.7)',letterSpacing:'0.3em',textTransform:'uppercase',marginBottom:'2rem' }}>CSS MODULES // INLINE VARS</div>
              <div style={{ background:'rgba(0,0,0,0.6)',border:'1px solid rgba(0,255,255,0.3)',borderRadius:4,padding:'1rem 1.5rem',fontFamily:"'Share Tech Mono',monospace",fontSize:'0.72rem',color:'rgba(0,255,255,0.6)',textAlign:'left',maxWidth:300,boxShadow:'0 0 20px rgba(0,255,255,0.1)' }}>
                <div style={{ color:'#00ff88',marginBottom:3 }}>{'> ISOLATION: PERFECT'}</div>
                <div>{'> SCOPE: AUTO-HASH'}</div>
                <div>{'> VARS: INLINE STYLE'}</div>
                <div style={{ color:'#ff00ff',marginTop:3 }}>{'> SWITCH: INSTANT'}</div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ position:'absolute',inset:0,backgroundImage:'radial-gradient(circle,rgba(26,54,93,0.14) 1px,transparent 1px)',backgroundSize:'28px 28px' }} />
            <div style={{ position:'absolute',top:'-80px',right:'-80px',width:300,height:300,borderRadius:'50%',background:'rgba(49,151,149,0.07)',border:'1px solid rgba(49,151,149,0.13)' }} />
            <div style={{ position:'relative',zIndex:1,textAlign:'center',maxWidth:360 }}>
              <div style={{ marginBottom:'1.5rem' }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(26,54,93,0.5)" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10" stroke="rgba(49,151,149,0.8)" strokeWidth="2"/>
                </svg>
              </div>
              <div style={{ fontFamily:"'DM Serif Display',serif",fontSize:'clamp(1.75rem,3vw,2.75rem)',fontWeight:700,color:'#1a365d',lineHeight:1.2,marginBottom:'1rem' }}>
                Trusted by<br /><span style={{ color:'#319795' }}>50,000+</span> teams
              </div>
              <p style={{ fontFamily:"'Source Sans Pro',sans-serif",fontSize:'0.9rem',color:'#718096',lineHeight:1.6,marginBottom:'1.75rem' }}>
                CSS Modules give perfect isolation. Theme tokens flow in via inline CSS variables.
              </p>
              {[{icon:'🛡️',text:'Zero Style Leakage'},{icon:'⚡',text:'Instant Theme Switch'},{icon:'🎯',text:'Inline CSS Variable Injection'}].map(({icon,text})=>(
                <div key={text} style={{ display:'flex',alignItems:'center',gap:'0.75rem',background:'rgba(255,255,255,0.7)',border:'1px solid rgba(226,232,240,0.8)',borderRadius:8,padding:'0.5rem 1rem',marginBottom:'0.5rem',backdropFilter:'blur(4px)',boxShadow:'0 1px 3px rgba(0,0,0,0.04)' }}>
                  <span style={{ fontSize:'1rem' }}>{icon}</span>
                  <span style={{ fontFamily:"'Source Sans Pro',sans-serif",fontSize:'0.82rem',fontWeight:500,color:'#2d3748' }}>{text}</span>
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
