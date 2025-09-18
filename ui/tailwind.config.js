/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#b9dfff',
          300: '#7cc4ff',
          400: '#36a9ff',
          500: '#0090ff',
          600: '#4F6D7A', // Steel blue
          700: '#34495E', // Dark slate
          800: '#2C3E50', // Midnight blue
          900: '#1C2833', // Deep slate
        },
        secondary: {
          50: '#fff0f7',
          100: '#ffe0ef',
          200: '#ffb9df',
          300: '#ff7cc4',
          400: '#ff36a9',
          500: '#ff0090',
          600: '#E48397', // Dusty rose
          700: '#D16277', // Muted coral
          800: '#BE4157', // Deep rose
          900: '#AB2037', // Rich burgundy
        },
        accent: {
          50: '#f5fff0',
          100: '#e6ffe0',
          200: '#ccffb9',
          300: '#b3ff7c',
          400: '#99ff36',
          500: '#80ff00',
          600: '#95D5B2', // Sage green
          700: '#74C69D', // Forest mint
          800: '#52B788', // Emerald sage
          900: '#40916C', // Deep sage
        }
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-in-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};