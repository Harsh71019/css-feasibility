import React from 'react';
import styles from './styles/login.module.scss';
import { useThemeListener } from './hooks/useThemeListener';
import LoginForm from './components/LoginForm';
import HeroPanel from './components/HeroPanel';

const LoginPage: React.FC = () => {
  const theme = useThemeListener();

  // ── Key architectural difference vs CSS Vars ──────────────
  // No data-theme attribute. Instead, apply a plain (non-hashed)
  // class name on the root. The SCSS mixin uses :global(.theme-X)
  // as an ancestor selector so the class must NOT be CSS-module scoped.
  // Both themes' styles are already compiled into the bundle — this
  // class swap just activates the correct rule-set. No transitions.
  // ─────────────────────────────────────────────────────────────

  return (
    <div className={`${styles.loginPage} theme-${theme}`}>
      <div className={styles.formColumn}>
        <LoginForm theme={theme} />
      </div>
      <HeroPanel theme={theme} />
    </div>
  );
};

export default LoginPage;
