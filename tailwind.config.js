/** @type {import('tailwindcss').Config} */
// eslint-disable-next-line
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'Heebo',
          'ui-sans-serif',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'Apple Color Emoji',
          'Segoe UI Emoji',
        ],
      },
      colors: {
        basil: { 500: '#3E8A4D', 600: '#2F6F3E' },
        terracotta: { 500: '#D3704A' },
        cream: { 50: '#FFFBF4' },
      },
      height: {
        screen: '100dvh',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
