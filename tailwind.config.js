/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#1a1f2b',
          panel: '#222838',
          card: '#27304a',
          soft: '#2a3146',
        },
        brand: {
          green: '#3ad29f',
          greenDark: '#2bbf8a',
          purple: '#a45ee5',
          pink: '#ff5cad',
          blue: '#4a90ff',
          orange: '#ff7b6b',
        },
      },
      boxShadow: {
        card: '0 4px 14px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};
