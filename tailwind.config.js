/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        body: ['Jost', 'sans-serif'],
        display: ['Marcellus', 'serif'],
      },
      colors: {
        ink: '#100F0D',
        charcoal: '#1A1815',
        gold: '#C0A062',
        goldsoft: '#D9C29A',
        cream: '#F6F1E9',
        sand: '#EDE6DA',
        taupe: '#8A8175',
      },
      letterSpacing: {
        luxe: '0.35em',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1.18)' },
        },
        fadeup: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        kenburns: 'kenburns 8s ease-out forwards',
        fadeup: 'fadeup 1s ease forwards',
      },
    },
  },
  plugins: [],
}
