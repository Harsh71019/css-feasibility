import React from 'react';
import './styles/tokens.css';
import styles from './styles/login.module.css';
import { useThemeListener } from './hooks/useThemeListener';
import LoginForm from './components/LoginForm';
import HeroPanel from './components/HeroPanel';

const LoginPage: React.FC = () => {
  const theme = useThemeListener();

  return (
    <div data-theme={theme} className={styles.loginPage}>
      <div className={styles.formColumn}>
        <LoginForm theme={theme} />
      </div>
      <div className={styles.heroColumn}>
        <HeroPanel theme={theme} />
      </div>
    </div>
  );
};

export default LoginPage;
