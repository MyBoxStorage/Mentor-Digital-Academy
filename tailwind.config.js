/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0A0F1E',
        'bg-surface': '#0F1629',
        'bg-elevated': '#151D35',
        'purple-primary': '#7C3AED',
        'purple-light': '#9F67FF',
        'purple-glow': '#6D28D9',
        'blue-royal': '#1D4ED8',
        'blue-mid': '#2563EB',
        'aurora-1': '#7C3AED',
        'aurora-2': '#1D4ED8',
        'aurora-3': '#0EA5E9',
        'text-primary': '#F8FAFC',
        'text-secondary': '#94A3B8',
        'text-muted': '#475569',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'aurora': 'aurora 30s ease infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
