module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { mono: ['"JetBrains Mono"', 'monospace'], sans: ['"JetBrains Mono"', 'monospace'] },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
