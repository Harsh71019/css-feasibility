# MFE Theming POC — Phased Implementation Plan

> **How to use this document with Claude Code:**
> Feed each phase as a separate prompt. Complete one phase fully (all checkpoints green) before moving to the next. Each phase is self-contained with its own acceptance criteria, so Claude Code can verify its work before you proceed.
>
> Copy the phase header + everything under it up to the next `---` separator. Prefix it with: _"Continue building the MFE Theming POC. Here is the next phase:"_

---

## Phase 0: Monorepo Scaffold & Build Infrastructure

**Goal:** A fully wired pnpm monorepo where every package installs, compiles TypeScript, and each Webpack dev server starts on its assigned port — serving a blank "Hello from [app-name]" page. No UI, no theming, no Module Federation remotes yet. Just the skeleton.

**What to build:**

### 0.1 Root Configuration

Create the project root `mfe-theming-poc/` with:

**`pnpm-workspace.yaml`:**
```yaml
packages:
  - 'host'
  - 'mfe-css-swap'
  - 'mfe-scss'
  - 'mfe-css-vars'
  - 'mfe-css-modules'
  - 'shared'
```

**`package.json`** (root):
- `private: true`
- Scripts:
  - `"dev"`: uses `concurrently` to start all 5 dev servers in parallel
  - `"build"`: `pnpm -r build`
  - `"clean"`: `pnpm -r exec rm -rf dist node_modules`
- devDependencies: `concurrently`, `typescript`

**`tsconfig.base.json`** (root — all packages extend this):
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "baseUrl": ".",
    "paths": {
      "@shared/*": ["shared/*"]
    }
  }
}
```

### 0.2 Shared Package (`shared/`)

Create `shared/package.json`:
```json
{
  "name": "@mfe-poc/shared",
  "version": "1.0.0",
  "private": true,
  "main": "index.ts"
}
```

Create placeholder files (will be filled in Phase 1):
- `shared/tokens/theme-a.tokens.json` — empty `{}`
- `shared/tokens/theme-b.tokens.json` — empty `{}`
- `shared/types/theme.types.ts` — export placeholder types:
  ```ts
  export type ThemeName = 'cyberpunk' | 'corporate';
  export type ThemeStrategy = 'css-swap' | 'scss' | 'css-vars' | 'css-modules';
  export type ViewMode = 'grid' | 'single';

  export interface ThemeChangeEvent {
    theme: ThemeName;
  }

  // Custom event name constant
  export const THEME_CHANGE_EVENT = 'mfe-theme-change';
  ```
- `shared/index.ts` — re-exports everything from `types/` and `tokens/`

### 0.3 Webpack Config Template (Reuse Across All Apps)

Each of the 5 apps (`host`, `mfe-css-swap`, `mfe-scss`, `mfe-css-vars`, `mfe-css-modules`) needs:

**`package.json`** per app:
- Dependencies: `react`, `react-dom`
- DevDependencies: `webpack`, `webpack-cli`, `webpack-dev-server`, `html-webpack-plugin`, `ts-loader`, `css-loader`, `style-loader`, `mini-css-extract-plugin`
- Additional per-app: `mfe-scss` also needs `sass` and `sass-loader`
- Scripts: `"dev": "webpack serve --mode development"`, `"build": "webpack --mode production"`

**`tsconfig.json`** per app:
```json
{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "references": [{ "path": "../shared" }]
}
```

**`webpack.config.ts`** per app — use this template and customize per app:

```ts
import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { container } from 'webpack';
const { ModuleFederationPlugin } = container;

// CUSTOMIZE THESE PER APP:
const APP_NAME = 'host';         // or 'mfeCssSwap', 'mfeScss', 'mfeCssVars', 'mfeCssModules'
const PORT = 3000;                // 3001, 3002, 3003, 3004
const IS_HOST = true;             // false for MFEs

