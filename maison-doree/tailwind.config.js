/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg:     '#f9f6f1',
        ink:    '#1a1714',
        paper:  '#ffffff',
        warm:   '#ede8df',
        line:   '#e2ddd5',
        gold:   '#b89a6a',
        'gold-lt': '#f0e8d8',
        muted:  '#9a8f82',
        accent: '#c0392b',
        nori:   '#2d2d3a',
      },
      keyframes: {
        fadeUp:   { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:   { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideIn:  { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'translateY(0)' } },
      },
      animation: {
        'fade-up':  'fadeUp .5s ease both',
        'fade-in':  'fadeIn .4s ease both',
        'slide-in': 'slideIn .4s cubic-bezier(.33,1,.68,1) both',
      },
    },
  },
  plugins: [],
}
