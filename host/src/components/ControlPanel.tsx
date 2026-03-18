import React from 'react';
import { STRATEGY_META, ThemeStrategy } from '@shared';
import { useThemeContext } from '../context/ThemeContext';
import styles from '../styles/controlPanel.module.css';

const STRATEGY_COLORS: Record<ThemeStrategy, string> = {
  'css-swap':    '#ff6b6b',
  'scss':        '#f7b731',
  'css-vars':    '#26de81',
  'css-modules': '#45aaf2',
  'tailwind':    '#38bdf8',
};

// Max bundle across all strategies — used to scale bars
const MAX_BUNDLE_KB = Math.max(...(Object.values(STRATEGY_META).map(m => m.bundleSizeKb)));
// Reference max for speed bar (CSS swap with simulated latency ≈ 175ms)
const SPEED_BAR_MAX_MS = 200;

const DxStars: React.FC<{ rating: number; size?: 'sm' | 'md' }> = ({ rating, size = 'md' }) => (
  <span className={size === 'sm' ? styles.starsSmall : styles.starsMd} aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>★</span>
    ))}
  </span>
);

const SpeedLabel: React.FC<{ ms: number }> = ({ ms }) => {
  if (ms < 5)   return <span className={styles.speedInstant}>INSTANT</span>;
  if (ms < 20)  return <span className={styles.speedFast}>FAST</span>;
  if (ms < 100) return <span className={styles.speedMid}>MODERATE</span>;
  return <span className={styles.speedSlow}>SLOW</span>;
};