const config = {
  entry: './src/index.tsx',
  mode: 'development' as const,
  devServer: {
    port: PORT,
    hot: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
    historyApiFallback: true,
  },
  output: {
    publicPath: `http://localhost:${PORT}/`,
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.jsx', '.css', '.scss'],
    alias: {
      '@shared': path.resolve(__dirname, '../shared'),
    },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
        // NOTE: For CSS Modules, add { modules: true } to css-loader options
        // This will be refined per-app in later phases
      },
      // SCSS rule — only needed for mfe-scss, add in Phase 4
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: APP_NAME,
      filename: 'remoteEntry.js',
      // remotes: {} — Host will add these in Phase 3
      // exposes: {} — MFEs will add these in Phase 2+
      shared: {
        react: { singleton: true, requiredVersion: '^18.0.0', eager: IS_HOST },
        'react-dom': { singleton: true, requiredVersion: '^18.0.0', eager: IS_HOST },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
};

export default config;
```

### 0.4 Minimal App Entry Points

Each app gets these files:

**`public/index.html`:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MFE Theming POC — [App Name]</title>
</head>
<body>
  <div id="root"></div>
</body>
</html>
```

**`src/index.tsx`** (bootstrap pattern for Module Federation async loading):
```tsx
import('./bootstrap');
```

**`src/bootstrap.tsx`:**
```tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
```

**`src/App.tsx`:**
```tsx
import React from 'react';

const App: React.FC = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>✅ [App Name] is running</h1>
      <p>Port: [PORT] | Module Federation: Active</p>
    </div>
  );
};

export default App;
```

Replace `[App Name]` and `[PORT]` with actual values per app.

### 0.5 Port Assignments

| App | Package Name | MF Name | Port |
|---|---|---|---|
| Host Shell | `@mfe-poc/host` | `host` | 3000 |
| CSS File Swap | `@mfe-poc/mfe-css-swap` | `mfeCssSwap` | 3001 |
| SCSS Variants | `@mfe-poc/mfe-scss` | `mfeScss` | 3002 |
| CSS Variables | `@mfe-poc/mfe-css-vars` | `mfeCssVars` | 3003 |
| CSS Modules | `@mfe-poc/mfe-css-modules` | `mfeCssModules` | 3004 |

### Phase 0 Checkpoints

Run these and confirm all pass before moving on:

```bash
# From project root:
pnpm install                    # ✅ No errors, no peer dep warnings
pnpm -r exec -- tsc --noEmit   # ✅ TypeScript compiles across all packages
pnpm dev                        # ✅ All 5 servers start
# Visit each URL:
# http://localhost:3000  →  "✅ Host Shell is running"
# http://localhost:3001  →  "✅ CSS File Swap is running"
# http://localhost:3002  →  "✅ SCSS Variants is running"
# http://localhost:3003  →  "✅ CSS Variables is running"
# http://localhost:3004  →  "✅ CSS Modules is running"
```

**Do NOT proceed to Phase 1 until all 5 dev servers are running cleanly.**

---

## Phase 1: Shared Design Tokens + Types + Theme Event System

**Goal:** The shared package is fully fleshed out with complete design tokens for both themes, all TypeScript types, and a reusable event-based theme communication utility. No visual UI yet — this is the data layer that every MFE will consume.

### 1.1 Design Token Files

**`shared/tokens/theme-a.tokens.json`** — Cyberpunk Neon:
```json
{
  "name": "Cyberpunk Neon",
  "id": "cyberpunk",
  "colors": {
    "bg": "#0a0a0f",
    "bgAlt": "#12121a",
    "surface": "#1a1a2e",
    "surfaceHover": "#252540",
    "primary": "#ff00ff",
    "primaryHover": "#cc00cc",
    "accent": "#00ffff",
    "accentAlt": "#ff6600",
    "text": "#f0f0f0",
    "textMuted": "#8888aa",
    "textOnPrimary": "#ffffff",
    "border": "#333355",
    "borderFocus": "#ff00ff",
    "error": "#ff4444",
    "success": "#00ff88",
    "inputBg": "#0f0f1a",
    "inputBorder": "#444466",
    "divider": "#333355"
  },
  "typography": {
    "fontHeading": "'Share Tech Mono', 'Fira Code', monospace",
    "fontBody": "'DM Sans', 'Inter', sans-serif",
    "fontSizeXs": "0.75rem",
    "fontSizeSm": "0.875rem",
    "fontSizeMd": "1rem",
    "fontSizeLg": "1.25rem",
    "fontSizeXl": "1.5rem",
    "fontSize2xl": "2rem",
    "fontSize3xl": "2.5rem",
    "fontWeightNormal": "400",
    "fontWeightMedium": "500",
    "fontWeightBold": "700",
    "letterSpacingWide": "0.08em",
    "lineHeightTight": "1.2",
    "lineHeightNormal": "1.5",
    "textTransformHeading": "uppercase"
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem",
    "3xl": "4rem"
  },
  "borders": {
    "radiusSm": "2px",
    "radiusMd": "4px",
    "radiusLg": "6px",
    "radiusFull": "9999px",
    "widthDefault": "1px",
    "widthThick": "2px"
  },
  "shadows": {
    "card": "0 0 20px rgba(255, 0, 255, 0.15), 0 0 40px rgba(0, 255, 255, 0.05)",
    "cardHover": "0 0 30px rgba(255, 0, 255, 0.3), 0 0 60px rgba(0, 255, 255, 0.1)",
    "input": "0 0 0 1px rgba(255, 0, 255, 0.2)",
    "inputFocus": "0 0 0 2px rgba(255, 0, 255, 0.5), 0 0 20px rgba(255, 0, 255, 0.2)",
    "button": "0 0 15px rgba(255, 0, 255, 0.4), 0 0 30px rgba(0, 255, 255, 0.1)",
    "buttonHover": "0 0 25px rgba(255, 0, 255, 0.6), 0 0 50px rgba(0, 255, 255, 0.2)",
    "glow": "0 0 40px rgba(255, 0, 255, 0.3)"
  },
  "effects": {
    "transitionFast": "150ms ease",
    "transitionDefault": "250ms ease",
    "transitionSlow": "400ms ease",
    "buttonGradient": "linear-gradient(135deg, #ff00ff 0%, #00ffff 100%)",
    "heroBgGradient": "linear-gradient(135deg, #0a0a0f 0%, #1a0030 50%, #001a2e 100%)"
  }
}
```

**`shared/tokens/theme-b.tokens.json`** — Corporate Slate:
```json
{
  "name": "Corporate Slate",
  "id": "corporate",
  "colors": {
    "bg": "#f7fafc",
    "bgAlt": "#ffffff",
    "surface": "#ffffff",
    "surfaceHover": "#edf2f7",
    "primary": "#1a365d",
    "primaryHover": "#2a4a7f",
    "accent": "#319795",
    "accentAlt": "#2b6cb0",
    "text": "#2d3748",
    "textMuted": "#718096",
    "textOnPrimary": "#ffffff",
    "border": "#e2e8f0",
    "borderFocus": "#3182ce",
    "error": "#e53e3e",
    "success": "#38a169",
    "inputBg": "#ffffff",
    "inputBorder": "#cbd5e0",
    "divider": "#e2e8f0"
  },
  "typography": {
    "fontHeading": "'DM Serif Display', 'Playfair Display', Georgia, serif",
    "fontBody": "'Source Sans Pro', 'Inter', system-ui, sans-serif",
    "fontSizeXs": "0.75rem",
    "fontSizeSm": "0.875rem",
    "fontSizeMd": "1rem",
    "fontSizeLg": "1.125rem",
    "fontSizeXl": "1.375rem",
    "fontSize2xl": "1.75rem",
    "fontSize3xl": "2.25rem",
    "fontWeightNormal": "400",
    "fontWeightMedium": "500",
    "fontWeightBold": "700",
    "letterSpacingWide": "0.02em",
    "lineHeightTight": "1.3",
    "lineHeightNormal": "1.6",
    "textTransformHeading": "none"
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem",
    "3xl": "4rem"
  },
  "borders": {
    "radiusSm": "4px",
    "radiusMd": "8px",
    "radiusLg": "12px",
    "radiusFull": "9999px",
    "widthDefault": "1px",
    "widthThick": "2px"
  },
  "shadows": {
    "card": "0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.04)",
    "cardHover": "0 4px 12px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.06)",
    "input": "0 1px 2px rgba(0, 0, 0, 0.05)",
    "inputFocus": "0 0 0 3px rgba(49, 130, 206, 0.15)",
    "button": "0 1px 3px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.05)",
    "buttonHover": "0 4px 8px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.06)",
    "glow": "none"
  },
  "effects": {
    "transitionFast": "120ms ease",
    "transitionDefault": "200ms ease",
    "transitionSlow": "350ms ease",
    "buttonGradient": "none",
    "heroBgGradient": "linear-gradient(135deg, #ebf4ff 0%, #e6fffa 50%, #f7fafc 100%)"
  }
}
```

### 1.2 Type Definitions

**`shared/types/theme.types.ts`** — upgrade the placeholder:
```ts
export type ThemeName = 'cyberpunk' | 'corporate';

export type ThemeStrategy = 'css-swap' | 'scss' | 'css-vars' | 'css-modules';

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
}> = {
  'css-swap': {
    label: 'CSS File Swap',
    port: 3001,
    mfName: 'mfeCssSwap',
    approach: 'Runtime Swap',
    dxRating: 2,
    dxNotes: 'Simple concept but managing multiple full CSS files is error-prone. No single source of truth for design tokens. Network-dependent switching adds latency.',
  },
  'scss': {
    label: 'SCSS Variants',
    port: 3002,
    mfName: 'mfeScss',
    approach: 'Compile-time',
    dxRating: 3,
    dxNotes: 'Good DX with variables/mixins. Requires rebuild for new themes. Wrapper class approach works but increases bundle with both themes always loaded.',
  },
  'css-vars': {
    label: 'CSS Variables',
    port: 3003,
    mfName: 'mfeCssVars',
    approach: 'CSS Custom Props',
    dxRating: 5,
    dxNotes: 'Best DX. Single stylesheet, instant switching via attribute toggle. Design tokens map directly to CSS variables. No JS runtime overhead.',
  },
  'css-modules': {
    label: 'CSS Modules',
    port: 3004,
    mfName: 'mfeCssModules',
    approach: 'Scoped Modules',
    dxRating: 4,
    dxNotes: 'Excellent isolation out of the box. Theme switching via CSS variables on root works well. Slightly more boilerplate than plain CSS vars.',
  },
};
```

### 1.3 Theme Event Utility

**`shared/utils/themeEvents.ts`:**
```ts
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
```

### 1.4 Token-to-CSS Generator (Optional but Recommended)

**`shared/tokens/generateCssVars.ts`:**

A small Node script that reads the JSON token files and outputs:
- A `tokens-cyberpunk.css` with all tokens as `--token-name: value;` under `[data-theme="cyberpunk"]`
- A `tokens-corporate.css` with all tokens under `[data-theme="corporate"]`
- A combined `tokens.css` with both selectors

This script should be runnable via `pnpm --filter @mfe-poc/shared generate-tokens`. MFEs that use CSS variables can import the generated file directly.

Flatten nested JSON keys with hyphens: `colors.bg` → `--color-bg`, `typography.fontHeading` → `--font-heading`, `shadows.card` → `--shadow-card`, etc.

### 1.5 Update `shared/index.ts`

```ts
export * from './types/theme.types';
export * from './utils/themeEvents';
```

### Phase 1 Checkpoints

```bash
pnpm install                    # ✅ Still clean
pnpm -r exec -- tsc --noEmit   # ✅ All type definitions compile
# Verify in any app:
# import { ThemeName, STRATEGY_META, onThemeChange } from '@shared'
# ↑ This should resolve and type-check correctly
```

**Do NOT proceed until the shared package compiles and is importable from any app.**

---

## Phase 2: First MFE — CSS Variables Login Page (mfe-css-vars)

**Goal:** A fully styled, theme-switchable Login Page running standalone at `localhost:3003`. Both Cyberpunk and Corporate themes must render with dramatically different visual design. This becomes the reference implementation that other MFEs are modeled after.

### 2.1 Folder Structure for `mfe-css-vars/`

```
mfe-css-vars/
├── webpack.config.ts           # Update: expose ./LoginPage
├── src/
│   ├── index.tsx               # Bootstrap (exists from Phase 0)
│   ├── bootstrap.tsx           # Render App (exists from Phase 0)
│   ├── App.tsx                 # Wraps LoginPage with local theme toggle (for standalone dev)
│   ├── LoginPage.tsx           # The exposed component — full login page UI
│   ├── components/
│   │   ├── LoginForm.tsx       # Left column — form elements
│   │   ├── HeroPanel.tsx       # Right column — visual/illustration panel
│   │   ├── InputField.tsx      # Reusable input with label, icon, and focus states
│   │   ├── SocialButtons.tsx   # Google + GitHub login buttons
│   │   └── Divider.tsx         # "or continue with" divider
│   ├── hooks/
│   │   └── useThemeListener.ts # Listens to theme-change events, manages data-theme attr
│   └── styles/
│       ├── tokens.css          # Generated or hand-written — both theme token sets
│       └── login.module.css    # All component styles using var() references
```

### 2.2 Webpack Config Update

Add `exposes` to the Module Federation plugin:
```ts
exposes: {
  './LoginPage': './src/LoginPage',
},
```

Add CSS Module support in the CSS rule:
```ts
{
  test: /\.module\.css$/,
  use: [
    'style-loader',
    {
      loader: 'css-loader',
      options: {
        modules: {
          localIdentName: '[name]__[local]--[hash:base64:5]',
        },
      },
    },
  ],
},
{
  test: /\.css$/,
  exclude: /\.module\.css$/,
  use: ['style-loader', 'css-loader'],
},
```

### 2.3 `tokens.css` — Complete Design Token Stylesheet

This file defines ALL CSS custom properties for both themes. Structure:

```css
/* Default / Cyberpunk theme */
[data-theme="cyberpunk"] {
  /* Colors */
  --color-bg: #0a0a0f;
  --color-bg-alt: #12121a;
  --color-surface: #1a1a2e;
  /* ... all color tokens from theme-a.tokens.json */

  /* Typography */
  --font-heading: 'Share Tech Mono', 'Fira Code', monospace;
  --font-body: 'DM Sans', 'Inter', sans-serif;
  --font-size-xs: 0.75rem;
  /* ... all typography tokens */

  /* Spacing */
  --spacing-xs: 0.25rem;
  /* ... all spacing tokens */

  /* Borders */
  --radius-sm: 2px;
  /* ... */

  /* Shadows */
  --shadow-card: 0 0 20px rgba(255, 0, 255, 0.15), 0 0 40px rgba(0, 255, 255, 0.05);
  /* ... */

  /* Effects */
  --transition-fast: 150ms ease;
  --button-gradient: linear-gradient(135deg, #ff00ff 0%, #00ffff 100%);
  --hero-bg: linear-gradient(135deg, #0a0a0f 0%, #1a0030 50%, #001a2e 100%);
}

[data-theme="corporate"] {
  /* ALL the same variable names, completely different values */
  --color-bg: #f7fafc;
  --color-bg-alt: #ffffff;
  /* ... all tokens from theme-b.tokens.json */
}
```

Every single token from both JSON files must be represented. Use the EXACT same variable names in both theme blocks — this is what makes instant switching work.

### 2.4 Login Page Component Hierarchy

**`LoginPage.tsx`** — the exposed entry point:
```tsx
// This is the component Module Federation exposes
// It receives theme via the event system, NOT via props
// It wraps everything in a data-theme container

const LoginPage: React.FC = () => {
  const theme = useThemeListener(); // returns 'cyberpunk' | 'corporate'

  return (
    <div data-theme={theme} className={styles.loginPage}>
      <div className={styles.formColumn}>
        <LoginForm />
      </div>
      <div className={styles.heroColumn}>
        <HeroPanel theme={theme} />
      </div>
    </div>
  );
};

export default LoginPage;
```

**`useThemeListener.ts`:**
```ts
import { useState, useEffect } from 'react';
import { ThemeName, getCurrentTheme, onThemeChange } from '@shared';

export function useThemeListener(): ThemeName {
  const [theme, setTheme] = useState<ThemeName>(getCurrentTheme());

  useEffect(() => {
    const unsubscribe = onThemeChange(setTheme);
    return unsubscribe;
  }, []);

  return theme;
}
```

### 2.5 Login Form UI Elements

**`LoginForm.tsx`** must contain (in this order):
1. Brand mark or logo area (can be text-based, styled per theme)
2. `<h1>` heading — "Welcome Back" (cyberpunk could use "ACCESS // GRANTED", corporate uses "Welcome Back")
3. Subheading — one-liner tagline
4. Email `<InputField>` with mail icon (SVG inline), label "Email address", placeholder
5. Password `<InputField>` with lock icon, label "Password", type toggle button (eye icon)
6. Row: "Remember me" checkbox (left) + "Forgot password?" link (right)
7. Sign In button — full width, primary styling
8. `<Divider>` — horizontal line with centered "or continue with" text
9. `<SocialButtons>` — Google and GitHub side-by-side (just styled, non-functional)
10. Footer text: "Don't have an account? **Sign up**"

All elements must use `var()` references from `tokens.css`. Zero hardcoded colors or sizes.

### 2.6 Hero Panel

**`HeroPanel.tsx`** — Right column that completely transforms per theme:

**Cyberpunk variant:**
- Near-black background with `--hero-bg` gradient
- Animated neon grid lines (CSS-only using repeating-linear-gradient + animation)
- Large glitch-style heading text (CSS `text-shadow` with offset color layers)
- Floating geometric shapes (CSS-only: rotated squares, circles with neon borders)
- Scanline overlay effect (repeating-linear-gradient with transparency)

**Corporate variant:**
- Light gradient background using `--hero-bg`
- Clean geometric pattern (overlapping circles or angular shapes in muted colors)
- Professional heading with serif font
- Subtle dot-grid or line pattern
- Optional: a shield/checkmark icon suggesting security

Both variants are **CSS-only** — no images, no SVG files. Use CSS gradients, shapes, shadows, and simple animations. This ensures they're fully themeable via the token system.

### 2.7 Styling Requirements (`login.module.css`)

- Two-column layout: CSS Grid (`grid-template-columns: 1fr 1fr`) on desktop, single column on mobile (`@media (max-width: 768px)`)
- Full viewport height (`min-height: 100vh`)
- Form column: centered content with `max-width: 420px`, generous padding
- Every color, font, spacing, radius, and shadow value must use `var(--token-name)` — ZERO hardcoded values
- Add `transition` on all themed properties: `color`, `background-color`, `border-color`, `box-shadow` — use `var(--transition-default)`
- Focus states on inputs must be obvious and themed (neon glow for cyberpunk, blue ring for corporate)
- Button hover/active states must be distinct

### 2.8 Google Fonts

Load these fonts in the `index.html` `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Share+Tech+Mono&family=DM+Serif+Display&family=Source+Sans+Pro:wght@400;600;700&display=swap" rel="stylesheet">
```

### 2.9 Standalone Dev Mode

`App.tsx` should include a small floating theme toggle button (bottom-right corner) so you can test theme switching during standalone development at `localhost:3003` without the host app. This toggle calls `dispatchThemeChange()` from `@shared`.

### Phase 2 Checkpoints

```bash
pnpm --filter mfe-css-vars dev  # ✅ Starts on port 3003

# In browser at localhost:3003:
# ✅ Login page renders with full Cyberpunk theme
# ✅ Click the dev toggle → instantly switches to Corporate theme
# ✅ Visual difference is DRAMATIC — not just colors, but typography, shadows, border-radius, hero panel all change
# ✅ All form elements are styled (inputs, button, checkbox, links, social buttons, divider)
# ✅ Hero panel has animated/decorative elements, completely different per theme
# ✅ Responsive: stacks to single column below 768px
# ✅ No hardcoded colors in the CSS module — everything uses var()
# ✅ Smooth transitions when switching themes (0.2-0.3s ease)
# ✅ remoteEntry.js is accessible at http://localhost:3003/remoteEntry.js
```

**This is the most important phase.** If this MFE doesn't look great and switch cleanly, nothing else will. Spend time here.

---

## Phase 3: Host App — Shell, ThemeContext, Control Panel & Single MFE Integration

**Goal:** The Host app at `localhost:3000` renders a polished shell with a control panel, consumes the CSS Variables MFE via Module Federation, and can switch its theme remotely.

### 3.1 Host Webpack — Add Remotes

Update `host/webpack.config.ts` Module Federation plugin:
```ts
remotes: {
  mfeCssSwap: 'mfeCssSwap@http://localhost:3001/remoteEntry.js',
  mfeScss: 'mfeScss@http://localhost:3002/remoteEntry.js',
  mfeCssVars: 'mfeCssVars@http://localhost:3003/remoteEntry.js',
  mfeCssModules: 'mfeCssModules@http://localhost:3004/remoteEntry.js',
},
```

Create type declarations for remote imports:
**`host/src/types/remotes.d.ts`:**
```ts
declare module 'mfeCssSwap/LoginPage' {
  const LoginPage: React.FC;
  export default LoginPage;
}
declare module 'mfeScss/LoginPage' {
  const LoginPage: React.FC;
  export default LoginPage;
}
declare module 'mfeCssVars/LoginPage' {
  const LoginPage: React.FC;
  export default LoginPage;
}
declare module 'mfeCssModules/LoginPage' {
  const LoginPage: React.FC;
  export default LoginPage;
}
```

### 3.2 ThemeContext

**`host/src/context/ThemeContext.tsx`:**

```tsx
import React, { createContext, useContext, useState, useCallback } from 'react';
import { ThemeName, ThemeStrategy, ViewMode, ThemeState } from '@shared';
import { dispatchThemeChange } from '@shared';

interface ThemeContextValue extends ThemeState {
  setActiveTheme: (theme: ThemeName) => void;
  setActiveStrategy: (strategy: ThemeStrategy) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ThemeState>({
    activeTheme: 'cyberpunk',
    activeStrategy: 'css-vars',
    viewMode: 'single',
  });

  const setActiveTheme = useCallback((theme: ThemeName) => {
    setState(prev => ({ ...prev, activeTheme: theme }));
    dispatchThemeChange(theme); // Broadcast to all MFEs
  }, []);

  const toggleTheme = useCallback(() => {
    const next = state.activeTheme === 'cyberpunk' ? 'corporate' : 'cyberpunk';
    setActiveTheme(next);
  }, [state.activeTheme, setActiveTheme]);

  const setActiveStrategy = useCallback((strategy: ThemeStrategy) => {
    setState(prev => ({ ...prev, activeStrategy: strategy }));
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setState(prev => ({ ...prev, viewMode: mode }));
  }, []);

  return (
    <ThemeContext.Provider value={{
      ...state, setActiveTheme, setActiveStrategy, setViewMode, toggleTheme,
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider');
  return ctx;
};
```

### 3.3 Shell Layout

**`host/src/layout/Shell.tsx`:**

Layout:
- **Top bar** (sticky, 60px height): Logo/title on left ("MFE Theming Lab"), view mode toggle on right
- **Sidebar** (fixed left, 280px width, collapsible on mobile): `<ControlPanel />`
- **Main content area**: Renders either `<SingleFocus />` or `<ComparisonGrid />` based on `viewMode`

Style the host shell itself with a neutral design system — it should look professional but not compete visually with the themed MFEs. Use dark gray (#1a1a2a) for the sidebar, white/light gray for the content area.

### 3.4 Control Panel

**`host/src/components/ControlPanel.tsx`:**

Sections in order:

1. **Theme Selector** — large toggle switch with labels:
   - Left: "⚡ Cyberpunk" — styled with magenta accent when active
   - Right: "🏢 Corporate" — styled with navy accent when active
   - Toggle animates smoothly

2. **Strategy Selector** — radio button group or pill tabs:
   - CSS File Swap
   - SCSS Variants
   - CSS Variables ← default selected
   - CSS Modules
   - Only visible in "Single Focus" view mode

3. **View Mode** — segmented control:
   - "Single Focus" — shows one MFE full-width
   - "Grid Compare" — shows all 4 side-by-side

4. **Live Metrics Panel** — shows after at least one theme switch:
   - Switch time: `XX.X ms`
   - Approach type label
   - Isolation status badge

### 3.5 SingleFocus View

**`host/src/components/SingleFocus.tsx`:**

- Reads `activeStrategy` from ThemeContext
- Lazily loads the corresponding MFE using `React.lazy()` and `<Suspense>`:
  ```tsx
  const MFE_MAP: Record<ThemeStrategy, React.LazyExoticComponent<React.FC>> = {
    'css-swap': React.lazy(() => import('mfeCssSwap/LoginPage')),
    'scss': React.lazy(() => import('mfeScss/LoginPage')),
    'css-vars': React.lazy(() => import('mfeCssVars/LoginPage')),
    'css-modules': React.lazy(() => import('mfeCssModules/LoginPage')),
  };
  ```
- Wraps each MFE in an `<ErrorBoundary>` that shows a friendly error if the remote is unavailable ("MFE at port XXXX is not running. Start it with `pnpm --filter [name] dev`")
- The MFE renders full-width in the content area, taking up all available space

### 3.6 Initial Integration — CSS Vars MFE Only

For this phase, only `mfe-css-vars` needs to be running. The other 3 MFEs will show the ErrorBoundary fallback, which is expected. The host should not crash if a remote is unavailable.

Dispatch the initial theme on mount:
```tsx
// In ThemeProvider or App.tsx
useEffect(() => {
  dispatchThemeChange('cyberpunk'); // Set initial state for all MFEs
}, []);
```

### Phase 3 Checkpoints

```bash
# Start host + css-vars MFE:
pnpm --filter host dev & pnpm --filter mfe-css-vars dev

# In browser at localhost:3000:
# ✅ Shell renders with sidebar control panel
# ✅ CSS Variables MFE loads in the main content area
# ✅ Theme toggle switches the MFE between Cyberpunk and Corporate
# ✅ Strategy radio buttons are visible (other 3 show error boundary when clicked)
# ✅ View mode toggle is visible (grid view will work in Phase 6)
# ✅ No console errors about Module Federation when css-vars MFE is running
# ✅ Graceful error handling when other MFEs are offline
```

---

## Phase 4: Second MFE — SCSS Variants (mfe-scss)

**Goal:** Build the SCSS-based MFE with compile-time theme variants. Same Login Page UI, completely different theming mechanism.

### 4.1 SCSS Webpack Setup

Update `mfe-scss/webpack.config.ts`:
- Add `sass` and `sass-loader` to the module rules
- Add SCSS Module support:
  ```ts
  {
    test: /\.module\.scss$/,
    use: [
      'style-loader',
      {
        loader: 'css-loader',
        options: { modules: { localIdentName: '[name]__[local]--[hash:base64:5]' } },
      },
      'sass-loader',
    ],
  },
  ```
- Add `exposes: { './LoginPage': './src/LoginPage' }` to MF plugin

### 4.2 SCSS Architecture

**`_variables-a.scss`** — Cyberpunk token map:
```scss
$theme-a: (
  'color-bg': #0a0a0f,
  'color-surface': #1a1a2e,
  'color-primary': #ff00ff,
  'color-accent': #00ffff,
  'color-text': #f0f0f0,
  'font-heading': ('Share Tech Mono', monospace),
  'font-body': ('DM Sans', sans-serif),
  'radius-md': 4px,
  'shadow-card': (0 0 20px rgba(255, 0, 255, 0.15)),
  // ... all tokens
);
```

**`_variables-b.scss`** — Corporate token map (same keys, different values).

**`_mixins.scss`:**
```scss
@use 'variables-a' as *;
@use 'variables-b' as *;

@mixin themed($property, $token-key) {
  .theme-cyberpunk & {
    #{$property}: map-get($theme-a, $token-key);
  }
  .theme-corporate & {
    #{$property}: map-get($theme-b, $token-key);
  }
}

// Shorthand for common patterns
@mixin themed-color($property, $token-key) {
  @include themed($property, $token-key);
}
```

**`login.module.scss`:**
```scss
@use '../styles/mixins' as *;

.loginPage {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;

  @include themed('background-color', 'color-bg');
  @include themed('color', 'color-text');
  @include themed('font-family', 'font-body');
}

.heading {
  @include themed('font-family', 'font-heading');
  @include themed('color', 'color-text');
  // ...
}

// All other selectors follow the same pattern
```

### 4.3 Theme Switching Mechanism

The `LoginPage.tsx` for this MFE:
- Listens to theme-change events via `useThemeListener()`
- Applies a wrapper class on the root element: `theme-cyberpunk` or `theme-corporate`
- This class triggers the SCSS `@mixin themed()` selector matching
- No CSS reload — just a class swap, but the styles for both themes are already in the bundle

### 4.4 Key Differences from CSS Vars MFE

- Both themes' styles are compiled into one stylesheet — larger bundle
- Switch is instant (class toggle) but there's no CSS transition support because the themed values are in separate selector blocks, not variables
- The hero panel should be implemented with the same visual concepts but using SCSS-specific techniques (SCSS color functions like `darken()`, `lighten()`, `mix()`)

### Phase 4 Checkpoints

```bash
pnpm --filter mfe-scss dev    # ✅ Runs on port 3002

# Standalone at localhost:3002:
# ✅ Login page renders, matches the visual quality of the CSS vars version
# ✅ Theme toggle works (dev toggle in App.tsx)
# ✅ remoteEntry.js accessible at http://localhost:3002/remoteEntry.js

# In host (localhost:3000):
# ✅ Selecting "SCSS Variants" in the strategy selector loads this MFE
# ✅ Theme toggle switches both this MFE and the previous one correctly
```

---

## Phase 5: Third & Fourth MFEs — CSS File Swap + CSS Modules

**Goal:** Complete the remaining two MFEs. By the end of this phase, all 4 strategies are implemented and individually testable.

### 5.1 CSS File Swap MFE (`mfe-css-swap/` — Port 3001)

**Key implementation details:**

**Two complete standalone CSS files:**
- `themes/theme-a.css` — 150+ lines, complete Cyberpunk design system
- `themes/theme-b.css` — 150+ lines, complete Corporate design system
- These are NOT CSS modules — they use plain class names (`.login-page`, `.form-column`, `.input-field`, etc.)
- Prefix all class names with `.mfe-swap-` to avoid global leakage (e.g., `.mfe-swap-login-page`, `.mfe-swap-heading`)

**Webpack config:**
- Copy the theme CSS files to the `dist/` output using `copy-webpack-plugin` so they're served as static assets by webpack-dev-server
- They must be accessible at `http://localhost:3001/theme-a.css` and `http://localhost:3001/theme-b.css`

**`useThemeSwap.ts` hook:**
```ts
// On theme change:
// 1. Record start time with performance.now()
// 2. Remove existing theme <link> from document.head (if any)
// 3. Wait 150ms (simulated CDN latency)
// 4. Create new <link rel="stylesheet" href="http://localhost:3001/theme-X.css">
// 5. Append to document.head
// 6. Wait for link.onload
// 7. Record end time
// 8. Report the delta (this will be shown in MetricsBadge later)
```

**Important:** Since these are global CSS files, this MFE has the highest leakage risk. The prefixed class names + Shadow DOM wrapping in the host's ComparisonGrid (Phase 6) will mitigate this.

### 5.2 CSS Modules MFE (`mfe-css-modules/` — Port 3004)

**Key implementation details:**

**`LoginPage.module.css`:**
- Every single element is scoped via CSS Modules (automatic hash-based class names)
- All color/spacing/typography values reference CSS custom properties: `var(--color-primary)`, `var(--radius-md)`, etc.
- This is the strictest isolation — zero chance of leakage

**`themeMap.ts`:**
```ts
import { ThemeName } from '@shared';

// These CSS variable overrides are applied to the MFE root container's style prop
export const themeMap: Record<ThemeName, Record<string, string>> = {
  cyberpunk: {
    '--color-bg': '#0a0a0f',
    '--color-surface': '#1a1a2e',
    '--color-primary': '#ff00ff',
    '--color-accent': '#00ffff',
    '--color-text': '#f0f0f0',
    '--font-heading': "'Share Tech Mono', monospace",
    '--font-body': "'DM Sans', sans-serif",
    '--radius-sm': '2px',
    '--radius-md': '4px',
    '--shadow-card': '0 0 20px rgba(255,0,255,0.15)',
    // ... all tokens
  },
  corporate: {
    '--color-bg': '#f7fafc',
    '--color-surface': '#ffffff',
    '--color-primary': '#1a365d',
    // ... all tokens
  },
};
```

**`LoginPage.tsx`:**
```tsx
const LoginPage: React.FC = () => {
  const theme = useThemeListener();
  const themeVars = themeMap[theme];

  return (
    <div className={styles.loginPage} style={themeVars as React.CSSProperties}>
      {/* All children use styles.xxx from the CSS module */}
      {/* All colors reference var(--token-name) which are set via the style prop above */}
    </div>
  );
};
```

### 5.3 Visual Parity

Both MFEs must produce the same visual result as the CSS Vars and SCSS MFEs for each theme. The Login Page structure, hero panel, form layout, and visual design must be identical — only the underlying CSS mechanism differs.

### Phase 5 Checkpoints

```bash
pnpm dev   # ✅ ALL 5 servers running

# Each MFE standalone:
# http://localhost:3001 → ✅ CSS Swap login page, theme toggle works (with visible delay)
# http://localhost:3004 → ✅ CSS Modules login page, theme toggle works instantly

# In host at localhost:3000:
# ✅ All 4 strategy radio buttons load their respective MFE
# ✅ Theme toggle works for ALL 4 strategies
# ✅ CSS Swap has a noticeable ~150ms delay vs the others switching instantly
```

---

## Phase 6: Comparison Grid + Style Isolation

**Goal:** The host's "Grid Compare" view renders all 4 MFEs simultaneously in a 2×2 matrix, with guaranteed CSS isolation between them.

### 6.1 Isolation Wrapper

**`host/src/components/IsolationWrapper.tsx`:**

Try Shadow DOM first:
```tsx
// Attempt 1: Shadow DOM
// Attach shadow root, portal React content into it
// Challenge: CSS from MFEs may not inject into the shadow root

// If Shadow DOM doesn't work with MF CSS injection, fall back to:

// Attempt 2: Style scoping with `all: initial` + unique data attributes
// Wrap each MFE in a container with:
//   style={{ all: 'initial', contain: 'content' }}
//   data-mfe="[strategy-name]"

// Attempt 3 (nuclear option): iframe per MFE
// Each cell renders an <iframe src="http://localhost:300X">
// Most reliable isolation, but heavier
```

Pick whichever approach works. The requirement is: **styles from MFE 1 must never visually affect MFE 2, 3, 4, or the Host.** Document which approach was used and why.

### 6.2 ComparisonGrid Layout

**`host/src/components/ComparisonGrid.tsx`:**

```
┌──────────────────────────────────────────────────┐
│  ┌─────────────────┐   ┌─────────────────────┐   │
│  │ CSS File Swap    │   │ SCSS Variants        │   │
│  │ [MetricsBadge]   │   │ [MetricsBadge]       │   │
│  │ ┌─────────────┐  │   │ ┌─────────────────┐  │   │
│  │ │ LoginPage   │  │   │ │ LoginPage       │  │   │
│  │ │ (MFE 1)     │  │   │ │ (MFE 2)         │  │   │
│  │ └─────────────┘  │   │ └─────────────────┘  │   │
│  └─────────────────┘   └─────────────────────┘   │
│  ┌─────────────────┐   ┌─────────────────────┐   │
│  │ CSS Variables    │   │ CSS Modules          │   │
│  │ [MetricsBadge]   │   │ [MetricsBadge]       │   │
│  │ ┌─────────────┐  │   │ ┌─────────────────┐  │   │
│  │ │ LoginPage   │  │   │ │ LoginPage       │  │   │
│  │ │ (MFE 3)     │  │   │ │ (MFE 4)         │  │   │
│  │ └─────────────┘  │   │ └─────────────────┘  │   │
│  └─────────────────┘   └─────────────────────┘   │
└──────────────────────────────────────────────────┘
```

- CSS Grid: `grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;`
- Each cell has: strategy label (top-left), MetricsBadge (top-right), MFE content (below)
- Each cell has a subtle border and rounded corners
- Each cell wraps its MFE in `<IsolationWrapper>`
- Each MFE is wrapped in `<ErrorBoundary>` — if a remote is down, that cell shows "Offline" instead of crashing the grid
- On small screens (`< 1200px`), switch to single column

### 6.3 Sentinel Test for Leakage

Add a hidden sentinel element in the host:
```tsx
// In Shell.tsx or ComparisonGrid.tsx
<div
  id="style-sentinel"
  style={{
    position: 'fixed',
    bottom: 0,
    right: 0,
    width: '1px',
    height: '1px',
    backgroundColor: 'rgb(0, 128, 0)', // Known value
    fontFamily: 'monospace',            // Known value
    visibility: 'hidden',
  }}
/>
```

On every theme switch, read the sentinel's computed styles:
```ts
const sentinel = document.getElementById('style-sentinel');
const computed = getComputedStyle(sentinel!);
const bgIsClean = computed.backgroundColor === 'rgb(0, 128, 0)';
const fontIsClean = computed.fontFamily.includes('monospace');
const isIsolated = bgIsClean && fontIsClean;
```

Report `isIsolated` per MFE in the MetricsBadge.

### Phase 6 Checkpoints

```bash
pnpm dev  # All 5 servers

# At localhost:3000, click "Grid Compare":
# ✅ All 4 MFEs render simultaneously in a 2×2 grid
# ✅ Each cell is labeled with its strategy name
# ✅ Toggling the theme switches ALL 4 MFEs at once
# ✅ CSS File Swap cell shows a brief loading indicator (150ms delay)
# ✅ The other 3 switch instantly
# ✅ No visual interference between cells — each MFE looks correct
# ✅ Sentinel test passes (no leakage detected)
# ✅ If one MFE server is stopped, only that cell shows an error — others keep working
```

---

## Phase 7: Metrics, Polish & Final Presentation Quality

**Goal:** Add performance measurement, polish all transitions, ensure responsive design, and make the whole POC presentation-ready for leadership.

### 7.1 MetricsBadge Component

**`host/src/components/MetricsBadge.tsx`:**

Compact horizontal badge above each MFE cell:

```
┌────────────────────────────────────────────────────────┐
│ 📊 CSS Variables  │  ⏱ 0.3ms  │  📦 12KB  │  🛡️ ✓  │  ★★★★★ │
└────────────────────────────────────────────────────────┘
```

Fields:
- **Strategy name** and approach label
- **Switch time**: Updated on every theme toggle. Measure using:
  ```ts
  const start = performance.now();
  dispatchThemeChange(newTheme);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const end = performance.now();
      setSwitchTime(end - start);
    });
  });
  ```
  For CSS File Swap, use the `link.onload` timing from `useThemeSwap` instead. Expose it via a custom event or callback.
- **Bundle size**: Hardcode approximate values or read from Webpack stats. Example values:
  - CSS Swap: ~28KB (two separate files, only one loaded)
  - SCSS: ~35KB (both themes compiled into one bundle)
  - CSS Vars: ~18KB (one stylesheet with variable switching)
  - CSS Modules: ~20KB (scoped styles + inline variable overrides)
- **Isolation status**: Green "Isolated ✓" or red "Leaking ✗" from sentinel test
- **DX Rating**: 1-5 stars from `STRATEGY_META` with a tooltip showing `dxNotes`

### 7.2 Transition Polish

- CSS Variables MFE: Smooth 0.25s transitions on all color/background/shadow changes
- SCSS MFE: No transitions (class swap doesn't animate between values) — note this as a tradeoff
- CSS Swap MFE: Brief flash/loading state during the 150ms swap window — add a subtle skeleton or fade-out/fade-in
- CSS Modules MFE: Smooth transitions (same mechanism as CSS Vars — uses CSS custom properties)

### 7.3 Host UI Polish

- Control panel toggle should have a satisfying animation (slider track color change, knob movement)
- Strategy tabs should have an active indicator that slides
- Grid cells should have subtle hover elevation
- Add a brief "splash/welcome" state when the app first loads (optional — a nice touch for the demo)
- Footer in the sidebar: "Built with React 18 + Webpack 5 Module Federation" + version info

### 7.4 Error Handling

- Every remote MFE import wrapped in `<ErrorBoundary>`
- Error boundary shows: strategy name, expected port, and a "Retry" button that remounts the component
- If ALL remotes are down, show a helpful message with startup instructions

### 7.5 Responsive Design

- Grid view: 2×2 above 1200px, 2×1 between 768-1200px, 1×1 below 768px
- Single focus: MFE takes full available width
- Sidebar collapses to a bottom drawer on mobile
- Login page MFEs: two-column → single-column below 768px

### 7.6 Final Console Output

On app load, log a summary table to the console:

```
┌──────────────────────────────────────────────────────────────────┐
│                    MFE Theming POC — Strategy Comparison         │
├──────────────┬──────────────┬──────────┬──────────┬─────────────┤
│ Strategy     │ Approach     │ Bundle   │ Isolated │ DX Rating   │
├──────────────┼──────────────┼──────────┼──────────┼─────────────┤
│ CSS Swap     │ Runtime Swap │ ~28 KB   │ ⚠️ Risk  │ ★★☆☆☆      │
│ SCSS         │ Compile-time │ ~35 KB   │ ✅ Yes   │ ★★★☆☆      │
│ CSS Vars     │ Custom Props │ ~18 KB   │ ✅ Yes   │ ★★★★★      │
│ CSS Modules  │ Scoped       │ ~20 KB   │ ✅ Yes   │ ★★★★☆      │
└──────────────┴──────────────┴──────────┴──────────┴─────────────┘
```

### Phase 7 Checkpoints (Final)

```bash
pnpm dev  # All 5 servers

# Full POC verification at localhost:3000:
# ✅ Control panel is polished — toggle animates smoothly, tabs slide
# ✅ MetricsBadge renders above each MFE in grid view with live data
# ✅ Switch time updates on every theme toggle (values visible)
# ✅ CSS Swap shows ~150ms+ switch time, others show <5ms
# ✅ Isolation badges are green for all (or accurately flagged if leaking)
# ✅ DX ratings have tooltips with explanations
# ✅ Smooth transitions on CSS Vars and CSS Modules MFEs
# ✅ CSS Swap has a fade transition during the loading delay
# ✅ SCSS swaps without transition (expected — document as tradeoff)
# ✅ Responsive: grid adapts at 1200px and 768px breakpoints
# ✅ Sidebar collapses gracefully on mobile
# ✅ Console shows the strategy comparison table on load
# ✅ Error boundaries work — stop one MFE server, that cell shows error, others survive
# ✅ No console errors, no warnings about Module Federation
# ✅ Overall: looks professional enough for a leadership presentation
```

---

## Quick Reference: Phase Dependencies

```
Phase 0 (Scaffold)
  └─→ Phase 1 (Shared Tokens + Types)
        └─→ Phase 2 (CSS Vars MFE — reference implementation)
              └─→ Phase 3 (Host Shell + Single MFE integration)
                    ├─→ Phase 4 (SCSS MFE)
                    └─→ Phase 5 (CSS Swap + CSS Modules MFEs)
                          └─→ Phase 6 (Comparison Grid + Isolation)
                                └─→ Phase 7 (Metrics + Polish)
```

**Total estimated effort:** ~6-8 hours with Claude Code across all phases.

**Tip for Claude Code:** After each phase, run the checkpoints. If something fails, fix it before moving on. It's much harder to debug Phase 6 issues when Phase 2 has hidden problems.
