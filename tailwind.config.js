/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/sections/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        canvas: {
          0: '#030610',
          1: '#060816',
          2: '#0B1020',
          3: '#101828',
        },
        violet: {
          DEFAULT: '#7C5CFF',
          mid: '#8B5CF6',
          light: '#A78BFA',
          pale: '#C4B5FD',
          glow: 'rgba(124,92,255,0.3)',
        },
        jade: {
          DEFAULT: '#22C55E',
          pale: 'rgba(34,197,94,0.12)',
        },
        amber: { DEFAULT: '#F97316' },
        text: {
          primary: '#FFFFFF',
          secondary: '#B6BDD1',
          muted: '#8A90A2',
          ghost: '#505A72',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          accent: 'rgba(124,92,255,0.3)',
          hover: 'rgba(255,255,255,0.14)',
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'glass': '0 0 0 1px rgba(255,255,255,0.07)',
        'glow-sm': '0 0 20px rgba(124,92,255,0.25)',
        'glow-md': '0 0 40px rgba(124,92,255,0.32)',
        'glow-lg': '0 8px 60px rgba(124,92,255,0.4)',
        'card': '0 24px 60px rgba(0,0,0,0.45)',
        'card-hover': '0 32px 80px rgba(0,0,0,0.55)',
      },
      backgroundImage: {
        'glass-card': 'linear-gradient(135deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%)',
        'purple-shimmer': 'linear-gradient(135deg, #7C5CFF 0%, #A78BFA 100%)',
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 70% 30%, rgba(124,92,255,0.15), transparent)',
      },
      animation: {
        'float-a': 'floatA 7s ease-in-out infinite',
        'float-b': 'floatB 6s ease-in-out infinite',
        'float-c': 'floatC 8s ease-in-out infinite',
        'float-d': 'floatD 9s 1s ease-in-out infinite',
        'breathe': 'breathe 2.4s ease-in-out infinite',
        'drift-slow': 'drift 14s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        floatA: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatB: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-0.4deg)' },
          '50%': { transform: 'translateY(-8px) rotate(0.4deg)' },
        },
        floatC: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0.3deg)' },
          '50%': { transform: 'translateY(-12px) rotate(-0.3deg)' },
        },
        floatD: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        breathe: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.7)' },
        },
        drift: {
          'from': { transform: 'translate(0, 0) scale(1)' },
          'to': { transform: 'translate(30px, -20px) scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
