export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel Decorative"', 'Georgia', 'serif'],
        serifAlt: ['Marcellus', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        plum: {
          950: '#12031a',
          900: '#1d0629',
          800: '#2c0839',
          700: '#420d4f',
          600: '#5c1263',
          500: '#7a1a6e',
        },
        gold: {
          50: '#fff8dd',
          100: '#ffefb4',
          200: '#ffe28a',
          300: '#ffd24d',
          400: '#f2c14e',
          500: '#d99a12',
          600: '#a96f08',
        },
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0' },
          '15%': { opacity: '0.9' },
          '85%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-120px) translateX(14px)', opacity: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scaleY(1) scaleX(1)', opacity: '1' },
          '35%': { transform: 'scaleY(1.14) scaleX(0.93)', opacity: '0.88' },
          '70%': { transform: 'scaleY(0.92) scaleX(1.05)', opacity: '0.96' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        burst: {
          '0%': { transform: 'scale(0.2)', opacity: '0' },
          '25%': { opacity: '1' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
        haze: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        float: 'float 9s linear infinite',
        twinkle: 'twinkle 2.4s ease-in-out infinite',
        flicker: 'flicker 1.6s ease-in-out infinite',
        sway: 'sway 5s ease-in-out infinite',
        burst: 'burst 3.4s ease-out infinite',
        haze: 'haze 6s ease-in-out infinite',
      },
    },
  },
}
