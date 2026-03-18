import React, { useRef, useEffect } from 'react';
import { ThemeName } from '@shared';

interface IsolationWrapperProps {
  /** Full URL of the standalone MFE app (e.g. http://localhost:3001) */
  url: string;
  /** Current theme — sent to iframe via postMessage on change */
  theme: ThemeName;
}

/**
 * Renders an MFE in a sandboxed <iframe>.
 * Isolation strategy: iframe (nuclear option — zero style leakage possible).
 * Theme sync: postMessage({ type: 'mfe-poc-theme', theme }) on every theme change.
 */
const IsolationWrapper: React.FC<IsolationWrapperProps> = ({ url, theme }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const loadedRef = useRef(false);
  const pendingThemeRef = useRef<ThemeName>(theme);

  const sendTheme = (t: ThemeName) => {
    const iframe = iframeRef.current;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage({ type: 'mfe-poc-theme', theme: t }, '*');
    }
  };

  // On iframe load: mark loaded, flush any pending theme
  const handleLoad = () => {
    loadedRef.current = true;
    // Brief delay to let MFE bootstrap before receiving postMessage
    setTimeout(() => sendTheme(pendingThemeRef.current), 80);
  };

  // When theme changes, send to iframe (or queue if not loaded yet)
  useEffect(() => {
    pendingThemeRef.current = theme;
    if (loadedRef.current) {
      sendTheme(theme);
    }
  }, [theme]);

  return (
    <iframe
      ref={iframeRef}
      src={url}
      onLoad={handleLoad}
      title={url}
      style={{
        width: '100%',
        height: '100%',
        border: 'none',
        display: 'block',
      }}
      // allow-same-origin needed for postMessage; allow-scripts for the MFE to run
      sandbox="allow-scripts allow-same-origin allow-forms"
    />
  );
};

export default IsolationWrapper;
