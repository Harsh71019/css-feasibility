import { useState, useEffect, useCallback, useRef } from 'react';
import { ThemeName, getCurrentTheme, onThemeChange } from '@shared';

const LINK_ID = 'mfe-swap-theme-link';
const BASE_URL = 'http://localhost:3001/themes';
const SIMULATED_LATENCY_MS = 150;

interface SwapState {
  theme: ThemeName;
  isLoading: boolean;
  lastSwitchMs: number | null;
}

export function useThemeSwap(): SwapState {
  const [state, setState] = useState<SwapState>({
    theme: getCurrentTheme(),
    isLoading: false,
    lastSwitchMs: null,
  });

  // Track current theme in ref to avoid stale closures in the event handler
  const themeRef = useRef<ThemeName>(getCurrentTheme());

  const swapTheme = useCallback(async (newTheme: ThemeName) => {
    if (newTheme === themeRef.current && document.getElementById(LINK_ID)) return;

    themeRef.current = newTheme;
    const start = performance.now();

    setState(prev => ({ ...prev, isLoading: true, theme: newTheme }));

    // Remove existing stylesheet
    const existing = document.getElementById(LINK_ID);
    if (existing) existing.remove();

    // Simulate CDN latency (this is the key tradeoff vs other strategies)
    await new Promise<void>(resolve => setTimeout(resolve, SIMULATED_LATENCY_MS));

    // Inject new stylesheet
    const link = document.createElement('link');
    link.id = LINK_ID;
    link.rel = 'stylesheet';
    link.href = `${BASE_URL}/theme-${newTheme === 'cyberpunk' ? 'a' : 'b'}.css?t=${Date.now()}`;

    await new Promise<void>((resolve, reject) => {
      link.onload = () => resolve();
      link.onerror = () => reject(new Error(`Failed to load theme: ${link.href}`));
      document.head.appendChild(link);
    });

    const elapsed = performance.now() - start;
    setState({ theme: newTheme, isLoading: false, lastSwitchMs: elapsed });
  }, []);

  // Mount: load initial theme
  useEffect(() => {
    swapTheme(getCurrentTheme());

    const unsubscribe = onThemeChange(swapTheme);
    return () => {
      unsubscribe();
      // Clean up our injected stylesheet on unmount
      document.getElementById(LINK_ID)?.remove();
    };
  }, [swapTheme]);

  return state;
}
