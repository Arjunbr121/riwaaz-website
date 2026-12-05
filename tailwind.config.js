/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#FBF6EE', deep: '#F4EADB' },
        champagne: '#E3C99A',
        gold: { light: '#D9BD8C', DEFAULT: '#B8935A', deep: '#8C6A3A' },
        blush: { soft: '#F4E1DC', DEFAULT: '#E7C3BC' },
        terracotta: '#B8664F',
        maroon: { DEFAULT: '#6B1E2A', deep: '#4E1520' },
        beige: '#E8DAC4',
        ink: '#3B2B25',
        // Lavender stationery palette (opening envelope)
        lavender: { light: '#F3EEFA', DEFAULT: '#E6E0F5' },
        lilac: '#D8C9F0',
        mauve: '#9B85B5',
        plum: '#4A3B59',
        'ivory-warm': '#FFFDF8',
        'gold-soft': '#C6A56B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        numeral: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        script: ['Allura', 'cursive'],
      },
      boxShadow: {
        portrait:
          '0 40px 70px -30px rgba(78, 21, 32, 0.45), 0 18px 30px -18px rgba(78, 21, 32, 0.3)',
        card: '0 30px 60px -28px rgba(78, 21, 32, 0.35), 0 10px 24px -14px rgba(140, 106, 58, 0.35)',
        glow: '0 0 0 1px rgba(217, 189, 140, 0.6), 0 0 60px 6px rgba(227, 201, 154, 0.55)',
      },
      keyframes: {
        'petal-drift': {
          '0%': { transform: 'translate3d(0, -10vh, 0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translate3d(28px, 50vh, 0) rotate(160deg)' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate3d(-12px, 110vh, 0) rotate(320deg)', opacity: '0' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '60%, 100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translateY(14px)', opacity: '0' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.15', transform: 'translateY(0) scale(0.8)' },
          '50%': { opacity: '0.9', transform: 'translateY(-10px) scale(1)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-1.5deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
        'seal-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(198,165,107,0.0), 0 6px 14px -4px rgba(74,59,89,0.45)' },
          '50%': { boxShadow: '0 0 0 10px rgba(198,165,107,0.18), 0 6px 14px -4px rgba(74,59,89,0.45)' },
        },
        'nudge-up': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.5' },
          '50%': { transform: 'translateY(-5px)', opacity: '1' },
        },
        eq: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scale(1, 1) rotate(-1deg)', opacity: '1' },
          '25%': { transform: 'scale(0.96, 1.06) rotate(1.5deg)', opacity: '0.92' },
          '50%': { transform: 'scale(1.03, 0.95) rotate(-2deg)', opacity: '1' },
          '75%': { transform: 'scale(0.98, 1.04) rotate(1deg)', opacity: '0.95' },
        },
      },
      animation: {
        'petal-drift': 'petal-drift linear infinite',
        shimmer: 'shimmer 3.2s ease-in-out 1.2s infinite',
        'scroll-dot': 'scroll-dot 1.8s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        flicker: 'flicker 1.6s ease-in-out infinite',
        eq: 'eq 0.9s ease-in-out infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
        sway: 'sway 7s ease-in-out infinite',
        'seal-glow': 'seal-glow 2.4s ease-in-out infinite',
        'nudge-up': 'nudge-up 1.8s ease-in-out infinite',
        'spin-slow': 'spin 120s linear infinite',
      },
    },
  },
  plugins: [],
}
