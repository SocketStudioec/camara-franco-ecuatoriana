/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#16294E',
          deep: '#0E1C38',
          soft: '#24386B',
        },
        rouge: {
          DEFAULT: '#E1000F',
          dark: '#B5000C',
        },
        cream: '#F8F6F1',
        paper: '#FFFFFF',
        ink: '#1C1C1C',
        stone: {
          warm: '#6B675F',
          line: '#E5E1D8',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '76rem',
      },
    },
  },
  plugins: [],
}
