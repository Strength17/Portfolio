import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── 8-POINT SPACING SYSTEM (from portfolio book)
      // All spacing is multiples of 8 — same as Google Material + Apple HIG
      spacing: {
        '18': '72px',
        '22': '88px',
        '26': '104px',
        '30': '120px',
      },

      // ── COLOR PALETTE — 60-30-10 Rule
      colors: {
        // 60% — Dominant / Neutral
        ink: {
          DEFAULT: '#0A0A0A',
          50: '#F5F5F0',
        },
        // 30% — Secondary surfaces
        surface: {
          DEFAULT: '#111111',
          alt: '#0D0D0D',
          card: '#161616',
        },
        // 10% — Accent (brand color — every CTA, highlight, link)
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C97A',
          dim: 'rgba(201, 168, 76, 0.1)',
          border: 'rgba(201, 168, 76, 0.2)',
        },
        // Text hierarchy
        text: {
          primary: '#F5F5F0',
          secondary: '#8A8A8A',
          muted: '#4A4A4A',
        },
        // Borders
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.06)',
          hover: 'rgba(255, 255, 255, 0.12)',
        },
      },

      // ── FONT FAMILY
      // Satoshi from fontshare.com — loaded in globals.css
      fontFamily: {
        sans: ['Satoshi', 'system-ui', 'sans-serif'],
      },

      // ── TYPE SCALE — Major Third (1.25x ratio, base 16px)
      fontSize: {
        'display': ['76px', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '900' }],
        'h1':      ['52px', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '900' }],
        'h2':      ['38px', { lineHeight: '1.12', letterSpacing: '-0.02em', fontWeight: '800' }],
        'h3':      ['28px', { lineHeight: '1.2',  letterSpacing: '-0.015em', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '1.7',  letterSpacing: '-0.005em' }],
        'body':    ['16px', { lineHeight: '1.7' }],
        'sm':      ['14px', { lineHeight: '1.5' }],
        'xs':      ['12px', { lineHeight: '1.4',  letterSpacing: '0.04em' }],
        'label':   ['11px', { lineHeight: '1.4',  letterSpacing: '0.1em',  fontWeight: '700' }],
      },

      // ── ANIMATIONS
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%':      { transform: 'translateY(-20px) rotate(-2deg)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        reveal: {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp:   'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fadeUp-1': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards',
        'fadeUp-2': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards',
        'fadeUp-3': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards',
        float:    'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
