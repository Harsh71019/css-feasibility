import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from 'react';
import {
  ThemeName,
  ThemeStrategy,
  ViewMode,
  ThemeState,
  dispatchThemeChange,
} from '@shared';

interface ThemeContextValue extends ThemeState {
  setActiveTheme: (theme: ThemeName) => void;
  setActiveStrategy: (strategy: ThemeStrategy) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleTheme: () => void;
  lastSwitchTimes: Partial<Record<ThemeStrategy, number>>;
  sentinelPassed: boolean | null;
  setSentinelPassed: (passed: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ThemeState>({
    activeTheme: 'cyberpunk',
    activeStrategy: 'css-vars',
    viewMode: 'single',
  });

  const [lastSwitchTimes, setLastSwitchTimes] = useState<Partial<Record<ThemeStrategy, number>>>({});
  const [sentinelPassed, setSentinelPassed] = useState<boolean | null>(null);

  const themeRef = useRef<ThemeName>('cyberpunk');
  const strategyRef = useRef<ThemeStrategy>('css-vars');

  const setActiveTheme = useCallback((theme: ThemeName) => {
    const start = performance.now();
    console.log(`[ThemeContext] setActiveTheme called: "${theme}", strategy="${strategyRef.current}", start=${start.toFixed(3)}`);
    themeRef.current = theme;
    setState(prev => ({ ...prev, activeTheme: theme }));
    dispatchThemeChange(theme);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const delta = performance.now() - start;
        console.log(`[ThemeContext] double-rAF fired: delta=${delta.toFixed(3)}ms, storing for strategy="${strategyRef.current}"`);
        setLastSwitchTimes(prev => {
          const next = { ...prev, [strategyRef.current]: delta };
          console.log('[ThemeContext] lastSwitchTimes updated:', next);
          return next;
        });
      });
    });
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeName = themeRef.current === 'cyberpunk' ? 'corporate' : 'cyberpunk';
    setActiveTheme(next);
  }, [setActiveTheme]);

  const setActiveStrategy = useCallback((strategy: ThemeStrategy) => {
    strategyRef.current = strategy;
    setState(prev => ({ ...prev, activeStrategy: strategy }));
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setState(prev => ({ ...prev, viewMode: mode }));
  }, []);

  return (
    <ThemeContext.Provider value={{
      ...state,
      setActiveTheme,
      setActiveStrategy,
      setViewMode,
      toggleTheme,
      lastSwitchTimes,
      sentinelPassed,
      setSentinelPassed,
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider');
  return ctx;
};
