export type ThemeName = 'cyberpunk' | 'corporate';

export type ThemeStrategy = 'css-swap' | 'scss' | 'css-vars' | 'css-modules' | 'tailwind';

export type ViewMode = 'grid' | 'single';

export interface ThemeChangeEvent {
  theme: ThemeName;
}

export interface ThemeState {
  activeTheme: ThemeName;
  activeStrategy: ThemeStrategy;
  viewMode: ViewMode;
}

export interface StrategyMetrics {
  strategy: ThemeStrategy;
  label: string;
  switchTimeMs: number | null;
  bundleSizeKb: number;
  isIsolated: boolean;
  dxRating: 1 | 2 | 3 | 4 | 5;
  dxNotes: string;
  approach: string;
}

export const THEME_CHANGE_EVENT = 'mfe-theme-change' as const;

export const STRATEGY_META: Record<ThemeStrategy, {
  label: string;
  port: number;
  mfName: string;
  approach: string;
  dxRating: 1 | 2 | 3 | 4 | 5;
  dxNotes: string;
  bundleSizeKb: number;
}> = {
  'css-swap': {
    label: 'CSS File Swap',
    port: 3001,
    mfName: 'mfeCssSwap',
    approach: 'Runtime Swap',
    dxRating: 2,
    dxNotes: 'Simple concept but managing multiple full CSS files is error-prone. No single source of truth for design tokens. Network-dependent switching adds latency.',
    bundleSizeKb: 28,
  },
  'scss': {
    label: 'SCSS Variants',
    port: 3002,
    mfName: 'mfeScss',
    approach: 'Compile-time',
    dxRating: 3,
    dxNotes: 'Good DX with variables/mixins. Requires rebuild for new themes. Wrapper class approach works but increases bundle with both themes always loaded.',
    bundleSizeKb: 35,
  },
  'css-vars': {
    label: 'CSS Variables',
    port: 3003,
    mfName: 'mfeCssVars',
    approach: 'CSS Custom Props',
    dxRating: 5,
    dxNotes: 'Best DX. Single stylesheet, instant switching via attribute toggle. Design tokens map directly to CSS variables. No JS runtime overhead.',
    bundleSizeKb: 18,
  },
  'css-modules': {
    label: 'CSS Modules',
    port: 3004,
    mfName: 'mfeCssModules',
    approach: 'Scoped Modules',
    dxRating: 4,
    dxNotes: 'Excellent isolation out of the box. Theme switching via CSS variables on root works well. Slightly more boilerplate than plain CSS vars.',
    bundleSizeKb: 20,
  },
  'tailwind': {
    label: 'Tailwind CSS',
    port: 3005,
    mfName: 'mfeTailwind',
    approach: 'Utility-first JIT',
    dxRating: 4,
    dxNotes: 'Fastest DX for markup — no CSS to write. Dark mode via class toggle. Risk: global utility classes leak across MFE boundaries without scoping. Requires PostCSS pipeline.',
    bundleSizeKb: 22,
  },
};
