/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#C28A79',
          dark: '#A9705F',
          light: '#D6A797',
        },
        charcoal: '#2F3635',
        cream: '#FBF7F2',
        sage: '#DCE7E1',
        peach: '#FDEEE5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', '"Helvetica Neue"', 'sans-serif'],
      },
      borderRadius: {
        card: '1.75rem',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(47, 54, 53, 0.18)',
        card: '0 12px 40px -12px rgba(47, 54, 53, 0.12)',
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        500: '500ms',
      },
    },
  },
  plugins: [],
}
