/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1c0f1f',
        claret: { DEFAULT: '#5a1a30', light: '#7a2a45', deep: '#3d1121' },
        champagne: { DEFAULT: '#e8d5ad', soft: '#f3e8d0' },
        brass: '#b88a44',
        pearl: '#f7f4f5',
        mist: '#ece6e9',
        plum: '#6b5b66',
      },
      fontFamily: {
        display: ['var(--font-heading)', 'Georgia', 'serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
        sans: ['var(--font-poppins)', 'sans-serif'],
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%': { transform: 'scale(1.04)' },
          '100%': { transform: 'scale(1.12)' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        drift: 'drift 18s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
