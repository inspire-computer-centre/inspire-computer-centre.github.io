/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#071B49',
          50: '#E8ECF5',
          100: '#C5D0E8',
          200: '#9FB0D8',
          300: '#758EC7',
          400: '#5272B9',
          500: '#3457A9',
          600: '#224494',
          700: '#143178',
          800: '#0C235E',
          900: '#071B49',
          950: '#030E26',
        },
        secondary: {
          DEFAULT: '#F47721',
          50: '#FEF4ED',
          100: '#FDE4D2',
          200: '#FACAA6',
          300: '#F7AF79',
          400: '#F5934D',
          500: '#F47721',
          600: '#D95F0B',
          700: '#B04C08',
          800: '#883A06',
          900: '#5F2904',
        },
        brandNavy: '#071B49',
        brandOrange: '#F47721',
        brandLight: '#F8FAFC',
        brandSlate: '#F1F5F9',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Outfit', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(7, 27, 73, 0.08)',
        'card': '0 10px 30px -5px rgba(7, 27, 73, 0.1)',
        'card-hover': '0 20px 40px -10px rgba(7, 27, 73, 0.18)',
        'orange-glow': '0 10px 25px -5px rgba(244, 119, 33, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
