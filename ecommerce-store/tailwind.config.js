/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
      animation: {
        'fly-to-cart': 'flyToCart 0.8s ease-in-out',
      },
      keyframes: {
        flyToCart: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '50%': { transform: 'translate(50%, -50%) scale(0.5)', opacity: '0.8' },
          '100%': { transform: 'translate(100%, -100%) scale(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
