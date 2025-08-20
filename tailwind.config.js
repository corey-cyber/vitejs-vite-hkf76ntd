/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'tt-commons': ['TT Commons', 'sans-serif'],
      },
      colors: {
        'pinch-red': '#A54047',
        'pinch-red-dark': '#8f363c',
        'pinch-red-darker': '#7a2e33',
        'pinch-beige': '#F8F4EF',
        'pinch-border': '#E4E4E4',
        'pinch-gray': '#5E5047',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}