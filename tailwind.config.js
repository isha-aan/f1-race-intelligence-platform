import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#070707',
        surface2: '#121212',
        panel: '#111111',
        accent: '#e10600',
        accentSoft: '#ff3e2c',
        textPrimary: '#f8f8f8',
        textSecondary: '#a4a4a4',
      },
      boxShadow: {
        glass: '0 24px 80px rgba(0,0,0,0.45)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
