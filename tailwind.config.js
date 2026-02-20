/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9fb',
          100: '#e0f2f7',
          200: '#c1e5ef',
          300: '#a2d8e7',
          400: '#83cbdf',
          500: '#4fb3d5',
          600: '#3a8fb8',
          700: '#2a6a8a',
          800: '#1a455c',
          900: '#0a202e',
        },
        accent: {
          50: '#fff8f0',
          100: '#ffe8d1',
          200: '#ffd4a3',
          300: '#ffb366',
          400: '#ff9933',
          500: '#ff8800',
          600: '#e67e00',
          700: '#cc7400',
          800: '#b36a00',
          900: '#805000',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f5ebff',
          200: '#ead7ff',
          300: '#d9b3ff',
          400: '#c88fff',
          500: '#b366ff',
          600: '#9933ff',
          700: '#8800ff',
          800: '#6600cc',
          900: '#440099',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif'],
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(79, 179, 213, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(79, 179, 213, 0.6)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
