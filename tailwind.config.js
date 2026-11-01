/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-forest': '#183B2C',
        'pine-green': '#315C46',
        'warm-ivory': '#F7F5EF',
        'sand': '#DCCFB9',
        'sand-light': '#EFE7DA',
        'muted-gold': '#B69A66',
        'muted-gold-dark': '#9A7F4E',
        'charcoal': '#242923',
        'soft-grey': '#777D75',
        'soft-grey-light': '#989E96',
        'card-bg': '#FAF8F4',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Manrope', 'sans-serif'],
        'bengali-display': ['"Noto Serif Bengali"', 'serif'],
        'bengali-body': ['"Hind Siliguri"', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(24, 59, 44, 0.05)',
        'elevated': '0 12px 32px -4px rgba(24, 59, 44, 0.08)',
        'modal': '0 25px 50px -12px rgba(24, 59, 44, 0.25)',
      },
      aspectRatio: {
        'editorial': '4 / 5',
        'landscape-wide': '16 / 9',
        'panoramic': '21 / 9',
      }
    },
  },
  plugins: [],
}
