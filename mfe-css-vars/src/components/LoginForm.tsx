import React from 'react';
import { ThemeName } from '@shared';
import styles from '../styles/login.module.css';
import InputField from './InputField';
import Divider from './Divider';
import SocialButtons from './SocialButtons';

interface LoginFormProps {
  theme: ThemeName;
}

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

const LoginForm: React.FC<LoginFormProps> = ({ theme }) => {
  const heading = theme === 'cyberpunk' ? 'ACCESS //' : 'Welcome Back';
  const headingAccent = theme === 'cyberpunk' ? 'GRANTED' : '';
  const subheading = theme === 'cyberpunk'
    ? 'Authentication required. Proceed with caution.'
    : 'Sign in to your account to continue.';

  return (
    <div className={styles.formInner}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>
          <span className={styles.brandDot} />
          {theme === 'cyberpunk' ? 'NEXUS.IO' : 'Nexus'}
        </span>
      </div>

      <h1 className={styles.heading}>
        {heading}
        {headingAccent && <span style={{ color: 'var(--color-accent)' }}> {headingAccent}</span>}
      </h1>
      <p className={styles.subheading}>{subheading}</p>

      <form className={styles.form} onSubmit={e => e.preventDefault()}>
        <InputField
          id="email"
          label="Email address"
          type="email"
          placeholder={theme === 'cyberpunk' ? 'user@nexus.io' : 'you@company.com'}
          icon={<MailIcon />}
        />

        <InputField
          id="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={<LockIcon />}
        />

        <div className={styles.rememberRow}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" className={styles.checkbox} />
            Remember me
          </label>
          <a href="#" className={styles.forgotLink}>Forgot password?</a>
        </div>

        <button type="submit" className={styles.signInBtn}>
          {theme === 'cyberpunk' ? 'INITIATE ACCESS' : 'Sign In'}
        </button>

        <Divider />
        <SocialButtons />

        <p className={styles.footer}>
          Don't have an account?{' '}
          <a href="#" className={styles.footerLink}>Sign up</a>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
