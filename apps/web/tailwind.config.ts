import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'var(--brand)',
          dark: 'var(--brand-dark)',
          deep: 'var(--brand-deep)',
          subtle: 'var(--brand-subtle)',
        },
        text: {
          DEFAULT: 'var(--text)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          alt: 'var(--surface-alt)',
        },
        border: {
          DEFAULT: 'var(--border)',
          strong: 'var(--border-strong)',
        },
        success: {
          DEFAULT: 'var(--success)',
          bg: 'var(--success-bg)',
          text: 'var(--success-text)',
        },
        error: 'var(--error)',
        warn: 'var(--warn)',
      },
      fontFamily: {
        display: [
          'Kraken-Brand',
          'Pretendard',
          'IBM Plex Sans',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        sans: ['Kraken-Product', 'Pretendard', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['SF Mono', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-hero': ['48px', { lineHeight: '1.17', fontWeight: '700', letterSpacing: '-1px' }],
        'display-section': [
          '36px',
          { lineHeight: '1.22', fontWeight: '700', letterSpacing: '-0.5px' },
        ],
        'display-sub': [
          '28px',
          { lineHeight: '1.29', fontWeight: '700', letterSpacing: '-0.5px' },
        ],
        'feature-title': ['22px', { lineHeight: '1.20', fontWeight: '600' }],
        body: ['16px', { lineHeight: '1.38', fontWeight: '400' }],
        'body-medium': ['16px', { lineHeight: '1.38', fontWeight: '500' }],
        button: ['16px', { lineHeight: '1.38', fontWeight: '500' }],
        caption: ['14px', { lineHeight: '1.43', fontWeight: '400' }],
        'caption-bold': ['14px', { lineHeight: '1.43', fontWeight: '700' }],
        small: ['12px', { lineHeight: '1.33', fontWeight: '400' }],
        'small-medium': ['12px', { lineHeight: '1.33', fontWeight: '500' }],
        micro: [
          '11px',
          { lineHeight: '1.0', fontWeight: '500', letterSpacing: '0.08em' },
        ],
      },
      spacing: {
        '0.5': '2px',
        '1.5': '6px',
        '2.5': '10px',
        '3.5': '14px',
        '6.5': '26px',
      },
      borderRadius: {
        '3': '3px',
        '6': '6px',
        '8': '8px',
        '10': '10px',
        '12': '12px',
        '16': '16px',
      },
      maxWidth: {
        content: '720px',
        marketing: '1280px',
      },
      boxShadow: {
        subtle: 'rgba(0, 0, 0, 0.03) 0px 4px 24px',
        micro: 'rgba(16, 24, 40, 0.04) 0px 1px 4px',
      },
      transitionDuration: {
        micro: '80ms',
        short: '200ms',
        medium: '300ms',
        long: '500ms',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.16, 1, 0.3, 1)',
        exit: 'cubic-bezier(0.7, 0, 0.84, 0)',
        reveal: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        'live-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(113, 50, 245, 0.5)' },
          '50%': { boxShadow: '0 0 0 6px rgba(113, 50, 245, 0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        gradePop: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'live-pulse': 'live-pulse 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
