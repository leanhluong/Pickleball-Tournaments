/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{ts,tsx}',
    './index.ts',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F7CFF',
          50: '#EEF2FF',
          100: '#E0E8FF',
          400: '#7DA1FF',
          500: '#4F7CFF',
          600: '#3B68F5',
          700: '#2A54E0',
        },
        surface: {
          DEFAULT: '#1A1D2E',
          light: '#242740',
        },
        accent: '#A855F7',
      },
    },
  },
  plugins: [],
};
