/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vyora: {
          black: '#111111',
          charcoal: '#1C1C1C',
          ivory: '#F6F4EF',
          gold: '#B99A5B',
          'gold-hover': '#A38447',
          green: '#3D5145',
          'green-dark': '#1E2D24',
          muted: '#66645E',
          border: '#E5E1D8',
        },
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        container: '1240px',
      },
      borderRadius: {
        btn: '4px',
        card: '10px',
      },
      boxShadow: {
        editorial: '0 12px 32px -12px rgba(17, 17, 17, 0.08)',
        header: '0 4px 20px -4px rgba(17, 17, 17, 0.08)',
      },
    },
  },
  plugins: [],
};

