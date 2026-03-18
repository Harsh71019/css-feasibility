import { useState, useEffect } from 'react';
import { ThemeName, getCurrentTheme, onThemeChange } from '@shared';

export function useThemeListener(): ThemeName {
  const [theme, setTheme] = useState<ThemeName>(getCurrentTheme);
  useEffect(() => { return onThemeChange(setTheme); }, []);
  return theme;
}
