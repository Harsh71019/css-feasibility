import React from 'react';
import styles from '../styles/login.module.scss';

const Divider: React.FC = () => (
  <div className={styles.divider}>
    <div className={styles.dividerLine} />
    <span className={styles.dividerText}>or continue with</span>
    <div className={styles.dividerLine} />
  </div>
);

export default Divider;
