/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        'paper-2': 'var(--paper-2)',
        'paper-3': 'var(--paper-3)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-faint': 'var(--ink-faint)',
        line: 'var(--line)',
        ember: 'var(--ember)',
        'ember-soft': 'var(--ember-soft)',
        gold: 'var(--gold)',
        moss: 'var(--moss)',
        night: 'var(--night)',
      },
      fontFamily: {
        display: ['Fraunces', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        bn: ['"Noto Serif Bengali"', 'serif'],
        'bn-sans': ['"Hind Siliguri"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      boxShadow: {
        lift: '0 1px 2px rgba(24,28,20,.04), 0 18px 40px -24px rgba(24,28,20,.35)',
        card: '0 24px 70px -40px rgba(18,20,14,.55)',
        glow: '0 0 0 1px var(--line), 0 30px 90px -50px var(--gold)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(.22,1,.36,1)',
        snap: 'cubic-bezier(.34,1.56,.64,1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-50%,0,0)' },
        },
        twinkle: {
          '0%,100%': { opacity: '.25', transform: 'scale(.85)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        drift: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        twinkle: 'twinkle 4.5s ease-in-out infinite',
        drift: 'drift 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
