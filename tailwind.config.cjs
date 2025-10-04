/**** Tailwind Config ****/
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['ui-sans-serif', 'system-ui', 'Inter', 'Arial'],
      },
      boxShadow: {
        glow: '0 0 0 3px rgba(14,165,233,0.35)',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 0.6 },
          '100%': { transform: 'scale(4)', opacity: 0 },
        },
        pop: {
          '0%': { transform: 'scale(0.95)', opacity: 0.6 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        }
      },
      animation: {
        ripple: 'ripple 600ms ease-out',
        pop: 'pop 200ms ease-out',
      }
    },
  },
  plugins: [],
}
