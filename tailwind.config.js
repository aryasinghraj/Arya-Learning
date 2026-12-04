/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        arya: {
          pink: '#EA9BFB',
          lavender: '#CDB8F0',
          yellow: '#FFF1A8',
          softPink: '#FFD4E2',
          bg: '#F1F2F5',
          black: '#0C0910',
          muted: '#6E6D7A'
        }
      },
      fontFamily: {
        sans: ['"Poppins"', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif']
      },
      borderRadius: {
        'card': '24px',
        'card-lg': '32px'
      },
      boxShadow: {
        'soft': '0 10px 26px -10px rgba(12, 9, 16, 0.10)',
        'pill': '0 14px 30px -8px rgba(12, 9, 16, 0.35)'
      }
    }
  },
  plugins: []
};
