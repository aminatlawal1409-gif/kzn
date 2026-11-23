/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kzn-black': '#080808',
        'kzn-dark': '#111111',
        'kzn-card': '#171717',
        'kzn-red': '#FF101D',
        'kzn-red-dark': '#D90012',
        'kzn-muted': '#A1A1AA',
        'kzn-border': 'rgba(255,255,255,0.12)',
      },
      fontFamily: {
        'bebas': ['"Bebas Neue"', 'cursive'],
        'inter': ['Inter', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'red-radial': 'radial-gradient(ellipse at center, rgba(255,16,29,0.15) 0%, transparent 70%)',
        'hero-gradient': 'linear-gradient(135deg, #080808 0%, #1a0000 50%, #080808 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
