import fs from 'fs';
import path from 'path';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const themeA = require('./theme-a.tokens.json');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const themeB = require('./theme-b.tokens.json');

type TokenValue = string | number;
type TokenMap = Record<string, TokenValue | Record<string, TokenValue>>;

/**
 * Flattens nested JSON token keys into CSS variable names.
 * colors.bg         → --color-bg
 * typography.fontHeading  → --font-heading
 * spacing.xs        → --spacing-xs
 * borders.radiusSm  → --radius-sm
 * shadows.card      → --shadow-card
 * effects.transitionFast  → --transition-fast
 */
function flattenTokens(obj: TokenMap, prefix = ''): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(obj)) {
    if (key === 'name' || key === 'id') continue;

    if (typeof value === 'object' && value !== null) {
      const groupPrefix = mapGroupPrefix(key);
      const nested = flattenTokens(value as TokenMap, groupPrefix);
      Object.assign(result, nested);
    } else {
      const kebabKey = camelToKebab(key);
      // Strip duplicate prefix: e.g. prefix="font" + key="font-heading" → "--font-heading"
      const deduped = kebabKey.startsWith(`${prefix}-`)
        ? kebabKey.slice(prefix.length + 1)
        : kebabKey;
      const varName = prefix ? `--${prefix}-${deduped}` : `--${deduped}`;
      result[varName] = String(value);
    }
  }

  return result;
}

function mapGroupPrefix(group: string): string {
  const map: Record<string, string> = {
    colors: 'color',
    typography: 'font',
    spacing: 'spacing',
    borders: 'border',
    shadows: 'shadow',
    effects: 'effect',
  };
  return map[group] ?? group;
}

function camelToKebab(str: string): string {
  return str
    .replace(/([A-Z])/g, '-$1')
    .toLowerCase()
    .replace(/^-/, '');
}

function renderCssBlock(selector: string, vars: Record<string, string>): string {
  const lines = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `${selector} {\n${lines}\n}`;
}

function generate(): void {
  const cyberpunkVars = flattenTokens(themeA);
  const corporateVars = flattenTokens(themeB);

  const combined = [
    '/* =============================================================',
    '   AUTO-GENERATED — do not edit by hand.',
    '   Run: pnpm --filter @mfe-poc/shared generate-tokens',
    '   Source: shared/tokens/theme-*.tokens.json',
    '   ============================================================= */',
    '',
    renderCssBlock('[data-theme="cyberpunk"]', cyberpunkVars),
    '',
    renderCssBlock('[data-theme="corporate"]', corporateVars),
    '',
    '/* Apply cyberpunk as default when no data-theme is set */',
    renderCssBlock(':root', cyberpunkVars),
    '',
  ].join('\n');

  const outDir = path.resolve(__dirname, '../generated');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const outFile = path.join(outDir, 'tokens.css');
  fs.writeFileSync(outFile, combined, 'utf8');
  console.log(`✅ Generated: ${outFile}`);

  // Also write individual files for convenience
  fs.writeFileSync(
    path.join(outDir, 'tokens-cyberpunk.css'),
    `/* Cyberpunk Neon theme tokens */\n${renderCssBlock('[data-theme="cyberpunk"]', cyberpunkVars)}\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.join(outDir, 'tokens-corporate.css'),
    `/* Corporate Slate theme tokens */\n${renderCssBlock('[data-theme="corporate"]', corporateVars)}\n`,
    'utf8'
  );

  console.log('✅ Generated: tokens-cyberpunk.css');
  console.log('✅ Generated: tokens-corporate.css');
  console.log(`\nTotal vars: ${Object.keys(cyberpunkVars).length} cyberpunk / ${Object.keys(corporateVars).length} corporate`);
}

generate();
