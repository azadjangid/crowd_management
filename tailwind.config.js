/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd2ff',
          300: '#8fb4ff',
          400: '#5a8bff',
          500: '#3366ff',
          600: '#1f49e6',
          700: '#1a3bb8',
          800: '#1a3391',
          900: '#1a2f72',
          950: '#121b47',
        },
      },
    },
  },
  plugins: [],
}
