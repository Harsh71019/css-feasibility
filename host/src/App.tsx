import React, { useEffect } from 'react';
import { ThemeProvider, useThemeContext } from './context/ThemeContext';
import { dispatchThemeChange, STRATEGY_META, ThemeStrategy } from '@shared';
import Shell from './layout/Shell';

function logStrategyTable() {
  console.group('%c MFE Theming Lab — CSS Strategy Comparison ', 'background:#7c6fff;color:#fff;font-weight:700;border-radius:4px;padding:2px 6px');

  // console.table for a clean formatted grid
  const tableData = (Object.keys(STRATEGY_META) as ThemeStrategy[]).map(key => {
    const m = STRATEGY_META[key];
    return {
      'Strategy':  m.label,
      'Approach':  m.approach,
      'Bundle':    `~${m.bundleSizeKb} KB`,
      'DX Rating': '★'.repeat(m.dxRating) + '☆'.repeat(5 - m.dxRating),
      'Port':      `:${m.port}`,
    };
  });
  console.table(tableData);

  console.log('%cReact 18  +  Webpack 5 Module Federation  |  Capgemini Engineering', 'color:#5a5a7a;font-size:11px');
  console.groupEnd();
}

const AppInner: React.FC = () => {
  const { activeTheme } = useThemeContext();

  useEffect(() => {
    // Broadcast initial theme so any MFEs that mounted before context have it
    dispatchThemeChange(activeTheme);
    logStrategyTable();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Shell />;
};

const App: React.FC = () => (
  <ThemeProvider>
    <AppInner />
  </ThemeProvider>
);

export default App;
