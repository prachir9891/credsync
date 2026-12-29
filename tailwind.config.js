/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#11373A',
          deepHover: '#0B2628',
          emerald: '#057A55',
          emeraldHover: '#046345',
          emeraldSoft: '#E8F5F0',
          coral: '#F4644E',
          coralHover: '#DC4E39',
          coralSoft: '#FFF1EE',
          surface: '#F7FAF9',
          surfaceAlt: '#EFF5F3',
          border: '#DCE7E4',
          ink: '#11373A',
          body: '#334E4F',
          muted: '#5D7678',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(17, 55, 58, 0.06), 0 2px 8px -2px rgba(17, 55, 58, 0.04)',
        'card-hover': '0 16px 36px -8px rgba(17, 55, 58, 0.12), 0 6px 16px -4px rgba(5, 122, 85, 0.08)',
        glow: '0 0 40px -10px rgba(5, 122, 85, 0.25)',
      },
      animation: {
        float: 'floatSlow 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.82', transform: 'scale(1.03)' },
        },
      },
    },
  },
  plugins: [],
};
