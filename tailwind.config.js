/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Sora"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ivory: '#FAFBFD',
        ice: '#F1F6FC',
        navy: {
          950: '#07132B',
          900: '#0B1D3F',
          800: '#132C5E',
          700: '#1E3F7D',
        },
        electric: {
          500: '#0066FF',
          600: '#0052CC',
          400: '#2E85FF',
        },
        cyanpulse: {
          400: '#06B6D4',
          500: '#0891B2',
          300: '#22D3EE',
        },
      },
      boxShadow: {
        'glass': '0 12px 40px -12px rgba(11, 29, 63, 0.08), 0 1px 0 0 rgba(255, 255, 255, 0.8) inset',
        'card-subtle': '0 4px 24px -4px rgba(11, 29, 63, 0.05), 0 1px 3px rgba(11, 29, 63, 0.04)',
        'electric': '0 10px 28px -6px rgba(0, 102, 255, 0.32)',
      },
    },
  },
  plugins: [],
}
