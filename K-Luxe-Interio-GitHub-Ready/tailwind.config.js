/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D32',
          dark: '#0E2E25',
        },
        emerald: '#287653',
        ivory: '#F7F5EF',
        gold: {
          DEFAULT: '#C5A46D',
          light: '#D9B98A',
        },
        charcoal: {
          DEFAULT: '#242923',
          light: '#3A413E',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wide: '0.18em',
      },
      boxShadow: {
        luxe: '0 20px 40px -10px rgba(18, 61, 50, 0.15)',
      },
    },
  },
  plugins: [],
};
