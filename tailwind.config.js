/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        gold: { DEFAULT: '#C6A15B', dark: '#A8853F', light: '#E4CFA4' },
        cream: '#FAFAF8',
        charcoal: '#252525',
        mist: '#F1F1EF',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.22em' },
      maxWidth: { site: '1280px' },
    },
  },
  plugins: [],
}
