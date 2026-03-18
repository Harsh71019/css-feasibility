import { ThemeName, ThemeChangeEvent, THEME_CHANGE_EVENT } from '../types/theme.types';

/**
 * Dispatch a theme change event that all MFEs listen for.
 * Also writes to window.__THEME_STATE__ so late-mounting MFEs can read it.
 */
export function dispatchThemeChange(theme: ThemeName): void {
  const detail: ThemeChangeEvent = { theme };

  // Store for late-mounting MFEs
  (window as any).__THEME_STATE__ = { theme };

  // Broadcast to all listeners
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail }));
}

/**
 * Subscribe to theme change events. Returns an unsubscribe function.
 * Immediately calls the callback with the current theme if one exists.
 */
export function onThemeChange(callback: (theme: ThemeName) => void): () => void {
  // Read current state for late-mounting MFEs
  const currentState = (window as any).__THEME_STATE__;
  if (currentState?.theme) {
    callback(currentState.theme);
  }

  const handler = (e: Event) => {
    const customEvent = e as CustomEvent<ThemeChangeEvent>;
    callback(customEvent.detail.theme);
  };

  window.addEventListener(THEME_CHANGE_EVENT, handler);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, handler);
}

/**
 * Get the current theme. Useful for initial render.
 */
export function getCurrentTheme(): ThemeName {
  return (window as any).__THEME_STATE__?.theme ?? 'cyberpunk';
}

/**
 * Enable receiving theme changes via postMessage from a parent frame.
 * Call this in bootstrap.tsx of each MFE so it works in the ComparisonGrid iframe view.
 */
export function enableIframeThemeSync(): void {
  window.addEventListener('message', (e: MessageEvent) => {
    if (e.data?.type === 'mfe-poc-theme' && typeof e.data.theme === 'string') {
      dispatchThemeChange(e.data.theme as ThemeName);
    }
  });
}
