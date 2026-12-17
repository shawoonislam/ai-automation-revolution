/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 900: '#080B14', 800: '#0D1322', 700: '#111A2D', 600: '#17233B', 500: '#22314F' },
        brand: { blue: '#398BFF', electric: '#53B7FF', cyan: '#34D9E8', purple: '#9B7BFF' },
        ok: '#28DFA0', warn: '#FFBD59', bad: '#FF5D70',
        txt: { 1: '#F7F9FF', 2: '#A6B1C5', 3: '#6B7891' },
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Bengali"', 'system-ui', 'sans-serif'],
        bn: ['"Noto Sans Bengali"', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
