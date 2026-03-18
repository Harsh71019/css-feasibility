import type { Config } from 'tailwindcss';

const config: Config = {
  // Scope all Tailwind utilities under .mfe-tw to prevent global leakage
  prefix: 'tw-',
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cyberpunk Neon theme
        cyberpunk: {
          bg: '#0a0a0f',
          'bg-alt': '#12121a',
          surface: '#1a1a2e',
          primary: '#ff00ff',
          'primary-hover': '#cc00cc',
          accent: '#00ffff',
          text: '#f0f0f0',
          'text-muted': '#8888aa',
          border: '#333355',
          'input-bg': '#0f0f1a',
        },
        // Corporate Slate theme
        corporate: {
          bg: '#f7fafc',
          'bg-alt': '#ffffff',
          surface: '#ffffff',
          primary: '#1a365d',
          'primary-hover': '#2a4a7f',
          accent: '#319795',
          text: '#2d3748',
          'text-muted': '#718096',
          border: '#e2e8f0',
          'input-bg': '#ffffff',
        },
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', '"Fira Code"', 'monospace'],
        heading: ['"DM Serif Display"', '"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 20px rgba(255, 0, 255, 0.3), 0 0 40px rgba(0, 255, 255, 0.1)',
        'neon-lg': '0 0 30px rgba(255, 0, 255, 0.5), 0 0 60px rgba(0, 255, 255, 0.2)',
        card: '0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.06)',
      },
      backgroundImage: {
        'cyberpunk-hero': 'linear-gradient(135deg, #0a0a0f 0%, #1a0030 50%, #001a2e 100%)',
        'cyberpunk-btn': 'linear-gradient(135deg, #ff00ff 0%, #00ffff 100%)',
        'corporate-hero': 'linear-gradient(135deg, #ebf4ff 0%, #e6fffa 50%, #f7fafc 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