const ControlPanel: React.FC = () => {
  const {
    activeTheme,
    activeStrategy,
    viewMode,
    setActiveTheme,
    setActiveStrategy,
    lastSwitchTimes,
    sentinelPassed,
  } = useThemeContext();

  const isCyberpunk = activeTheme === 'cyberpunk';
  const meta = STRATEGY_META[activeStrategy];
  const measuredMs = lastSwitchTimes[activeStrategy];
  const color = STRATEGY_COLORS[activeStrategy];

  return (
    <div className={styles.panel}>

      {/* ── Theme selector ── */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>Active Theme</div>

        <div className={styles.bigToggle}>
          <span className={`${styles.bigToggleLabel} ${!isCyberpunk ? styles.bigToggleLabelActive : styles.bigToggleLabelInactive}`}>
            Corporate
          </span>
          <button
            className={`${styles.toggleTrack} ${isCyberpunk ? styles.toggleTrackCyberpunk : styles.toggleTrackCorporate}`}
            onClick={() => setActiveTheme(isCyberpunk ? 'corporate' : 'cyberpunk')}
            aria-label="Toggle theme"
          >
            <div className={`${styles.toggleKnob} ${isCyberpunk ? styles.toggleKnobLeft : styles.toggleKnobRight}`} />
          </button>
          <span className={`${styles.bigToggleLabel} ${isCyberpunk ? styles.bigToggleLabelActive : styles.bigToggleLabelInactive}`}>
            Cyberpunk
          </span>
        </div>

        <div className={styles.themeToggle}>
          <button
            className={`${styles.themeBtn} ${isCyberpunk ? `${styles.themeBtnActive} ${styles.cyberpunk}` : ''}`}
            onClick={() => setActiveTheme('cyberpunk')}
          >
            <span className={styles.themeBtnIcon}>⚡</span>
            <span className={styles.themeBtnLabel}>Neon</span>
          </button>
          <button
            className={`${styles.themeBtn} ${!isCyberpunk ? `${styles.themeBtnActive} ${styles.corporate}` : ''}`}
            onClick={() => setActiveTheme('corporate')}
          >
            <span className={styles.themeBtnIcon}>🏢</span>
            <span className={styles.themeBtnLabel}>Slate</span>
          </button>
        </div>
      </div>

      {/* ── Strategy selector ── */}
      {viewMode === 'single' && (
        <div className={styles.section}>
          <div className={styles.sectionLabel}>CSS Strategy</div>
          <div className={styles.strategyList}>
            {(Object.keys(STRATEGY_META) as ThemeStrategy[]).map(strategy => {
              const m = STRATEGY_META[strategy];
              const isActive = activeStrategy === strategy;
              return (
                <button
                  key={strategy}
                  className={`${styles.strategyBtn} ${isActive ? styles.strategyBtnActive : ''}`}
                  onClick={() => setActiveStrategy(strategy)}
                >
                  <div className={styles.strategyDot} style={{ background: STRATEGY_COLORS[strategy] }} />
                  <div className={styles.strategyBtnText}>
                    <div className={styles.strategyBtnName}>{m.label}</div>
                    <div className={styles.strategyBtnApproach}>{m.approach}</div>
                  </div>
                  <span className={styles.strategyPort}>{m.port}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Active strategy metrics card ── */}
      {viewMode === 'single' && (
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Strategy Metrics</div>
          <div className={styles.metricsCard} style={{ borderColor: `${color}33` }}>

            {/* Header row */}
            <div className={styles.metricsHeader}>
              <div className={styles.metaStratDot} style={{ background: color, boxShadow: `0 0 8px ${color}66` }} />
              <div>
                <div className={styles.metaStratName}>{meta.label}</div>
                <div className={styles.metaStratApproach}>{meta.approach}</div>
              </div>
            </div>

            {/* Hero switch time */}
            <div className={styles.heroMetric}>
              {measuredMs !== undefined ? (
                <>
                  <span className={styles.heroNumber} style={{ color }}>
                    {measuredMs < 1 ? measuredMs.toFixed(2) : measuredMs.toFixed(1)}
                  </span>
                  <span className={styles.heroUnit}>ms</span>
                  <SpeedLabel ms={measuredMs} />
                </>
              ) : (
                <>
                  <span className={styles.heroNumberDim}>—</span>
                  <span className={styles.heroHint}>switch once to measure</span>
                </>
              )}
            </div>

            {/* Speed bar */}
            <div className={styles.speedBarWrap}>
              <span className={styles.speedBarLabel}>0</span>
              <div className={styles.speedBarTrack}>
                <div
                  className={styles.speedBarFill}
                  style={{
                    width: measuredMs !== undefined
                      ? `${Math.min(100, (measuredMs / SPEED_BAR_MAX_MS) * 100)}%`
                      : '0%',
                    background: color,
                    boxShadow: measuredMs !== undefined ? `0 0 6px ${color}88` : 'none',
                  }}
                />
              </div>
              <span className={styles.speedBarLabel}>{SPEED_BAR_MAX_MS}ms</span>
            </div>

            {/* Stat pills row */}
            <div className={styles.statPills}>
              <div className={styles.statPill}>
                <span className={styles.statPillValue}>~{meta.bundleSizeKb} KB</span>
                <span className={styles.statPillLabel}>Bundle</span>
              </div>
              <div className={styles.statPillDivider} />
              <div className={styles.statPill}>
                {/* DX stars with tooltip showing full dxNotes */}
                <div className={styles.tooltipWrap} data-tooltip={meta.dxNotes}>
                  <DxStars rating={meta.dxRating} size="md" />
                </div>
                <span className={styles.statPillLabel}>Dev XP</span>
              </div>
              <div className={styles.statPillDivider} />
              <div className={styles.statPill}>
                <span className={styles.statPillValue} style={{ color }}>:{meta.port}</span>
                <span className={styles.statPillLabel}>Port</span>
              </div>
            </div>

            {/* DX notes */}
            <div className={styles.dxNotes}>{meta.dxNotes}</div>

            {/* Sentinel isolation result */}
            <div className={styles.sentinelRow}>
              <span className={styles.sentinelDot} style={{
                background: sentinelPassed === null ? '#5a5a7a' : sentinelPassed ? '#00ff88' : '#ff6b6b',
                boxShadow: sentinelPassed === true ? '0 0 6px rgba(0,255,136,0.5)' : sentinelPassed === false ? '0 0 6px rgba(255,107,107,0.5)' : 'none',
              }} />
              <span className={styles.sentinelText} style={{
                color: sentinelPassed === null ? '#5a5a7a' : sentinelPassed ? '#00ff88' : '#ff6b6b',
              }}>
                {sentinelPassed === null
                  ? 'Isolation: untested'
                  : sentinelPassed
                    ? 'Isolation: ✓ No leakage'
                    : 'Isolation: ✗ Styles leaked!'
                }
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ── All strategies comparison ── */}
      {viewMode === 'single' && (
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Comparison</div>
          <div className={styles.comparisonTable}>
            {(Object.keys(STRATEGY_META) as ThemeStrategy[]).map(strategy => {
              const m = STRATEGY_META[strategy];
              const c = STRATEGY_COLORS[strategy];
              const isActive = activeStrategy === strategy;
              const t = lastSwitchTimes[strategy];
              const bundlePct = (m.bundleSizeKb / MAX_BUNDLE_KB) * 100;

              return (
                <button
                  key={strategy}
                  className={`${styles.compRow} ${isActive ? styles.compRowActive : ''}`}
                  onClick={() => setActiveStrategy(strategy)}
                  style={isActive ? { borderLeftColor: c } : {}}
                >
                  <div className={styles.compDot} style={{ background: c }} />
                  <div className={styles.compBody}>
                    <div className={styles.compTopRow}>
                      <span className={styles.compName}>{m.label}</span>
                      <span className={styles.compTime} style={{ color: t !== undefined ? c : 'var(--shell-text-muted)' }}>
                        {t !== undefined ? `${t < 1 ? t.toFixed(2) : t.toFixed(1)}ms` : '—'}
                      </span>
                    </div>
                    <div className={styles.compBottomRow}>
                      {/* Bundle bar */}
                      <div className={styles.compBundleTrack}>
                        <div className={styles.compBundleFill} style={{ width: `${bundlePct}%`, background: c }} />
                      </div>
                      <span className={styles.compBundleKb}>{m.bundleSizeKb}KB</span>
                      <DxStars rating={m.dxRating} size="sm" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Footer ── */}
      <div className={styles.panelFooter}>
        <p className={styles.panelFooterText}>
          React 18 + Webpack 5<br />Module Federation POC<br />
          <span style={{ color: '#5a5a7a' }}>Capgemini Engineering</span>
        </p>
      </div>
    </div>
  );
};

export default ControlPanel;
