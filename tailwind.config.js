/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f7f1e8',
        vanilla: '#fbf7f0',
        oat: '#e8dccd',
        biscuit: '#d5bfa7',
        cinnamon: '#b67b5e',
        blush: '#e6cbc1',
        truffle: '#3f2a23',
        cacao: '#5e3a2d',
        mocha: '#7a5547',
        olive: '#7f8d67',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px rgba(79, 52, 39, 0.16)',
        card: '0 20px 45px rgba(81, 52, 39, 0.12)',
      },
      backgroundImage: {
        aura:
          'radial-gradient(circle at top left, rgba(230, 203, 193, 0.42), transparent 42%), radial-gradient(circle at bottom right, rgba(213, 191, 167, 0.3), transparent 34%)',
      },
      maxWidth: {
        proseWide: '68rem',
      },
    },
  },
  plugins: [],
}
