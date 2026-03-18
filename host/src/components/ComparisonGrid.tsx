import React, { Component, ErrorInfo } from 'react';
import { ThemeStrategy, STRATEGY_META } from '@shared';
import { useThemeContext } from '../context/ThemeContext';
import IsolationWrapper from './IsolationWrapper';
import MetricsBadge from './MetricsBadge';
import styles from '../styles/comparisonGrid.module.css';

// ── Per-cell ErrorBoundary ─────────────────────────────
interface CellErrorBoundaryState { hasError: boolean; }
class CellErrorBoundary extends Component<
  { strategy: ThemeStrategy; children: React.ReactNode },
  CellErrorBoundaryState
> {
  constructor(props: { strategy: ThemeStrategy; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): CellErrorBoundaryState { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(`[ComparisonGrid] Cell "${this.props.strategy}" error:`, error, info);
  }
  render() {
    if (this.state.hasError) {
      const meta = STRATEGY_META[this.props.strategy];
      return (
        <div className={styles.cellOffline}>
          <div className={styles.offlineIcon}>⚡</div>
          <div className={styles.offlineTitle}>MFE Offline</div>
          <div className={styles.offlineHint}>
            pnpm --filter @mfe-poc/{this.props.strategy} dev<br />
            Port :{meta.port}
          </div>
          <button
            style={{ marginTop: '0.5rem', padding: '0.35rem 0.75rem', borderRadius: 5, border: '1px solid #333355', background: 'transparent', color: '#8888aa', fontSize: '0.7rem', cursor: 'pointer' }}
            onClick={() => this.setState({ hasError: false })}
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Strategy order for the grid ───────────────────────
const GRID_STRATEGIES: ThemeStrategy[] = [
  'css-vars',
  'css-modules',
  'scss',
  'tailwind',
  'css-swap',
];

// ── ComparisonGrid ────────────────────────────────────
const ComparisonGrid: React.FC = () => {
  const { activeTheme, lastSwitchTimes, sentinelPassed } = useThemeContext();

  return (
    <div className={styles.gridWrapper}>
      {/* ── Header row ── */}
      <div className={styles.gridHeader}>
        <div className={styles.gridHeaderLeft}>
          <span className={styles.gridTitle}>All 5 Strategies — Side by Side</span>
        </div>

        {/* Sentinel status (from single-view testing) */}
        <div className={`${styles.sentinelBanner} ${
          sentinelPassed === null ? styles.sentinelUnknown :
          sentinelPassed ? styles.sentinelPass : styles.sentinelFail
        }`}>
          <span>{sentinelPassed === null ? '◌' : sentinelPassed ? '✓' : '✗'}</span>
          <span>
            Host sentinel:{' '}
            {sentinelPassed === null
              ? 'not yet tested — switch theme in Single view first'
              : sentinelPassed
                ? 'no style leakage detected in single mode'
                : 'style leakage detected in single mode!'
            }
          </span>
        </div>
      </div>

      {/* ── Grid ── */}
      <div className={styles.grid}>
        {GRID_STRATEGIES.map((strategy, idx) => {
          const meta = STRATEGY_META[strategy];
          const isLast = idx === GRID_STRATEGIES.length - 1;

          return (
            <div
              key={strategy}
              className={`${styles.cell} ${isLast ? styles.cellLast : ''}`}
            >
              {/* Badge strip */}
              <MetricsBadge
                strategy={strategy}
                switchTimeMs={lastSwitchTimes[strategy]}
                isolationMode="iframe"
              />

              {/* MFE iframe */}
              <div className={styles.cellFrame}>
                <CellErrorBoundary strategy={strategy}>
                  <IsolationWrapper
                    url={`http://localhost:${meta.port}`}
                    theme={activeTheme}
                  />
                </CellErrorBoundary>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ComparisonGrid;
