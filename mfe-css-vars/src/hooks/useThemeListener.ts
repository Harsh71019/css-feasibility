import { useState, useEffect } from 'react';
import { ThemeName, getCurrentTheme, onThemeChange } from '@shared';

export function useThemeListener(): ThemeName {
  const [theme, setTheme] = useState<ThemeName>(getCurrentTheme);

  useEffect(() => {
    const unsubscribe = onThemeChange(setTheme);
    return unsubscribe;
  }, []);

  return theme;
}
