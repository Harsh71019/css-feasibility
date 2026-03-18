# MFE Theming POC

A side-by-side comparison of five CSS theming strategies in a React 18 + Webpack 5 Module Federation microfrontend architecture.

## Strategies Compared

| Strategy      | Approach                                   | Port |
| ------------- | ------------------------------------------ | ---- |
| CSS Swap      | Swaps entire stylesheet at runtime         | 3001 |
| SCSS          | Compile-time theming via mixins            | 3002 |
| CSS Variables | `data-theme` attribute + custom properties | 3003 |
| CSS Modules   | Scoped classes + inline CSS vars           | 3004 |
| Tailwind      | Utility-first + `dark:` variants           | 3005 |

Host shell runs on **port 3000**.

## Prerequisites

- Node.js 18+
- pnpm 8+

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

## Setup

```bash
# Install all workspace dependencies
pnpm install
```

## Running

```bash
# Start all 6 apps concurrently (host + 5 MFEs)
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

All MFEs must be running for the host to load them. If an MFE fails to load, its cell shows an error boundary with a retry button.

## Individual packages

```bash
# Run only the host
pnpm --filter @mfe-poc/host dev

# Run only a specific MFE
pnpm --filter @mfe-poc/mfe-css-vars dev
```

## Build

```bash
pnpm build
```

## Project Structure

```
mfe-theming-poc/
├── host/               # Shell app (port 3000) — sidebar, control panel, grid view
├── mfe-css-swap/       # CSS file swap MFE (port 3001)
├── mfe-scss/           # SCSS MFE (port 3002)
├── mfe-css-vars/       # CSS Variables MFE (port 3003)
├── mfe-css-modules/    # CSS Modules MFE (port 3004)
├── mfe-tailwind/       # Tailwind MFE (port 3005)
├── shared/             # Shared types, theme metadata, event utilities
├── package.json        # Root workspace scripts
└── pnpm-workspace.yaml
```

## Features

- **Single view** — focus on one MFE at a time, switch strategies from the sidebar
- **Grid view** — all 5 MFEs rendered simultaneously in iframes for style isolation
- **Live switch time** — measured via `performance.now()` + double `requestAnimationFrame`
- **Style isolation sentinel** — detects CSS leakage between host and MFEs
- **DX ratings** — developer experience notes per strategy with hover tooltips
