/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9ef',
          100: '#f9eed3',
          200: '#f2daa5',
          300: '#e9bf6d',
          400: '#dfa23d',
          500: '#c8872a',
          600: '#ad6822',
          700: '#8a4d1f',
          800: '#713e1f',
          900: '#60341d',
        },
        charcoal: {
          900: '#0f0f0f',
          800: '#1a1a1a',
          700: '#262626',
          600: '#333333',
        },
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
