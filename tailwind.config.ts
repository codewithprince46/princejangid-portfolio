import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090D',
        surface: {
          DEFAULT: '#111118',
          elevated: '#171722',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        accent: {
          purple: '#8B5CF6',
          lavender: '#A78BFA',
          glow: '#C4B5FD',
          violet: '#6D28D9',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      backgroundImage: {
        'purple-radial':
          'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(139, 92, 246, 0.18), transparent 70%)',
        'card-gradient':
          'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139, 92, 246, 0.45)',
        'glow-sm': '0 0 20px -6px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
