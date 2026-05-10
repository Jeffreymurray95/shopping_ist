/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wolfred: {
          50: '#fff1f1',
          100: '#ffdede',
          200: '#ffc1c1',
          300: '#ff9494',
          400: '#ff5b5b',
          500: '#f53030',
          600: '#cc0000', // NC State-ish red
          700: '#a30202',
          800: '#7a0202',
          900: '#560202',
        },
        cream: '#fff8ef',
        ink: '#0e0d0e',
      },
      fontFamily: {
        display: ['"Fredoka"', '"Quicksand"', 'system-ui', 'sans-serif'],
        body: ['"Quicksand"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(204,0,0,0.25)',
        pop: '0 18px 40px -10px rgba(0,0,0,0.25)',
        inset3d: 'inset 0 -4px 0 0 rgba(0,0,0,0.15)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        ecg: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        sparkle: {
          '0%,100%': { opacity: '0.4', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        wiggle: 'wiggle 1.4s ease-in-out infinite',
        ecg: 'ecg 3s linear forwards',
        sparkle: 'sparkle 2.4s ease-in-out infinite',
        shine: 'shine 3s linear infinite',
      },
      backgroundImage: {
        'red-grid':
          'radial-gradient(circle at 1px 1px, rgba(204,0,0,0.18) 1px, transparent 0)',
        'cream-grid':
          'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.10) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
};
