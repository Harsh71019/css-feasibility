import React, { useState, useCallback } from 'react';
import { STRATEGY_META, ThemeStrategy } from '@shared';
import { useThemeContext } from '../context/ThemeContext';
import ControlPanel from '../components/ControlPanel';
import SingleFocus from '../components/SingleFocus';
import ComparisonGrid from '../components/ComparisonGrid';
import SplashScreen from '../components/SplashScreen';
import styles from '../styles/shell.module.css';

const STRATEGY_COLORS: Record<ThemeStrategy, string> = {
  'css-swap':    '#ff6b6b',
  'scss':        '#f7b731',
  'css-vars':    '#26de81',
  'css-modules': '#45aaf2',
  'tailwind':    '#38bdf8',
};

const GridIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const FocusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <rect x="7" y="7" width="10" height="10" rx="1"/>
  </svg>
);

const MenuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const Shell: React.FC = () => {
  const { viewMode, setViewMode, activeTheme, activeStrategy, lastSwitchTimes } = useThemeContext();
  const [splashDone, setSplashDone] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSplashDone = useCallback(() => setSplashDone(true), []);

  const meta       = STRATEGY_META[activeStrategy];
  const switchTime = lastSwitchTimes[activeStrategy];
  const color      = STRATEGY_COLORS[activeStrategy];

  return (
    <>
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}

      <div className={styles.appRoot}>
        {/* ── Top bar ── */}
        <header className={styles.topBar}>
          <div className={styles.topBarLeft}>
            {/* Hamburger — mobile only */}
            <button
              className={styles.hamburger}
              onClick={() => setSidebarOpen(v => !v)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            <div className={styles.logo}>
              <div className={styles.logoIcon}>MF</div>
              <div>
                <span className={styles.logoText}>MFE Theming Lab</span>
                <span className={styles.logoSub}> · CSS Strategy POC</span>
              </div>
            </div>
          </div>

          <div className={styles.topBarRight}>
            {/* Live strategy + switch time pill */}
            <div className={styles.livePill}>
              <div className={styles.liveDot} style={{ background: color, boxShadow: `0 0 6px ${color}88` }} />
              <span className={styles.liveStrategy}>{meta.label}</span>
              {switchTime !== undefined && (
                <>
                  <span className={styles.liveSep}>·</span>
                  <span
                    className={styles.liveTime}
                    style={{ color: switchTime < 10 ? '#00ff88' : switchTime < 80 ? '#f7b731' : '#ff6b6b' }}
                  >
                    {switchTime < 1 ? switchTime.toFixed(2) : switchTime.toFixed(1)}ms
                  </span>
                </>
              )}
            </div>

            {/* Active theme pill */}
            <div className={styles.themePill} style={{
              background: activeTheme === 'cyberpunk' ? 'rgba(255,0,255,0.12)' : 'rgba(26,54,93,0.4)',
              color: activeTheme === 'cyberpunk' ? '#ff00ff' : '#4a90d9',
              border: `1px solid ${activeTheme === 'cyberpunk' ? 'rgba(255,0,255,0.25)' : 'rgba(74,144,217,0.25)'}`,
            }}>
              {activeTheme === 'cyberpunk' ? '⚡ CYBERPUNK' : '🏢 CORPORATE'}
            </div>

            {/* View mode toggle */}
            <div className={styles.viewToggle}>
              <button
                className={`${styles.viewBtn} ${viewMode === 'single' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('single')}
              >
                <FocusIcon /> Single
              </button>
              <button
                className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <GridIcon /> Grid
              </button>
            </div>
          </div>
        </header>

        {/* ── Body ── */}
        <div className={styles.body}>
          {/* Mobile backdrop — rendered always on mobile so CSS transition works */}
          <div
            className={styles.backdrop}
            style={{ display: sidebarOpen ? 'block' : 'none' }}
            onClick={() => setSidebarOpen(false)}
          />

          <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
            <ControlPanel />
          </aside>

          <main className={styles.content}>
            {viewMode === 'single' ? <SingleFocus /> : <ComparisonGrid />}
          </main>
        </div>

        {/* ── Style leakage sentinel ── */}
        <div
          id="style-sentinel"
          style={{
            position: 'fixed', bottom: 0, right: 0,
            width: '1px', height: '1px',
            backgroundColor: 'rgb(0, 128, 0)',
            fontFamily: 'monospace',
            visibility: 'hidden',
            pointerEvents: 'none',
          }}
        />
      </div>
    </>
  );
};

export default Shell;
