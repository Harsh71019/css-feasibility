import React from 'react';
import { ThemeStrategy, STRATEGY_META } from '@shared';

interface MetricsBadgeProps {
  strategy: ThemeStrategy;
  switchTimeMs?: number;
  /** iframe = always isolated; single view = result of sentinel test */
  isolationMode: 'iframe' | 'direct';
  sentinelPassed?: boolean | null;
}

const STRATEGY_COLORS: Record<ThemeStrategy, string> = {
  'css-swap':    '#ff6b6b',
  'scss':        '#f7b731',
  'css-vars':    '#26de81',
  'css-modules': '#45aaf2',
  'tailwind':    '#38bdf8',
};

const MetricsBadge: React.FC<MetricsBadgeProps> = ({
  strategy,
  switchTimeMs,
  isolationMode,
  sentinelPassed,
}) => {
  const meta  = STRATEGY_META[strategy];
  const color = STRATEGY_COLORS[strategy];

  const isIsolated = isolationMode === 'iframe' || sentinelPassed === true;
  const isolationKnown = isolationMode === 'iframe' || sentinelPassed !== null;

  const timeLabel = switchTimeMs !== undefined
    ? `${switchTimeMs < 1 ? switchTimeMs.toFixed(2) : switchTimeMs.toFixed(1)}ms`
    : '—';

  const timeColor = switchTimeMs === undefined
    ? '#5a5a7a'
    : switchTimeMs < 10 ? '#00ff88' : switchTimeMs < 80 ? '#f7b731' : '#ff6b6b';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.35rem 0.625rem',
      background: 'rgba(13,13,20,0.85)',
      borderBottom: '1px solid rgba(30,30,48,0.9)',
      backdropFilter: 'blur(4px)',
      flexShrink: 0,
    }}>
      {/* Strategy dot + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flex: 1, minWidth: 0 }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: color, flexShrink: 0, boxShadow: `0 0 5px ${color}88` }} />
        <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#c8c8e0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {meta.label}
        </span>
        <span style={{ fontSize: '0.62rem', color: '#5a5a7a', whiteSpace: 'nowrap' }}>
          {meta.approach}
        </span>
      </div>

      {/* Switch time chip */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.25rem',
        padding: '0.15rem 0.4rem',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 4,
        border: '1px solid rgba(255,255,255,0.07)',
        flexShrink: 0,
      }}>
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={timeColor} strokeWidth="2.5">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: timeColor, fontFamily: '"Share Tech Mono", monospace' }}>
          {timeLabel}
        </span>
      </div>

      {/* Bundle size chip */}
      <div style={{
        padding: '0.15rem 0.4rem',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 4,
        border: '1px solid rgba(255,255,255,0.07)',
        flexShrink: 0,
      }}>
        <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#8888aa', fontFamily: '"Share Tech Mono", monospace' }}>
          ~{meta.bundleSizeKb}KB
        </span>
      </div>

      {/* DX stars */}
      <div style={{ display: 'flex', gap: 1, flexShrink: 0 }}>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} style={{ fontSize: '0.65rem', color: i < meta.dxRating ? '#f7b731' : '#2a2a3f' }}>★</span>
        ))}
      </div>

      {/* Isolation badge */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.2rem',
        padding: '0.15rem 0.4rem',
        background: isolationKnown
          ? (isIsolated ? 'rgba(0,255,136,0.08)' : 'rgba(255,107,107,0.08)')
          : 'rgba(255,255,255,0.04)',
        borderRadius: 4,
        border: `1px solid ${isolationKnown ? (isIsolated ? 'rgba(0,255,136,0.2)' : 'rgba(255,107,107,0.2)') : 'rgba(255,255,255,0.07)'}`,
        flexShrink: 0,
      }}>
        <span style={{ fontSize: '0.65rem' }}>{isolationKnown ? (isIsolated ? '✓' : '✗') : '?'}</span>
        <span style={{
          fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
          color: isolationKnown ? (isIsolated ? '#00ff88' : '#ff6b6b') : '#5a5a7a',
        }}>
          {isolationMode === 'iframe' ? 'iframe' : (isolationKnown ? (isIsolated ? 'clean' : 'leak!') : 'untested')}
        </span>
      </div>
    </div>
  );
};

export default MetricsBadge;
