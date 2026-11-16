import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#090E1A', // Base Background (Deep Navy Slate)
          900: '#0D1527',
          850: '#11192D', // Card Surface Base
          800: '#152238',
          700: '#1E2D4A',
          600: '#2A3C60',
        },
        cyan: {
          400: '#38BDF8', // Sky Cyan Accent
          500: '#0EA5E9',
        },
        teal: {
          400: '#2DD4BF', // Teal ROI/Impact Accent
          500: '#14B8A6',
        },
        slate: {
          50: '#F8FAFC',  // Primary Text
          400: '#94A3B8', // Secondary / Muted Text
        },
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#38bdf8',
          500: '#38bdf8',
          600: '#0284c7',
          700: '#0369a1',
        },
        dark: {
          bg: '#090E1A',
          card: 'rgba(17, 25, 45, 0.65)',
          border: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(23, 34, 60, 0.8)',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'Fira Code',
          'monospace',
        ],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(56, 189, 248, 0.25)',
        'glow-teal': '0 0 25px -5px rgba(45, 212, 191, 0.25)',
        'card-hover': '0 12px 30px -10px rgba(56, 189, 248, 0.15)',
      }
    },
  },
  plugins: [typography],
};
