import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: { center: true, padding: '2rem', screens: { '2xl': '1400px' } },
    extend: {
      colors: {
        border: '#222222',
        background: '#000000',
        foreground: '#ffffff',
        card: { DEFAULT: '#111111', foreground: '#ffffff' },
        muted: { DEFAULT: '#1a1a1a', foreground: '#888888' },
        accent: { DEFAULT: '#ffffff', foreground: '#000000' },
        destructive: { DEFAULT: '#ef4444', foreground: '#ffffff' },
        primary: { DEFAULT: '#ffffff', foreground: '#000000' },
        secondary: { DEFAULT: '#1a1a1a', foreground: '#888888' },
        ring: '#ffffff',
      },
      borderRadius: { lg: '0.75rem', md: '0.5rem', sm: '0.375rem' },
      fontFamily: { sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'] },
      keyframes: {
        'fade-in': { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'fade-in-fast': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'slide-up': { '0%': { opacity: '0', transform: 'translateY(40px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'fade-in-fast': 'fade-in-fast 0.3s ease-out forwards',
        'slide-up': 'slide-up 0.8s ease-out forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
