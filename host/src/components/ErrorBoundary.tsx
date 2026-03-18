import React from 'react';
import { STRATEGY_META, ThemeStrategy } from '@shared';

interface Props {
  strategy: ThemeStrategy;
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    const meta = STRATEGY_META[this.props.strategy];

    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        minHeight: 260,
        gap: '1rem',
        padding: '2rem',
        background: '#0f0f18',
        border: '1px solid #2a2a40',
        borderRadius: 8,
        textAlign: 'center',
        fontFamily: 'system-ui, sans-serif',
      }}>
        <div style={{ fontSize: '2rem' }}>🔌</div>
        <div style={{ color: '#f0f0f0', fontWeight: 600, fontSize: '1rem' }}>
          {meta.label} is offline
        </div>
        <div style={{ color: '#8888aa', fontSize: '0.8rem', maxWidth: 260 }}>
          Start the MFE with:
        </div>
        <code style={{
          background: '#1a1a2e',
          color: '#00ffff',
          padding: '0.4rem 0.8rem',
          borderRadius: 4,
          fontSize: '0.75rem',
          border: '1px solid #333355',
        }}>
          pnpm --filter @mfe-poc/mfe-{this.props.strategy} dev
        </code>
        <div style={{ color: '#8888aa', fontSize: '0.75rem' }}>
          Expected at localhost:{meta.port}
        </div>
        <button
          onClick={this.handleRetry}
          style={{
            marginTop: '0.5rem',
            padding: '0.4rem 1rem',
            background: 'transparent',
            border: '1px solid #ff00ff',
            borderRadius: 4,
            color: '#ff00ff',
            fontSize: '0.75rem',
            cursor: 'pointer',
            fontFamily: '"Share Tech Mono", monospace',
            letterSpacing: '0.05em',
          }}
        >
          RETRY
        </button>
      </div>
    );
  }
}
